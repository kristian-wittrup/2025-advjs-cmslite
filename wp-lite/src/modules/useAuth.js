import { ref, computed } from 'vue';
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth';
import { firebaseApp } from './firebase.js';

const auth = getAuth(firebaseApp);

const currentUser = ref(null);
const isLoggedIn = computed(() => !!currentUser.value);
const authError = ref(null);
const loading = ref(false);

onAuthStateChanged(auth, (user) => {
  currentUser.value = user;
});

const login = async (email, password) => {
  console.log('Login attempt:', email);
  loading.value = true;
  authError.value = null;
  try {
    await signInWithEmailAndPassword(auth, email, password);
  } catch (err) {
    authError.value = err.message;
  } finally {
    loading.value = false;
  }
};

const register = async (email, password) => {
  loading.value = true;
  authError.value = null;
  try {
    await createUserWithEmailAndPassword(auth, email, password);
  } catch (err) {
    authError.value = err.message;
  } finally {
    loading.value = false;
  }
};

const logout = async (routerInstance) => {
  console.log('Logout on this mail', currentUser.value?.email);
  loading.value = true;
  authError.value = null;
  try {
    await signOut(auth);
    if (routerInstance) {
      routerInstance.push('/');
    }
  } catch (err) {
    authError.value = err.message;
  } finally {
    loading.value = false;
  }
};

export function useAuth() {
  return {
    currentUser,
    isLoggedIn,
    authError,
    loading,
    login,
    register,
    logout
  };
}
