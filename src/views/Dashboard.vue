<script setup>
import { Icon } from '@iconify/vue';
import { useStore } from 'vuex';
import { useRouter } from 'vue-router';
import { computed, onMounted } from 'vue'

// Accedemos a la instancia del store creada dentro de src/store/index.js
const store = useStore()
const router = useRouter()

// Obtenemos estados de carga y error desde el store
const error = computed(() => store.state.posts.error)
const loading = computed(() => store.state.posts.loading)
// Obtenemos posts y getter con conteo de posts desde el store
const posts = computed(() => store.state.posts.posts)
const postsAmount = computed(() => store.getters['posts/postAmount'])

// Mostrar nombre de usuario
const username = computed(() => store.state.auth.username)
const isAuthenticated = computed(() => store.getters['auth/isAuthenticated'])

const handleLogout = () => {
  store.dispatch('auth/logout')
  router.push('/')
}

// Llamada a la API conviene incluirla en el ciclo de vida (hook) onMounted
onMounted(() => {
  store.dispatch('posts/fetchPosts')
})
</script>

<template>
  <div class="container-fluid" id="wrapper">
    <div class="row h-100">
      <aside class="col-md-2 h-100">
        <div class="d-flex align-items-center justify-content-between text-secondary py-3 border-bottom"
          v-if="isAuthenticated">
          <h3 class="m-0">Hola <strong>{{ username }}</strong></h3>
          <button class="btn" @click="handleLogout">
            <Icon icon="lucide:log-out" width="24" height="24" />
          </button>
        </div>
      </aside>
      <main class="col-md-10 h-100 bg-body-secondary">
        <h1>Post management</h1>
        <p class="small muted">Manage and monitor all blog posts from the centralized API</p>

        <div class="container">
          <section class="row g-3">
            <div class="col-md-6 ">
              <div class="border rounded-3 p-3 shadow bg-light">
                <h5>Total posts</h5>
                <h3>{{ postsAmount }}</h3>
              </div>
            </div>
            <div class="col-md-6 ">
              <div class="border rounded-3 p-3 shadow bg-light">
                <h5>Comments</h5>
                <h3>1284</h3>
              </div>
            </div>
            <div class="col-md-12 my-4">
              <div v-if="loading">
                <h3>Cargando posts...</h3>
              </div>
              <div v-else-if="error" class="text-danger">
                <h3>Ocurrió un error: {{ error }}</h3>
              </div>
              <template v-else>
                <h2>Recent posts</h2>
                <table class="table table-light shadow">
                  <thead>
                    <tr>
                      <th scope="col">ID</th>
                      <th scope="col">Post Content</th>
                      <th scope="col">Author</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="post in posts" :key="post.id">
                      <td>{{ post.id }}</td>
                      <td class="overflow-hidden">
                        <h6>{{ post.title }}</h6>
                        <p>{{ post.body }}</p>
                      </td>
                      <td>{{ post.userId }}</td>
                    </tr>
                  </tbody>
                </table>
              </template>
            </div>
          </section>
        </div>
      </main>
    </div>
  </div>
</template>

<style scoped>
#wrapper {
  min-height: 100vh;
}
</style>