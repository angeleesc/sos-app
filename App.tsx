import React, { useMemo, useRef, useState } from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { AddAssetModal } from './src/components/organisms/AddAssetModal';
import { AddFamilyModal } from './src/components/organisms/AddFamilyModal';
import { AssociateProfileSheet } from './src/components/organisms/AssociateProfileSheet';
import { BottomNav } from './src/components/organisms/BottomNav';
import { ContactAssociateSheet } from './src/components/organisms/ContactAssociateSheet';
import { HeroHeader } from './src/components/organisms/HeroHeader';
import { SosOverlayModal } from './src/components/organisms/SosOverlayModal';
import { ToastBanner } from './src/components/molecules/ToastBanner';
import {
  ASSET_META_MAP,
  CATEGORY_CATALOG,
  getAssociatesForSubcategory,
  INITIAL_ASSETS,
  INITIAL_FAMILY_MEMBERS,
  MAX_FAMILY_SLOTS,
} from './src/data/forceSosData';
import { ActivosScreen } from './src/screens/ActivosScreen';
import { AssociatesScreen } from './src/screens/AssociatesScreen';
import { FamiliaresScreen } from './src/screens/FamiliaresScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { PerfilScreen } from './src/screens/PerfilScreen';
import { SubcategoriesScreen } from './src/screens/SubcategoriesScreen';
import { Colors } from './src/theme/colors';
import {
  AssetItem,
  AssetType,
  AssociateItem,
  CategoryKey,
  FamilyMemberItem,
  MainTabKey,
  ViewKey,
} from './src/types/sos';

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" />
      <ForceSosApp />
    </SafeAreaProvider>
  );
}

function ForceSosApp() {
  const insets = useSafeAreaInsets();
  const [activeView, setActiveView] = useState<ViewKey>('inicio');
  const [selectedCategoryKey, setSelectedCategoryKey] =
    useState<CategoryKey | null>(null);
  const [selectedSubIndex, setSelectedSubIndex] = useState<number | null>(null);

  const [assets, setAssets] = useState<AssetItem[]>(INITIAL_ASSETS);
  const [familyMembers, setFamilyMembers] = useState<FamilyMemberItem[]>(
    INITIAL_FAMILY_MEMBERS,
  );

  const [sosVisible, setSosVisible] = useState(false);
  const [addAssetVisible, setAddAssetVisible] = useState(false);
  const [addFamilyVisible, setAddFamilyVisible] = useState(false);

  const [profileAssociate, setProfileAssociate] =
    useState<AssociateItem | null>(null);
  const [contactAssociate, setContactAssociate] =
    useState<AssociateItem | null>(null);

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const activeCategory = useMemo(
    () => (selectedCategoryKey ? CATEGORY_CATALOG[selectedCategoryKey] : null),
    [selectedCategoryKey],
  );

  const activeSubcategory = useMemo(() => {
    if (!activeCategory || selectedSubIndex === null) {
      return null;
    }
    return activeCategory.subcategories[selectedSubIndex] ?? null;
  }, [activeCategory, selectedSubIndex]);

  const associates = useMemo(() => {
    if (!selectedCategoryKey || !activeSubcategory) {
      return [];
    }
    return getAssociatesForSubcategory(
      selectedCategoryKey,
      activeSubcategory.name,
    );
  }, [selectedCategoryKey, activeSubcategory]);

  const handleSelectTab = (tab: MainTabKey) => {
    setSelectedCategoryKey(null);
    setSelectedSubIndex(null);
    setActiveView(tab);
  };

  const handleOpenCategory = (key: CategoryKey) => {
    setSelectedCategoryKey(key);
    setSelectedSubIndex(null);
    setActiveView('subcategorias');
  };

  const handleSelectSubcategory = (index: number) => {
    setSelectedSubIndex(index);
    setActiveView('asociados');
  };

  const handleAddAsset = (type: AssetType, name: string, detail: string) => {
    const meta = ASSET_META_MAP[type];
    const newAsset: AssetItem = {
      id: `act-${Date.now()}`,
      type,
      typeLabel: meta.typeLabel,
      name,
      detail,
      coverage: meta.coverage,
      icon: meta.icon,
      targetCategory: meta.targetCategory,
    };
    setAssets(prev => [newAsset, ...prev]);
    setAddAssetVisible(false);
    showToast(`Activo "${name}" protegido y agregado a tu plan`);
  };

  const handleOpenAddFamily = () => {
    if (1 + familyMembers.length >= MAX_FAMILY_SLOTS) {
      showToast(
        `Has alcanzado el máximo de ${MAX_FAMILY_SLOTS} cupos de tu Plan Familiar Elite`,
      );
      return;
    }
    setAddFamilyVisible(true);
  };

  const handleAddFamily = (name: string, relation: string, phone: string) => {
    const parts = name.split(' ').filter(Boolean);
    const initials =
      parts.length >= 2
        ? `${parts[0][0]}${parts[1][0]}`.toUpperCase()
        : name.slice(0, 2).toUpperCase();

    const newMember: FamilyMemberItem = {
      id: `fam-${Date.now()}`,
      initials,
      name,
      relation,
      phone,
      coverage: 'Cobertura Familiar + SOS',
      shareGps: true,
      isDarkBadge: false,
    };
    setFamilyMembers(prev => [...prev, newMember]);
    setAddFamilyVisible(false);
    showToast(`${name} (${relation}) agregado al Grupo Familiar`);
  };

  const handleToggleFamilyGps = (id: string) => {
    setFamilyMembers(prev =>
      prev.map(member => {
        if (member.id !== id) {
          return member;
        }
        const nextShare = !member.shareGps;
        showToast(
          `Ubicación SOS en tiempo real ${nextShare ? 'activada' : 'pausada'} para ${member.name}`,
        );
        return { ...member, shareGps: nextShare };
      }),
    );
  };

  const handleCloseSos = () => {
    setSosVisible(false);
    showToast('Alerta SOS detenida');
  };

  const handleConfirmContact = () => {
    if (!activeSubcategory || !contactAssociate) {
      return;
    }
    const assocName = contactAssociate.name;
    const subName = activeSubcategory.name;
    const eta = contactAssociate.eta;
    setContactAssociate(null);
    showToast(`Conectando con ${assocName} para ${subName} • ETA ${eta}`);
  };

  const renderContent = () => {
    switch (activeView) {
      case 'inicio':
        return (
          <HomeScreen
            onPressSos={() => setSosVisible(true)}
            onSelectCategory={handleOpenCategory}
          />
        );
      case 'subcategorias':
        return activeCategory ? (
          <SubcategoriesScreen
            category={activeCategory}
            onSelectSubcategory={handleSelectSubcategory}
          />
        ) : null;
      case 'asociados':
        return (
          <AssociatesScreen
            associates={associates}
            onViewProfile={assoc => setProfileAssociate(assoc)}
            onContactAssociate={assoc => setContactAssociate(assoc)}
          />
        );
      case 'activos':
        return (
          <ActivosScreen
            assets={assets}
            onRequestAssistance={handleOpenCategory}
          />
        );
      case 'familiares':
        return (
          <FamiliaresScreen
            members={familyMembers}
            onToggleGps={handleToggleFamilyGps}
            onCallMember={member =>
              showToast(`Llamando a ${member.name} (${member.phone})...`)
            }
          />
        );
      case 'perfil':
        return <PerfilScreen onShowToast={showToast} />;
    }
  };

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
        },
      ]}
    >
      <HeroHeader
        activeView={activeView}
        activeCategory={activeCategory}
        activeSubcategory={activeSubcategory}
        familyCount={familyMembers.length}
        onPressProfile={() => handleSelectTab('perfil')}
        onPressNotifications={() =>
          showToast('Sin alertas pendientes • Cobertura activa 100%')
        }
        onPressSos={() => setSosVisible(true)}
        onBackFromSubcategories={() => handleSelectTab('inicio')}
        onBackFromAssociates={() => setActiveView('subcategorias')}
        onOpenAddAsset={() => setAddAssetVisible(true)}
        onOpenAddFamily={handleOpenAddFamily}
      />

      <View style={styles.mainStage}>{renderContent()}</View>

      <BottomNav activeView={activeView} onSelectTab={handleSelectTab} />

      <ToastBanner message={toastMessage} />

      <SosOverlayModal visible={sosVisible} onClose={handleCloseSos} />

      <AssociateProfileSheet
        visible={Boolean(profileAssociate)}
        associate={profileAssociate}
        onClose={() => setProfileAssociate(null)}
        onContact={() => {
          const target = profileAssociate;
          setProfileAssociate(null);
          if (target) {
            setContactAssociate(target);
          }
        }}
      />

      <ContactAssociateSheet
        visible={Boolean(contactAssociate)}
        categoryTitle={activeCategory?.title ?? ''}
        subcategory={activeSubcategory}
        associate={contactAssociate}
        onClose={() => setContactAssociate(null)}
        onConfirm={handleConfirmContact}
      />

      <AddAssetModal
        visible={addAssetVisible}
        onClose={() => setAddAssetVisible(false)}
        onSubmit={handleAddAsset}
      />

      <AddFamilyModal
        visible={addFamilyVisible}
        onClose={() => setAddFamilyVisible(false)}
        onSubmit={handleAddFamily}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  mainStage: {
    flex: 1,
  },
});
