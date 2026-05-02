import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image,
} from 'react-native';
import { COLORS } from '../constants/colors';

const RISK_COLORS: Record<string, string> = {
  Low: '#22C55E',
  Medium: '#F59E0B',
  High: '#EF4444',
};

interface ProductItem {
  id: string;
  title: string;
  image: string;
  returns: string;
  risk: 'Low' | 'Medium' | 'High';
  cta: string;
}

interface Props {
  data: {
    title?: string;
    items: ProductItem[];
  };
}

const ProductCard = ({ item }: { item: ProductItem }) => (
  <View style={styles.card}>
    {/* Product image with gold shimmer border */}
    <View style={styles.imageWrapper}>
      <Image source={{ uri: item.image }} style={styles.image} />
    </View>

    <Text style={styles.cardTitle} numberOfLines={2}>
      {item.title}
    </Text>

    {/* Returns row */}
    <View style={styles.returnsRow}>
      <Text style={styles.returnsLabel}>Returns</Text>
      <Text style={styles.returnsValue}>{item.returns}</Text>
    </View>

    {/* Risk badge */}
    <View
      style={[
        styles.riskBadge,
        { backgroundColor: (RISK_COLORS[item.risk] ?? '#888') + '22' },
      ]}
    >
      <View
        style={[
          styles.riskDot,
          { backgroundColor: RISK_COLORS[item.risk] ?? '#888' },
        ]}
      />
      <Text
        style={[styles.riskText, { color: RISK_COLORS[item.risk] ?? '#888' }]}
      >
        {item.risk} Risk
      </Text>
    </View>

    <TouchableOpacity style={styles.ctaButton} activeOpacity={0.8}>
      <Text style={styles.ctaText}>{item.cta}</Text>
    </TouchableOpacity>
  </View>
);

const RecommendedProducts = ({ data }: Props) => {
  if (!data?.items?.length) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>
        {data.title ?? 'Recommended For You'}
      </Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        decelerationRate="fast"
        snapToInterval={180}
        snapToAlignment="start"
      >
        {data.items.map((item, index) => (
          <ProductCard key={item.id ?? index} item={item} />
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  sectionTitle: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: '700',
    marginHorizontal: 20,
    marginBottom: 16,
    letterSpacing: 0.3,
  },
  scrollContent: {
    paddingHorizontal: 20,
    gap: 12,
  },
  card: {
    width: 168,
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  imageWrapper: {
    width: '100%',
    height: 100,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#2A2A2A',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.gold + '33',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  cardTitle: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 18,
    marginBottom: 10,
  },
  returnsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  returnsLabel: {
    color: COLORS.secondaryText,
    fontSize: 11,
  },
  returnsValue: {
    color: '#22C55E',
    fontSize: 13,
    fontWeight: '700',
  },
  riskBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
    marginBottom: 12,
    gap: 5,
  },
  riskDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  riskText: {
    fontSize: 11,
    fontWeight: '600',
  },
  ctaButton: {
    backgroundColor: COLORS.gold,
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
  },
  ctaText: {
    color: COLORS.background,
    fontSize: 12,
    fontWeight: '700',
  },
});

export default RecommendedProducts;
