import React, { useEffect, useState, useCallback } from 'react';
import {
  FlatList,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
} from 'react-native';

import Renderer from '../sdui/renderer';
import { fetchHomeScreen } from '../services/api';
import { COLORS } from '../constants/colors';
import { useStore } from '../store/useStore';
import { startGoldPriceUpdates } from '../services/socket';
import { FEATURE_FLAG_MAP } from '../constants/featureFlagMap';
import { isFeatureEnabled } from '../utils/featureFlags';
import SkeletonLoader from '../components/SkeletonLoader';
import StickyCTA from '../components/StickyCTA';
import { getHomeCache, saveHomeCache } from '../utils/cache';

type ScreenData = {
  screen: {
    screen_id: string;
    version: string;
    feature_flags: Record<string, boolean>;
    components: Array<{ type: string; data: any }>;
  };
};

const HomeScreen = () => {
  const [loading, setLoading] = useState(true);
  const [screenData, setScreenData] = useState<ScreenData | null>(null);
  const [isOffline, setIsOffline] = useState(false);
  const { setLiveGoldData } = useStore();

  const loadScreen = useCallback(async () => {
    try {
      const response = await fetchHomeScreen();
      setScreenData(response as ScreenData);
      setIsOffline(false);
      // Persist to AsyncStorage for offline fallback
      await saveHomeCache(response);
    } catch (error) {
      console.warn('[HomeScreen] API failed, loading cache:', error);
      const cached = await getHomeCache();
      if (cached) {
        setScreenData(cached);
        setIsOffline(true);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadScreen();

    // Wire up simulated WebSocket — returns cleanup fn to prevent memory leak
    const stopUpdates = startGoldPriceUpdates(data => {
      setLiveGoldData(data);
    });

    return () => stopUpdates();
  }, []);

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <SkeletonLoader />
      </View>
    );
  }

  // Graceful empty state
  if (!screenData) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Unable to load dashboard.</Text>
        <TouchableOpacity onPress={loadScreen} style={styles.retryButton}>
          <Text style={styles.retryText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const featureFlags = screenData.screen?.feature_flags ?? {};

  // Filter components by feature flags
  const filteredComponents = (screenData.screen?.components ?? []).filter(
    component => {
      const flagKey = FEATURE_FLAG_MAP[component.type];
      if (!flagKey) return true; // no flag = always show
      return isFeatureEnabled(featureFlags, flagKey);
    },
  );

  // Separate sticky CTA from scroll list — it should overlay, not scroll
  const scrollComponents = filteredComponents;
  const stickyComponent = filteredComponents.find(c => c.type === 'sticky_cta');

  return (
    <View style={styles.root}>
      {/* Offline banner */}
      {isOffline && (
        <View style={styles.offlineBanner}>
          <Text style={styles.offlineText}>
            📡 Showing cached data — you appear to be offline
          </Text>
        </View>
      )}

      <FlatList
        data={scrollComponents}
        keyExtractor={(item, index) => `${item.type}_${index}`}
        renderItem={({ item }) => <Renderer component={item} />}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        // Performance
        removeClippedSubviews
        maxToRenderPerBatch={8}
        windowSize={10}
        initialNumToRender={5}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  loaderContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  errorContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
  errorText: {
    color: COLORS.secondaryText,
    fontSize: 16,
  },
  retryButton: {
    backgroundColor: COLORS.gold,
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 12,
  },
  retryText: {
    color: COLORS.background,
    fontWeight: '700',
    fontSize: 15,
  },
  offlineBanner: {
    backgroundColor: '#78350F',
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  offlineText: {
    color: '#FDE68A',
    fontSize: 12,
    textAlign: 'center',
  },
  listContent: {
    paddingTop: 16,
    paddingBottom: 120, // space for sticky CTA
    backgroundColor: COLORS.background,
  },
});

export default HomeScreen;
