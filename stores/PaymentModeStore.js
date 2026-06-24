import { defineStore } from 'pinia'
import { ref } from 'vue'
import { DPAPI } from "../services/CommonAPI";
import { useAuthStore } from "@/stores/authStore";

export const usePaymentModeStore = defineStore('dataStore',() => 
    {
        const AllpaymentModes = ref([]);
        const authStore = useAuthStore();
        const Emp_no = authStore.empid;
        const LoadPaymentModeDDL = async () => { 

            const payload = {UserName : Emp_no}
            // console.log(payload)

            const response = await DPAPI({
                con: "SD001CN-DDE5D82AA53BCA8C749DB8DC8B41D480",
                action: "CommonLoad",
                process: "ModeOfPayment",
                payload: payload
            });
                // console.log(response)
            const Json_Data = response.PayLoad.data[0].PaymentMode;
            AllpaymentModes.value = Json_Data.split(',').map(item => item.trim()); 

        }

        return { AllpaymentModes , LoadPaymentModeDDL}    
    }
    ,
    {
        persist: true
    }
)