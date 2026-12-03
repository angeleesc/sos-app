import React from 'react';
import { StyleSheet, View } from 'react-native';
import { SosButton } from '../components/atoms/SosButton';
import { CategoryCell } from '../components/molecules/CategoryCell';
import { CATEGORY_CATALOG, HOME_GRID_ORDER } from '../data/forceSosData';
import { Colors } from '../theme/colors';
import { CategoryKey } from '../types/sos';

interface HomeScreenProps {
  onPressSos: () => void;
  onSelectCategory: (category: CategoryKey) => void;
}

export function HomeScreen({ onPressSos, onSelectCategory }: HomeScreenProps) {
  return (
    <View style={styles.container}>
      <View style={styles.sosStage}>
        <SosButton onPress={onPressSos} />
      </View>

      <View style={styles.cardWrapper}>
        <View style={styles.floatingCard}>
          <View style={styles.grid}>
            {HOME_GRID_ORDER.map((key, index) => {
              const cat = CATEGORY_CATALOG[key];
              return (
                <CategoryCell
                  key={cat.key}
                  label={cat.gridLabel}
                  icon={cat.icon}
                  hasRightBorder={index % 2 === 0}
                  hasBottomBorder={index < HOME_GRID_ORDER.length - 2}
                  onPress={() => onSelectCategory(cat.key)}
                />
              );
            })}
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
  },
  sosStage: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  cardWrapper: {
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  floatingCard: {
    backgroundColor: Colors.white,
    borderRadius: 28,
    padding: 14,
    shadowColor: '#780A2C',
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.28,
    shadowRadius: 22,
    elevation: 8,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
});
