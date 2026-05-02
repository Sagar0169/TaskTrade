import React, { useState } from 'react';
import {
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const GOLD = '#C8960C';
const INACTIVE = '#5A5A5A';
const BG = '#111111';
const RADIUS = 32;

type TabLabel = 'home' | 'buy' | 'sell' | 'profile';

// ── Icons (pure View, zero deps) ─────────────────────────────────────────────

const HomeIcon = ({ color }: { color: string }) => (
  <View style={icon.homeWrap}>
    <View style={[icon.roofLeft, { borderRightColor: color }]} />
    <View style={[icon.roofRight, { borderLeftColor: color }]} />
    <View style={[icon.homeDoor, { borderColor: color }]} />
  </View>
);

const BuyIcon = ({ color }: { color: string }) => (
  <View style={icon.coinWrap}>
    <View style={[icon.coinTop, { borderColor: color, top: 0 }]} />
    <View style={[icon.coinMiddle, { borderColor: color, top: 4 }]} />
    <View style={[icon.coinBottom, { borderColor: color, top: 8 }]} />
    <View style={icon.arrowWrap}>
      <View
        style={[icon.arrowHead, icon.arrowUp, { borderBottomColor: color }]}
      />
      <View style={[icon.arrowShaft, { backgroundColor: color }]} />
    </View>
  </View>
);

const SellIcon = ({ color }: { color: string }) => (
  <View style={icon.coinWrap}>
    <View style={[icon.coinTop, { borderColor: color, top: 0 }]} />
    <View style={[icon.coinMiddle, { borderColor: color, top: 4 }]} />
    <View style={[icon.coinBottom, { borderColor: color, top: 8 }]} />
    <View style={icon.arrowWrap}>
      <View style={[icon.arrowShaft, { backgroundColor: color }]} />
      <View
        style={[icon.arrowHead, icon.arrowDown, { borderTopColor: color }]}
      />
    </View>
  </View>
);

const ProfileIcon = ({ color }: { color: string }) => (
  <View style={icon.profileWrap}>
    <View style={[icon.head, { borderColor: color }]} />
    <View style={icon.shoulderClip}>
      <View style={[icon.shoulderCircle, { borderColor: color }]} />
    </View>
  </View>
);

const icon = StyleSheet.create({
  homeWrap: {
    width: 22,
    height: 20,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  roofLeft: {
    position: 'absolute',
    top: 0,
    left: 1,
    width: 0,
    height: 0,
    borderStyle: 'solid',
    borderTopWidth: 0,
    borderBottomWidth: 9,
    borderLeftWidth: 0,
    borderRightWidth: 12,
    borderRightColor: GOLD,
    backgroundColor: 'transparent',
  },
  roofRight: {
    position: 'absolute',
    top: 0,
    right: 1,
    width: 0,
    height: 0,
    borderStyle: 'solid',
    borderTopWidth: 0,
    borderBottomWidth: 9,
    borderRightWidth: 0,
    borderLeftWidth: 12,
    borderLeftColor: GOLD,
    backgroundColor: 'transparent',
  },
  homeDoor: {
    width: 14,
    height: 11,
    borderWidth: 1.6,
    borderRadius: 1,
    borderBottomWidth: 0,
    marginTop: 9,
  },
  coinWrap: { width: 22, height: 22 },
  coinTop: {
    position: 'absolute',
    left: 0,
    width: 14,
    height: 5,
    borderWidth: 1.5,
    borderRadius: 3,
  },
  coinMiddle: {
    position: 'absolute',
    left: 0,
    width: 14,
    height: 5,
    borderWidth: 1.5,
    borderRadius: 3,
  },
  coinBottom: {
    position: 'absolute',
    left: 0,
    width: 14,
    height: 5,
    borderWidth: 1.5,
    borderRadius: 3,
  },
  arrowWrap: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    alignItems: 'center',
  },
  arrowHead: {
    width: 0,
    height: 0,
    borderLeftWidth: 4,
    borderRightWidth: 4,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
  },
  arrowUp: {
    borderBottomWidth: 5,
    borderTopWidth: 0,
    borderTopColor: 'transparent',
  },
  arrowDown: {
    borderTopWidth: 5,
    borderBottomWidth: 0,
    borderBottomColor: 'transparent',
  },
  arrowShaft: { width: 1.5, height: 8 },
  profileWrap: { width: 22, height: 22, alignItems: 'center' },
  head: {
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 1.7,
    marginBottom: 2,
  },
  shoulderClip: {
    width: 18,
    height: 9,
    overflow: 'hidden',
    alignItems: 'center',
  },
  shoulderCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 1.7,
    position: 'absolute',
    top: 0,
  },
});

const TABS: { label: TabLabel; Icon: React.FC<{ color: string }> }[] = [
  { label: 'home', Icon: HomeIcon },
  { label: 'buy', Icon: BuyIcon },
  { label: 'sell', Icon: SellIcon },
  { label: 'profile', Icon: ProfileIcon },
];

interface Props {
  initialTab?: TabLabel;
  onTabPress?: (tab: TabLabel) => void;
}

const BottomNav = ({ initialTab = 'home', onTabPress }: Props) => {
  const [active, setActive] = useState<TabLabel>(initialTab);

  const handle = (label: TabLabel) => {
    setActive(label);
    onTabPress?.(label);
  };

  return (
    <View style={styles.wrapper} pointerEvents="box-none">
      <View style={styles.container}>
        {TABS.map(({ label, Icon }) => {
          const isActive = active === label;
          const color = isActive ? GOLD : INACTIVE;
          return (
            <TouchableOpacity
              key={label}
              activeOpacity={0.72}
              onPress={() => handle(label)}
              style={styles.tab}
            >
              <Icon color={color} />
              <Text style={[styles.label, { color }]}>{label}</Text>
              <View style={styles.indicatorTrack}>
                {isActive && <View style={styles.indicator} />}
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    paddingBottom: Platform.OS === 'ios' ? 30 : 18,
    backgroundColor: 'transparent',
  },
  container: {
    width: '90%',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: BG,

    // ── Asymmetric corners: sharp top-left, rounded everywhere else ──
    borderTopLeftRadius: 0,
    borderTopRightRadius: RADIUS,
    borderBottomLeftRadius: RADIUS,
    borderBottomRightRadius: RADIUS,

    paddingVertical: 12,
    paddingHorizontal: 4,
    borderWidth: 1,
    borderColor: '#C8960C55',
    shadowColor: GOLD,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.28,
    shadowRadius: 14,
    elevation: 12,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 2,
    gap: 5,
  },
  label: {
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'lowercase',
    letterSpacing: 0.1,
  },
  indicatorTrack: {
    height: 3,
    width: 28,
    alignItems: 'center',
    marginTop: 1,
  },
  indicator: {
    width: 22,
    height: 3,
    borderRadius: 2,
    backgroundColor: GOLD,
  },
});

export default BottomNav;
