<template>
  <div class="SuccessPage">
    <h1>SuccessPage</h1>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

onMounted(() => {
  console.log('SuccessPage mounted');
});
</script>

<style scoped>
.SuccessPage {
  padding: 20px;
}
</style>
