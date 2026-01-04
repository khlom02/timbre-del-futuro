import { supabase } from '../initSupabase';

export interface ProfileData {
  full_name: string;
  rut: string;
  address: string;
  phone: string;
}

// Crear perfil de usuario
export const createProfile = async (userId: string, profileData: ProfileData) => {
  const { data, error } = await supabase
    .from('profiles')
    .insert([
      {
        id: userId,
        email: (await supabase.auth.getUser()).data.user?.email,
        ...profileData,
      }
    ])
    .select()
    .single();

  if (error) throw error;
  return data;
};

// Obtener perfil de usuario
export const getProfile = async (userId: string) => {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();

  if (error) {
    if (error.code === 'PGRST116') {
      return null; // No existe perfil
    }
    throw error;
  }
  return data;
};

// Actualizar perfil
export const updateProfile = async (userId: string, updates: Partial<ProfileData>) => {
  const { data, error } = await supabase
    .from('profiles')
    .update(updates)
    .eq('id', userId)
    .select()
    .single();

  if (error) throw error;
  return data;
};