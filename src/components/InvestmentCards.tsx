import React from 'react';

import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { COLORS } from '../constants/colors';

const InvestmentCards = ({ data }: any) => {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Investment Options</Text>

      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={data.items}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.iconContainer}>
              <Text style={styles.icon}>{item.icon}</Text>
            </View>

            <Text style={styles.title}>{item.title}</Text>

            <Text style={styles.description}>{item.description}</Text>

            <TouchableOpacity style={styles.button}>
              <Text style={styles.buttonText}>{item.cta}</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 28,
  },

  heading: {
    color: COLORS.white,
    fontSize: 24,
    fontWeight: '700',
    marginLeft: 20,
    marginBottom: 18,
  },

  card: {
    width: 240,

    backgroundColor: COLORS.card,

    marginLeft: 20,

    padding: 22,

    borderRadius: 24,

    borderWidth: 1,
    borderColor: COLORS.border,
  },

  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,

    backgroundColor: '#2E2E2E',

    justifyContent: 'center',
    alignItems: 'center',

    marginBottom: 20,
  },

  icon: {
    fontSize: 28,
  },

  title: {
    color: COLORS.white,
    fontSize: 22,
    fontWeight: '700',
  },

  description: {
    color: COLORS.secondaryText,
    marginTop: 12,
    lineHeight: 22,
    minHeight: 60,
  },

  button: {
    backgroundColor: COLORS.gold,

    marginTop: 20,

    paddingVertical: 14,

    borderRadius: 14,

    alignItems: 'center',
  },

  buttonText: {
    color: COLORS.background,
    fontWeight: '700',
    fontSize: 15,
  },
});

export default InvestmentCards;
