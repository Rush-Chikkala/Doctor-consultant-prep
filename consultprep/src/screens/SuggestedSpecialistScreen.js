import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { useConsultation } from '../context/ConsultationContext';
import { COLORS, FONTS, SPACING, RADIUS } from '../constants/theme';

const ALL_SPECIALISTS = [
  {
    name: 'Cardiologist',
    icon: '❤️',
    description:
      'Focuses on heart and blood vessel disorders. Recommended for chest symptoms and heart rate variability.',
    triggers: ['chest', 'heart', 'palpitat'],
  },
  {
    name: 'Pulmonologist',
    icon: '🫁',
    description:
      'Specialises in the respiratory system. Worth considering if chest discomfort is accompanied by shortness of breath.',
    triggers: ['breath', 'cough', 'lung', 'respiratory'],
  },
  {
    name: 'Neurologist',
    icon: '🧠',
    description:
      'Specialises in the nervous system. Relevant for persistent headaches, dizziness, or numbness.',
    triggers: ['head', 'dizz', 'neuro', 'numb'],
  },
  {
    name: 'Gastroenterologist',
    icon: '🏥',
    description:
      'Specialises in digestive health. Relevant if you experience nausea, abdominal pain, or digestive issues.',
    triggers: ['nausea', 'stomach', 'digest', 'abdom'],
  },
  {
    name: 'General Physician',
    icon: '👨‍⚕️',
    description:
      'Your primary point of contact for overall health. Ideal for an initial exam and diagnostic referrals.',
    triggers: [],
  },
];

function computeRelevance(specialist, chips, text) {
  if (specialist.triggers.length === 0) return 'Always Recommended';
  const combined = (chips.join(' ') + ' ' + text).toLowerCase();
  const hit = specialist.triggers.some((t) => combined.includes(t));
  return hit ? 'Highly Relevant' : null;
}

function SpecialistCard({ specialist, relevance, isPrimary, onLearnMore }) {
  return (
    <View style={[styles.card, isPrimary && styles.cardPrimary]}>
      <View style={styles.cardTop}>
        <View style={[styles.cardIcon, isPrimary ? styles.cardIconPrimary : styles.cardIconSecondary]}>
          <Text style={{ fontSize: 28 }}>{specialist.icon}</Text>
        </View>
        {relevance && (
          <View style={[styles.badge, isPrimary ? styles.badgePrimary : styles.badgeSecondary]}>
            <Text style={[styles.badgeText, isPrimary ? styles.badgeTextPrimary : styles.badgeTextSecondary]}>
              {relevance}
            </Text>
          </View>
        )}
      </View>
      <Text style={[styles.cardName, isPrimary && styles.cardNamePrimary]}>{specialist.name}</Text>
      <Text style={styles.cardDesc}>{specialist.description}</Text>
      <TouchableOpacity
        style={isPrimary ? styles.findBtn : styles.learnBtn}
        onPress={onLearnMore}
        activeOpacity={0.85}
      >
        <Text style={isPrimary ? styles.findBtnText : styles.learnBtnText}>
          {isPrimary ? 'Find a Provider' : 'Learn More'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

export default function SuggestedSpecialistScreen({ navigation }) {
  const { consultation } = useConsultation();
  const chips = consultation.symptomsChips || [];
  const text = consultation.symptomsText || '';

  const specialists = ALL_SPECIALISTS.filter((s) => {
    const r = computeRelevance(s, chips, text);
    return r !== null || s.triggers.length === 0;
  }).map((s) => ({
    ...s,
    relevance: computeRelevance(s, chips, text),
  }));

  const primary = specialists.find((s) => s.relevance === 'Highly Relevant') || specialists[0];

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.appName}>ConsultPrep AI</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.aiInsight}>
          <View style={styles.aiIcon}>
            <Text style={{ fontSize: 22 }}>🤖</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.aiTitle}>AI Recommendation</Text>
            <Text style={styles.aiText}>
              Based on your shared symptoms
              {chips.length > 0 ? ` of ${chips.slice(0, 2).join(' and ')}` : ''}, we recommend
              consulting a specialist for further evaluation.
            </Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Recommended Specialists</Text>
        <Text style={styles.sectionSub}>
          These professionals are best equipped to handle your current concerns.
        </Text>

        {specialists.map((s) => (
          <SpecialistCard
            key={s.name}
            specialist={s}
            relevance={s.relevance}
            isPrimary={s.name === primary.name}
            onLearnMore={() => {}}
          />
        ))}

        <View style={styles.nextSteps}>
          <Text style={styles.nextStepsTitle}>Next Steps</Text>
          <View style={styles.nextStepRow}>
            <View style={styles.nextStepIcon}>
              <Text style={{ fontSize: 20 }}>✅</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.nextStepLabel}>Prep your Summary</Text>
              <Text style={styles.nextStepSub}>
                We've generated a concise report you can show your doctor during the visit.
              </Text>
            </View>
          </View>
          <View style={styles.nextStepRow}>
            <View style={styles.nextStepIcon}>
              <Text style={{ fontSize: 20 }}>⚠️</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.nextStepLabel}>Urgency Check</Text>
              <Text style={styles.nextStepSub}>
                If you experience acute pain or sudden numbness, please visit the ER immediately.
              </Text>
            </View>
          </View>
        </View>

        <TouchableOpacity
          style={styles.shareSummaryBtn}
          onPress={() => navigation.navigate('ShareSummary')}
          activeOpacity={0.85}
        >
          <Text style={styles.shareSummaryText}>Share My Summary  →</Text>
        </TouchableOpacity>

        <View style={styles.disclaimer}>
          <Text style={styles.disclaimerLabel}>⚖️  MEDICAL DISCLAIMER</Text>
          <Text style={styles.disclaimerText}>
            ConsultPrep AI is a guidance tool and does not provide professional medical diagnosis,
            treatment, or advice. Always seek the advice of your physician or other qualified health
            provider with any questions regarding a medical condition.
          </Text>
        </View>
      </ScrollView>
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
  scroll: { padding: SPACING.marginMobile, paddingBottom: 40, gap: SPACING.gutter },
  aiInsight: {
    flexDirection: 'row',
    gap: 16,
    backgroundColor: COLORS.surfaceContainerLow,
    borderRadius: RADIUS.lg,
    padding: SPACING.cardPadding,
    borderWidth: 1,
    borderColor: `${COLORS.primary}30`,
    alignItems: 'flex-start',
  },
  aiIcon: {
    width: 48,
    height: 48,
    backgroundColor: COLORS.surfaceContainer,
    borderRadius: RADIUS.full,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  aiTitle: { ...FONTS.headlineSm, color: COLORS.primary, marginBottom: 6 },
  aiText: { ...FONTS.bodyMd, color: COLORS.onSurfaceVariant },
  sectionTitle: { ...FONTS.headlineSm, color: COLORS.onSurface },
  sectionSub: { ...FONTS.bodySm, color: COLORS.outline, marginTop: -SPACING.gutter + 4 },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.cardPadding,
    borderWidth: 1,
    borderColor: `${COLORS.primary}20`,
    gap: SPACING.stackGap,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 2,
  },
  cardPrimary: { borderWidth: 2, borderColor: `${COLORS.primary}30` },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  cardIcon: {
    width: 56,
    height: 56,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardIconPrimary: { backgroundColor: `${COLORS.primary}10` },
  cardIconSecondary: { backgroundColor: `${COLORS.secondary}10` },
  badge: { paddingHorizontal: 12, paddingVertical: 4, borderRadius: RADIUS.full },
  badgePrimary: { backgroundColor: COLORS.surfaceContainer },
  badgeSecondary: { backgroundColor: COLORS.surfaceContainerLow },
  badgeText: { ...FONTS.labelSm, fontWeight: '700' },
  badgeTextPrimary: { color: COLORS.primary },
  badgeTextSecondary: { color: COLORS.onSurfaceVariant },
  cardName: { ...FONTS.headlineSm, color: COLORS.onSurface },
  cardNamePrimary: { color: COLORS.primary },
  cardDesc: { ...FONTS.bodyMd, color: COLORS.onSurfaceVariant },
  findBtn: {
    height: 48,
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  findBtnText: { ...FONTS.labelMd, color: COLORS.onPrimary },
  learnBtn: {
    height: 48,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  learnBtnText: { ...FONTS.labelMd, color: COLORS.primary },
  nextSteps: {
    backgroundColor: COLORS.surfaceContainer,
    borderRadius: RADIUS.lg,
    padding: SPACING.cardPadding,
    borderWidth: 1,
    borderColor: COLORS.outlineVariant,
    gap: SPACING.stackGap,
  },
  nextStepsTitle: { ...FONTS.headlineSm, color: COLORS.onSurface, marginBottom: 4 },
  nextStepRow: {
    flexDirection: 'row',
    gap: 12,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.sm,
    padding: SPACING.cardPadding,
    borderWidth: 1,
    borderColor: `${COLORS.outlineVariant}40`,
    alignItems: 'flex-start',
  },
  nextStepIcon: {
    width: 36,
    height: 36,
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextStepLabel: { ...FONTS.labelMd, color: COLORS.onSurface, marginBottom: 2 },
  nextStepSub: { ...FONTS.bodySm, color: COLORS.onSurfaceVariant },
  shareSummaryBtn: {
    height: 56,
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 6,
  },
  shareSummaryText: { ...FONTS.headlineSm, color: COLORS.onPrimary, fontSize: 16 },
  disclaimer: {
    paddingTop: SPACING.sectionGap,
    borderTopWidth: 1,
    borderTopColor: COLORS.outlineVariant,
    gap: 8,
  },
  disclaimerLabel: { ...FONTS.labelSm, color: COLORS.outline, letterSpacing: 1 },
  disclaimerText: {
    ...FONTS.bodySm,
    color: COLORS.outline,
    fontStyle: 'italic',
    lineHeight: 20,
  },
});
