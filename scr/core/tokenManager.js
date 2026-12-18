/**
 * Gerenciador de Sessão / Token
 * Centraliza operações com token e dados do usuário.
 *
 * Nota: o arquivo anterior ("tokemManager.js") continha um import quebrado
 * ('../api.js' não existe) e não era referenciado por nenhum outro módulo.
 * Esta versão é autocontida (sem imports) e mantém a mesma API exportada,
 * funcionando tanto como módulo ES quanto carregada como script clássico
 * (exposição em window.TokenManager).
 */

const STORAGE_KEYS = {
  TOKEN: 'penso_token',
  USER: 'penso_user',
};

// ====================================================================
// GETTERS / SETTERS
// ====================================================================
export function getToken() {
  return sessionStorage.getItem(STORAGE_KEYS.TOKEN);
}

export function setToken(token) {
  sessionStorage.setItem(STORAGE_KEYS.TOKEN, token);
}

export function removeToken() {
  sessionStorage.removeItem(STORAGE_KEYS.TOKEN);
}

export function getUserData() {
  try {
    const data = sessionStorage.getItem(STORAGE_KEYS.USER);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
}

export function setUserData(user) {
  sessionStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
}

export function removeUserData() {
  sessionStorage.removeItem(STORAGE_KEYS.USER);
}

// ====================================================================
// VALIDAÇÃO DO TOKEN (verifica se ainda é válido)
// ====================================================================
export function isTokenValid() {
  const token = getToken();
  if (!token) return false;

  try {
    // Decodifica o payload do JWT (parte do meio)
    const payload = JSON.parse(atob(token.split('.')[1]));
    const exp = payload.exp * 1000; // converte para ms
    return Date.now() < exp;
  } catch {
    return false;
  }
}

// ====================================================================
// VERIFICA SE USUÁRIO ESTÁ LOGADO
// ====================================================================
export function isLoggedIn() {
  return !!getToken() && !!getUserData() && isTokenValid();
}

// ====================================================================
// LIMPEZA COMPLETA DA SESSÃO
// ====================================================================
export function clearSession() {
  removeToken();
  removeUserData();
}

// ====================================================================
// EXPORTAÇÃO PADRÃO
// ====================================================================
const TokenManager = {
  getToken,
  setToken,
  removeToken,
  getUserData,
  setUserData,
  removeUserData,
  isTokenValid,
  isLoggedIn,
  clearSession,
};

export default TokenManager;

// Disponibiliza também para scripts clássicos (a página não usa módulos ES)
if (typeof window !== 'undefined') {
  window.TokenManager = TokenManager;
}
