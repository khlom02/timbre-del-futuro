import React, { useState, useContext, useEffect } from "react";
import { View, TextInput, StyleSheet, ScrollView, Alert } from "react-native";
import { MainStackParamList } from "../types/navigation";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Layout, Text, Button } from "react-native-rapi-ui";
import { AuthContext } from "../provider/AuthProvider";
import { createProfile, getProfile, updateProfile } from "../services/profileService";
import { profileSchema, ProfileFormData } from "./utils/validation";

export default function ({
  navigation,
}: NativeStackScreenProps<MainStackParamList, "MainTabs">) {
  const { session } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<ProfileFormData>({
    full_name: '',
    rut: '',
    address: '',
    phone: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    if (!session?.user.id) return;
    
    try {
      const profile = await getProfile(session.user.id);
      if (profile) {
        setFormData({
          full_name: profile.full_name,
          rut: profile.rut,
          address: profile.address,
          phone: profile.phone,
        });
        setIsEditing(true);
      }
    } catch (error: any) {
      console.error('Error cargando perfil:', error);
    }
  };

  const handleSubmit = async () => {
    setErrors({});

    const validation = profileSchema.safeParse(formData);
    
    if (!validation.success) {
      const newErrors: Record<string, string> = {};
      validation.error.errors.forEach((error) => {
        if (error.path[0]) {
          newErrors[error.path[0] as string] = error.message;
        }
      });
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    try {
      if (isEditing) {
        await updateProfile(session?.user.id!, formData);
        Alert.alert('Éxito', 'Perfil actualizado correctamente');
      } else {
        await createProfile(session?.user.id!, formData);
        Alert.alert('Éxito', 'Perfil creado correctamente');
        setIsEditing(true);
      }
    } catch (error: any) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  const formatRUT = (value: string) => {
    const clean = value.replace(/[^0-9kK]/g, '');
    if (clean.length <= 1) return clean;
    const body = clean.slice(0, -1);
    const dv = clean.slice(-1);
    const formatted = body.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return `${formatted}-${dv}`;
  };

  return (
    <Layout>
      <ScrollView style={styles.container}>
        <Text size="h3" style={styles.title}>
          {isEditing ? 'Editar Perfil' : 'Crear Perfil'}
        </Text>
        
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Nombre Completo *</Text>
          <TextInput
            style={[styles.input, errors.full_name ? styles.inputError : null]}
            placeholder="Ej: Juan Pérez González"
            value={formData.full_name}
            onChangeText={(text) => setFormData({ ...formData, full_name: text })}
          />
          {errors.full_name && <Text style={styles.errorText}>{errors.full_name}</Text>}
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>RUT *</Text>
          <TextInput
            style={[styles.input, errors.rut ? styles.inputError : null]}
            placeholder="Ej: 12.345.678-9"
            value={formData.rut}
            onChangeText={(text) => {
              const formatted = formatRUT(text);
              setFormData({ ...formData, rut: formatted });
            }}
            maxLength={12}
          />
          {errors.rut && <Text style={styles.errorText}>{errors.rut}</Text>}
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Dirección *</Text>
          <TextInput
            style={[styles.input, errors.address ? styles.inputError : null]}
            placeholder="Ej: Av. Libertador 123, Depto 45"
            value={formData.address}
            onChangeText={(text) => setFormData({ ...formData, address: text })}
            multiline
          />
          {errors.address && <Text style={styles.errorText}>{errors.address}</Text>}
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Teléfono *</Text>
          <TextInput
            style={[styles.input, errors.phone ? styles.inputError : null]}
            placeholder="Ej: +56912345678"
            value={formData.phone}
            onChangeText={(text) => setFormData({ ...formData, phone: text })}
            keyboardType="phone-pad"
          />
          {errors.phone && <Text style={styles.errorText}>{errors.phone}</Text>}
        </View>

        <Button 
          text={loading ? 'Guardando...' : isEditing ? 'Actualizar' : 'Guardar'}
          onPress={handleSubmit}
          status="primary"
          disabled={loading}
          style={styles.button}
        />
      </ScrollView>
    </Layout>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    marginBottom: 20,
    fontWeight: 'bold',
  },
  inputContainer: {
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  inputError: {
    borderColor: '#ff0000',
  },
  errorText: {
    color: '#ff0000',
    fontSize: 12,
    marginTop: 4,
  },
  button: {
    marginTop: 10,
    marginBottom: 30,
  },
});
