export type MainTabKey = 'inicio' | 'activos' | 'familiares' | 'perfil';

export type ViewKey = MainTabKey | 'subcategorias' | 'asociados';

export type CategoryKey =
  | 'salud'
  | 'pareja'
  | 'mascota'
  | 'legal'
  | 'hogar'
  | 'vial'
  | 'bicicleta'
  | 'viajes';

export interface SubcategoryItem {
  name: string;
  desc: string;
  eta: string;
  icon: string;
}

export interface CategoryCatalogItem {
  key: CategoryKey;
  gridLabel: string;
  title: string;
  icon: string;
  subcategories: SubcategoryItem[];
}

export interface AssociateItem {
  id: string;
  initials: string;
  name: string;
  company: string;
  rating: string;
  reviews: number;
  distance: string;
  eta: string;
  exp: string;
  servicesCount: string;
  credential: string;
  bio: string;
  review: string;
}

export type AssetType = 'vehiculo' | 'hogar' | 'mascota' | 'bicicleta';

export interface AssetItem {
  id: string;
  type: AssetType;
  typeLabel: string;
  name: string;
  detail: string;
  coverage: string;
  icon: string;
  targetCategory: CategoryKey;
}

export interface FamilyMemberItem {
  id: string;
  initials: string;
  name: string;
  relation: string;
  phone: string;
  coverage: string;
  shareGps: boolean;
  isDarkBadge?: boolean;
}

export interface HistoryItem {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  status: string;
  stars: string;
}
