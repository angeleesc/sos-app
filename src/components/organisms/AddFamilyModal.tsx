import React, { useState } from 'react';
import {
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { UserPlus, X } from 'lucide-react-native';
import { Colors } from '../../theme/colors';

interface AddFamilyModalProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: (name: string, relation: string, phone: string) => void;
}

const RELATIONS = ['Pareja', 'Hijo / Hija', 'Madre / Padre', 'Hermano / a'];

export function AddFamilyModal({
  visible,
  onClose,
  onSubmit,
}: AddFamilyModalProps) {
  const [name, setName] = useState('');
  const [relation, setRelation] = useState('Pareja');
  const [phone, setPhone] = useState('');

  const handleSave = () => {
    if (!name.trim() || !phone.trim()) {
      return;
    }
    onSubmit(name.trim(), relation, phone.trim());
    setName('');
    setPhone('');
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
              <Text style={styles.title}>Agregar Familiar</Text>
              <Text style={styles.subtitle}>
                Asigna un cupo disponible de tu Plan Familiar Elite
              </Text>
            </View>
            <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
              <X size={18} color={Colors.textSecondary} />
            </TouchableOpacity>
          </View>

          <Text style={styles.label}>NOMBRE COMPLETO</Text>
          <TextInput
            style={styles.input}
            placeholder="Ej. SofÃ­a Mendez"
            placeholderTextColor={Colors.textMuted}
            value={name}
            onChangeText={setName}
          />

          <Text style={styles.label}>PARENTESCO</Text>
          <View style={styles.relRow}>
            {RELATIONS.map(rel => {
              const selected = relation === rel;
              return (
                <TouchableOpacity
                  key={rel}
                  style={[styles.relChip, selected && styles.relChipSelected]}
                  onPress={() => setRelation(rel)}
                >
                  <Text
                    style={[
                      styles.relChipText,
                      selected && styles.relChipTextSelected,
                    ]}
                  >
                    {rel}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={styles.label}>TELÃ‰FONO MÃ“VIL</Text>
          <TextInput
            style={styles.input}
            placeholder="+58 414-000-0000"
            placeholderTextColor={Colors.textMuted}
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
          />

          <TouchableOpacity
            style={styles.submitBtn}
            onPress={handleSave}
            activeOpacity={0.85}
          >
            <UserPlus size={16} color={Colors.white} />
            <Text style={styles.submitText}>AÃ±adir al Grupo Familiar</Text>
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
  relRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  relChip: {
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: Colors.surfaceMuted,
  },
  relChipSelected: {
    backgroundColor: Colors.primary,
  },
  relChipText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: Colors.textSecondary,
  },
  relChipTextSelected: {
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

