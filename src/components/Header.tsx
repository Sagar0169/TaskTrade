import React from 'react';

import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { COLORS } from '../constants/colors';

const Header = ({ data }: any) => {
  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <View style={styles.profileContainer}>
          <Text style={styles.profileIcon}>{data.profile_icon}</Text>
        </View>

        <TouchableOpacity style={styles.notification}>
          <Text style={styles.notificationIcon}>{data.notification_icon}</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.greeting}>{data.greeting}</Text>

      <Text style={styles.name}>{data.user_name}</Text>

      <Text style={styles.subtitle}>Invest smartly in digital gold</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingTop: 10,
    marginBottom: 10,
  },

  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },

  profileContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,

    backgroundColor: COLORS.card,

    justifyContent: 'center',
    alignItems: 'center',

    borderWidth: 1,
    borderColor: COLORS.border,
  },

  profileIcon: {
    fontSize: 22,
  },

  notification: {
    width: 50,
    height: 50,
    borderRadius: 25,

    backgroundColor: COLORS.card,

    justifyContent: 'center',
    alignItems: 'center',

    borderWidth: 1,
    borderColor: COLORS.border,
  },

  notificationIcon: {
    fontSize: 20,
  },

  greeting: {
    color: COLORS.secondaryText,
    fontSize: 16,
  },

  name: {
    color: COLORS.white,
    fontSize: 30,
    fontWeight: '700',
    marginTop: 6,
  },

  subtitle: {
    color: COLORS.secondaryText,
    marginTop: 8,
    fontSize: 15,
  },
});

export default Header;
