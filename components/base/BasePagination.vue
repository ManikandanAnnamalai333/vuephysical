<script setup>
import { computed } from 'vue';

const props = defineProps({
  currentPage: {
    type: Number,
    required: true,
  },
  totalPages: {
    type: Number,
    required: true,
  },
});

const emit = defineEmits(['page-change']);

const pages = computed(() => {
  const range = [];
  for (let i = 1; i <= props.totalPages; i++) {
    range.push(i);
  }
  return range;
});

const changePage = (page) => {
  if (page > 0 && page <= props.totalPages) {
    emit('page-change', page);
  }
};
</script>

<template>
  <ul class="pagination">
    <li :class="{ disabled: currentPage === 1 }">
      <a href="#" @click.prevent="changePage(currentPage - 1)">Previous</a>
    </li>
    <li
      v-for="page in pages"
      :key="page"
      :class="{ active: page === currentPage }"
    >
      <a href="#" @click.prevent="changePage(page)">{{ page }}</a>
    </li>
    <li :class="{ disabled: currentPage === totalPages }">
      <a href="#" @click.prevent="changePage(currentPage + 1)">Next</a>
    </li>
  </ul>
</template>

<style scoped>
.pagination {
  display: flex;
  list-style: none;
  padding: 0;
  margin: 1rem 0;
}
.pagination li {
  margin: 0 0.25rem;
}
.pagination li a {
  padding: 0.5rem 0.75rem;
  border: 1px solid #ddd;
  color: #3498db;
  text-decoration: none;
}
.pagination li.active a {
  background-color: #3498db;
  color: white;
  border-color: #3498db;
}
.pagination li.disabled a {
  color: #999;
  pointer-events: none;
  border-color: #ddd;
}
</style>
