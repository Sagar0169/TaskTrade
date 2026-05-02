import React, { useEffect, useRef } from 'react';
import {
  Animated,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useStore } from '../store/useStore';
import { COLORS } from '../constants/colors';

interface Props {
  data: {
    title: string;
    price: string;
    change: string;
    updated_at: string;
    cta_text: string;
  };
}

const GoldRateBanner = ({ data }: Props) => {
  const { liveGoldData } = useStore();
  const pulseAnim = useRef(new Animated.Value(1)).current;

  // WebSocket payload uses `new_price`; fallback to `price` for API data
  const price = liveGoldData?.new_price ?? liveGoldData?.price ?? data.price;
  const change = liveGoldData?.change ?? data.change;
  const updatedAt = liveGoldData?.updated_at ?? data.updated_at;

  const isPositive = !String(change).startsWith('-');
  const changeColor = isPositive ? '#22C55E' : '#EF4444';
  const changePrefix = isPositive && !String(change).startsWith('+') ? '+' : '';

  // Pulse the price whenever live data updates
  useEffect(() => {
    if (!liveGoldData) return;
    Animated.sequence([
      Animated.timing(pulseAnim, {
        toValue: 1.06,
        duration: 180,
        useNativeDriver: true,
      }),
      Animated.timing(pulseAnim, {
        toValue: 1,
        duration: 180,
        useNativeDriver: true,
      }),
    ]).start();
  }, [liveGoldData]);

  return (
    <View style={styles.container}>
      {/* Header row */}
      <View style={styles.headerRow}>
        <Text style={styles.title}>{data.title}</Text>
        {/* Live indicator dot */}
        <View style={styles.liveRow}>
          <View style={styles.liveDot} />
          <Text style={styles.liveText}>LIVE</Text>
        </View>
      </View>

      {/* Price + change */}
      <Animated.Text
        style={[styles.price, { transform: [{ scale: pulseAnim }] }]}
      >
        {price}
      </Animated.Text>

      <View style={styles.changeRow}>
        <Text style={[styles.change, { color: changeColor }]}>
          {changePrefix}
          {change}
        </Text>
        <Text style={styles.purityBadge}>24K Pure</Text>
      </View>

      <Text style={styles.time}>Updated at {updatedAt}</Text>

      <TouchableOpacity style={styles.button} activeOpacity={0.85}>
        <Text style={styles.buttonText}>{data.cta_text}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.card,
    marginHorizontal: 20,
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    // Subtle gold glow
    shadowColor: COLORS.gold,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  title: {
    color: COLORS.secondaryText,
    fontSize: 13,
    fontWeight: '500',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  liveRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#22C55E18',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#22C55E44',
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#22C55E',
  },
  liveText: {
    color: '#22C55E',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
  },
  price: {
    color: COLORS.white,
    fontSize: 34,
    fontWeight: '800',
    marginTop: 10,
    letterSpacing: -0.5,
  },
  changeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 6,
  },
  change: {
    fontSize: 16,
    fontWeight: '600',
  },
  purityBadge: {
    color: COLORS.gold,
    fontSize: 11,
    fontWeight: '700',
    backgroundColor: COLORS.gold + '20',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.gold + '44',
    letterSpacing: 0.5,
  },
  time: {
    color: COLORS.secondaryText,
    marginTop: 8,
    fontSize: 12,
  },
  button: {
    backgroundColor: COLORS.gold,
    paddingVertical: 15,
    borderRadius: 14,
    marginTop: 20,
    alignItems: 'center',
    shadowColor: COLORS.gold,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 4,
  },
  buttonText: {
    color: COLORS.background,
    fontWeight: '800',
    fontSize: 16,
    letterSpacing: 0.5,
  },
});

export default GoldRateBanner;
