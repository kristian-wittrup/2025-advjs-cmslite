<template>
  <button v-if="isLoggedIn" @click="handleLogout" class="auth-btn">Logout</button>
  <router-link v-else to="/login" class="auth-btn">Login</router-link>
</template>

<script setup>
import { useAuth } from '../modules/useAuth.js';
import { useRouter } from 'vue-router';
const { isLoggedIn, logout } = useAuth();
const router = useRouter();

function handleLogout() {
  logout(router);
}
</script>

<style scoped>
.auth-btn {
  margin: 0 1rem;
  padding: 0.5rem 1rem;
  background: #333;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  text-decoration: none;
}
</style>
