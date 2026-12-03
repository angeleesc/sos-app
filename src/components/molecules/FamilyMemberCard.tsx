import React from 'react';
import { StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { MapPin, PhoneCall } from 'lucide-react-native';
import { Colors } from '../../theme/colors';
import { FamilyMemberItem } from '../../types/sos';
import { AvatarBadge } from '../atoms/AvatarBadge';
import { BadgePill } from '../atoms/BadgePill';

interface FamilyMemberCardProps {
  member: FamilyMemberItem;
  onCall: () => void;
  onToggleGps: () => void;
}

export function FamilyMemberCard({
  member,
  onCall,
  onToggleGps,
}: FamilyMemberCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <View style={styles.leftRow}>
          <AvatarBadge
            initials={member.initials}
            size={44}
            variant={member.isDarkBadge ? 'dark' : 'primary'}
          />
          <View style={styles.flexOne}>
            <View style={styles.nameRow}>
              <Text style={styles.name} numberOfLines={1}>
                {member.name}
              </Text>
              <BadgePill label={member.relation} tone="neutral" />
            </View>
            <Text style={styles.phone}>{member.phone}</Text>
            <Text style={styles.coverage}>{member.coverage}</Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.callBtn}
          onPress={onCall}
          activeOpacity={0.8}
        >
          <PhoneCall size={16} color={Colors.primary} />
        </TouchableOpacity>
      </View>

      <View style={styles.bottomRow}>
        <View style={styles.gpsLabelRow}>
          <MapPin size={14} color={Colors.primary} />
          <Text style={styles.gpsLabelText}>Compartir ubicación SOS</Text>
        </View>
        <Switch
          value={member.shareGps}
          onValueChange={onToggleGps}
          trackColor={{ false: '#D1D5DB', true: '#F3A6BC' }}
          thumbColor={member.shareGps ? Colors.primary : '#F9FAFB'}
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
    gap: 10,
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
    gap: 6,
  },
  name: {
    fontSize: 13.5,
    fontWeight: '800',
    color: Colors.textPrimary,
    flexShrink: 1,
  },
  phone: {
    fontSize: 11.5,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginTop: 2,
  },
  coverage: {
    fontSize: 10.5,
    fontWeight: '700',
    color: Colors.success,
    marginTop: 2,
  },
  callBtn: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomRow: {
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  gpsLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  gpsLabelText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: Colors.textSecondary,
  },
});
