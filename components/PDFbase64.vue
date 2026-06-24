<template>
  <div class="PDFbase64">
    <h1>PDFbase64</h1>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

onMounted(() => {
  console.log('PDFbase64 mounted');
});
</script>

<style scoped>
.PDFbase64 {
  padding: 20px;
}
</style>
