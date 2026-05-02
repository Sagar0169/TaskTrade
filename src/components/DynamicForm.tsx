import React, { useState, useCallback } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { COLORS } from '../constants/colors';

// Annual return rate assumption for projection (12% p.a. for digital gold SIP)
const ANNUAL_RETURN_RATE = 0.12;

interface FormField {
  type: 'input' | 'dropdown';
  label: string;
  placeholder?: string;
  options?: string[];
}

interface Props {
  data: {
    title: string;
    fields: FormField[];
    cta: string;
  };
}

const DURATION_MONTHS: Record<string, number> = {
  '6 Months': 6,
  '12 Months': 12,
  '24 Months': 24,
  '36 Months': 36,
};

const calculateProjectedReturn = (amount: number, months: number): string => {
  if (!amount || !months) return '—';
  // Compound interest: P * (1 + r/12)^n
  const r = ANNUAL_RETURN_RATE / 12;
  const total = amount * Math.pow(1 + r, months);
  const gain = total - amount;
  return `₹${total.toLocaleString('en-IN', {
    maximumFractionDigits: 0,
  })} (+₹${gain.toLocaleString('en-IN', { maximumFractionDigits: 0 })})`;
};

const DynamicForm = ({ data }: Props) => {
  const [formValues, setFormValues] = useState<Record<string, string>>({});
  const [projectedReturn, setProjectedReturn] = useState<string | null>(null);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const handleFieldChange = useCallback((label: string, value: string) => {
    setFormValues(prev => ({ ...prev, [label]: value }));
    // Reset result when input changes
    setProjectedReturn(null);
  }, []);

  const handleCalculate = useCallback(() => {
    const amountField = data.fields.find(f => f.type === 'input');
    const durationField = data.fields.find(f => f.type === 'dropdown');

    if (!amountField || !durationField) return;

    const amountRaw = formValues[amountField.label]?.replace(/[^0-9]/g, '');
    const amount = parseInt(amountRaw ?? '0', 10);
    const durationLabel = formValues[durationField.label];
    const months = DURATION_MONTHS[durationLabel] ?? 0;

    if (!amount || amount < 100) {
      setProjectedReturn('Enter a valid amount (min ₹100)');
      return;
    }
    if (!months) {
      setProjectedReturn('Select a duration');
      return;
    }

    setProjectedReturn(calculateProjectedReturn(amount, months));
  }, [formValues, data.fields]);

  const renderField = (field: FormField, index: number) => {
    if (field.type === 'input') {
      return (
        <View key={index} style={styles.fieldWrapper}>
          <Text style={styles.label}>{field.label}</Text>
          <View style={styles.inputRow}>
            <Text style={styles.rupeeSymbol}>₹</Text>
            <TextInput
              style={styles.input}
              placeholder={field.placeholder ?? 'Enter amount'}
              placeholderTextColor={COLORS.secondaryText}
              keyboardType="numeric"
              value={formValues[field.label] ?? ''}
              onChangeText={val => handleFieldChange(field.label, val)}
              maxLength={10}
            />
          </View>
        </View>
      );
    }

    if (field.type === 'dropdown') {
      const isOpen = activeDropdown === field.label;
      const selected = formValues[field.label];

      return (
        <View key={index} style={styles.fieldWrapper}>
          <Text style={styles.label}>{field.label}</Text>
          <TouchableOpacity
            style={styles.dropdown}
            activeOpacity={0.8}
            onPress={() => setActiveDropdown(isOpen ? null : field.label)}
          >
            <Text
              style={[
                styles.dropdownText,
                !selected && { color: COLORS.secondaryText },
              ]}
            >
              {selected ?? 'Select duration'}
            </Text>
            <Text style={styles.dropdownChevron}>{isOpen ? '▲' : '▼'}</Text>
          </TouchableOpacity>

          {isOpen && (
            <View style={styles.optionsList}>
              {field.options?.map(option => (
                <TouchableOpacity
                  key={option}
                  style={[
                    styles.optionItem,
                    selected === option && styles.optionItemSelected,
                  ]}
                  onPress={() => {
                    handleFieldChange(field.label, option);
                    setActiveDropdown(null);
                  }}
                >
                  <Text
                    style={[
                      styles.optionText,
                      selected === option && styles.optionTextSelected,
                    ]}
                  >
                    {option}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>
      );
    }

    return null;
  };

  const hasError =
    projectedReturn?.startsWith('Enter') ||
    projectedReturn?.startsWith('Select');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{data.title}</Text>

      {data.fields.map(renderField)}

      {/* Projected return result */}
      {projectedReturn && (
        <View
          style={[
            styles.resultBox,
            hasError ? styles.resultBoxError : styles.resultBoxSuccess,
          ]}
        >
          {!hasError && <Text style={styles.resultLabel}>Projected Value</Text>}
          <Text
            style={[
              styles.resultValue,
              hasError && { color: '#EF4444', fontSize: 13 },
            ]}
          >
            {projectedReturn}
          </Text>
          {!hasError && (
            <Text style={styles.resultDisclaimer}>
              *Based on 12% p.a. estimated returns. Not a guarantee.
            </Text>
          )}
        </View>
      )}

      <TouchableOpacity
        style={styles.ctaButton}
        onPress={handleCalculate}
        activeOpacity={0.85}
      >
        <Text style={styles.ctaText}>{data.cta}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.card,
    marginHorizontal: 20,
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  title: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 20,
    letterSpacing: 0.3,
  },
  fieldWrapper: {
    marginBottom: 16,
  },
  label: {
    color: COLORS.secondaryText,
    fontSize: 13,
    marginBottom: 8,
    fontWeight: '500',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2A2A2A',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 14,
  },
  rupeeSymbol: {
    color: COLORS.gold,
    fontSize: 18,
    fontWeight: '700',
    marginRight: 6,
  },
  input: {
    flex: 1,
    color: COLORS.white,
    fontSize: 16,
    paddingVertical: 14,
  },
  dropdown: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#2A2A2A',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  dropdownText: {
    color: COLORS.white,
    fontSize: 15,
  },
  dropdownChevron: {
    color: COLORS.gold,
    fontSize: 11,
  },
  optionsList: {
    backgroundColor: '#2A2A2A',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginTop: 4,
    overflow: 'hidden',
  },
  optionItem: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  optionItemSelected: {
    backgroundColor: COLORS.gold + '22',
  },
  optionText: {
    color: COLORS.white,
    fontSize: 15,
  },
  optionTextSelected: {
    color: COLORS.gold,
    fontWeight: '700',
  },
  resultBox: {
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
  },
  resultBoxSuccess: {
    backgroundColor: COLORS.gold + '15',
    borderColor: COLORS.gold + '44',
  },
  resultBoxError: {
    backgroundColor: '#EF444415',
    borderColor: '#EF444444',
  },
  resultLabel: {
    color: COLORS.secondaryText,
    fontSize: 12,
    marginBottom: 4,
  },
  resultValue: {
    color: COLORS.gold,
    fontSize: 20,
    fontWeight: '700',
  },
  resultDisclaimer: {
    color: COLORS.secondaryText,
    fontSize: 10,
    marginTop: 6,
  },
  ctaButton: {
    backgroundColor: COLORS.gold,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
  },
  ctaText: {
    color: COLORS.background,
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});

export default DynamicForm;
