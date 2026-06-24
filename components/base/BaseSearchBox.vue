<script setup>
import { ref } from 'vue';

const emit = defineEmits(['search']);

const searchTerm = ref('');

const onSearch = () => {
  emit('search', searchTerm.value);
};
</script>

<template>
  <div class="search-box">
    <input
      type="text"
      v-model="searchTerm"
      placeholder="Search..."
      @keyup.enter="onSearch"
    />
    <button @click="onSearch">Search</button>
  </div>
</template>

<style scoped>
.search-box {
  display: flex;
}
.search-box input {
  border: 1px solid #ddd;
  padding: 0.5rem;
  border-right: none;
}
.search-box button {
  border: 1px solid #3498db;
  background-color: #3498db;
  color: white;
  padding: 0.5rem 1rem;
  cursor: pointer;
}
</style>
