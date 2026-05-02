/**
 * GoldTrendChart
 * ─────────────────────────────────────────────────────────────────────────────
 * Pure React Native — zero native module dependencies.
 * Draws a smooth polyline chart using absolutely-positioned <View> segments.
 * No react-native-svg, no victory-native, no skia, no worklets.
 */

import React, { useState, useMemo } from 'react';
import {
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { COLORS } from '../constants/colors';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Inner chart draw area
const CHART_W = SCREEN_WIDTH - 80; // screen - (horizontal margin 20×2) - (padding 20×2)
const CHART_H = 130;
const Y_AXIS_W = 42;
const PLOT_W = CHART_W - Y_AXIS_W;

type Range = '1M' | '3M' | '6M' | '1Y' | '3Y';
const RANGES: Range[] = ['1M', '3M', '6M', '1Y', '3Y'];

// ── Deterministic mock data (replace with real API prices per range) ─────────
function seedPrices(count: number, base: number, swing: number): number[] {
  const out: number[] = [];
  let v = base;
  for (let i = 0; i < count; i++) {
    v +=
      Math.sin(i * 0.37) * swing * 0.55 +
      Math.cos(i * 0.19) * swing * 0.35 +
      swing * 0.04;
    out.push(Math.round(Math.max(6500, Math.min(11000, v))));
  }
  return out;
}

const RANGE_DATA: Record<Range, { prices: number[]; xLabels: string[] }> = {
  '1M': {
    prices: seedPrices(30, 9100, 55),
    xLabels: ['Wk1', 'Wk2', 'Wk3', 'Wk4'],
  },
  '3M': { prices: seedPrices(90, 8900, 90), xLabels: ['Feb', 'Mar', 'Apr'] },
  '6M': {
    prices: seedPrices(180, 8600, 160),
    xLabels: ['Nov', 'Jan', 'Mar', 'Apr'],
  },
  '1Y': {
    prices: seedPrices(365, 8200, 280),
    xLabels: ['Apr', 'Jul', 'Oct', 'Jan', 'Apr'],
  },
  '3Y': {
    prices: seedPrices(1095, 6800, 900),
    xLabels: ['2022', '2023', '2024', '2025'],
  },
};

// ── Geometry helpers ─────────────────────────────────────────────────────────

interface Point {
  x: number;
  y: number;
}

/** Downsample to at most `max` evenly-spaced points */
function downsample(prices: number[], max = 60): number[] {
  if (prices.length <= max) return prices;
  const step = prices.length / max;
  return Array.from({ length: max }, (_, i) => prices[Math.round(i * step)]);
}

/** Map prices → pixel {x,y} points inside PLOT_W × CHART_H */
function toPoints(prices: number[]): Point[] {
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  const rng = max - min || 1;
  return prices.map((p, i) => ({
    x: (i / (prices.length - 1)) * PLOT_W,
    y: CHART_H - ((p - min) / rng) * CHART_H,
  }));
}

interface Segment {
  x: number; // left of the segment start
  y: number; // top of the segment start (higher point)
  length: number; // hypotenuse length
  angle: number; // rotation in degrees
  rising: boolean; // did price go up?
}

/** Convert point array into rotated View segments (thin lines) */
function toSegments(points: Point[]): Segment[] {
  const segs: Segment[] = [];
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1];
    const b = points[i];
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const length = Math.sqrt(dx * dx + dy * dy);
    const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
    segs.push({ x: a.x, y: a.y, length, angle, rising: b.y < a.y });
  }
  return segs;
}

interface FillRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** Build area-fill columns under the line */
function toFillRects(points: Point[]): FillRect[] {
  return points.slice(0, -1).map((a, i) => {
    const b = points[i + 1];
    const top = Math.min(a.y, b.y);
    return {
      x: a.x,
      y: top,
      width: b.x - a.x + 1,
      height: CHART_H - top,
    };
  });
}

function getYTicks(prices: number[]): { label: string; frac: number }[] {
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  return [1, 0.66, 0.33, 0].map(frac => ({
    label: `₹${((min + frac * (max - min)) / 1000).toFixed(1)}k`,
    frac,
  }));
}

// ── Component ────────────────────────────────────────────────────────────────

interface Props {
  data?: { title?: string };
}

const GoldTrendChart = ({ data }: Props) => {
  const [active, setActive] = useState<Range>('1Y');
  const { prices, xLabels } = RANGE_DATA[active];

  const latest = prices[prices.length - 1];
  const first = prices[0];
  const diff = latest - first;
  const pct = ((diff / first) * 100).toFixed(1);
  const isPos = diff >= 0;
  const lineClr = isPos ? COLORS.gold : '#EF4444';
  const chgClr = isPos ? '#22C55E' : '#EF4444';

  const { segments, fillRects, yTicks } = useMemo(() => {
    const sampled = downsample(prices, 60);
    const pts = toPoints(sampled);
    return {
      segments: toSegments(pts),
      fillRects: toFillRects(pts),
      yTicks: getYTicks(prices),
    };
  }, [prices]);

  return (
    <View style={styles.container}>
      {/* ── Header ── */}
      <View style={styles.header}>
        <Text style={styles.title}>{data?.title ?? 'Gold Price Trend'}</Text>
        <View style={styles.priceBlock}>
          <Text style={styles.latestPrice}>
            ₹{latest.toLocaleString('en-IN')}/g
          </Text>
          <Text style={[styles.changeText, { color: chgClr }]}>
            {isPos ? '+' : ''}
            {diff.toLocaleString('en-IN')} ({isPos ? '+' : ''}
            {pct}%)
          </Text>
        </View>
      </View>

      {/* ── Range pills ── */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.rangeRow}
      >
        {RANGES.map(r => (
          <TouchableOpacity
            key={r}
            style={[styles.pill, active === r && styles.pillActive]}
            onPress={() => setActive(r)}
            activeOpacity={0.7}
          >
            <Text
              style={[styles.pillText, active === r && styles.pillTextActive]}
            >
              {r}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* ── Chart ── */}
      <View style={styles.chartRow}>
        {/* Y-axis labels */}
        <View style={[styles.yAxis, { height: CHART_H }]}>
          {yTicks.map(({ label, frac }, i) => (
            <Text key={i} style={[styles.yLabel, { top: frac * CHART_H - 8 }]}>
              {label}
            </Text>
          ))}
        </View>

        {/* Draw area */}
        <View style={{ width: PLOT_W, height: CHART_H }}>
          {/* Horizontal grid lines */}
          {yTicks.map(({ frac }, i) => (
            <View key={i} style={[styles.gridLine, { top: frac * CHART_H }]} />
          ))}

          {/* Area fill — semi-transparent columns */}
          {fillRects.map((r, i) => (
            <View
              key={i}
              style={{
                position: 'absolute',
                left: r.x,
                top: r.y,
                width: r.width,
                height: r.height,
                backgroundColor: lineClr,
                opacity: 0.07,
              }}
            />
          ))}

          {/* Line segments */}
          {segments.map((seg, i) => (
            <View
              key={i}
              style={{
                position: 'absolute',
                left: seg.x,
                top: seg.y,
                width: seg.length,
                height: 2,
                backgroundColor: lineClr,
                transformOrigin: 'left center',
                transform: [{ rotate: `${seg.angle}deg` }],
              }}
            />
          ))}

          {/* End dot */}
          <View
            style={[
              styles.endDot,
              {
                backgroundColor: lineClr,
                left: PLOT_W - 5,
                top: (segments[segments.length - 1]?.y ?? 0) - 3,
              },
            ]}
          />
        </View>
      </View>

      {/* ── X labels ── */}
      <View style={[styles.xRow, { paddingLeft: Y_AXIS_W }]}>
        {xLabels.map((l, i) => (
          <Text key={i} style={styles.xLabel}>
            {l}
          </Text>
        ))}
      </View>
    </View>
  );
};

// ── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.card,
    marginHorizontal: 20,
    marginBottom: 24,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 14,
  },
  title: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: '700',
  },
  priceBlock: { alignItems: 'flex-end' },
  latestPrice: { color: COLORS.gold, fontSize: 15, fontWeight: '700' },
  changeText: { fontSize: 12, fontWeight: '600', marginTop: 2 },
  rangeRow: { flexDirection: 'row', gap: 6, marginBottom: 16 },
  pill: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#333',
  },
  pillActive: {
    backgroundColor: COLORS.gold + '22',
    borderColor: COLORS.gold,
  },
  pillText: { color: '#666', fontSize: 12, fontWeight: '600' },
  pillTextActive: { color: COLORS.gold },
  chartRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  yAxis: {
    width: Y_AXIS_W,
    position: 'relative',
  },
  yLabel: {
    position: 'absolute',
    right: 6,
    color: '#555',
    fontSize: 10,
  },
  gridLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  endDot: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: COLORS.card,
  },
  xRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  xLabel: { color: '#555', fontSize: 11 },
});

export default GoldTrendChart;
