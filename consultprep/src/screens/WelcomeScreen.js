import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { COLORS, FONTS, SPACING, RADIUS } from '../constants/theme';

function FeatureRow({ icon, title, subtitle }) {
  return (
    <View style={styles.featureRow}>
      <View style={styles.featureIcon}>
        <Text style={{ fontSize: 20 }}>{icon}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.featureTitle}>{title}</Text>
        <Text style={styles.featureSubtitle}>{subtitle}</Text>
      </View>
    </View>
  );
}

export default function WelcomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.heroContainer}>
          <View style={styles.heroCircle}>
            <Text style={{ fontSize: 56 }}>🩺</Text>
          </View>
          <View style={styles.illustrationBadge}>
            <Text style={{ fontSize: 20 }}>✨</Text>
            <Text style={styles.illustrationText}>AI-Powered</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.headline}>Prepare for your doctor visit with AI</Text>
          <Text style={styles.description}>
            ConsultPrep AI helps you organize your symptoms, medical history, and questions so you
            can make the most of every appointment.
          </Text>

          <View style={styles.featuresContainer}>
            <FeatureRow
              icon="✅"
              title="Structured Summaries"
              subtitle="AI-generated visit briefs for your clinician."
            />
            <FeatureRow
              icon="💬"
              title="Smart Prep"
              subtitle="Predicts questions your doctor might ask you."
            />
          </View>

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => navigation.navigate('Auth', { mode: 'signup' })}
            activeOpacity={0.85}
          >
            <Text style={styles.primaryButtonText}>Get Started</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => navigation.navigate('Auth', { mode: 'login' })}
            activeOpacity={0.85}
          >
            <Text style={styles.secondaryButtonText}>Sign In</Text>
          </TouchableOpacity>

          <Text style={styles.legal}>
            By continuing, you agree to our Terms of Service and Privacy Policy. Your data is
            encrypted and HIPAA-compliant.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scroll: {
    padding: SPACING.marginMobile,
    paddingBottom: 32,
  },
  heroContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.sectionGap,
    paddingTop: SPACING.sectionGap,
    position: 'relative',
  },
  heroCircle: {
    width: 100,
    height: 100,
    backgroundColor: COLORS.primary,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 8,
  },
  illustrationBadge: {
    position: 'absolute',
    bottom: -8,
    right: 80,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.full,
    paddingHorizontal: 12,
    paddingVertical: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderWidth: 1,
    borderColor: COLORS.outlineVariant,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  illustrationText: {
    ...FONTS.labelSm,
    color: COLORS.primary,
  },
  card: {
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
  headline: {
    ...FONTS.headlineLg,
    color: COLORS.primary,
    textAlign: 'center',
    marginBottom: 12,
  },
  description: {
    ...FONTS.bodyMd,
    color: COLORS.onSurfaceVariant,
    textAlign: 'center',
    marginBottom: SPACING.sectionGap,
  },
  featuresContainer: {
    gap: 12,
    marginBottom: SPACING.sectionGap,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    backgroundColor: COLORS.surfaceContainerLowest,
    borderRadius: RADIUS.md,
    padding: 12,
    borderWidth: 1,
    borderColor: COLORS.outlineVariant,
  },
  featureIcon: {
    width: 36,
    height: 36,
    backgroundColor: COLORS.surfaceContainerLow,
    borderRadius: RADIUS.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureTitle: {
    ...FONTS.labelMd,
    color: COLORS.onSurface,
    marginBottom: 2,
  },
  featureSubtitle: {
    ...FONTS.bodySm,
    color: COLORS.onSurfaceVariant,
  },
  primaryButton: {
    height: 48,
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  primaryButtonText: {
    ...FONTS.labelMd,
    color: COLORS.onPrimary,
    fontSize: 15,
  },
  secondaryButton: {
    height: 48,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.gutter,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
  },
  secondaryButtonText: {
    ...FONTS.labelMd,
    color: COLORS.primary,
    fontSize: 15,
  },
  legal: {
    ...FONTS.labelSm,
    color: COLORS.outline,
    textAlign: 'center',
    lineHeight: 18,
  },
});
