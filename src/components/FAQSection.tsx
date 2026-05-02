import React, { useState } from 'react';

import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { COLORS } from '../constants/colors';

const FAQSection = ({ data }: any) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setActiveIndex(prev => (prev === index ? null : index));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>FAQs</Text>

      {data.items.map((item: any, index: number) => {
        const isOpen = activeIndex === index;

        return (
          <TouchableOpacity
            key={index}
            style={styles.card}
            onPress={() => toggleFAQ(index)}
            activeOpacity={0.8}
          >
            <Text style={styles.question}>{item.question}</Text>

            {isOpen && <Text style={styles.answer}>{item.answer}</Text>}
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
  },

  heading: {
    color: COLORS.white,
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 20,
  },

  card: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  question: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '600',
  },

  answer: {
    color: COLORS.secondaryText,
    marginTop: 12,
    lineHeight: 22,
  },
});

export default FAQSection;
