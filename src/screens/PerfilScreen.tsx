import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Crown, HeartPulse, Mail, Phone, QrCode } from 'lucide-react-native';
import { DynamicIcon } from '../components/atoms/DynamicIcon';
import { RECENT_HISTORY, USER_INFO } from '../data/forceSosData';
import { Colors } from '../theme/colors';

interface PerfilScreenProps {
  onShowToast: (message: string) => void;
}

export function PerfilScreen({ onShowToast }: PerfilScreenProps) {
  const [impactAlert, setImpactAlert] = useState(true);
  const [continuousGps, setContinuousGps] = useState(true);
  const [pushAlerts, setPushAlerts] = useState(true);

  const handleToggle = (
    setter: React.Dispatch<React.SetStateAction<boolean>>,
    current: boolean,
    label: string,
  ) => {
    const next = !current;
    setter(next);
    onShowToast(`${label}: ${next ? 'Activado' : 'Desactivado'}`);
  };

  return (
    <View style={styles.cardWrapper}>
      <View style={styles.floatingCard}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* 1) Tarjeta del Titular */}
          <View style={styles.holderCard}>
            <View style={styles.holderTop}>
              <View style={styles.holderLeft}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>{USER_INFO.initials}</Text>
                </View>
                <View style={styles.flexOne}>
                  <Text style={styles.holderName}>{USER_INFO.name}</Text>
                  <Text style={styles.holderCi}>{USER_INFO.ci}</Text>
                  <View style={styles.planPill}>
                    <Crown size={12} color={Colors.primary} />
                    <Text style={styles.planPillText}>
                      {USER_INFO.planStatus}
                    </Text>
                  </View>
                </View>
              </View>

              <TouchableOpacity
                style={styles.qrBtn}
                onPress={() =>
                  onShowToast('Credencial digital descargada en PDF')
                }
                activeOpacity={0.8}
              >
                <QrCode size={16} color={Colors.primary} />
              </TouchableOpacity>
            </View>

            <View style={styles.holderDetails}>
              <View style={styles.detailRow}>
                <View style={styles.detailLabelRow}>
                  <Phone size={13} color={Colors.textMuted} />
                  <Text style={styles.detailLabel}>Teléfono:</Text>
                </View>
                <Text style={styles.detailValue}>{USER_INFO.phone}</Text>
              </View>

              <View style={styles.detailRow}>
                <View style={styles.detailLabelRow}>
                  <Mail size={13} color={Colors.textMuted} />
                  <Text style={styles.detailLabel}>Correo:</Text>
                </View>
                <Text style={styles.detailValue}>{USER_INFO.email}</Text>
              </View>

              <View style={styles.detailRow}>
                <View style={styles.detailLabelRow}>
                  <HeartPulse size={13} color={Colors.primary} />
                  <Text style={styles.detailLabel}>Ficha Médica:</Text>
                </View>
                <Text style={styles.detailValue}>{USER_INFO.medicalNote}</Text>
              </View>
            </View>
          </View>

          {/* 2) Resumen de Cobertura */}
          <View>
            <Text style={styles.sectionLabel}>
              RESUMEN DE COBERTURA ACTIVA
            </Text>
            <View style={styles.statsGrid}>
              <View style={[styles.statCard, styles.statCardHighlight]}>
                <Text style={styles.statValuePrimary}>Ilimitadas</Text>
                <Text style={styles.statLabel}>Asistencias</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statValueDark}>12 min</Text>
                <Text style={styles.statLabel}>Tiempo Prom.</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statValueSuccess}>24/7</Text>
                <Text style={styles.statLabel}>Nacional</Text>
              </View>
            </View>
          </View>

          {/* 3) Historial Reciente */}
          <View>
            <View style={styles.historyHeader}>
              <Text style={styles.sectionLabel}>HISTORIAL RECIENTE</Text>
              <Text style={styles.historyCount}>2 completadas</Text>
            </View>

            <View style={styles.historyList}>
              {RECENT_HISTORY.map(item => (
                <View key={item.id} style={styles.historyCard}>
                  <View style={styles.historyLeft}>
                    <View style={styles.historyIconBox}>
                      <DynamicIcon
                        name={item.icon}
                        size={16}
                        color={Colors.primary}
                      />
                    </View>
                    <View style={styles.flexOne}>
                      <Text style={styles.historyTitle} numberOfLines={1}>
                        {item.title}
                      </Text>
                      <Text style={styles.historySub}>{item.subtitle}</Text>
                    </View>
                  </View>

                  <View style={styles.historyRight}>
                    <View style={styles.completedPill}>
                      <Text style={styles.completedText}>{item.status}</Text>
                    </View>
                    <Text style={styles.starsText}>{item.stars}</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>

          {/* 4) Preferencias de Seguridad & Alertas */}
          <View>
            <Text style={styles.sectionLabel}>
              PREFERENCIAS DE SEGURIDAD & ALERTAS
            </Text>
            <View style={styles.prefsBox}>
              <View style={[styles.prefRow, styles.prefDivider]}>
                <View style={styles.flexOne}>
                  <Text style={styles.prefTitle}>
                    Alerta SOS automática por impacto
                  </Text>
                  <Text style={styles.prefDesc}>
                    Detecta colisiones vehiculares y dispara aviso
                  </Text>
                </View>
                <Switch
                  value={impactAlert}
                  onValueChange={() =>
                    handleToggle(
                      setImpactAlert,
                      impactAlert,
                      'Alerta SOS automática por impacto',
                    )
                  }
                  trackColor={{ false: '#D1D5DB', true: '#F3A6BC' }}
                  thumbColor={impactAlert ? Colors.primary : '#F9FAFB'}
                />
              </View>

              <View style={[styles.prefRow, styles.prefDivider]}>
                <View style={styles.flexOne}>
                  <Text style={styles.prefTitle}>
                    Compartir GPS continuo con central
                  </Text>
                  <Text style={styles.prefDesc}>
                    Agiliza el despacho de unidades cercanas
                  </Text>
                </View>
                <Switch
                  value={continuousGps}
                  onValueChange={() =>
                    handleToggle(
                      setContinuousGps,
                      continuousGps,
                      'Compartir GPS continuo con central',
                    )
                  }
                  trackColor={{ false: '#D1D5DB', true: '#F3A6BC' }}
                  thumbColor={continuousGps ? Colors.primary : '#F9FAFB'}
                />
              </View>

              <View style={styles.prefRow}>
                <View style={styles.flexOne}>
                  <Text style={styles.prefTitle}>
                    Notificaciones WhatsApp / Push
                  </Text>
                  <Text style={styles.prefDesc}>
                    Confirmaciones de llegada y seguimiento
                  </Text>
                </View>
                <Switch
                  value={pushAlerts}
                  onValueChange={() =>
                    handleToggle(
                      setPushAlerts,
                      pushAlerts,
                      'Notificaciones WhatsApp / Push',
                    )
                  }
                  trackColor={{ false: '#D1D5DB', true: '#F3A6BC' }}
                  thumbColor={pushAlerts ? Colors.primary : '#F9FAFB'}
                />
              </View>
            </View>
          </View>
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flexOne: {
    flex: 1,
  },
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
  scrollContent: {
    gap: 14,
    paddingBottom: 8,
  },
  holderCard: {
    padding: 14,
    borderRadius: 18,
    backgroundColor: Colors.backgroundLight,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  holderTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 10,
  },
  holderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '800',
  },
  holderName: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  holderCi: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginTop: 2,
  },
  planPill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 4,
    marginTop: 5,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
    backgroundColor: Colors.primarySoft,
  },
  planPillText: {
    fontSize: 10,
    fontWeight: '800',
    color: Colors.primary,
  },
  qrBtn: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  holderDetails: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
    gap: 6,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  detailLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  detailLabel: {
    fontSize: 11.5,
    color: Colors.textSecondary,
  },
  detailValue: {
    fontSize: 11.5,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  sectionLabel: {
    fontSize: 10.5,
    fontWeight: '800',
    color: Colors.textMuted,
    letterSpacing: 0.6,
    marginBottom: 8,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 8,
  },
  statCard: {
    flex: 1,
    padding: 10,
    borderRadius: 16,
    backgroundColor: Colors.backgroundLight,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    alignItems: 'center',
  },
  statCardHighlight: {
    backgroundColor: Colors.primarySoft,
    borderColor: 'rgba(200, 29, 78, 0.15)',
  },
  statValuePrimary: {
    fontSize: 13.5,
    fontWeight: '800',
    color: Colors.primary,
  },
  statValueDark: {
    fontSize: 13.5,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  statValueSuccess: {
    fontSize: 13.5,
    fontWeight: '800',
    color: Colors.success,
  },
  statLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: Colors.textSecondary,
    marginTop: 2,
  },
  historyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  historyCount: {
    fontSize: 10.5,
    fontWeight: '700',
    color: Colors.primary,
    marginBottom: 8,
  },
  historyList: {
    gap: 8,
  },
  historyCard: {
    padding: 12,
    borderRadius: 16,
    backgroundColor: Colors.backgroundLight,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  historyLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  historyIconBox: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  historyTitle: {
    fontSize: 12,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  historySub: {
    fontSize: 10.5,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  historyRight: {
    alignItems: 'flex-end',
  },
  completedPill: {
    backgroundColor: Colors.successBg,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
  },
  completedText: {
    fontSize: 9.5,
    fontWeight: '800',
    color: Colors.success,
  },
  starsText: {
    fontSize: 10,
    color: '#F59E0B',
    marginTop: 3,
  },
  prefsBox: {
    borderRadius: 16,
    backgroundColor: Colors.backgroundLight,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    paddingHorizontal: 12,
  },
  prefRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    paddingVertical: 11,
  },
  prefDivider: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  prefTitle: {
    fontSize: 12,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  prefDesc: {
    fontSize: 10.5,
    color: Colors.textSecondary,
    marginTop: 2,
  },
});
