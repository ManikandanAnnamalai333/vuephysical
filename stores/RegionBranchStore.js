import { defineStore } from 'pinia'
import { ref } from 'vue'
import { DPAPI } from '@/services/CommonAPI'
import { useAuthStore } from "@/stores/authStore";


export const useRegionBranchStore = defineStore('regionBranch', () => {
    const regions = ref([])
    const branches = ref([])
    const isLoaded = ref(false)

    const authStore = useAuthStore();

    const loadRegionBranch = async () => {
        if (isLoaded.value) return
        // const Emp_no = "M00701";
        const Emp_no = authStore.empid;
        try {
            const response = await DPAPI({
                con: "SD001CN-DDE5D82AA53BCA8C749DB8DC8B41D480",
                action: "CommonLoad",
                process: "RegionBranchMtr",
                payload: { empno: Emp_no, ModeOption: "CRM" },
            })
            const data = response.payload
            regions.value = data.Region || []
            branches.value = data.Branch || []
            isLoaded.value = true
        } catch (err) {
            console.error(err)
            regions.value = []
            branches.value = []
        }
    }

    return { regions, branches, isLoaded, loadRegionBranch }
})