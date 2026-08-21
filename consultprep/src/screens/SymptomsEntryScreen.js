import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useConsultation } from '../context/ConsultationContext';
import { COLORS, FONTS, SPACING, RADIUS } from '../constants/theme';

const COMMON_SYMPTOMS = [
  { label: 'Fever', icon: '🌡️' },
  { label: 'Cough', icon: '💨' },
  { label: 'Headache', icon: '🧠' },
  { label: 'Nausea', icon: '🤢' },
  { label: 'Fatigue', icon: '😴' },
  { label: 'Chest Pain', icon: '❤️' },
  { label: 'Shortness of Breath', icon: '🫁' },
  { label: 'Body Aches', icon: '🦴' },
  { label: 'Sore Throat', icon: '😮' },
  { label: 'Dizziness', icon: '😵' },
];

export default function SymptomsEntryScreen({ navigation }) {
  const { consultation, update } = useConsultation();
  const [text, setText] = useState(consultation.symptomsText);
  const [chips, setChips] = useState(consultation.symptomsChips);

  function toggleChip(label) {
    setChips((prev) =>
      prev.includes(label) ? prev.filter((c) => c !== label) : [...prev, label]
    );
  }

  function handleContinue() {
    if (!text.trim() && chips.length === 0) {
      Alert.alert('Required', 'Please describe your symptoms or select from the list.');
      return;
    }
    update({ symptomsText: text.trim(), symptomsChips: chips });
    navigation.navigate('AIFollowUp');
  }

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.topBar}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <Text style={styles.appName}>ConsultPrep AI</Text>
        </View>

        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          <Text style={styles.title}>How are you feeling today?</Text>
          <Text style={styles.subtitle}>
            Describe your symptoms in your own words or select from the common symptoms below.
          </Text>

          <View style={styles.textCard}>
            <Text style={styles.fieldLabel}>DETAILED DESCRIPTION</Text>
            <TextInput
              style={styles.textarea}
              placeholder="E.g., I've had a dull headache behind my eyes since this morning, and it feels worse when I look at screens..."
              placeholderTextColor={COLORS.outline}
              value={text}
              onChangeText={setText}
              multiline
              numberOfLines={6}
              textAlignVertical="top"
              autoFocus
            />
            <View style={styles.textCardFooter}>
              <Text style={styles.hintText}>Min. 10 words recommended</Text>
            </View>
          </View>

          <View style={styles.chipsCard}>
            <Text style={styles.fieldLabel}>COMMON SYMPTOMS</Text>
            <View style={styles.chipsGrid}>
              {COMMON_SYMPTOMS.map(({ label, icon }) => {
                const active = chips.includes(label);
                return (
                  <TouchableOpacity
                    key={label}
                    style={[styles.chip, active && styles.chipActive]}
                    onPress={() => toggleChip(label)}
                    activeOpacity={0.8}
                  >
                    <Text style={{ fontSize: 16 }}>{icon}</Text>
                    <Text style={[styles.chipText, active && styles.chipTextActive]}>{label}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          <View style={styles.aiBox}>
            <Text style={styles.aiTitle}>✨  AI Assistant</Text>
            <Text style={styles.aiText}>
              I'm listening. As you enter your symptoms, I'll help categorize them for your
              consultant.
            </Text>
            <View style={styles.aiHint}>
              <Text style={styles.aiHintText}>
                💡  Try to specify when symptoms started and any triggers you've noticed.
              </Text>
            </View>
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <TouchableOpacity style={styles.continueBtn} onPress={handleContinue} activeOpacity={0.85}>
            <Text style={styles.continueBtnText}>Continue to Review  →</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.outlineVariant,
    paddingHorizontal: SPACING.marginMobile,
    paddingVertical: 12,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.surfaceContainerLow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: { fontSize: 18, color: COLORS.primary },
  appName: { ...FONTS.headlineMd, color: COLORS.primary },
  scroll: { padding: SPACING.marginMobile, paddingBottom: 100, gap: SPACING.gutter },
  title: { ...FONTS.headlineLg, color: COLORS.textPrimary },
  subtitle: { ...FONTS.bodyMd, color: COLORS.onSurfaceVariant },
  textCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.cardPadding,
    borderWidth: 1,
    borderColor: COLORS.outlineVariant,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 2,
  },
  fieldLabel: {
    ...FONTS.labelSm,
    color: COLORS.onSurfaceVariant,
    letterSpacing: 1,
    marginBottom: 12,
  },
  textarea: {
    minHeight: 120,
    ...FONTS.bodyLg,
    color: COLORS.onSurface,
    textAlignVertical: 'top',
  },
  textCardFooter: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.outlineVariant,
  },
  hintText: { ...FONTS.labelSm, color: COLORS.outline },
  chipsCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.cardPadding,
    borderWidth: 1,
    borderColor: COLORS.outlineVariant,
  },
  chipsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: RADIUS.full,
    borderWidth: 1,
    borderColor: COLORS.outlineVariant,
    backgroundColor: COLORS.surfaceContainerLowest,
  },
  chipActive: {
    backgroundColor: '#DBEAFE',
    borderColor: COLORS.primary,
  },
  chipText: { ...FONTS.labelMd, color: COLORS.onSurfaceVariant },
  chipTextActive: { color: COLORS.primaryDark },
  aiBox: {
    backgroundColor: COLORS.surfaceContainer,
    borderRadius: RADIUS.lg,
    padding: SPACING.cardPadding,
    borderWidth: 1,
    borderColor: `${COLORS.primary}40`,
    gap: SPACING.stackGap,
  },
  aiTitle: { ...FONTS.headlineSm, color: COLORS.primary, fontSize: 16 },
  aiText: { ...FONTS.bodyMd, color: COLORS.onSurfaceVariant },
  aiHint: {
    backgroundColor: `${COLORS.surface}80`,
    borderRadius: RADIUS.sm,
    padding: 12,
    borderWidth: 1,
    borderColor: `${COLORS.surface}40`,
  },
  aiHintText: { ...FONTS.bodySm, color: COLORS.onSurfaceVariant },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: COLORS.outlineVariant,
    padding: SPACING.marginMobile,
  },
  continueBtn: {
    height: 52,
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  continueBtnText: { ...FONTS.labelMd, color: COLORS.onPrimary, fontSize: 15 },
});
