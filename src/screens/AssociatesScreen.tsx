import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { AssociateCard } from '../components/molecules/AssociateCard';
import { Colors } from '../theme/colors';
import { AssociateItem } from '../types/sos';

interface AssociatesScreenProps {
  associates: AssociateItem[];
  onViewProfile: (associate: AssociateItem) => void;
  onContactAssociate: (associate: AssociateItem) => void;
}

export function AssociatesScreen({
  associates,
  onViewProfile,
  onContactAssociate,
}: AssociatesScreenProps) {
  return (
    <View style={styles.cardWrapper}>
      <View style={styles.floatingCard}>
        <View style={styles.topBar}>
          <Text style={styles.topBarLabel}>ASOCIADOS VERIFICADOS</Text>
          <View style={styles.availRow}>
            <View style={styles.availDot} />
            <Text style={styles.availText}>
              {associates.length} disponibles
            </Text>
          </View>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.list}
        >
          {associates.map(assoc => (
            <AssociateCard
              key={assoc.id}
              associate={assoc}
              onViewProfile={() => onViewProfile(assoc)}
              onContact={() => onContactAssociate(assoc)}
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
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
    paddingHorizontal: 2,
  },
  topBarLabel: {
    fontSize: 10.5,
    fontWeight: '800',
    color: Colors.textMuted,
    letterSpacing: 0.6,
  },
  availRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  availDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.success,
  },
  availText: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.success,
  },
  list: {
    gap: 10,
    paddingBottom: 6,
  },
});
