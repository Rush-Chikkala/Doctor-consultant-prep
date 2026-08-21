import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Alert,
} from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { useConsultation } from '../context/ConsultationContext';
import { COLORS, FONTS, SPACING, RADIUS } from '../constants/theme';

function FileItem({ file, onRemove }) {
  const icon = file.name?.endsWith('.pdf') ? '📄' : '🖼️';
  const size = file.size ? `${(file.size / 1024 / 1024).toFixed(1)} MB` : 'Unknown size';
  return (
    <View style={styles.fileItem}>
      <View style={styles.fileIcon}>
        <Text style={{ fontSize: 22 }}>{icon}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.fileName} numberOfLines={1}>
          {file.name}
        </Text>
        <Text style={styles.fileMeta}>{size} • Attached</Text>
      </View>
      <TouchableOpacity
        style={styles.removeBtn}
        onPress={onRemove}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      >
        <Text style={{ color: COLORS.error, fontSize: 18 }}>✕</Text>
      </TouchableOpacity>
    </View>
  );
}

export default function UploadReportsScreen({ navigation }) {
  const { consultation, update } = useConsultation();
  const [files, setFiles] = useState(consultation.uploadedFiles || []);

  async function pickDocument() {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ['application/pdf', 'image/*'],
        multiple: true,
      });
      if (!result.canceled && result.assets) {
        setFiles((prev) => [...prev, ...result.assets]);
      }
    } catch (e) {
      Alert.alert('Error', 'Could not open file picker.');
    }
  }

  function removeFile(index) {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  }

  function handleContinue() {
    update({ uploadedFiles: files });
    navigation.navigate('ConsultationSummary');
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.appName}>ConsultPrep AI</Text>
        <TouchableOpacity onPress={handleContinue}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Upload Medical Records</Text>
        <Text style={styles.subtitle}>
          Attach previous lab results, prescriptions, or clinical notes. Our AI will analyse them to
          prepare your consultation briefing.
        </Text>

        <TouchableOpacity style={styles.uploadArea} onPress={pickDocument} activeOpacity={0.8}>
          <Text style={{ fontSize: 48 }}>📁</Text>
          <Text style={styles.uploadTitle}>Tap to browse files</Text>
          <Text style={styles.uploadSub}>Support for PDF, JPG, PNG (Max 10 MB each)</Text>
          <View style={styles.browseBtn}>
            <Text style={styles.browseBtnText}>Browse Files</Text>
          </View>
        </TouchableOpacity>

        <View style={styles.trustRow}>
          <View style={styles.trustItem}>
            <Text style={{ fontSize: 20 }}>🔒</Text>
            <View>
              <Text style={styles.trustTitle}>HIPAA Compliant</Text>
              <Text style={styles.trustSub}>Your data is encrypted.</Text>
            </View>
          </View>
          <View style={styles.trustItem}>
            <Text style={{ fontSize: 20 }}>✨</Text>
            <View>
              <Text style={styles.trustTitle}>Smart Analysis</Text>
              <Text style={styles.trustSub}>AI summarises key findings.</Text>
            </View>
          </View>
        </View>

        {files.length > 0 && (
          <View style={styles.filesCard}>
            <View style={styles.filesHeader}>
              <Text style={styles.filesTitle}>Attached Files</Text>
              <View style={styles.filesBadge}>
                <Text style={styles.filesBadgeText}>{files.length} Files</Text>
              </View>
            </View>
            {files.map((f, i) => (
              <FileItem key={i} file={f} onRemove={() => removeFile(i)} />
            ))}
          </View>
        )}

        {files.length === 0 && (
          <View style={styles.emptyHint}>
            <Text style={{ fontSize: 32 }}>📋</Text>
            <Text style={styles.emptyText}>
              Adding records helps our AI provide more accurate insights.
            </Text>
          </View>
        )}
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.skipFooterBtn} onPress={handleContinue}>
          <Text style={styles.skipFooterText}>Upload Later</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.continueBtn} onPress={handleContinue} activeOpacity={0.85}>
          <Text style={styles.continueBtnText}>Continue  →</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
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
  skipText: { ...FONTS.labelMd, color: COLORS.outline },
  scroll: { padding: SPACING.marginMobile, paddingBottom: 100, gap: SPACING.gutter },
  title: { ...FONTS.headlineLg, color: COLORS.onSurface },
  subtitle: { ...FONTS.bodyMd, color: COLORS.onSurfaceVariant },
  uploadArea: {
    borderWidth: 2,
    borderColor: COLORS.outlineVariant,
    borderStyle: 'dashed',
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    padding: 40,
    gap: 12,
  },
  uploadTitle: { ...FONTS.headlineSm, color: COLORS.onSurface },
  uploadSub: { ...FONTS.bodySm, color: COLORS.onSurfaceVariant },
  browseBtn: {
    marginTop: 8,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: RADIUS.md,
  },
  browseBtnText: { ...FONTS.labelMd, color: COLORS.onPrimary },
  trustRow: {
    flexDirection: 'row',
    gap: SPACING.stackGap,
  },
  trustItem: {
    flex: 1,
    flexDirection: 'row',
    gap: 12,
    backgroundColor: COLORS.surfaceContainerLow,
    borderRadius: RADIUS.md,
    padding: SPACING.cardPadding,
    borderWidth: 1,
    borderColor: COLORS.outlineVariant,
    alignItems: 'flex-start',
  },
  trustTitle: { ...FONTS.labelMd, color: COLORS.onSurface, marginBottom: 2 },
  trustSub: { ...FONTS.bodySm, color: COLORS.onSurfaceVariant },
  filesCard: {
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
  filesHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  filesTitle: { ...FONTS.headlineSm, color: COLORS.onSurface },
  filesBadge: {
    backgroundColor: COLORS.surfaceContainer,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: RADIUS.full,
  },
  filesBadgeText: { ...FONTS.labelSm, color: COLORS.primary, fontWeight: '700' },
  fileItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.sm,
    padding: 12,
    borderWidth: 1,
    borderColor: COLORS.outlineVariant,
  },
  fileIcon: {
    width: 40,
    height: 40,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fileName: { ...FONTS.labelMd, color: COLORS.onSurface, marginBottom: 2 },
  fileMeta: { ...FONTS.bodySm, color: COLORS.onSurfaceVariant },
  removeBtn: { padding: 4 },
  emptyHint: {
    alignItems: 'center',
    gap: 12,
    paddingVertical: 24,
  },
  emptyText: { ...FONTS.bodySm, color: COLORS.onSurfaceVariant, textAlign: 'center', maxWidth: 200 },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: COLORS.outlineVariant,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SPACING.marginMobile,
    gap: SPACING.gutter,
  },
  skipFooterBtn: { paddingHorizontal: 16, paddingVertical: 12 },
  skipFooterText: { ...FONTS.labelMd, color: COLORS.outline },
  continueBtn: {
    flex: 1,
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
  continueBtnText: { ...FONTS.labelMd, color: COLORS.onPrimary, fontSize: 15 },
});
