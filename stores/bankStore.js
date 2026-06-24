import { defineStore } from "pinia";
import { DPAPI } from "../services/CommonAPI";

export const useBankStore = defineStore("bankStore", {
  state: () => ({
    banks: [],
    filteredBanks: [],
    selectedBank: null,
    loading: false,
    error: null
  }),
  actions: {
    async loadBanks() {
      if (this.banks.length) return  
      this.loading = true
      this.error = null
      const payload = {
        Bank_Name: "",
        iep_cust_id: null
      }
      try {
        const response = await DPAPI({
          con: "SD001CN-DDE5D82AA53BCA8C749DB8DC8B41D480",
          action: "CommonLoad",
          process: "BankLoadMtr",
          payload
        })
        const data = response?.PayLoad?.data || []
        this.banks = data.map((item, index) => ({
          id: index + 1,
          BankID: item.Bank_ID,
          BankName: item.Bnk_Name
        }))
        this.filteredBanks = this.banks
      } catch (err) {
        this.error = err.message || "Bank API failed"
      } finally {
        this.loading = false
      }
    },
filterBanks(query) {
  if (!query) {
    this.filteredBanks = [...this.banks]
  } else {
    const lowerQuery = query.toLowerCase()
    this.filteredBanks = this.banks.filter(bank =>
      bank.BankName.toLowerCase().startsWith(lowerQuery)
    )
  }
},
    selectBank(bank) {
      this.selectedBank = bank
    }
  }
})