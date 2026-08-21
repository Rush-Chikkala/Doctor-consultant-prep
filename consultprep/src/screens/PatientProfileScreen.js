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

const GENDERS = ['Male', 'Female', 'Other'];

function StepIndicator({ current }) {
  const steps = ['Profile', 'Symptoms', 'Questions', 'Upload', 'Summary'];
  return (
    <View style={si.container}>
      {steps.map((s, i) => (
        <React.Fragment key={s}>
          <View style={[si.dot, i < current ? si.done : i === current ? si.active : si.inactive]}>
            {i < current ? (
              <Text style={si.checkmark}>✓</Text>
            ) : (
              <Text style={[si.num, i === current ? si.numActive : si.numInactive]}>{i + 1}</Text>
            )}
          </View>
          {i < steps.length - 1 && (
            <View style={[si.line, i < current ? si.lineDone : si.lineInactive]} />
          )}
        </React.Fragment>
      ))}
    </View>
  );
}

const si = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', marginBottom: SPACING.sectionGap },
  dot: { width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  done: { backgroundColor: COLORS.secondary },
  active: { backgroundColor: COLORS.primary },
  inactive: { backgroundColor: COLORS.outlineVariant },
  checkmark: { color: '#fff', fontSize: 14, fontWeight: '700' },
  num: { fontSize: 12, fontWeight: '600' },
  numActive: { color: '#fff' },
  numInactive: { color: COLORS.onSurface },
  line: { flex: 1, height: 2 },
  lineDone: { backgroundColor: COLORS.secondary },
  lineInactive: { backgroundColor: COLORS.outlineVariant },
});

export default function PatientProfileScreen({ navigation }) {
  const { consultation, update } = useConsultation();
  const [name, setName] = useState(consultation.patientName);
  const [age, setAge] = useState(consultation.patientAge);
  const [gender, setGender] = useState(consultation.patientGender);
  const [history, setHistory] = useState(consultation.quickHistory);

  function handleNext() {
    if (!name.trim()) {
      Alert.alert('Required', 'Please enter your full name.');
      return;
    }
    update({ patientName: name.trim(), patientAge: age, patientGender: gender, quickHistory: history.trim() });
    navigation.navigate('SymptomsEntry');
  }

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.topBar}>
          <Text style={styles.appName}>ConsultPrep AI</Text>
        </View>
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          <StepIndicator current={0} />
          <Text style={styles.title}>Patient Profile</Text>
          <Text style={styles.subtitle}>
            Provide basic information to help the AI understand your context before the consultation.
          </Text>

          <View style={styles.card}>
            <View style={styles.field}>
              <Text style={styles.label}>Full Name *</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your full name"
                placeholderTextColor={COLORS.outline}
                value={name}
                onChangeText={setName}
              />
            </View>

            <View style={styles.row}>
              <View style={[styles.field, { flex: 1 }]}>
                <Text style={styles.label}>Age</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Years"
                  placeholderTextColor={COLORS.outline}
                  value={age}
                  onChangeText={setAge}
                  keyboardType="number-pad"
                />
              </View>
              <View style={[styles.field, { flex: 2 }]}>
                <Text style={styles.label}>Gender</Text>
                <View style={styles.chipRow}>
                  {GENDERS.map((g) => (
                    <TouchableOpacity
                      key={g}
                      style={[styles.chip, gender === g && styles.chipActive]}
                      onPress={() => setGender(g)}
                      activeOpacity={0.8}
                    >
                      <Text style={[styles.chipText, gender === g && styles.chipTextActive]}>{g}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Quick History (Optional)</Text>
              <TextInput
                style={[styles.input, styles.textarea]}
                placeholder="Any pre-existing conditions or recent surgeries?"
                placeholderTextColor={COLORS.outline}
                value={history}
                onChangeText={setHistory}
                multiline
                numberOfLines={3}
                textAlignVertical="top"
              />
            </View>
          </View>

          <View style={styles.tipCard}>
            <Text style={styles.tipTitle}>🔒  Your Privacy</Text>
            <Text style={styles.tipText}>
              Your data is encrypted. We only use this to personalise your consultation notes.
            </Text>
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <TouchableOpacity style={styles.nextBtn} onPress={handleNext} activeOpacity={0.85}>
            <Text style={styles.nextBtnText}>Next  →</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  topBar: {
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.outlineVariant,
    paddingHorizontal: SPACING.marginMobile,
    paddingVertical: 12,
  },
  appName: { ...FONTS.headlineMd, color: COLORS.primary },
  scroll: { padding: SPACING.marginMobile, paddingBottom: 100 },
  title: { ...FONTS.headlineLg, color: COLORS.textPrimary, marginBottom: 8 },
  subtitle: { ...FONTS.bodyMd, color: COLORS.onSurfaceVariant, marginBottom: SPACING.sectionGap },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.cardPadding,
    borderWidth: 1,
    borderColor: COLORS.outlineVariant,
    gap: SPACING.stackGap,
    marginBottom: SPACING.gutter,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 2,
  },
  field: { gap: 8 },
  label: { ...FONTS.labelMd, color: COLORS.onSurface },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: COLORS.outlineVariant,
    borderRadius: RADIUS.md,
    paddingHorizontal: 16,
    ...FONTS.bodyMd,
    color: COLORS.onSurface,
    backgroundColor: COLORS.surface,
  },
  textarea: { height: 80, paddingTop: 12, textAlignVertical: 'top' },
  row: { flexDirection: 'row', gap: SPACING.stackGap },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.outlineVariant,
    backgroundColor: COLORS.surface,
  },
  chipActive: { backgroundColor: COLORS.surfaceContainer, borderColor: COLORS.primary },
  chipText: { ...FONTS.labelMd, color: COLORS.onSurfaceVariant },
  chipTextActive: { color: COLORS.primary },
  tipCard: {
    backgroundColor: COLORS.surfaceContainerLow,
    borderRadius: RADIUS.md,
    padding: SPACING.cardPadding,
    borderWidth: 1,
    borderColor: COLORS.outlineVariant,
    gap: 6,
  },
  tipTitle: { ...FONTS.headlineSm, color: COLORS.primary, fontSize: 16 },
  tipText: { ...FONTS.bodySm, color: COLORS.onSurfaceVariant },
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
  nextBtn: {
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
  nextBtnText: { ...FONTS.labelMd, color: COLORS.onPrimary, fontSize: 15 },
});
