<template>
  <div class="login-view">
    <h1>Login</h1>
    <form @submit.prevent="loginUser">
      <input v-model="email" type="email" placeholder="Email" required />
      <input v-model="password" type="password" placeholder="Password" required />
      <button type="submit" :disabled="loading">Login</button>
    </form>
    <h2>Or Register</h2>
    <form @submit.prevent="registerUser">
      <input v-model="regEmail" type="email" placeholder="Email" required />
      <input v-model="regPassword" type="password" placeholder="Password" required />
      <button type="submit" :disabled="loading">Register</button>
    </form>
    <div v-if="authError" class="error">{{ authError }}</div>
    <div v-if="isLoggedIn">Logged in as: {{ currentUser?.email }}</div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useAuth } from '../modules/useAuth.js';

const { login, register, authError, loading, isLoggedIn, currentUser } = useAuth();

// SRP & SoC - smarter to have separate state and methods for login and registration
const email = ref('');
const password = ref('');
const regEmail = ref('');
const regPassword = ref('');

const loginUser = () => {
  login(email.value, password.value);
};

const registerUser = () => {
  register(regEmail.value, regPassword.value);
};
</script>

<style scoped>
.login-view { max-width: 400px; margin: 2rem auto; }
.error { color: red; margin-top: 1rem; }
</style>
