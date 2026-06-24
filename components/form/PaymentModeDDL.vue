<template>
    <div class="MainDivflexrow">
        <div class="form-label" v-if="LabelVisible">
            <label>Mode Of Payment</label>
        </div>

        <div class="form-input">
            <select id="PaymentModeDDL" name="PaymentModeDDL" class="commonselect form-ui" :class="{ 'input-error': ErrorVisible && modelValue === '0' }"
                :value="modelValue" v-bind="$attrs" :placeholder="$attrs.placeholder || 'Select Payment Mode'"
                @change="$emit('update:modelValue', $event.target.value)" ref="PaymentModeDDLRef">
                <option value="0">--select--</option>
                <option v-for="PaymentMode in PaymentModeOptions" :key="PaymentMode" :value="PaymentMode">
                    {{ PaymentMode }}
                </option>
            </select>

            <!-- Error Message -->
            <span v-if="ErrorVisible && modelValue === '0'" class="error-message"> {{ ErrorMessage }} </span>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue';
import { usePaymentModeStore } from '../../stores/PaymentModeStore';

const PaymentModeDDLRef = ref(null);
const PaymentModeOptions = ref([]);
const PaymentModeStore = usePaymentModeStore();

defineProps({
    modelValue: {
        type: String,
        default: "0"
    },
    ErrorMessage: {
        type: String,
        default: 'Please select a payment mode'
    },
    ErrorVisible: {
        type: Boolean,
        default: false
    },
    LabelVisible: {
        type: Boolean,
        default: false
    }
});

defineEmits(["update:modelValue"]);

onMounted(async () => {
    await PaymentModeStore.LoadPaymentModeDDL();
    PaymentModeOptions.value = PaymentModeStore.AllpaymentModes;
});

watch(() => PaymentModeStore.AllpaymentModes, (newModes) => {
    PaymentModeOptions.value = newModes;
});

defineOptions({name: "PaymentModeDDL"});

defineExpose({
    focus() {PaymentModeDDLRef.value?.focus();}
});

</script>

<style scoped>
     @import "@/components/base/project.css";
     
    /* .MainDivflexrow {display: flex;gap: 12px;align-items:center} */
    .commonselect{width: 200px;font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;padding: 10px 15px;font-size: 15px;
    border-radius: 8px;background-color: #fff;cursor: pointer;}
    .form-input{display: flex;flex-direction: column;width: 100%;}
    .input-error {border-color: #ef4444 !important;}
    .error-message{margin-top: 4px;font-size: 12px;color: #f44336;text-align: left;}

</style>