import { defineStore } from "pinia";
import { ref } from "vue";
import { DPAPI } from "@/services/CommonAPI";

export const useISINSearchStore = defineStore("isinSearch", () => {

  const dematResults = ref([]);
  const mfDematResults = ref([]);
  const searchDemat = async (companyName) => {
    try {
      const response = await DPAPI({
        con: "SD002CN-97E56DFB12E854624249B5CE3390C90C",
        action: "CommonLoad",
        process: "WholeISINSearchDmatEntry",
        payload: { CmpNm: companyName }
      });
      dematResults.value = response.PayLoad?.data || [];
      return response.PayLoad;
    } catch (error) {
      return null;
    }
  };
  
  const searchMFDemat = async (companyName) => {
    try {
      const response = await DPAPI({
        con: "SD002CN-97E56DFB12E854624249B5CE3390C90C",
        action: "CommonLoad",
        process: "WholeISINSearchMFDmatEntry",
        payload: { CmpNm: companyName }
      });
      mfDematResults.value = response.PayLoad?.data || [];
      return response.PayLoad;
    } catch (error) {
      return null;
    }
  };

  return {
    dematResults,
    mfDematResults,
    searchDemat,
    searchMFDemat
  };
});