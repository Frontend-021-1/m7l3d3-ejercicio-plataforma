<script setup>
import { Icon } from '@iconify/vue';
import { ref, computed } from 'vue'
import { useStore } from 'vuex';
import { useRouter } from 'vue-router';

const router = useRouter()
const store = useStore()

const username = ref('')
const password = ref('')

const error = computed(() => store.state.auth.error)
const loading = computed(() => store.state.auth.loading)

const handleLogin = async () => {
  await store.dispatch('auth/login', { username: username.value, password: password.value })
  if (!error.value) {
    router.push({ name: 'dashboard' })
  }
}
</script>

<template>
  <main class="container-fluid text-center vh-100 d-flex flex-column justify-content-center bg-body-secondary">
    <div class="row justify-content-center">
      <div class="col-md-4 border rounded-3 p-4 shadow bg-light">
        <Icon class="text-primary" icon="lucide:smartphone-charging" width="50" height="50" />
        <h2>Welcome back</h2>
        <p>Login to manage your Acme account</p>
        <form @submit.prevent="handleLogin">
          <div class="form-floating mb-3">
            <input type="text" class="form-control" id="username" placeholder="juanin" v-model="username">
            <label for="username">Username</label>
          </div>
          <div class="form-floating mb-3">
            <input type="password" class="form-control" id="password" placeholder="123456" v-model="password">
            <label for="password">Password</label>
          </div>
          <div class="mb-3" v-if="error">
            <p class="text-danger small">{{ error }}</p>
          </div>
          <div class="d-grid">
            <button class="btn btn-primary" :disabled="loading">
              Login
              <p v-if="loading">Logging in</p>
            </button>
            <p class="muted small mt-3">Don't have an account? <RouterLink :to="{ name: 'home' }">Go back
              </RouterLink>
            </p>
          </div>
        </form>
      </div>
    </div>
  </main>
</template>

<style scoped></style>