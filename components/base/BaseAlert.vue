<script setup>
defineProps({
  type: {
    type: String,
    default: 'info', // info, success, warning, error
  },
  show: {
    type: Boolean,
    default: true,
  },
});
</script>

<template>
  <div v-if="show" :class="['alert', `alert-${type}`]">
    <slot />
  </div>
</template>

<style scoped>
.alert {
  padding: 1rem;
  margin-bottom: 1rem;
  border: 1px solid transparent;
  border-radius: 0.25rem;
}
.alert-info {
  color: #0c5460;
  background-color: #d1ecf1;
  border-color: #bee5eb;
}
.alert-success {
  color: #155724;
  background-color: #d4edda;
  border-color: #c3e6cb;
}
.alert-warning {
  color: #856404;
  background-color: #fff3cd;
  border-color: #ffeeba;
}
.alert-error {
  color: #721c24;
  background-color: #f8d7da;
  border-color: #f5c6cb;
}
</style>
