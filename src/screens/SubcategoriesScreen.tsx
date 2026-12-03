import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SubcategoryCard } from '../components/molecules/SubcategoryCard';
import { Colors } from '../theme/colors';
import { CategoryCatalogItem } from '../types/sos';

interface SubcategoriesScreenProps {
  category: CategoryCatalogItem;
  onSelectSubcategory: (index: number) => void;
}

export function SubcategoriesScreen({
  category,
  onSelectSubcategory,
}: SubcategoriesScreenProps) {
  return (
    <View style={styles.cardWrapper}>
      <View style={styles.floatingCard}>
        <View style={styles.topBar}>
          <Text style={styles.topBarLabel}>TODAS LAS SUBCATEGORÍAS</Text>
          <Text style={styles.topBarBadge}>Cobertura incluida</Text>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.list}
        >
          {category.subcategories.map((sub, index) => (
            <SubcategoryCard
              key={sub.name}
              item={sub}
              onPress={() => onSelectSubcategory(index)}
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
  topBarBadge: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.primary,
  },
  list: {
    gap: 10,
    paddingBottom: 6,
  },
});
