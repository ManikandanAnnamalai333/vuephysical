<script setup>
defineProps({
  modelValue: {
    type: [String, Number],
    default: '',
  },
  label: {
    type: String,
    default: '',
  },
  value: {
    type: [String, Number],
    required: true,
  },
});

const emit = defineEmits(['update:modelValue']);

const onChange = () => {
  emit('update:modelValue', value);
};
</script>

<template>
  <label>
    <input
      type="radio"
      :checked="modelValue === value"
      :value="value"
      @change="onChange"
      v-bind="$attrs"
    />
    {{ label }}
  </label>
</template>
