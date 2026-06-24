<script setup>
defineProps({
  modelValue: {
    type: Boolean,
    default: false,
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

const onChange = (event) => {
  emit('update:modelValue', event.target.checked);
};
</script>

<template>
  <div>
    <label>
      <input
        type="checkbox"
        :checked="modelValue"
        @change="onChange"
        v-bind="$attrs"
      />
      {{ label }}
    </label>
    <div v-if="error">{{ error }}</div>
  </div>
</template>
