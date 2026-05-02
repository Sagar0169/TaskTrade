import React from 'react';

import { StyleSheet, View } from 'react-native';

import { COLORS } from '../constants/colors';

const SkeletonLoader = () => {
  return (
    <View style={styles.container}>
      <View style={styles.header} />

      <View style={styles.banner} />

      <View style={styles.cardRow}>
        <View style={styles.card} />
        <View style={styles.card} />
      </View>

      <View style={styles.largeCard} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: 20,
  },

  header: {
    height: 80,

    backgroundColor: '#2A2A2A',

    marginHorizontal: 20,

    borderRadius: 20,

    marginBottom: 20,
  },

  banner: {
    height: 180,

    backgroundColor: '#2A2A2A',

    marginHorizontal: 20,

    borderRadius: 24,

    marginBottom: 24,
  },

  cardRow: {
    flexDirection: 'row',
  },

  card: {
    width: 220,
    height: 180,

    backgroundColor: '#2A2A2A',

    marginLeft: 20,

    borderRadius: 24,
  },

  largeCard: {
    height: 240,

    backgroundColor: '#2A2A2A',

    marginHorizontal: 20,

    borderRadius: 24,

    marginTop: 30,
  },
});

export default SkeletonLoader;
