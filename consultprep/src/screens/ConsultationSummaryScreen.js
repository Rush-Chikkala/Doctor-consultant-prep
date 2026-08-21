import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { supabase } from '../lib/supabase';
import { useConsultation } from '../context/ConsultationContext';
import { COLORS, FONTS, SPACING, RADIUS } from '../constants/theme';

function SectionCard({ icon, title, children, accentColor }) {
  return (
    <View style={[styles.sectionCard, accentColor && { borderLeftColor: accentColor, borderLeftWidth: 4 }]}>
      <View style={styles.sectionHeader}>
        <View style={styles.sectionIcon}>
          <Text style={{ fontSize: 20 }}>{icon}</Text>
        </View>
        <Text style={styles.sectionTitle}>{title}</Text>
      </View>
      {children}
    </View>
  );
}

function SymptomChip({ label }) {
  return (
    <View style={styles.symptomChip}>
      <Text style={styles.symptomChipCheck}>✓</Text>
      <Text style={styles.symptomChipText}>{label}</Text>
    </View>
  );
}

export default function ConsultationSummaryScreen({ navigation }) {
  const { consultation, update } = useConsultation();
  const [saving, setSaving] = useState(false);
  const [savedData, setSavedData] = useState(null);
  const [error, setError] = useState(null);

  const allSymptoms = [
    ...consultation.symptomsChips,
    ...(consultation.symptomsText ? ['(See description below)'] : []),
  ];

  const specialistSuggestions = computeSpecialists(consultation.symptomsChips, consultation.symptomsText);

  useEffect(() => {
    saveToSupabase();
  }, []);

  async function saveToSupabase() {
    setSaving(true);
    setError(null);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Not authenticated. Please sign in again.');

      const payload = {
        user_id: user.id,
        patient_name: consultation.patientName,
        patient_age: consultation.patientAge ? parseInt(consultation.patientAge) : null,
        patient_gender: consultation.patientGender || null,
        quick_history: consultation.quickHistory || null,
        symptoms_text: consultation.symptomsText || null,
        symptoms_chips: consultation.symptomsChips,
        followup_answers: consultation.followupAnswers,
        specialist_suggestions: specialistSuggestions,
      };

      let result;
      if (consultation.savedId) {
        const { data, error: uErr } = await supabase
          .from('consultations')
          .update(payload)
          .eq('id', consultation.savedId)
          .select()
          .single();
        if (uErr) throw uErr;
        result = data;
      } else {
        const { data, error: iErr } = await supabase
          .from('consultations')
          .insert(payload)
          .select()
          .single();
        if (iErr) throw iErr;
        result = data;
      }

      update({ savedId: result.id });
      setSavedData(result);
    } catch (e) {
      console.error('Save error:', e);
      setError(e.message || 'Failed to save. Check your connection and try again.');
    } finally {
      setSaving(false);
    }
  }

  if (saving) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingTitle}>Generating your summary…</Text>
        <Text style={styles.loadingSubtitle}>
          Saving securely to your health record
        </Text>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.errorContainer}>
        <Text style={{ fontSize: 48 }}>⚠️</Text>
        <Text style={styles.errorTitle}>Could not save</Text>
        <Text style={styles.errorMessage}>{error}</Text>
        <TouchableOpacity style={styles.retryBtn} onPress={saveToSupabase}>
          <Text style={styles.retryBtnText}>Retry</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginTop: 12 }}>
          <Text style={styles.goBack}>← Go Back</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.appName}>ConsultPrep AI</Text>
        <TouchableOpacity
          style={styles.shareHeaderBtn}
          onPress={() => navigation.navigate('SuggestedSpecialist')}
        >
          <Text style={styles.shareHeaderText}>Next</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.pageHeader}>
          <View>
            <Text style={styles.title}>Consultation Summary</Text>
            <Text style={styles.subtitle}>
              Review your prepared health data before your appointment.
            </Text>
          </View>
          {savedData && (
            <View style={styles.savedBadge}>
              <Text style={styles.savedBadgeText}>✓ Saved</Text>
            </View>
          )}
        </View>

        <SectionCard icon="🩺" title="Current Symptoms">
          {allSymptoms.length > 0 ? (
            <View style={styles.chipsWrap}>
              {consultation.symptomsChips.map((s) => (
                <SymptomChip key={s} label={s} />
              ))}
            </View>
          ) : null}
          {consultation.symptomsText ? (
            <View style={styles.descBox}>
              <Text style={styles.descLabel}>Patient Description</Text>
              <Text style={styles.descText}>{consultation.symptomsText}</Text>
            </View>
          ) : null}
        </SectionCard>

        <SectionCard icon="👤" title="Patient Profile">
          <View style={styles.profileGrid}>
            <View style={styles.profileItem}>
              <Text style={styles.profileLabel}>Name</Text>
              <Text style={styles.profileValue}>{consultation.patientName || '—'}</Text>
            </View>
            <View style={styles.profileItem}>
              <Text style={styles.profileLabel}>Age</Text>
              <Text style={styles.profileValue}>{consultation.patientAge || '—'}</Text>
            </View>
            <View style={styles.profileItem}>
              <Text style={styles.profileLabel}>Gender</Text>
              <Text style={styles.profileValue}>{consultation.patientGender || '—'}</Text>
            </View>
          </View>
          {consultation.quickHistory ? (
            <View style={styles.descBox}>
              <Text style={styles.descLabel}>Medical History Notes</Text>
              <Text style={styles.descText}>{consultation.quickHistory}</Text>
            </View>
          ) : null}
        </SectionCard>

        {consultation.followupAnswers?.length > 0 && (
          <SectionCard icon="💬" title="Follow-up Q&A">
            {consultation.followupAnswers.map((qa, i) => (
              <View key={i} style={styles.qaItem}>
                <Text style={styles.qaQuestion}>Q: {qa.question}</Text>
                <Text style={styles.qaAnswer}>A: {qa.answer}</Text>
              </View>
            ))}
          </SectionCard>
        )}

        {consultation.uploadedFiles?.length > 0 && (
          <SectionCard icon="📎" title="Attached Files">
            {consultation.uploadedFiles.map((f, i) => (
              <View key={i} style={styles.attachedFile}>
                <Text style={{ fontSize: 16 }}>📄</Text>
                <Text style={styles.attachedFileName}>{f.name}</Text>
              </View>
            ))}
          </SectionCard>
        )}

        <View style={styles.aiInsightBox}>
          <View style={styles.aiInsightHeader}>
            <View style={styles.aiInsightIcon}>
              <Text style={{ fontSize: 22 }}>🤖</Text>
            </View>
            <Text style={styles.aiInsightTitle}>AI Assistant Perspective</Text>
          </View>
          <Text style={styles.aiInsightText}>
            {generateAIInsight(consultation)}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.primaryActionBtn}
          onPress={() => navigation.navigate('SuggestedSpecialist')}
          activeOpacity={0.85}
        >
          <Text style={styles.primaryActionText}>View Suggested Specialists  →</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

function computeSpecialists(chips, text) {
  const combined = (chips.join(' ') + ' ' + text).toLowerCase();
  const suggestions = [];

  if (combined.includes('chest') || combined.includes('heart')) {
    suggestions.push({ name: 'Cardiologist', relevance: 'Highly Relevant', icon: '❤️' });
  }
  if (combined.includes('breath') || combined.includes('cough') || combined.includes('lung')) {
    suggestions.push({ name: 'Pulmonologist', relevance: 'Relevant', icon: '🫁' });
  }
  if (combined.includes('head') || combined.includes('dizz') || combined.includes('neuro')) {
    suggestions.push({ name: 'Neurologist', relevance: 'Relevant', icon: '🧠' });
  }
  if (combined.includes('stomach') || combined.includes('nausea') || combined.includes('digest')) {
    suggestions.push({ name: 'Gastroenterologist', relevance: 'Relevant', icon: '🏥' });
  }
  suggestions.push({ name: 'General Physician', relevance: 'Always Recommended', icon: '👨‍⚕️' });
  return suggestions;
}

function generateAIInsight(consultation) {
  const chips = consultation.symptomsChips;
  const hasChest = chips.includes('Chest Pain');
  const hasFever = chips.includes('Fever');
  const hasCough = chips.includes('Cough');

  if (hasChest) {
    return 'Based on your reported chest symptoms, your doctor may prioritise a cardiac evaluation including an ECG. Please mention any history of heart conditions during your visit.';
  }
  if (hasFever && hasCough) {
    return 'Your reported combination of fever and cough suggests a possible respiratory infection. Your doctor may request a chest X-ray or blood work to confirm.';
  }
  if (chips.length > 0) {
    return `Based on your reported symptoms (${chips.slice(0, 3).join(', ')}), your doctor will likely ask about the timeline and severity. Having this summary ready will help make the consultation more efficient.`;
  }
  return 'Your summary has been prepared. Share it with your doctor at the start of your appointment to make the consultation more efficient.';
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  loadingContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    padding: SPACING.marginMobile,
  },
  loadingTitle: { ...FONTS.headlineMd, color: COLORS.primary },
  loadingSubtitle: { ...FONTS.bodyMd, color: COLORS.onSurfaceVariant, textAlign: 'center' },
  errorContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    padding: SPACING.marginMobile,
  },
  errorTitle: { ...FONTS.headlineMd, color: COLORS.error },
  errorMessage: { ...FONTS.bodyMd, color: COLORS.onSurfaceVariant, textAlign: 'center' },
  retryBtn: {
    height: 48,
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.md,
    paddingHorizontal: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  retryBtnText: { ...FONTS.labelMd, color: COLORS.onPrimary },
  goBack: { ...FONTS.labelMd, color: COLORS.primary },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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
  shareHeaderBtn: { padding: 8 },
  shareHeaderText: { ...FONTS.labelMd, color: COLORS.primary },
  scroll: { padding: SPACING.marginMobile, paddingBottom: 40, gap: SPACING.gutter },
  pageHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  title: { ...FONTS.headlineLg, color: COLORS.textPrimary, flex: 1, marginBottom: 6 },
  subtitle: { ...FONTS.bodyMd, color: COLORS.onSurfaceVariant, flex: 1 },
  savedBadge: {
    backgroundColor: `${COLORS.success}20`,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
    borderWidth: 1,
    borderColor: COLORS.success,
  },
  savedBadgeText: { ...FONTS.labelSm, color: COLORS.success, fontWeight: '700' },
  sectionCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.cardPadding,
    borderWidth: 1,
    borderColor: COLORS.outlineVariant,
    gap: SPACING.stackGap,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 2,
  },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  sectionIcon: {
    width: 40,
    height: 40,
    backgroundColor: COLORS.surfaceContainerHigh,
    borderRadius: RADIUS.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionTitle: { ...FONTS.headlineSm, color: COLORS.textPrimary },
  chipsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  symptomChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: COLORS.surfaceContainerLow,
    borderRadius: RADIUS.full,
    borderWidth: 1,
    borderColor: `${COLORS.outlineVariant}60`,
  },
  symptomChipCheck: { fontSize: 12, color: COLORS.primary },
  symptomChipText: { ...FONTS.labelSm, color: COLORS.primary },
  descBox: {
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.sm,
    padding: 12,
    borderWidth: 1,
    borderColor: `${COLORS.outlineVariant}40`,
  },
  descLabel: { ...FONTS.labelSm, color: COLORS.onSurfaceVariant, marginBottom: 4 },
  descText: { ...FONTS.bodyMd, color: COLORS.onSurface },
  profileGrid: { flexDirection: 'row', gap: SPACING.stackGap },
  profileItem: { flex: 1 },
  profileLabel: { ...FONTS.labelSm, color: COLORS.onSurfaceVariant, marginBottom: 4 },
  profileValue: { ...FONTS.labelMd, color: COLORS.textPrimary },
  qaItem: {
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.sm,
    padding: 12,
    gap: 6,
    borderWidth: 1,
    borderColor: `${COLORS.outlineVariant}40`,
  },
  qaQuestion: { ...FONTS.bodySm, color: COLORS.onSurfaceVariant, fontStyle: 'italic' },
  qaAnswer: { ...FONTS.bodyMd, color: COLORS.onSurface },
  attachedFile: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.sm,
    padding: 10,
  },
  attachedFileName: { ...FONTS.labelMd, color: COLORS.onSurface },
  aiInsightBox: {
    backgroundColor: COLORS.surfaceContainerLow,
    borderRadius: RADIUS.lg,
    padding: SPACING.cardPadding,
    borderWidth: 1,
    borderColor: `${COLORS.primary}30`,
    gap: 12,
  },
  aiInsightHeader: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  aiInsightIcon: {
    width: 44,
    height: 44,
    backgroundColor: COLORS.surfaceContainer,
    borderRadius: RADIUS.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  aiInsightTitle: { ...FONTS.headlineSm, color: COLORS.primary },
  aiInsightText: { ...FONTS.bodyMd, color: COLORS.onSurfaceVariant, lineHeight: 24 },
  primaryActionBtn: {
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
    marginTop: 8,
    marginBottom: 24,
  },
  primaryActionText: { ...FONTS.headlineSm, color: COLORS.onPrimary, fontSize: 16 },
});
