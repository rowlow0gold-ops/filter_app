import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Alert,
  AppState,
  AppStateStatus,
  BackHandler,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useCameraPermissions } from 'expo-camera';
import * as MediaLibrary from 'expo-media-library';
import * as Sharing from 'expo-sharing';
import { StatusBar } from 'expo-status-bar';

import { BugCameraView, captureAsync, BugMode } from 'bug-camera';
import { MODES, ModeDef, ModeId } from './src/modes';
import { t } from './src/i18n';

// ---------------------------------------------------------------------------
// Bug Vision — real-time filter via custom native CameraX + OpenGL ES module.
// Works on Redmi/MIUI where vision-camera fails.
// ---------------------------------------------------------------------------

export default function App() {
  const [camPerm, requestCamPerm] = useCameraPermissions();
  const [mediaPerm, requestMediaPerm] = MediaLibrary.usePermissions();

  const [modeId, setModeId] = useState<ModeId>('bee');
  const [capturing, setCapturing] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);

  const mode = useMemo<ModeDef>(
    () => MODES.find((m) => m.id === modeId) ?? MODES[0],
    [modeId],
  );

  // Ask for camera permission. If the user denies, we close the app —
  // on next launch (or next foreground) we ask again from scratch.
  const askedRef = useRef(false);
  const askPermissions = useCallback(async () => {
    if (askedRef.current) return;
    askedRef.current = true;
    if (!mediaPerm?.granted) requestMediaPerm();
    const res = camPerm?.granted ? camPerm : await requestCamPerm();
    if (!res.granted) {
      // User said no. Close the app per spec — they'll be re-prompted next
      // time they open it.
      BackHandler.exitApp();
    }
  }, [camPerm, mediaPerm, requestCamPerm, requestMediaPerm]);

  useEffect(() => {
    askPermissions();
    const sub = AppState.addEventListener('change', (s: AppStateStatus) => {
      if (s === 'active' && !camPerm?.granted) {
        askedRef.current = false;
        askPermissions();
      }
    });
    return () => sub.remove();
  }, [askPermissions, camPerm?.granted]);

  const takePhoto = useCallback(async () => {
    if (capturing) return;
    try {
      setCapturing(true);
      const path = await captureAsync();
      if (!mediaPerm?.granted) {
        const p = await requestMediaPerm();
        if (!p.granted) {
          Alert.alert('Saved to cache', path);
          return;
        }
      }
      await MediaLibrary.saveToLibraryAsync(path);
      const share = await Sharing.isAvailableAsync();
      Alert.alert(
        t('ui.saved'),
        undefined,
        share
          ? [
              { text: t('ui.share'), onPress: () => Sharing.shareAsync(path) },
              { text: t('ui.close'), style: 'cancel' },
            ]
          : undefined,
      );
    } catch (e: any) {
      Alert.alert('Capture failed', e?.message ?? String(e));
    } finally {
      setCapturing(false);
    }
  }, [capturing, mediaPerm]);

  if (!camPerm?.granted) {
    // Either still loading or just denied (about to exit). Render nothing.
    return <View style={styles.center} />;
  }

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <BugCameraView
        style={StyleSheet.absoluteFill}
        mode={mode.id as BugMode}
      />

      <View style={styles.topBar}>
        <Text style={styles.modeTitle}>
          {mode.emoji} {t(mode.labelKey)}
        </Text>
        <Pressable
          onPress={() => setInfoOpen(true)}
          style={styles.infoButton}
          hitSlop={12}
        >
          <Text style={styles.infoButtonText}>ⓘ</Text>
        </Pressable>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.pickerContent}
        style={styles.picker}
      >
        {MODES.map((m) => (
          <Pressable
            key={m.id}
            onPress={() => setModeId(m.id)}
            style={[styles.chip, m.id === mode.id && styles.chipActive]}
          >
            <Text style={styles.chipEmoji}>{m.emoji}</Text>
            <Text style={[styles.chipText, m.id === mode.id && styles.chipTextActive]}>
              {t(m.labelKey)}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      <View style={styles.bottomBar}>
        <View style={styles.sideSlot} />
        <Pressable
          onPress={takePhoto}
          style={[styles.shutter, capturing && { opacity: 0.5 }]}
          disabled={capturing}
        >
          <View style={styles.shutterInner} />
        </Pressable>
        <View style={styles.sideSlot} />
      </View>

      <Modal visible={infoOpen} transparent animationType="fade">
        <Pressable style={styles.modalBackdrop} onPress={() => setInfoOpen(false)}>
          <Pressable style={styles.infoCard} onPress={() => {}}>
            <Text style={styles.infoEmoji}>{mode.emoji}</Text>
            <Text style={styles.infoTitle}>{t(mode.labelKey)}</Text>
            <Text style={styles.infoBody}>{t(`info.${mode.id}`)}</Text>
            <Pressable onPress={() => setInfoOpen(false)} style={styles.modalClose}>
              <Text style={styles.modalCloseText}>{t('ui.close')}</Text>
            </Pressable>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'black' },
  center: {
    flex: 1,
    backgroundColor: 'black',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  text: { color: 'white', textAlign: 'center', marginVertical: 12 },
  button: {
    backgroundColor: '#fff',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 24,
  },
  buttonText: { color: 'black', fontWeight: '600' },

  topBar: {
    position: 'absolute',
    top: 48,
    left: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  modeTitle: {
    color: 'white',
    fontSize: 22,
    fontWeight: '700',
    textShadowColor: 'rgba(0,0,0,0.6)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  infoButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoButtonText: { color: 'white', fontSize: 20, lineHeight: 22 },

  picker: {
    position: 'absolute',
    top: 100,
    left: 0,
    right: 0,
    maxHeight: 56,
  },
  pickerContent: { paddingHorizontal: 12, gap: 8, alignItems: 'center' },
  chip: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.55)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.25)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  chipActive: { backgroundColor: 'white', borderColor: 'white' },
  chipEmoji: { fontSize: 16 },
  chipText: { color: 'white', fontWeight: '600', fontSize: 13 },
  chipTextActive: { color: 'black' },

  bottomBar: {
    position: 'absolute',
    bottom: 40,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  sideSlot: { width: 72, height: 72 },
  shutter: {
    width: 82,
    height: 82,
    borderRadius: 41,
    borderWidth: 4,
    borderColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
  },
  shutterInner: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'white',
  },

  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  infoCard: {
    backgroundColor: '#111',
    borderRadius: 16,
    padding: 24,
    width: '100%',
    maxWidth: 420,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
  },
  infoEmoji: { fontSize: 48, textAlign: 'center', marginBottom: 4 },
  infoTitle: {
    color: 'white',
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 12,
  },
  infoBody: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 15,
    lineHeight: 22,
  },
  modalClose: {
    marginTop: 20,
    paddingVertical: 10,
    backgroundColor: 'white',
    borderRadius: 24,
    alignItems: 'center',
  },
  modalCloseText: { color: 'black', fontWeight: '700' },
});
