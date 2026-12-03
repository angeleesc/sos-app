import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Radio } from 'lucide-react-native';
import { FamilyMemberCard } from '../components/molecules/FamilyMemberCard';
import { Colors } from '../theme/colors';
import { FamilyMemberItem } from '../types/sos';

interface FamiliaresScreenProps {
  members: FamilyMemberItem[];
  onToggleGps: (id: string) => void;
  onCallMember: (member: FamilyMemberItem) => void;
}

export function FamiliaresScreen({
  members,
  onToggleGps,
  onCallMember,
}: FamiliaresScreenProps) {
  return (
    <View style={styles.cardWrapper}>
      <View style={styles.floatingCard}>
        <View style={styles.infoBanner}>
          <View style={styles.radioBox}>
            <Radio size={16} color={Colors.white} />
          </View>
          <Text style={styles.bannerText}>
            Los contactos con{' '}
            <Text style={styles.bannerHighlight}>GPS SOS activo</Text> reciben
            tu ubicación al instante en emergencias.
          </Text>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.list}
        >
          {members.map(member => (
            <FamilyMemberCard
              key={member.id}
              member={member}
              onCall={() => onCallMember(member)}
              onToggleGps={() => onToggleGps(member.id)}
            />
          ))}
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  cardWrapper: {
    flex: 1,
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  floatingCard: {
    flex: 1,
    backgroundColor: Colors.white,
    borderRadius: 28,
    padding: 16,
    shadowColor: '#780A2C',
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.28,
    shadowRadius: 22,
    elevation: 8,
  },
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Colors.primarySoft,
    borderWidth: 1,
    borderColor: 'rgba(200, 29, 78, 0.15)',
    borderRadius: 16,
    padding: 12,
    marginBottom: 12,
  },
  radioBox: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bannerText: {
    flex: 1,
    fontSize: 11.5,
    fontWeight: '600',
    color: Colors.textPrimary,
    lineHeight: 16,
  },
  bannerHighlight: {
    fontWeight: '800',
    color: Colors.primary,
  },
  list: {
    gap: 12,
    paddingBottom: 6,
  },
});
