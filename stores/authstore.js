// src/stores/auth.js

import { defineStore } from "pinia"
import { ref } from "vue"
import { AuthAPI } from "@/services/CommonAPI"

export const useAuthStore = defineStore("auth", () => {

  const empid = ref("M00701")
  const empname = ref("Ashok S")
  const empregion = ref("2")
  const empbranch = ref("21")
  const authenticated = ref(true)

  // set user
  const setUser = (user) => {

    empid.value = user.empid || ""
    empname.value = user.empname || ""
    empregion.value = user.empregion || ""
    empbranch.value = user.empbranch || ""

    authenticated.value = true
  }

  // clear user
  const clearUser = () => {

    empid.value = ""
    empname.value = ""
    empregion.value = ""
    empbranch.value = ""

    authenticated.value = false
  }

  // restore session from backend
  const restoreSession = async () => {

    try {

      const res = await AuthAPI({
        con: "SD002CN-97E56DFB12E854624249B5CE3390C90C",
        action: "Login",
        process: "",
        payload: {},
        type: "checksession"
      })


      if (res?.PayLoad?.Status == "1") {


        setUser({
          empid: res.PayLoad.Empno,
          empname: res.PayLoad.Empname,
          empregion: res.PayLoad.Emprgn,
          empbranch: res.PayLoad.EmpBrn
        })

        return true
      }

      clearUser()
      return false

    } catch (e) {

      clearUser()
      return false
    }
  }

  const logout = async () => {

    await AuthAPI({
      con: "SD002CN-97E56DFB12E854624249B5CE3390C90C",
      action: "Login",
      process: "GipDotNetLoginOTP",
      payload: {},
      type: "Logout"
    })

    clearUser()

    router.push("/login")
  }

  return {
    empid,
    empname,
    empregion,
    empbranch,
    authenticated,
    setUser,
    clearUser,
    logout,
    restoreSession
  }
})