import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Home, ShieldCheck, UserCircle2, Users } from 'lucide-react-native';
import { Colors } from '../../theme/colors';
import { MainTabKey, ViewKey } from '../../types/sos';

interface BottomNavProps {
  activeView: ViewKey;
  onSelectTab: (tab: MainTabKey) => void;
}

const NAV_ITEMS: { key: MainTabKey; label: string }[] = [
  { key: 'inicio', label: 'Inicio' },
  { key: 'activos', label: 'Activos' },
  { key: 'familiares', label: 'Familiares' },
  { key: 'perfil', label: 'Perfil' },
];

export function BottomNav({ activeView, onSelectTab }: BottomNavProps) {
  const activeTab: MainTabKey =
    activeView === 'subcategorias' || activeView === 'asociados'
      ? 'inicio'
      : activeView;

  const renderIcon = (key: MainTabKey, isActive: boolean) => {
    const color = isActive ? Colors.primary : Colors.white;
    const size = 18;
    const strokeWidth = isActive ? 2.3 : 2.1;

    switch (key) {
      case 'inicio':
        return <Home size={size} color={color} strokeWidth={strokeWidth} />;
      case 'activos':
        return (
          <ShieldCheck size={size} color={color} strokeWidth={strokeWidth} />
        );
      case 'familiares':
        return <Users size={size} color={color} strokeWidth={strokeWidth} />;
      case 'perfil':
        return (
          <UserCircle2 size={size} color={color} strokeWidth={strokeWidth} />
        );
    }
  };

  return (
    <View style={styles.container}>
      {NAV_ITEMS.map(item => {
        const isActive = activeTab === item.key;
        return (
          <TouchableOpacity
            key={item.key}
            style={[styles.tabButton, !isActive && styles.tabInactive]}
            onPress={() => onSelectTab(item.key)}
            activeOpacity={0.8}
            accessibilityRole="tab"
            accessibilityState={{ selected: isActive }}
          >
            <View style={[styles.pill, isActive && styles.pillActive]}>
              {renderIcon(item.key, isActive)}
            </View>
            <Text style={[styles.label, isActive && styles.labelActive]}>
              {item.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 12,
    backgroundColor: Colors.primary,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
    gap: 4,
  },
  tabInactive: {
    opacity: 0.8,
  },
  pill: {
    width: 40,
    height: 32,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillActive: {
    backgroundColor: Colors.white,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.14,
    shadowRadius: 4,
    elevation: 3,
  },
  label: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.white,
  },
  labelActive: {
    fontWeight: '700',
  },
});

