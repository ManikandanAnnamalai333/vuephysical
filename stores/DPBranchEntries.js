import { ref } from "vue"
import { defineStore } from "pinia"
import { DPAPI } from "../services/CommonAPI"
// import { useLoaderStore } from "@/stores/loader"

export const useTableStore = defineStore("table", () => {

  const rows = ref([])
  const loading = ref(false)
  const error = ref(null)

  const fetchTable = async (dpid, clientid) => {

    //  const loader = useLoaderStore() 

    if (!dpid || !clientid) {
      error.value = "Please fill all fields"
      return
    }

    loading.value = true
    //  loader.show()

    error.value = null
    rows.value = []

    const payload = {
      dpid: dpid,
      client_Id: clientid
    }

    try {

      const response = await DPAPI({
        con: "BO001CN-BE8031D18631C1650BAAB967E152B70C",
        action: "CommonLoad",
        process: "DPEntryClientDetails",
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
      // loader.hide()
    }
  }
  return {
    rows,
    loading,
    error,
    fetchTable
  }

})