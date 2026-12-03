import React, { useEffect, useState } from 'react';
import {
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '../../theme/colors';

interface SosOverlayModalProps {
  visible: boolean;
  onClose: () => void;
}

export function SosOverlayModal({ visible, onClose }: SosOverlayModalProps) {
  const insets = useSafeAreaInsets();
  const [secondsLeft, setSecondsLeft] = useState(5);

  useEffect(() => {
    if (!visible) {
      setSecondsLeft(5);
      return;
    }

    if (secondsLeft <= 0) {
      return;
    }

    const timer = setTimeout(() => {
      setSecondsLeft(prev => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [visible, secondsLeft]);

  const isSent = secondsLeft <= 0;

  return (
    <Modal
      visible={visible}
      transparent={false}
      animationType="fade"
      onRequestClose={onClose}
    >
      <View
        style={[
          styles.container,
          { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 20 },
        ]}
      >
        <View style={styles.topRow}>
          <View style={styles.gpsPill}>
            <View style={styles.gpsDot} />
            <Text style={styles.gpsText}>GPS ACTIVO</Text>
          </View>
          <Text style={styles.centralText}>Central 24/7</Text>
        </View>

        <View style={styles.centerStage}>
          <View style={styles.countdownOuter}>
            <View style={styles.countdownInner}>
              <Text style={styles.timerValue}>
                {isSent ? 'OK' : secondsLeft}
              </Text>
              <Text style={styles.timerUnit}>SEGUNDOS</Text>
            </View>
          </View>

          <Text style={styles.title}>
            {isSent ? 'Â¡Alerta Enviada!' : 'Activando Alerta SOS'}
          </Text>
          <Text style={styles.desc}>
            {isSent
              ? 'Un operador de emergencia de ForceSOS te estÃ¡ llamando y tu GPS ya fue compartido.'
              : 'Enviando tu ubicaciÃ³n exacta, ficha mÃ©dica y alertando a tu red familiar.'}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.cancelButton}
          onPress={onClose}
          activeOpacity={0.88}
        >
          <Text style={styles.cancelButtonText}>
            {isSent ? 'Finalizar Emergencia' : 'Cancelar Alerta'}
          </Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
    paddingHorizontal: 26,
    justifyContent: 'space-between',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  gpsPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    backgroundColor: 'rgba(255,255,255,0.16)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  gpsDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.white,
  },
  gpsText: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  centralText: {
    color: 'rgba(255,255,255,0.82)',
    fontSize: 12,
    fontWeight: '600',
  },
  centerStage: {
    alignItems: 'center',
  },
  countdownOuter: {
    width: 144,
    height: 144,
    borderRadius: 72,
    backgroundColor: Colors.primary,
    borderWidth: 4,
    borderColor: Colors.white,
    padding: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  countdownInner: {
    width: '100%',
    height: '100%',
    borderRadius: 60,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timerValue: {
    fontSize: 44,
    fontWeight: '800',
    color: Colors.primary,
    lineHeight: 48,
  },
  timerUnit: {
    fontSize: 10,
    fontWeight: '700',
    color: 'rgba(200, 29, 78, 0.8)',
    letterSpacing: 1.5,
    marginTop: 2,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: Colors.white,
    textAlign: 'center',
  },
  desc: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.86)',
    textAlign: 'center',
    marginTop: 10,
    maxWidth: 270,
    lineHeight: 21,
  },
  cancelButton: {
    backgroundColor: Colors.white,
    borderRadius: 18,
    paddingVertical: 16,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: Colors.primary,
    fontSize: 14.5,
    fontWeight: '800',
  },
});

