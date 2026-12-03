import React from 'react';
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { BadgeCheck, PhoneCall, ShieldCheck, X } from 'lucide-react-native';
import { Colors } from '../../theme/colors';
import { AssociateItem } from '../../types/sos';

interface AssociateProfileSheetProps {
  visible: boolean;
  associate: AssociateItem | null;
  onClose: () => void;
  onContact: () => void;
}

export function AssociateProfileSheet({
  visible,
  associate,
  onClose,
  onContact,
}: AssociateProfileSheetProps) {
  if (!associate) {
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
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{associate.initials}</Text>
              </View>
              <View style={styles.flexOne}>
                <View style={styles.nameRow}>
                  <Text style={styles.name}>{associate.name}</Text>
                  <BadgeCheck size={16} color={Colors.primary} />
                </View>
                <Text style={styles.company}>{associate.company}</Text>
                <View style={styles.ratingRow}>
                  <View style={styles.ratingPill}>
                    <Text style={styles.ratingText}>
                      â˜… {associate.rating} ({associate.reviews} reseÃ±as)
                    </Text>
                  </View>
                  <Text style={styles.distanceText}>
                    â€¢ {associate.distance}
                  </Text>
                </View>
              </View>
            </View>
            <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
              <X size={18} color={Colors.textSecondary} />
            </TouchableOpacity>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollBody}
          >
            <View style={styles.metricsGrid}>
              <View style={styles.metricCard}>
                <Text style={styles.metricLabel}>LLEGADA</Text>
                <Text style={styles.metricValue}>{associate.eta}</Text>
              </View>
              <View style={styles.metricCard}>
                <Text style={styles.metricLabel}>EXPERIENCIA</Text>
                <Text style={styles.metricValue}>{associate.exp}</Text>
              </View>
              <View style={styles.metricCard}>
                <Text style={styles.metricLabel}>SERVICIOS</Text>
                <Text style={styles.metricValue}>
                  {associate.servicesCount}
                </Text>
              </View>
            </View>

            <View style={styles.sectionCard}>
              <Text style={styles.sectionLabel}>PERFIL PROFESIONAL</Text>
              <Text style={styles.bioText}>{associate.bio}</Text>
            </View>

            <View style={styles.sectionCard}>
              <View style={styles.credRow}>
                <ShieldCheck size={16} color={Colors.primary} />
                <Text style={styles.credText}>
                  Credencial verificada: {associate.credential}
                </Text>
              </View>
            </View>

            <View style={styles.sectionCard}>
              <Text style={styles.sectionLabel}>RESEÃ‘A DESTACADA</Text>
              <Text style={styles.reviewText}>"{associate.review}"</Text>
            </View>
          </ScrollView>

          <TouchableOpacity
            style={styles.contactBtn}
            onPress={onContact}
            activeOpacity={0.85}
          >
            <PhoneCall size={16} color={Colors.white} />
            <Text style={styles.contactText}>Contactar Asociado</Text>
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
    paddingBottom: 26,
    maxHeight: '84%',
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#E5E7EB',
    alignSelf: 'center',
    marginBottom: 14,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 14,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  avatar: {
    width: 54,
    height: 54,
    borderRadius: 16,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '800',
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  name: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  company: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginTop: 2,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 5,
  },
  ratingPill: {
    backgroundColor: Colors.warningBg,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
  },
  ratingText: {
    color: '#B45309',
    fontSize: 11,
    fontWeight: '800',
  },
  distanceText: {
    color: Colors.success,
    fontSize: 11,
    fontWeight: '700',
  },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: Colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollBody: {
    gap: 10,
    paddingBottom: 14,
  },
  metricsGrid: {
    flexDirection: 'row',
    gap: 8,
  },
  metricCard: {
    flex: 1,
    backgroundColor: Colors.backgroundLight,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    padding: 10,
    alignItems: 'center',
  },
  metricLabel: {
    fontSize: 9.5,
    fontWeight: '700',
    color: Colors.textMuted,
  },
  metricValue: {
    fontSize: 12.5,
    fontWeight: '800',
    color: Colors.textPrimary,
    marginTop: 2,
  },
  sectionCard: {
    backgroundColor: Colors.backgroundLight,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    padding: 13,
  },
  sectionLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: Colors.textMuted,
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  bioText: {
    fontSize: 12.5,
    color: Colors.textPrimary,
    lineHeight: 18,
  },
  credRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  credText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  reviewText: {
    fontSize: 12.5,
    fontStyle: 'italic',
    color: Colors.textSecondary,
    lineHeight: 18,
  },
  contactBtn: {
    backgroundColor: Colors.primary,
    borderRadius: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 6,
  },
  contactText: {
    color: Colors.white,
    fontSize: 13.5,
    fontWeight: '800',
  },
});

