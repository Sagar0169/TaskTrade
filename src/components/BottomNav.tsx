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

type TabLabel = 'home' | 'buy' | 'sell' | 'profile';

const tabs: {
  label: TabLabel;
  icon: string;
}[] = [
  {
    label: 'home',
    icon: '⌂',
  },

  {
    label: 'buy',
    icon: '◉',
  },

  {
    label: 'sell',
    icon: '◎',
  },

  {
    label: 'profile',
    icon: '◌',
  },
];

interface Props {
  initialTab?: TabLabel;

  onTabPress?: (tab: TabLabel) => void;
}

const BottomNav = ({ initialTab = 'home', onTabPress }: Props) => {
  const [active, setActive] = useState<TabLabel>(initialTab);

  const handlePress = (label: TabLabel) => {
    setActive(label);

    onTabPress?.(label);
  };

  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
        {tabs.map(tab => {
          const isActive = active === tab.label;

          const color = isActive ? GOLD : INACTIVE;

          return (
            <TouchableOpacity
              key={tab.label}
              activeOpacity={0.8}
              style={styles.tab}
              onPress={() => handlePress(tab.label)}
            >
              <Text style={[styles.icon, { color }]}>{tab.icon}</Text>

              <Text style={[styles.label, { color }]}>{tab.label}</Text>

              {isActive && <View style={styles.indicator} />}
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

    paddingBottom: Platform.OS === 'ios' ? 28 : 16,
  },

  container: {
    width: '90%',

    flexDirection: 'row',

    justifyContent: 'space-around',

    alignItems: 'center',

    backgroundColor: BG,

    borderRadius: 30,

    paddingVertical: 12,

    borderWidth: 1,
    borderColor: '#C8960C55',

    shadowColor: GOLD,

    shadowOffset: {
      width: 0,
      height: 0,
    },

    shadowOpacity: 0.25,

    shadowRadius: 14,

    elevation: 10,
  },

  tab: {
    flex: 1,

    alignItems: 'center',

    justifyContent: 'center',
  },

  icon: {
    fontSize: 18,

    marginBottom: 4,
  },

  label: {
    fontSize: 11,

    fontWeight: '600',

    textTransform: 'lowercase',
  },

  indicator: {
    marginTop: 5,

    width: 20,
    height: 3,

    borderRadius: 2,

    backgroundColor: GOLD,
  },
});

export default BottomNav;
