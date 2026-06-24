<script setup>
defineProps({
  disabled: {
    type: Boolean,
    default: false,
  },
});
</script>

<template>
  <button :disabled="disabled" v-bind="$attrs">
    <slot />
  </button>
</template>
