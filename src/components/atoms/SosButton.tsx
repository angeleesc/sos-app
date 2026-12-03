import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Easing,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Colors } from '../../theme/colors';

interface SosButtonProps {
  onPress: () => void;
  compact?: boolean;
}

export function SosButton({ onPress, compact = false }: SosButtonProps) {
  const pulseAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (compact) {
      return;
    }

    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 2400,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 0,
          duration: 0,
          useNativeDriver: true,
        }),
      ]),
    );
    animation.start();

    return () => animation.stop();
  }, [compact, pulseAnim]);

  if (compact) {
    return (
      <TouchableOpacity
        style={styles.compactOuter}
        onPress={onPress}
        activeOpacity={0.85}
        accessibilityRole="button"
        accessibilityLabel="Botón rápido SOS"
      >
        <View style={styles.compactInner}>
          <Text style={styles.compactText}>SOS</Text>
        </View>
      </TouchableOpacity>
    );
  }

  const pulseScale = pulseAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.22],
  });

  const pulseOpacity = pulseAnim.interpolate({
    inputRange: [0, 0.7, 1],
    outputRange: [0.55, 0.2, 0],
  });

  return (
    <View style={styles.wrapper}>
      <Animated.View
        pointerEvents="none"
        style={[
          styles.pulseRing,
          {
            transform: [{ scale: pulseScale }],
            opacity: pulseOpacity,
          },
        ]}
      />
      <TouchableOpacity
        style={styles.outerRing}
        onPress={onPress}
        activeOpacity={0.85}
        accessibilityRole="button"
        accessibilityLabel="Botón de pánico SOS"
      >
        <View style={styles.innerCircle}>
          <Text style={styles.sosText}>SOS</Text>
          <Text style={styles.emergencyText}>EMERGENCIA</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}

const SIZE = 148;

const styles = StyleSheet.create({
  wrapper: {
    width: SIZE,
    height: SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pulseRing: {
    position: 'absolute',
    width: SIZE,
    height: SIZE,
    borderRadius: SIZE / 2,
    borderWidth: 2,
    borderColor: Colors.white,
  },
  outerRing: {
    width: SIZE,
    height: SIZE,
    borderRadius: SIZE / 2,
    backgroundColor: Colors.primary,
    borderWidth: 4,
    borderColor: Colors.white,
    padding: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerCircle: {
    width: '100%',
    height: '100%',
    borderRadius: SIZE / 2,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sosText: {
    fontSize: 35,
    fontWeight: '800',
    color: Colors.primary,
    letterSpacing: 1.5,
    lineHeight: 38,
  },
  emergencyText: {
    fontSize: 9,
    fontWeight: '700',
    color: 'rgba(200, 29, 78, 0.82)',
    letterSpacing: 1.6,
    marginTop: 2,
  },
  compactOuter: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.primary,
    borderWidth: 3,
    borderColor: Colors.white,
    padding: 2.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  compactInner: {
    width: '100%',
    height: '100%',
    borderRadius: 18,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  compactText: {
    color: Colors.primary,
    fontSize: 10.5,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
});
