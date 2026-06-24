import { defineStore } from 'pinia'
import { ref } from 'vue'
import { DPAPI } from '@/services/CommonAPI'
import { useAuthStore } from "@/stores/authStore";

export const useRegionBranchStore = defineStore('regionBranch', () => {
    const regions = ref([])
    const branches = ref([])
    const _cache = ref({})

    const authStore = useAuthStore();

    const loadRegionBranch = async (modeOption = "R") => {
        if (_cache.value[modeOption]) {
            regions.value = _cache.value[modeOption].regions
            branches.value = _cache.value[modeOption].branches
            return
        }

        try {
            const response = await DPAPI({
                con: 'SD001CN-DDE5D82AA53BCA8C749DB8DC8B41D480',
                action: 'CRMDashboard',
                process: 'GetRegionBranch',
                payload: { empno: authStore.empid, ModeOption: modeOption },
            })

            if (!response?.payload) {
                regions.value = []
                branches.value = []
                return
            }

            const data = response.payload

            _cache.value[modeOption] = {
                regions: data.Region || [],
                branches: data.Branch || [],
            }

            regions.value = _cache.value[modeOption].regions
            branches.value = _cache.value[modeOption].branches

        } catch (err) {
            regions.value = []
            branches.value = []
        }
    }

    return { regions, branches, loadRegionBranch }
})