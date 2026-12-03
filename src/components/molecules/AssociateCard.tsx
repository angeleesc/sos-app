import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { BadgeCheck, PhoneCall, UserCheck } from 'lucide-react-native';
import { Colors } from '../../theme/colors';
import { AssociateItem } from '../../types/sos';
import { AvatarBadge } from '../atoms/AvatarBadge';
import { BadgePill } from '../atoms/BadgePill';
import { PrimaryButton } from '../atoms/PrimaryButton';

interface AssociateCardProps {
  associate: AssociateItem;
  onViewProfile: () => void;
  onContact: () => void;
}

export function AssociateCard({
  associate,
  onViewProfile,
  onContact,
}: AssociateCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <View style={styles.leftRow}>
          <AvatarBadge initials={associate.initials} size={44} />
          <View style={styles.flexOne}>
            <View style={styles.nameRow}>
              <Text style={styles.name} numberOfLines={1}>
                {associate.name}
              </Text>
              <BadgeCheck size={14} color={Colors.primary} />
            </View>
            <Text style={styles.company} numberOfLines={1}>
              {associate.company}
            </Text>
            <View style={styles.metaRow}>
              <Text style={styles.ratingText}>
                ★ {associate.rating} ({associate.reviews})
              </Text>
              <Text style={styles.dotSep}>•</Text>
              <Text style={styles.distanceText}>
                {associate.distance} • {associate.eta}
              </Text>
            </View>
          </View>
        </View>
        <BadgePill label="Activo" tone="success" />
      </View>

      <View style={styles.actionsRow}>
        <PrimaryButton
          label="Ver Perfil"
          variant="secondary"
          icon={<UserCheck size={14} color={Colors.primary} />}
          onPress={onViewProfile}
          style={styles.actionBtn}
        />
        <PrimaryButton
          label="Contactar"
          variant="primary"
          icon={<PhoneCall size={14} color={Colors.white} />}
          onPress={onContact}
          style={styles.actionBtn}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flexOne: {
    flex: 1,
  },
  card: {
    padding: 14,
    borderRadius: 18,
    backgroundColor: Colors.backgroundLight,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    gap: 12,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
  },
  leftRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  name: {
    fontSize: 13.5,
    fontWeight: '800',
    color: Colors.textPrimary,
    flexShrink: 1,
  },
  company: {
    fontSize: 11.5,
    fontWeight: '500',
    color: Colors.textSecondary,
    marginTop: 1,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 4,
  },
  ratingText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: Colors.warning,
  },
  dotSep: {
    fontSize: 10.5,
    color: Colors.textMuted,
  },
  distanceText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: Colors.success,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  actionBtn: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: 12,
  },
});
