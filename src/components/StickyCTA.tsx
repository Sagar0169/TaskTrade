import React from 'react';

import { StyleSheet, Text, TouchableOpacity } from 'react-native';

import { COLORS } from '../constants/colors';

const StickyCTA = ({ data }: any) => {
  return (
    <TouchableOpacity activeOpacity={0.9} style={styles.container}>
      <Text style={styles.text}>{data.text}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.gold,

    marginHorizontal: 20,
    marginTop: 10,
    marginBottom: 140,

    paddingVertical: 18,

    borderRadius: 18,

    alignItems: 'center',

    shadowColor: COLORS.gold,

    shadowOffset: {
      width: 0,
      height: 6,
    },

    shadowOpacity: 0.35,

    shadowRadius: 12,

    elevation: 12,
  },

  text: {
    color: COLORS.background,

    fontWeight: '800',

    fontSize: 16,

    letterSpacing: 0.4,
  },
});

export default StickyCTA;
