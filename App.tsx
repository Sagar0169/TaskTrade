import React from 'react';
import { Platform, StatusBar, StyleSheet } from 'react-native';

import HomeScreen from './src/screens/HomeScreen';
import { COLORS } from './src/constants/colors';
import BottomNav from './src/components/BottomNav';
import { SafeAreaView } from 'react-native-safe-area-context';

function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={COLORS.background} barStyle="light-content" />
      <HomeScreen />
      <BottomNav />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
});

export default App;
