import React, { useCallback, useEffect, useRef, useState } from 'react';

import {
  Dimensions,
  FlatList,
  Image,
  Linking,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { COLORS } from '../constants/colors';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const BANNER_WIDTH = SCREEN_WIDTH - 40;

const AUTO_SCROLL_INTERVAL = 3500;

interface BannerItem {
  image: string;
  redirect_url: string;
  title?: string;
}

interface Props {
  data: {
    items: BannerItem[];
  };
}

const BannerCarousel = ({ data }: Props) => {
  const items = data?.items ?? [];

  const [activeIndex, setActiveIndex] = useState(0);

  const flatListRef = useRef<FlatList>(null);

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const stopAutoScroll = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);

      timerRef.current = null;
    }
  }, []);

  const scrollToBanner = useCallback((index: number) => {
    flatListRef.current?.scrollToIndex({
      index,
      animated: true,
    });

    setActiveIndex(index);
  }, []);

  const startAutoScroll = useCallback(() => {
    stopAutoScroll();

    if (items.length <= 1) {
      return;
    }

    timerRef.current = setInterval(() => {
      setActiveIndex(prev => {
        if (!items.length) {
          return prev;
        }

        const next = (prev + 1) % items.length;

        try {
          flatListRef.current?.scrollToIndex({
            index: next,
            animated: true,
          });
        } catch (e) {
          console.log('[BannerCarousel] Scroll error:', e);
        }

        return next;
      });
    }, AUTO_SCROLL_INTERVAL);
  }, [items.length, stopAutoScroll]);

  useEffect(() => {
    startAutoScroll();

    return () => {
      stopAutoScroll();
    };
  }, [startAutoScroll, stopAutoScroll]);

  const handlePress = async (url: string) => {
    if (!url) {
      return;
    }

    try {
      if (url.startsWith('/')) {
        console.log('[BannerCarousel] Navigate:', url);
      } else {
        const supported = await Linking.canOpenURL(url);

        if (supported) {
          await Linking.openURL(url);
        }
      }
    } catch (e) {
      console.warn('[BannerCarousel] URL error:', e);
    }
  };

  const onScrollEnd = (e: any) => {
    const index = Math.round(
      e.nativeEvent.contentOffset.x / (BANNER_WIDTH + 12),
    );

    setActiveIndex(index);
  };

  if (!items.length) {
    return null;
  }

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={items}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(_, index) => index.toString()}
        snapToInterval={BANNER_WIDTH + 12}
        snapToAlignment="start"
        decelerationRate="fast"
        onMomentumScrollEnd={onScrollEnd}
        onScrollBeginDrag={stopAutoScroll}
        onScrollEndDrag={() => {
          startAutoScroll();
        }}
        onScrollToIndexFailed={() => {}}
        getItemLayout={(_, index) => ({
          length: BANNER_WIDTH + 12,
          offset: (BANNER_WIDTH + 12) * index,
          index,
        })}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => handlePress(item.redirect_url)}
            style={styles.bannerWrapper}
          >
            <Image
              source={{ uri: item.image }}
              style={styles.bannerImage}
              resizeMode="cover"
            />

            {item.title && (
              <View style={styles.titleOverlay}>
                <Text style={styles.bannerTitle}>{item.title}</Text>
              </View>
            )}
          </TouchableOpacity>
        )}
      />

      {items.length > 1 && (
        <View style={styles.dotsRow}>
          {items.map((_, index) => (
            <TouchableOpacity
              key={index}
              onPress={() => scrollToBanner(index)}
              style={[
                styles.dot,

                index === activeIndex ? styles.dotActive : styles.dotInactive,
              ]}
            />
          ))}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },

  listContent: {
    paddingHorizontal: 20,
    gap: 12,
  },

  bannerWrapper: {
    width: BANNER_WIDTH,
    height: 160,

    borderRadius: 20,

    overflow: 'hidden',

    backgroundColor: '#2A2A2A',

    borderWidth: 1,
    borderColor: COLORS.border,
  },

  bannerImage: {
    width: '100%',
    height: '100%',
  },

  titleOverlay: {
    position: 'absolute',

    bottom: 0,
    left: 0,
    right: 0,

    paddingHorizontal: 16,
    paddingVertical: 12,

    backgroundColor: 'rgba(0,0,0,0.55)',
  },

  bannerTitle: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '700',
  },

  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',

    marginTop: 12,

    gap: 6,
  },

  dot: {
    height: 6,
    borderRadius: 3,
  },

  dotActive: {
    width: 20,
    backgroundColor: COLORS.gold,
  },

  dotInactive: {
    width: 6,
    backgroundColor: '#444',
  },
});

export default BannerCarousel;
