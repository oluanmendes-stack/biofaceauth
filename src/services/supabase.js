import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.REACT_APP_SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.REACT_APP_SUPABASE_ANON_KEY;

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  console.error(
    'Variáveis de ambiente do Supabase não estão configuradas!'
  );
}

// Criar cliente Supabase
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

/**
 * Criar novo usuário com autenticação
 */
export const signUp = async (email, password, userData) => {
  try {
    // Registrar no Supabase Auth
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) throw error;

    const userId = data.user.id;

    // Criar registro na tabela users
    const { error: userError } = await supabase
      .from('users')
      .insert([
        {
          id: userId,
          email,
          full_name: userData.full_name || '',
          role: userData.role || 'athlete',
        },
      ]);

    if (userError) throw userError;

    // Criar registro específico (atleta ou fotógrafo)
    if (userData.role === 'athlete') {
      const { error: athleteError } = await supabase
        .from('athletes')
        .insert([
          {
            user_id: userId,
            registration_number: userData.registration_number || null,
            date_of_birth: userData.date_of_birth || null,
            phone: userData.phone || null,
            address: userData.address || null,
            city: userData.city || null,
            state: userData.state || null,
            zip_code: userData.zip_code || null,
            team_name: userData.team_name || null,
          },
        ]);

      if (athleteError) throw athleteError;
    } else if (userData.role === 'photographer') {
      const { error: photoError } = await supabase
        .from('photographers')
        .insert([
          {
            user_id: userId,
            professional_name: userData.professional_name || null,
            phone: userData.phone || null,
            address: userData.address || null,
            specialization: userData.specialization || null,
            license_number: userData.license_number || null,
          },
        ]);

      if (photoError) throw photoError;
    }

    return {
      success: true,
      user: data.user,
      message: 'Usuário registrado com sucesso!',
    };
  } catch (error) {
    console.error('Erro ao registrar:', error);
    return {
      success: false,
      error: error.message,
    };
  }
};

/**
 * Login com email e senha
 */
export const signIn = async (email, password) => {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw error;

    // Buscar dados do usuário
    const { data: userData, error: userError } = await supabase
      .from('users')
      .select('*')
      .eq('id', data.user.id)
      .single();

    if (userError) throw userError;

    return {
      success: true,
      user: userData,
      session: data.session,
      message: 'Login realizado com sucesso!',
    };
  } catch (error) {
    console.error('Erro ao fazer login:', error);
    return {
      success: false,
      error: error.message,
    };
  }
};

/**
 * Fazer logout
 */
export const signOut = async () => {
  try {
    const { error } = await supabase.auth.signOut();

    if (error) throw error;

    return {
      success: true,
      message: 'Logout realizado com sucesso!',
    };
  } catch (error) {
    console.error('Erro ao fazer logout:', error);
    return {
      success: false,
      error: error.message,
    };
  }
};

/**
 * Obter sessão atual
 */
export const getCurrentSession = async () => {
  try {
    const {
      data: { session },
      error,
    } = await supabase.auth.getSession();

    if (error) throw error;

    if (session) {
      // Buscar dados do usuário
      const { data: userData, error: userError } = await supabase
        .from('users')
        .select('*')
        .eq('id', session.user.id)
        .single();

      if (userError) throw userError;

      return {
        authenticated: true,
        user: userData,
        session,
      };
    }

    return {
      authenticated: false,
      user: null,
      session: null,
    };
  } catch (error) {
    console.error('Erro ao obter sessão:', error);
    return {
      authenticated: false,
      user: null,
      session: null,
      error: error.message,
    };
  }
};

/**
 * Registrar autenticação facial
 */
export const logFacialAuthentication = async (
  userId,
  success,
  distanceScore,
  confidenceLevel,
  ipAddress = null
) => {
  try {
    const { error } = await supabase
      .from('authentication_logs')
      .insert([
        {
          user_id: userId,
          authentication_method: 'facial_recognition',
          success,
          distance_score: distanceScore,
          confidence_level: confidenceLevel,
          ip_address: ipAddress,
          user_agent: navigator.userAgent,
        },
      ]);

    if (error) throw error;

    return { success: true };
  } catch (error) {
    console.error('Erro ao registrar autenticação:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Salvar descritor facial do usuário
 */
export const saveFaceDescriptor = async (userId, descriptor, confidenceScore) => {
  try {
    const { error } = await supabase
      .from('face_biometrics')
      .insert([
        {
          user_id: userId,
          face_descriptor: descriptor,
          confidence_score: confidenceScore,
        },
      ]);

    if (error) throw error;

    return { success: true };
  } catch (error) {
    console.error('Erro ao salvar descritor facial:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Obter descritores faciais do usuário
 */
export const getFaceDescriptors = async (userId) => {
  try {
    const { data, error } = await supabase
      .from('face_biometrics')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) throw error;

    return { success: true, descriptors: data };
  } catch (error) {
    console.error('Erro ao obter descritores faciais:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Obter dados do atleta
 */
export const getAthleteData = async (userId) => {
  try {
    const { data, error } = await supabase
      .from('athletes')
      .select('*')
      .eq('user_id', userId)
      .single();

    if (error) throw error;

    return { success: true, athlete: data };
  } catch (error) {
    console.error('Erro ao obter dados do atleta:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Obter dados do fotógrafo
 */
export const getPhotographerData = async (userId) => {
  try {
    const { data, error } = await supabase
      .from('photographers')
      .select('*')
      .eq('user_id', userId)
      .single();

    if (error) throw error;

    return { success: true, photographer: data };
  } catch (error) {
    console.error('Erro ao obter dados do fotógrafo:', error);
    return { success: false, error: error.message };
  }
};
