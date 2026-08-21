import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useConsultation } from '../context/ConsultationContext';
import { COLORS, FONTS, SPACING, RADIUS } from '../constants/theme';

function buildQuestions(symptomsText, symptomsChips) {
  const all = (symptomsText + ' ' + symptomsChips.join(' ')).toLowerCase();
  const questions = [];

  questions.push({
    id: 'duration',
    text: 'How long have you been experiencing these symptoms?',
    type: 'radio',
    options: ['Less than 24 hours', '1–3 days', '4–7 days', 'More than a week'],
  });

  if (all.includes('pain') || all.includes('ache') || all.includes('headache')) {
    questions.push({
      id: 'severity',
      text: 'On a scale of 1–10, how would you rate the severity of your pain or discomfort?',
      type: 'radio',
      options: ['1–3 (Mild)', '4–6 (Moderate)', '7–9 (Severe)', '10 (Unbearable)'],
    });
  }

  if (all.includes('chest') || all.includes('breath')) {
    questions.push({
      id: 'chest_radiation',
      text: 'Has the chest discomfort radiated to your arm, jaw, or back?',
      type: 'radio',
      options: ['Yes, it has', 'No, it has not', 'Not sure'],
    });
  }

  if (all.includes('fever') || all.includes('temperature')) {
    questions.push({
      id: 'fever_temp',
      text: 'Have you measured your temperature? If so, what was the reading?',
      type: 'text',
      placeholder: 'e.g., 101°F / 38.3°C, or "No, I haven\'t measured"',
    });
  }

  questions.push({
    id: 'triggers',
    text: 'Have you noticed anything that makes your symptoms better or worse?',
    type: 'text',
    placeholder: 'e.g., Worse after meals, better when lying down...',
  });

  questions.push({
    id: 'past_episode',
    text: 'Have you experienced similar symptoms before?',
    type: 'radio',
    options: ['Yes, previously diagnosed', 'Yes, but never diagnosed', 'No, first time'],
  });

  return questions.slice(0, 5);
}

export default function AIFollowUpScreen({ navigation }) {
  const { consultation, update } = useConsultation();
  const questions = useMemo(
    () => buildQuestions(consultation.symptomsText, consultation.symptomsChips),
    [consultation.symptomsText, consultation.symptomsChips]
  );

  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState({});

  const q = questions[currentQ];
  const progress = ((currentQ + 1) / questions.length) * 100;

  function answerQ(value) {
    setAnswers((prev) => ({ ...prev, [q.id]: value }));
  }

  function handleNext() {
    if (currentQ < questions.length - 1) {
      setCurrentQ((i) => i + 1);
    } else {
      const formatted = questions.map((question) => ({
        question: question.text,
        answer: answers[question.id] || 'Skipped',
      }));
      update({ followupAnswers: formatted });
      navigation.navigate('UploadReports');
    }
  }

  function handleSkip() {
    if (currentQ < questions.length - 1) {
      setCurrentQ((i) => i + 1);
    } else {
      const formatted = questions.map((question) => ({
        question: question.text,
        answer: answers[question.id] || 'Skipped',
      }));
      update({ followupAnswers: formatted });
      navigation.navigate('UploadReports');
    }
  }

  const currentAnswer = answers[q?.id] || '';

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
          <View style={styles.progressSection}>
            <View style={styles.progressLabels}>
              <Text style={styles.progressLabel}>
                Question {currentQ + 1} of {questions.length}
              </Text>
              <Text style={styles.progressPct}>{Math.round(progress)}% Complete</Text>
            </View>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${progress}%` }]} />
            </View>
            <View style={styles.dots}>
              {questions.map((_, i) => (
                <View
                  key={i}
                  style={[
                    styles.dot,
                    i < currentQ ? styles.dotDone : i === currentQ ? styles.dotActive : styles.dotInactive,
                  ]}
                />
              ))}
            </View>
          </View>

          <View style={styles.questionCard}>
            <View style={styles.aiIcon}>
              <Text style={{ fontSize: 18 }}>🤖</Text>
            </View>
            <Text style={styles.questionText}>{q?.text}</Text>
          </View>

          {q?.type === 'radio' && (
            <View style={styles.optionsContainer}>
              {q.options.map((opt) => (
                <TouchableOpacity
                  key={opt}
                  style={[styles.optionRow, currentAnswer === opt && styles.optionRowActive]}
                  onPress={() => answerQ(opt)}
                  activeOpacity={0.8}
                >
                  <View style={[styles.radioCircle, currentAnswer === opt && styles.radioCircleActive]} />
                  <Text style={[styles.optionText, currentAnswer === opt && styles.optionTextActive]}>
                    {opt}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          )}

          {q?.type === 'text' && (
            <TextInput
              style={styles.textInput}
              placeholder={q.placeholder}
              placeholderTextColor={COLORS.outline}
              value={currentAnswer}
              onChangeText={(v) => answerQ(v)}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
          )}

          <View style={styles.actions}>
            <TouchableOpacity style={styles.nextBtn} onPress={handleNext} activeOpacity={0.85}>
              <Text style={styles.nextBtnText}>
                {currentQ < questions.length - 1 ? 'Next Question  ›' : 'Continue  →'}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.skipBtn} onPress={handleSkip}>
              <Text style={styles.skipBtnText}>Skip for now</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.disclaimerBox}>
            <Text style={styles.disclaimerText}>
              ℹ️  Your answers help our AI generate a more accurate summary for your physician. All
              data is encrypted.
            </Text>
          </View>
        </ScrollView>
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
  scroll: { padding: SPACING.marginMobile, paddingBottom: 40, gap: SPACING.gutter },
  progressSection: { gap: 12 },
  progressLabels: { flexDirection: 'row', justifyContent: 'space-between' },
  progressLabel: { ...FONTS.labelMd, color: COLORS.onSurfaceVariant },
  progressPct: { ...FONTS.labelMd, color: COLORS.primary, fontWeight: '700' },
  progressBar: {
    height: 8,
    backgroundColor: COLORS.surfaceContainer,
    borderRadius: RADIUS.full,
    overflow: 'hidden',
  },
  progressFill: { height: '100%', backgroundColor: COLORS.primary, borderRadius: RADIUS.full },
  dots: { flexDirection: 'row', gap: 8 },
  dot: { width: 12, height: 12, borderRadius: 6 },
  dotDone: { backgroundColor: COLORS.secondaryDark },
  dotActive: { backgroundColor: COLORS.primary },
  dotInactive: { backgroundColor: COLORS.outlineVariant },
  questionCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.cardPadding,
    borderWidth: 1,
    borderColor: COLORS.outlineVariant,
    flexDirection: 'row',
    gap: 12,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 2,
  },
  aiIcon: {
    width: 36,
    height: 36,
    backgroundColor: COLORS.surfaceContainer,
    borderRadius: RADIUS.sm,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  questionText: { ...FONTS.bodyLg, color: COLORS.textPrimary, flex: 1 },
  optionsContainer: { gap: SPACING.stackGap },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.outlineVariant,
    borderRadius: RADIUS.lg,
    padding: SPACING.cardPadding,
  },
  optionRowActive: { borderColor: COLORS.primary, backgroundColor: COLORS.surfaceContainerLow },
  radioCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: COLORS.outlineVariant,
  },
  radioCircleActive: { borderColor: COLORS.primary, borderWidth: 6 },
  optionText: { ...FONTS.bodyMd, color: COLORS.onSurface },
  optionTextActive: { color: COLORS.primary },
  textInput: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.outlineVariant,
    borderRadius: RADIUS.lg,
    padding: SPACING.cardPadding,
    ...FONTS.bodyMd,
    color: COLORS.onSurface,
    minHeight: 100,
    textAlignVertical: 'top',
  },
  actions: { gap: SPACING.stackGap },
  nextBtn: {
    height: 50,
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
  nextBtnText: { ...FONTS.labelMd, color: COLORS.onPrimary, fontSize: 15 },
  skipBtn: { alignItems: 'center', paddingVertical: 8 },
  skipBtnText: { ...FONTS.labelMd, color: COLORS.outline },
  disclaimerBox: {
    backgroundColor: COLORS.surfaceContainerLowest,
    borderRadius: RADIUS.md,
    padding: SPACING.cardPadding,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: COLORS.outlineVariant,
  },
  disclaimerText: { ...FONTS.bodySm, color: COLORS.onSurfaceVariant, lineHeight: 20 },
});
