import { defineStore } from 'pinia'
import { ref } from 'vue'
import { HRAPI } from '@/services/CommonAPI'
import { useAuthStore } from "@/stores/authStore";

export const useHRRegionBranchStore = defineStore('regionBranch', () => {
  const regions = ref([])
  const branches = ref([])
  const _cache = ref({})

  const authStore = useAuthStore();

  const loadRegionBranch = async (modeOption = "Hrattendance") => {
    if (_cache.value[modeOption]) {
      regions.value = _cache.value[modeOption].regions
      branches.value = _cache.value[modeOption].branches
      return
    }

    try {
      const response = await HRAPI({
        con: "SD005CN-07B2C13B52EF5BFD11F5A06F591C954A",
        action: "HR",
        process: "HRRegionBranchLoad",
        payload: { empno: authStore.empid, ModeOption: modeOption },
      })

      if (!response?.PayLoad) {
        console.error("HRRegBrn: PayLoad missing", response)
        regions.value = []
        branches.value = []
        return
      }

      const data = response.PayLoad  

      _cache.value[modeOption] = {
        regions: data.Region || [],
        branches: data.Branch || [],
      }

      regions.value = _cache.value[modeOption].regions
      branches.value = _cache.value[modeOption].branches

    } catch (err) {
      console.error("HRRegBrn loadRegionBranch error:", err)
      regions.value = []
      branches.value = []
    }
  }

  return { regions, branches, loadRegionBranch }
})