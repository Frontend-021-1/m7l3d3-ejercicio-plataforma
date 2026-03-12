<script setup>
import { Icon } from '@iconify/vue';

import { useStore } from 'vuex';
import { computed } from 'vue'

const store = useStore()

const isAuthenticated = computed(() => store.getters['auth/isAuthenticated'])

const handleLogout = () => {
  store.dispatch('auth/logout')
}
</script>

<template>
  <nav class="navbar navbar-expand-lg bg-white">
    <div class="container">
      <a class="navbar-brand" href="#">
        <div class="d-inline bg-primary p-2 rounded text-light">
          <Icon icon="lucide:bird" width="24" height="24" />
        </div>
        PostManager
      </a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav"
        aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav ms-auto">
          <li class="nav-item">
            <RouterLink class="nav-link" aria-current="page" :to="{ name: 'dashboard' }">Dashboard</RouterLink>
          </li>
          <li class="nav-item" v-if="!isAuthenticated">
            <RouterLink :to="{ name: 'login' }" class="btn btn-primary">Login</RouterLink>
          </li>
          <li class="nav-item" v-else>
            <button class="btn" @click="handleLogout">
              <Icon icon="lucide:log-out" width="20" height="20" />
            </button>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<style scoped></style>