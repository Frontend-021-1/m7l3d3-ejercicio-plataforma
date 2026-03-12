<script setup>
import Navbar from '@/components/Navbar.vue';

</script>

<template>
  <Navbar />
  <!-- Hero Section -->
  <header class="container-fluid bg-body-secondary d-flex align-items-center">
    <div class="container">
      <div class="row">
        <div class="col-md-6 py-5">
          <h1 class="display-1">Manage your posts <span class="text-primary">with ease</span></h1>
          <p class="lead">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Laudantium totam odio atque odit
            voluptatum ipsum temporibus amet facere ad ratione, est adipisci perspiciatis vitae repellendus non
            veritatis dolores id delectus?</p>
          <div class="d-flex gap-4">
            <button class="btn btn-primary btn-lg">Get started</button>
            <button class="btn btn-outline-secondary btn-lg">View demo</button>
          </div>
        </div>
        <div class="col-md-6 d-flex align-items-center">
          <div class="border border-white border-5 rounded">
            <img class="img-fluid rounded" src="https://picsum.photos/id/1081/1920/1080" alt="">
          </div>
        </div>
      </div>
    </div>
  </header>

  <!-- Features -->
  <section class="container-fluid">
    <div class="container py-5">
      <h2 class="display-6 text-center">Why choose PostManager</h2>
      <p class="text-center w-50 mx-auto">Lorem ipsum dolor sit amet consectetur adipisicing elit. Eveniet, mollitia
        eius iusto
        quod
        reprehenderit odio
        animi? Laudantium adipisci animi accusamus!</p>

      <div class="row">
        <div class="col-md-3"></div>
        <div class="col-md-3"></div>
        <div class="col-md-3"></div>
      </div>

    </div>

  </section>
</template>

<style scoped>
header {
  height: calc(100vh - 56px);
}

section {
  height: 100vh;
}
</style>