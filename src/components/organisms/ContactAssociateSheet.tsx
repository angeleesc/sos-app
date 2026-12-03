import React from 'react';
import {
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { MapPin, PhoneCall, X } from 'lucide-react-native';
import { USER_INFO } from '../../data/forceSosData';
import { Colors } from '../../theme/colors';
import { AssociateItem, SubcategoryItem } from '../../types/sos';

interface ContactAssociateSheetProps {
  visible: boolean;
  categoryTitle: string;
  subcategory: SubcategoryItem | null;
  associate: AssociateItem | null;
  onClose: () => void;
  onConfirm: () => void;
}

export function ContactAssociateSheet({
  visible,
  categoryTitle,
  subcategory,
  associate,
  onClose,
  onConfirm,
}: ContactAssociateSheetProps) {
  if (!subcategory || !associate) {
    return null;
  }

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <View style={styles.sheet}>
          <View style={styles.handle} />

          <View style={styles.headerRow}>
            <View style={styles.headerLeft}>
              <View style={styles.avatarBox}>
                <Text style={styles.avatarText}>{associate.initials}</Text>
              </View>
              <View style={styles.flexOne}>
                <Text style={styles.badgeText}>
                  {categoryTitle} â€¢ {subcategory.name}
                </Text>
                <Text style={styles.title}>{associate.name}</Text>
                <Text style={styles.subtitle}>
                  {associate.company} â€¢ Llegada en {associate.eta}
                </Text>
              </View>
            </View>
            <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
              <X size={18} color={Colors.textSecondary} />
            </TouchableOpacity>
          </View>

          <Text style={styles.desc}>{subcategory.desc}</Text>

          <View style={styles.gpsCard}>
            <View style={styles.gpsLeft}>
              <View style={styles.pinBox}>
                <MapPin size={16} color={Colors.primary} strokeWidth={2.2} />
              </View>
              <View style={styles.flexOne}>
                <Text style={styles.gpsLabel}>UBICACIÃ“N GPS DETECTADA</Text>
                <Text style={styles.gpsValue} numberOfLines={1}>
                  {USER_INFO.gpsLocation}
                </Text>
              </View>
            </View>
            <View style={styles.precisePill}>
              <Text style={styles.preciseText}>Preciso</Text>
            </View>
          </View>

          <View style={styles.coverageCard}>
            <Text style={styles.coverageLabel}>Cobertura asignada:</Text>
            <Text style={styles.coverageValue}>
              {USER_INFO.name} â€¢ {USER_INFO.plan}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.confirmBtn}
            onPress={onConfirm}
            activeOpacity={0.85}
          >
            <PhoneCall size={16} color={Colors.white} />
            <Text style={styles.confirmText}>
              Confirmar y Contactar Asociado
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.cancelBtn} onPress={onClose}>
            <Text style={styles.cancelText}>Cancelar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  flexOne: {
    flex: 1,
  },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.50)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingHorizontal: 22,
    paddingTop: 12,
    paddingBottom: 28,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#E5E7EB',
    alignSelf: 'center',
    marginBottom: 18,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 12,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  avatarBox: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: Colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: Colors.primary,
    fontSize: 14,
    fontWeight: '800',
  },
  badgeText: {
    color: Colors.primary,
    fontSize: 10,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  title: {
    color: Colors.textPrimary,
    fontSize: 16,
    fontWeight: '800',
    marginTop: 2,
  },
  subtitle: {
    color: Colors.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: Colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  desc: {
    color: Colors.textSecondary,
    fontSize: 12.5,
    lineHeight: 18,
    marginBottom: 14,
  },
  gpsCard: {
    backgroundColor: Colors.backgroundLight,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 10,
  },
  gpsLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  pinBox: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: Colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gpsLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: Colors.textMuted,
    letterSpacing: 0.4,
  },
  gpsValue: {
    fontSize: 12.5,
    fontWeight: '800',
    color: Colors.textPrimary,
    marginTop: 1,
  },
  precisePill: {
    backgroundColor: Colors.successBg,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
  },
  preciseText: {
    color: Colors.success,
    fontSize: 10,
    fontWeight: '700',
  },
  coverageCard: {
    backgroundColor: Colors.backgroundLight,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  coverageLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  coverageValue: {
    fontSize: 12,
    color: Colors.textPrimary,
    fontWeight: '700',
  },
  confirmBtn: {
    backgroundColor: Colors.primary,
    borderRadius: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  confirmText: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '800',
  },
  cancelBtn: {
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 4,
  },
  cancelText: {
    color: Colors.textSecondary,
    fontSize: 12.5,
    fontWeight: '700',
  },
});

