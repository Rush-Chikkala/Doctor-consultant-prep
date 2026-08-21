import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { supabase } from '../lib/supabase';
import { COLORS, FONTS, SPACING } from '../constants/theme';

export default function SplashScreen({ navigation }) {
  useEffect(() => {
    const timer = setTimeout(async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        navigation.replace('PatientProfile');
      } else {
        navigation.replace('Welcome');
      }
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <View style={styles.logoBox}>
          <Text style={styles.logoIcon}>🩺</Text>
        </View>
        <Text style={styles.appName}>ConsultPrep AI</Text>
        <Text style={styles.tagline}>Precision intelligence for smarter clinical outcomes.</Text>
      </View>
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loaderLabel}>PREPARING CONSOLE</Text>
      </View>
      <View style={styles.footer}>
        <Text style={styles.footerText}>🔒  Secure Clinical Interface</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.marginMobile,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: SPACING.sectionGap,
  },
  logoBox: {
    width: 96,
    height: 96,
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.outlineVariant,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.stackGap,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  logoIcon: {
    fontSize: 48,
  },
  appName: {
    ...FONTS.headlineLg,
    color: COLORS.primary,
    marginBottom: 8,
  },
  tagline: {
    ...FONTS.bodyMd,
    color: COLORS.onSurfaceVariant,
    textAlign: 'center',
    maxWidth: 260,
    opacity: 0.75,
  },
  loaderContainer: {
    alignItems: 'center',
    gap: SPACING.gutter,
  },
  loaderLabel: {
    ...FONTS.labelSm,
    color: COLORS.outline,
    letterSpacing: 2,
    marginTop: 8,
  },
  footer: {
    position: 'absolute',
    bottom: 32,
  },
  footerText: {
    ...FONTS.labelSm,
    color: COLORS.outline,
    opacity: 0.5,
  },
});
