import { ref } from "vue"
import { defineStore } from "pinia"
import { DPAPI } from "../services/CommonAPI"
import { useAuthStore } from "@/stores/authStore"

export const DPClientDetailsTableStore = defineStore("table", () => {

  const rows = ref([])
  const loading = ref(false)
  const error = ref(null)
  const empid = ref("")
  const empregion = ref("")
  const empbranch = ref("")
  const selectedRegion = ref("0")
  const selectedBranch = ref("0")
  const authStore = useAuthStore()
  empid.value = authStore.empid
  empregion.value = authStore.empregion
  empbranch.value = authStore.empbranch

  const fetchTable = async (dpid, clientid, productvalue) => {
    if (!dpid || !clientid) {
      error.value = "Please fill all fields"
      return
    }
    loading.value = true
    error.value = null
    rows.value = []

    const payload = {
      i_Dp_id: dpid,
      i_clnt_id: clientid,
      empno: empid.value,
      productname: productvalue
    }

    try {
      const response = await DPAPI({
        con: "SD002CN-97E56DFB12E854624249B5CE3390C90C",
        action: "CommonLoad",
        process: "DPEntryClientDetailsDisplay",
        payload
      })

      const data = response?.PayLoad?.data || []

      rows.value = data.map(item => {
        let photo = null
        if (item.Iep_Cust_Photo) {
          photo = `data:image/jpeg;base64,${item.Iep_Cust_Photo}`
        }
        return {
          ...item,
          Photo: photo
        }
      })

    } catch (err) {
      console.error(err)
      error.value = err.message || "API failed"
    } finally {
      loading.value = false
    }
  }

  return {
    rows,
    loading,
    error,
    fetchTable,
    empid,
    empregion,
    empbranch,
    selectedRegion,   
    selectedBranch,  
    pledgeMobile : "",
    pledgeEmail  : "",
  }
})