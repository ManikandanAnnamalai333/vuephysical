<script setup>
defineProps({
  modelValue: {
    type: String,
    default: '',
  },
  label: {
    type: String,
    default: '',
  },
  error: {
    type: String,
    default: '',
  },
});

const emit = defineEmits(['update:modelValue']);

const onInput = (event) => {
  emit('update:modelValue', event.target.value);
};
</script>

<template>
  <div>
    <label v-if="label">{{ label }}</label>
    <input
      type="date"
      :value="modelValue"
      @input="onInput"
      v-bind="$attrs"
    />
    <div v-if="error">{{ error }}</div>
  </div>
</template>
