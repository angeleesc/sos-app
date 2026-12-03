import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ArrowLeft, Bell, Plus, User, UserPlus } from 'lucide-react-native';
import { MAX_FAMILY_SLOTS, USER_INFO } from '../../data/forceSosData';
import { Colors } from '../../theme/colors';
import {
  CategoryCatalogItem,
  SubcategoryItem,
  ViewKey,
} from '../../types/sos';
import { DynamicIcon } from '../atoms/DynamicIcon';
import { SosButton } from '../atoms/SosButton';

interface HeroHeaderProps {
  activeView: ViewKey;
  activeCategory: CategoryCatalogItem | null;
  activeSubcategory: SubcategoryItem | null;
  familyCount: number;
  onPressProfile: () => void;
  onPressNotifications: () => void;
  onPressSos: () => void;
  onBackFromSubcategories: () => void;
  onBackFromAssociates: () => void;
  onOpenAddAsset: () => void;
  onOpenAddFamily: () => void;
}

export function HeroHeader({
  activeView,
  activeCategory,
  activeSubcategory,
  familyCount,
  onPressProfile,
  onPressNotifications,
  onPressSos,
  onBackFromSubcategories,
  onBackFromAssociates,
  onOpenAddAsset,
  onOpenAddFamily,
}: HeroHeaderProps) {
  if (activeView === 'inicio') {
    return (
      <View style={styles.mainHeader}>
        <TouchableOpacity
          style={styles.userRow}
          onPress={onPressProfile}
          activeOpacity={0.8}
        >
          <View style={styles.avatarCircle}>
            <User size={20} color={Colors.white} strokeWidth={2.2} />
          </View>
          <View style={styles.userMeta}>
            <Text style={styles.userName}>{USER_INFO.name}</Text>
            <Text style={styles.userPlan}>{USER_INFO.plan}</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.bellButton}
          onPress={onPressNotifications}
          activeOpacity={0.8}
          accessibilityLabel="Notificaciones"
        >
          <Bell size={20} color={Colors.white} strokeWidth={2.2} />
          <View style={styles.unreadDot} />
        </TouchableOpacity>
      </View>
    );
  }

  if (activeView === 'subcategorias' && activeCategory) {
    return (
      <View style={styles.contextContainer}>
        <View style={styles.topActionRow}>
          <TouchableOpacity
            style={styles.backPill}
            onPress={onBackFromSubcategories}
            activeOpacity={0.8}
          >
            <ArrowLeft size={16} color={Colors.white} strokeWidth={2.4} />
            <Text style={styles.backText}>Atrás</Text>
          </TouchableOpacity>
          <SosButton compact onPress={onPressSos} />
        </View>

        <View style={styles.subcatTitleRow}>
          <View style={styles.subcatIconBox}>
            <DynamicIcon
              name={activeCategory.icon}
              size={24}
              color={Colors.primary}
              strokeWidth={2.1}
            />
          </View>
          <View style={styles.flexOne}>
            <Text style={styles.contextTitleLarge}>{activeCategory.title}</Text>
            <View style={styles.subcatBadges}>
              <View style={styles.countPill}>
                <Text style={styles.countPillText}>
                  {activeCategory.subcategories.length} servicios incluidos
                </Text>
              </View>
              <Text style={styles.badge247}>24/7</Text>
            </View>
          </View>
        </View>
      </View>
    );
  }

  if (activeView === 'asociados' && activeCategory && activeSubcategory) {
    return (
      <View style={styles.contextContainer}>
        <View style={styles.topActionRow}>
          <TouchableOpacity
            style={styles.backPill}
            onPress={onBackFromAssociates}
            activeOpacity={0.8}
          >
            <ArrowLeft size={16} color={Colors.white} strokeWidth={2.4} />
            <Text style={styles.backText}>Atrás</Text>
          </TouchableOpacity>
          <SosButton compact onPress={onPressSos} />
        </View>

        <View style={styles.assocMetaBox}>
          <View style={styles.assocBadges}>
            <View style={styles.countPill}>
              <Text style={styles.catBadgeText}>{activeCategory.title}</Text>
            </View>
            <Text style={styles.etaBadgeText}>ETA: {activeSubcategory.eta}</Text>
          </View>
          <Text style={styles.assocTitle}>{activeSubcategory.name}</Text>
          <Text style={styles.assocDesc} numberOfLines={2}>
            {activeSubcategory.desc}
          </Text>
        </View>
      </View>
    );
  }

  if (activeView === 'activos') {
    return (
      <View style={styles.compactHeaderRow}>
        <View style={styles.flexOne}>
          <Text style={styles.sectionTitle}>Mis Activos</Text>
          <Text style={styles.sectionSubtitle}>
            Patrimonio y mascotas protegidos
          </Text>
        </View>
        <View style={styles.rightControls}>
          <TouchableOpacity
            style={styles.whiteActionPill}
            onPress={onOpenAddAsset}
            activeOpacity={0.85}
          >
            <Plus size={14} color={Colors.primary} strokeWidth={2.6} />
            <Text style={styles.whiteActionText}>Agregar</Text>
          </TouchableOpacity>
          <SosButton compact onPress={onPressSos} />
        </View>
      </View>
    );
  }

  if (activeView === 'familiares') {
    const activeSlots = 1 + familyCount;
    return (
      <View style={styles.compactHeaderRow}>
        <View style={styles.flexOne}>
          <Text style={styles.sectionTitle}>Grupo Familiar</Text>
          <Text style={styles.sectionSubtitle}>
            {activeSlots} de {MAX_FAMILY_SLOTS} cupos activos en {USER_INFO.plan}
          </Text>
        </View>
        <View style={styles.rightControls}>
          <TouchableOpacity
            style={styles.whiteActionPill}
            onPress={onOpenAddFamily}
            activeOpacity={0.85}
          >
            <UserPlus size={14} color={Colors.primary} strokeWidth={2.4} />
            <Text style={styles.whiteActionText}>Invitar</Text>
          </TouchableOpacity>
          <SosButton compact onPress={onPressSos} />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.compactHeaderRow}>
      <View style={styles.flexOne}>
        <Text style={styles.sectionTitle}>Mi Perfil</Text>
        <Text style={styles.sectionSubtitle}>
          Cuenta Titular • {USER_INFO.plan}
        </Text>
      </View>
      <View style={styles.rightControls}>
        <View style={styles.idPill}>
          <Text style={styles.idPillText}>{USER_INFO.memberId}</Text>
        </View>
        <SosButton compact onPress={onPressSos} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flexOne: {
    flex: 1,
  },
  mainHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 6,
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  avatarCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.translucentWhite,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.30)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  userMeta: {
    flex: 1,
  },
  userName: {
    color: Colors.white,
    fontSize: 15,
    fontWeight: '700',
  },
  userPlan: {
    color: Colors.textOnPrimaryMuted,
    fontSize: 12,
    fontWeight: '500',
    marginTop: 1,
  },
  bellButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.16)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  unreadDot: {
    position: 'absolute',
    top: 9,
    right: 9,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.white,
    borderWidth: 1.5,
    borderColor: Colors.primary,
  },
  contextContainer: {
    paddingHorizontal: 20,
    paddingTop: 6,
    paddingBottom: 10,
    gap: 10,
  },
  topActionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.16)',
  },
  backText: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: '700',
  },
  subcatTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 2,
  },
  subcatIconBox: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contextTitleLarge: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: '800',
  },
  subcatBadges: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 3,
  },
  countPill: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
    backgroundColor: Colors.translucentWhite,
  },
  countPillText: {
    color: Colors.white,
    fontSize: 11,
    fontWeight: '700',
  },
  badge247: {
    color: Colors.textOnPrimaryMuted,
    fontSize: 11,
    fontWeight: '600',
  },
  assocMetaBox: {
    paddingHorizontal: 2,
  },
  assocBadges: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  catBadgeText: {
    color: Colors.white,
    fontSize: 10,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  etaBadgeText: {
    color: Colors.white,
    fontSize: 11,
    fontWeight: '700',
  },
  assocTitle: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '800',
  },
  assocDesc: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 11.5,
    lineHeight: 16,
    marginTop: 2,
  },
  compactHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 12,
    gap: 10,
  },
  sectionTitle: {
    color: Colors.white,
    fontSize: 19,
    fontWeight: '800',
  },
  sectionSubtitle: {
    color: Colors.textOnPrimaryMuted,
    fontSize: 11.5,
    fontWeight: '500',
    marginTop: 2,
  },
  rightControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  whiteActionPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: Colors.white,
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 999,
  },
  whiteActionText: {
    color: Colors.primary,
    fontSize: 12,
    fontWeight: '800',
  },
  idPill: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    backgroundColor: Colors.translucentWhite,
  },
  idPillText: {
    color: Colors.white,
    fontSize: 10.5,
    fontWeight: '800',
  },
});
