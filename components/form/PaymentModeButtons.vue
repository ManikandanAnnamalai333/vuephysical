<template>
  <div class="PaymentButtons">
    <button v-for="mode in paymentModes" :key="mode" :class="{ active: modelValue === mode }"
      @click="$emit('update:modelValue', mode)">{{ mode }}
    </button>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { usePaymentModeStore } from '@/stores/PaymentModeStore'

const props = defineProps({modelValue: String})

defineEmits(['update:modelValue'])

const store = usePaymentModeStore();
const paymentModes = ref([])

onMounted(async () => {
  await store.LoadPaymentModeDDL();
  paymentModes.value = store.AllpaymentModes
})
</script>

<style scoped>

  .PaymentButtons {display: flex;flex-wrap: wrap;gap: 8px;width: 47%;}
  .PaymentButtons button {background-color: #f9f6f6;border: 1px solid #ddd;padding: 10px 24px;font-size: 14px;font-weight: 600;
    border-radius: 8px;cursor: pointer;transition: background-color 0.3s, transform 0.3s, border 0.3s;outline: none;
    width: calc(25% - 10px); max-width: 145px;box-sizing: border-box;color: #475569;}
  .PaymentButtons button:hover {background-color: #6dadbb;color: #fff;transform: scale(1.05);border-color: #6dadbb;}
  .PaymentButtons button.active {background-color: #1e7689;color: #fff;border-color: #1e7689;}

</style>