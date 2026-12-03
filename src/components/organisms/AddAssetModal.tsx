import React, { useState } from 'react';
import {
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { ShieldCheck, X } from 'lucide-react-native';
import { Colors } from '../../theme/colors';
import { AssetType } from '../../types/sos';

interface AddAssetModalProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: (type: AssetType, name: string, detail: string) => void;
}

const ASSET_TYPES: { key: AssetType; label: string }[] = [
  { key: 'vehiculo', label: 'VehÃ­culo' },
  { key: 'hogar', label: 'Hogar' },
  { key: 'mascota', label: 'Mascota' },
  { key: 'bicicleta', label: 'Bicicleta' },
];

export function AddAssetModal({
  visible,
  onClose,
  onSubmit,
}: AddAssetModalProps) {
  const [type, setType] = useState<AssetType>('vehiculo');
  const [name, setName] = useState('');
  const [detail, setDetail] = useState('');

  const handleSave = () => {
    if (!name.trim() || !detail.trim()) {
      return;
    }
    onSubmit(type, name.trim(), detail.trim());
    setName('');
    setDetail('');
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <View style={styles.sheet}>
          <View style={styles.handle} />
          <View style={styles.headerRow}>
            <View>
              <Text style={styles.title}>Agregar Nuevo Activo</Text>
              <Text style={styles.subtitle}>
                Vincula un bien o mascota a tu Plan Familiar Elite
              </Text>
            </View>
            <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
              <X size={18} color={Colors.textSecondary} />
            </TouchableOpacity>
          </View>

          <Text style={styles.label}>TIPO DE ACTIVO</Text>
          <View style={styles.typeRow}>
            {ASSET_TYPES.map(item => {
              const selected = type === item.key;
              return (
                <TouchableOpacity
                  key={item.key}
                  style={[styles.typeChip, selected && styles.typeChipSelected]}
                  onPress={() => setType(item.key)}
                >
                  <Text
                    style={[
                      styles.typeChipText,
                      selected && styles.typeChipTextSelected,
                    ]}
                  >
                    {item.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={styles.label}>NOMBRE O MODELO</Text>
          <TextInput
            style={styles.input}
            placeholder="Ej. Honda Civic 2023 o Luna (Beagle)"
            placeholderTextColor={Colors.textMuted}
            value={name}
            onChangeText={setName}
          />

          <Text style={styles.label}>IDENTIFICADOR / DETALLE CLAVE</Text>
          <TextInput
            style={styles.input}
            placeholder="Ej. Placa XY987ZT â€¢ DirecciÃ³n â€¢ Edad / Chip"
            placeholderTextColor={Colors.textMuted}
            value={detail}
            onChangeText={setDetail}
          />

          <TouchableOpacity
            style={styles.submitBtn}
            onPress={handleSave}
            activeOpacity={0.85}
          >
            <ShieldCheck size={16} color={Colors.white} />
            <Text style={styles.submitText}>Guardar y Activar Cobertura</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.50)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingHorizontal: 22,
    paddingTop: 12,
    paddingBottom: 28,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#E5E7EB',
    alignSelf: 'center',
    marginBottom: 14,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  title: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  subtitle: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: Colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 10.5,
    fontWeight: '800',
    color: Colors.textSecondary,
    letterSpacing: 0.5,
    marginBottom: 6,
    marginTop: 10,
  },
  typeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  typeChip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: Colors.surfaceMuted,
  },
  typeChipSelected: {
    backgroundColor: Colors.primary,
  },
  typeChipText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.textSecondary,
  },
  typeChipTextSelected: {
    color: Colors.white,
  },
  input: {
    backgroundColor: Colors.backgroundLight,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    borderRadius: 12,
    paddingHorizontal: 13,
    paddingVertical: 10,
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  submitBtn: {
    marginTop: 18,
    backgroundColor: Colors.primary,
    borderRadius: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  submitText: {
    color: Colors.white,
    fontSize: 13.5,
    fontWeight: '800',
  },
});

