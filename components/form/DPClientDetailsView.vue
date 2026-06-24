<script setup>

import { ref, computed, nextTick } from 'vue'
import AppInput from "../base/AppInput.vue"
import { DPClientDetailsTableStore } from "@/stores/DPClientDetailsViewStore"
import AlertMask from './AlertMask.vue'
import { CommonAlertMask } from "@/composables/CommonAlertMask"
import RgnBrn from "../../components/form/RegionBranch.vue"

const { showAlert, alertMessage, showAlertMask, closeAlert } = CommonAlertMask()

const props = defineProps({
  title: String,
  productvalue: String,
  beforeSubmit: Function,
  theme: Object
})

const dpid = ref("0")
const clientid = ref("")
const DPIDval = ref(null)
const CLIENTIDval = ref(null)
const searched = ref(false)
const showImage = ref(false)
const selectedImage = ref('')
const isBlocked = ref(false)
const blockedMessage = ref("")
const isWarningOnly = ref(false)
const rgnBrnRef = ref(null)
const alertCloseCallback = ref(null)
const searchCardStyle = computed(() => ({
  background: props.theme?.bg || '#ffffff',
  border: `1px solid ${props.theme?.border || '#ccc'}`,
  transition: 'all 0.3s ease'
}))

const submitBtnStyle = computed(() => ({
  backgroundColor: props.theme?.accent || '#1976d2',
  color: '#ffffff',
  border: 'none'
}))

const emit = defineEmits(["onSearch", "reset"])

const tableStore = DPClientDetailsTableStore()

const openFatcaPopup = () => {
  const w = 750
  const h = 440
  const left = window.screenX + (window.outerWidth / 2) - (w / 2)
  const top = window.screenY + (window.outerHeight / 2) - (h / 2)
  const url = "/integrated/templates/dp/Fatca_Intimation.html?Custdetails=5845784805783405783405u4iotu4v5849%%a%%a%%a%%a%%a%%a%%a%%a%%a%%a%%a%%a%%a%%a%%a%%a%%a%%a&Custone=%%a%%a%rrr%fff%hhjh%rrr%fff%hhjh%rrr%fff%hhjh%rrr%fff%hhjh%rrr%fff%hhjh%rrr%fff%hhjh%rrr%fff%hhjh%rrr%fff%hhjh%rrr%fff%hhjh%rrr%fff%hhjh%rrr%fff%hhjh&IepCustId=&Mstr_Ref_No=&zz=" + Date() + "&&Custone=%%a%%a%rrr%fff%hhjh%rrr%fff%hhjh%rrr%fff%hhjh%rrr%fff%hhjh%rrr%fff%hhjh%rrr%fff%hhjh%rrr%fff%hhjh%rrr%fff%hhjh%rrr%fff%hhjh%rrr%fff%hhjh%rrr%fff%hhjh&Custdetails1=5845784805783405783405u4iotu4v5849%%a%%a%%a%%a%%a%%a%%a%%a%%a%%a%%a%%a%%a%%a%%a%%a%%a%%a&Custdetails2=5845784805783405783405u4iotu4v5849%%a%%a%%a%%a%%a%%a%%a%%a%%a%%a%%a%%a%%a%%a%%a%%a%%a%%a"
  const features = `toolbar=no,location=no,directories=no,status=no,menubar=no,scrollbars=no,resizable=no,width=${w},height=${h},top=${top},left=${left}`
  const win = window.open(url, "fullview", features)
  if (win) win.focus()
  else alert("Popup blocked! Please allow popups.")
}

const productMap = {
  AadhaarVerification: "Aadhaar Verification Request",
  eAcopeningcust: "e-Acopening Entry - CustID Wise",
  "CM e-KYC": "Client Modification e-kyc Entry",
  ANLA: "Annexure LA Inward",
  BKXL: "Annexure LA Book Request",
  Billing: "Billing",
  DematEntry: "Demat Entry(new version)",
  EquityDemat: "Equity Demat",
  MFDemat: "MF Demat",
  Remat: "Remat",
  Repurchase: "Repurchase",
  Redemption: "Redemption",
  Reconversion: "Reconversion",
  Latefee: "Annexure LateFee Entry",
  StmtRequest: "Statement Request",
  Acopen: "A/C Opening",
  ClientMod: "Client Modification Entry",
  KRA: "KRA Entry",
  DPSTOCK: "Application Stock(A/C Open)",
  Acclose: "A/C Closing",
  DPPAYMENT: "Payment Request through SMS",
  UPIREQUEST: "UPI Payment Request",
  DPPPS: "DP Prepaid Service Payment Request",
  UnPledgeCreate: "Margin UnPledge Creation",
  PledgeCreate: "Margin Pledge Creation",
  DPBILLINGEXTRAMAT: "Billing Extra Amount",
  DPBILLINGHDFCUPLOAD: "HDFC Billing Instrument Upload",
  PayIn: "DP Reconciliation Waiting Report",
  CKYCENTRY: "CKYC ENTRY",
  eDDPIA: "DDPI Activation",
  eDDPID: "DDPI DeActivation",
  BenAD: "Beneficiary Addition/Deletion Entry",
  BulkEquityDematEntry: "Bulk Equity Demat Entry",
  ANLAE: "Annexure LA Entry",
  TransChargesReduction: "Trans Charges Reduction",
  NRIAcOpen: "NRI A/C Opening Entry"
}

const productname = computed(() => productMap[props.productvalue] || "")
const row = computed(() => tableStore.rows?.[0] || {})

const isEDDPI = computed(() => {
  const val = props.productvalue?.trim()
  return ["eDDPI", "eDDPIA", "eDDPID"].includes(val)
})

const showEDDPI = computed(() => {
  const hasMobOrEmail =
    row.value?.First_Holder_Mobile?.trim() ||
    row.value?.First_Holder_Email?.trim()

  return (isEDDPI.value || props.productvalue === 'PledgeCreate') && hasMobOrEmail
})

const showRegionBranch = computed(() => {
  const hideFor = ['BillingTransfer', 'TransChargesReduction', 'BKXL', 'DematEntry']
  if (hideFor.includes(props.productvalue)) return false
  return Number(tableStore.empregion) === 2 &&
    [21, 81].includes(Number(tableStore.empbranch))
})

const submit = async () => {
  if (props.beforeSubmit) {
    const isValid = await props.beforeSubmit()
    if (!isValid) return
  }

  if (dpid.value === "0") {
    showAlertMask("Enter Valid DPID", DPIDval.value)
    return
  }

  if (clientid.value === "") {
    showAlertMask("Enter Valid Client ID", CLIENTIDval.value)
    return
  }

  if (!/^\d{8}$/.test(clientid.value)) {
    showAlertMask("Client ID must be Exactly 8 digits", CLIENTIDval.value)
    return
  }

  searched.value = true

  await tableStore.fetchTable(
    dpid.value,
    clientid.value,
    props.productvalue
  )

  if (!tableStore.rows?.length) {
    isBlocked.value = false
    blockedMessage.value = ""
    return
  }

  emit("onSearch", {
    dpid: dpid.value,
    clientid: clientid.value,
    productname: productname.value
  })

  const Cmastat       = Number(tableStore.rows?.[0]?.Cma_stat)
  const kra_msg       = tableStore.rows?.[0]?.kra_mess
  const balamt        = Number(tableStore.rows?.[0]?.bal_amt)
  const noofholdings  = Number(tableStore.rows?.[0]?.no_of_holdings)
  const BookRequest   = tableStore.rows?.[0]?.Book_Request
  const FirstHolderMobile     = tableStore.rows?.[0]?.First_Holder_Mobile
  const FirstHolderEmail      = tableStore.rows?.[0]?.First_Holder_Email
  const DDPIEntryEsignStatus  = tableStore.rows?.[0]?.DDPI_Entry_Esign_Status
  const GrossAnnualIncome     = tableStore.rows?.[0]?.Gross_Annual_Income
  const TradeStatus           = tableStore.rows?.[0]?.Trade_Status
  const DDPIAvailStatus       = tableStore.rows?.[0]?.DDPI_Avail_Status
  const stmt_Request          = tableStore.rows?.[0]?.stmt_Request
  const Status                = tableStore.rows?.[0]?.Status

  if (kra_msg?.trim().toUpperCase() === "FATCA") {
    openFatcaPopup()
  }

  let msg = ""
  const isEDDPILocal = ["eDDPI", "eDDPIA", "eDDPID"].includes(props.productvalue)

  if (Cmastat === 1 || Cmastat === 20) {

    if (balamt < 0 && props.productvalue !== "PledgeCreate") {
      if (Number(tableStore.empregion) === 2 &&
        [21, 81].includes(Number(tableStore.empbranch))) {
        msg = `Client Account has Negative Balance..`
      } else {
        msg = `Client Account has Negative Balance. ${productname.value} cannot be processed for this client`
      }
      showAlertMask(msg)
      isBlocked.value = true
      blockedMessage.value = msg
      return
    }

if (props.productvalue === "Acclose" && noofholdings !== 0) {
    if (Number(tableStore.empregion) === 2 &&
        [21, 81].includes(Number(tableStore.empbranch))) {
        msg = `Client is Having Holdings`
        isBlocked.value = false
        isWarningOnly.value = true     
        blockedMessage.value = msg
        return
    }
    msg = `Client is Having Holdings`
    showAlertMask(msg)
    isBlocked.value = true
    isWarningOnly.value = false         
    blockedMessage.value = msg
    return
}
    else if (props.productvalue === "UnPledgeCreate") {
      isBlocked.value = false
      blockedMessage.value = ""
      return
    }

    else if (props.productvalue === "BKXL" && BookRequest === "Y") {
      msg = `ALREADY REQUESTED`
      showAlertMask(msg)
      isBlocked.value = true
      blockedMessage.value = msg
      return
    }

    else if (props.productvalue === "StmtRequest" && stmt_Request === "Y") {
      msg = `ALREADY REQUESTED`
      showAlertMask(msg)
      isBlocked.value = true
      blockedMessage.value = msg
      return
    }

    else if (isEDDPILocal && (!FirstHolderMobile || !FirstHolderEmail)) {
      msg = `Please Update Mobile Number/Email ID and try again.`
    }

    else if (isEDDPILocal && !GrossAnnualIncome) {
      msg = `Please Update Income Details and try again.`
    }

    else if (isEDDPILocal && DDPIEntryEsignStatus === "Y") {
      msg = `DDPI registration process completed at client side, no need to send fresh DDPI request.`
    }

    else if (isEDDPILocal && TradeStatus !== "Y") {
      msg = `Trading account not in active Cmastat`
    }

    else if (isEDDPILocal && DDPIAvailStatus === "Y") {
      msg = `POA/DDPI already registered for this client ID.`
    }

    else {
      isBlocked.value = false
      blockedMessage.value = ""
      return
    }

    showAlertMask(msg)
    isBlocked.value = true
    blockedMessage.value = msg
    return
  }

  else if (Cmastat === 4 || Cmastat === 5) {
    const msg = `Given Client ID has been Closed ${productname.value} Can't be Processed for This Client`
    showAlertMask(msg)
    isBlocked.value = true
    blockedMessage.value = msg
    return
  }

  else if (Cmastat === 999 || Cmastat === 998) {
    let msg = ""
    if (kra_msg && kra_msg.trim() !== "") {
      msg = kra_msg
    } else {
      msg = `Given Client ID has been Closed<br>${productname.value} Can't be Processed for This Client`
    }
    showAlertMask(msg)
    isBlocked.value = true
    blockedMessage.value = msg
    return
  }

  else {
    let msg = ""
    if (kra_msg === "") {
      msg = `Given Client ID has been ${Status} ${productname.value} Can't be Processed for This Client`
    } else {
      msg = kra_msg
    }
    showAlertMask(msg)
    isBlocked.value = true
    blockedMessage.value = msg
    return
  }
}

const statusColor = (status) => {
  const green = ["Active"]
  const yellow = ["Suspended for Debit & Credit", "Suspended for debit"]
  const red = ["Closed", "Inactive"]
  if (green.includes(status)) return "status-active"
  if (yellow.includes(status)) return "status-warn wave-status"
  if (red.includes(status)) return "status-danger wave-status"
  return "status-warn"
}

const addressLines = computed(() => {
  return [
    row.value.ClntAddr1,
    row.value.ClntAddr2,
    row.value.ClntAddr3,
    row.value.ClntAddr4
  ].filter(v => v && v.toString().trim() !== '')
})

const resetPage = () => {
  dpid.value = "0"
  isWarningOnly.value = false 
  clientid.value = ""
  searched.value = false
  tableStore.rows = []
  tableStore.error = ""
  isBlocked.value = false
  blockedMessage.value = ""
  tableStore.selectedRegion = "0"
  tableStore.selectedBranch = "0"
  emit("reset")
}
function onRgnBrnChange(val) {
    tableStore.selectedRegion = (val.region === "100000000") ? "0" : val.region
    tableStore.selectedBranch = (val.branch === "100000000") ? "0" : val.branch
}

defineExpose({ 
    resetPage,
    focusRegion()  { rgnBrnRef.value?.focusRegion() },
    focusBranch()  { rgnBrnRef.value?.focusBranch() },
    showAlertThenFocus(msg, fn) {
        alertCloseCallback.value = fn
        showAlertMask(msg)
    }
})

function handleAlertClose() {
    closeAlert()
    if (alertCloseCallback.value) {
        nextTick(() => {
            alertCloseCallback.value?.()
            alertCloseCallback.value = null
        })
    }
}
</script>

<template>
  <AlertMask :visible="showAlert" :message="alertMessage" @close="handleAlertClose" />

  <div class="page" v-bind="$attrs">
    <transition name="fade-slide" mode="out-in">
      <div :key="title" class="page-title" :style="{ color: theme?.accent }">
        {{ title }}
      </div>
    </transition>

    <div class="search-card" :style="searchCardStyle">
      <slot name="BeforeHeader"></slot>
      <div class="dpclnwhlcls">
        <AppInput FieldType="DpId" v-model="dpid" ref="DPIDval"
          :style="{ pointerEvents: tableStore.rows.length ? 'none' : 'auto' }" />
        <AppInput FieldType="ClientId" v-model="clientid" ref="CLIENTIDval"
          :style="{ pointerEvents: tableStore.rows.length ? 'none' : 'auto' }" />
      </div>

      <div class="whlSubmitcls">
        <button type="button" @click="submit" class="submitbtn" :style="submitBtnStyle">
          {{ tableStore.loading ? "Submitting..." : "Submit" }}
        </button>
        <button type="button" @click="resetPage" class="reset-btn"
          v-if="searched && tableStore.rows.length > 0">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none"
            stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path d="M21 12a9 9 0 1 1-3-6.7" />
            <polyline points="21 3 21 9 15 9" />
          </svg>
          Reset
        </button>
      </div>
    </div>


    <div v-if="tableStore.rows.length" class="profile-root">

      <div class="sections-grid">


        <div class="section">
          <div class="section-label">
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8">
              <circle cx="6" cy="5" r="2.5" />
              <path d="M1 13c0-3 2-5 5-5s5 2 5 5" />
              <circle cx="11.5" cy="5" r="2" opacity=".7" />
              <path d="M13 13c0-2.5-1.5-4-3.5-4.5" opacity=".7" />
            </svg>
            Holder's Details
          </div>

          <div class="holder-mini">
            <div class="mini-info">
              <div class="line1">
                <span class="holder-name">{{ row.CMA_Frst_Hldr_Nm }}</span>
                <span class="holder-badge-mini badge-1st"
                  v-if="row.CMA_Sec_Hldr_Nm?.trim() || row.CMA_Thrd_Hldr_Nm?.trim()">1st</span>
              </div>

              <div class="detail-row" v-if="row.First_Holder_Pan">
                <span class="detail-label">Pan</span>
                <span class="detail-value">{{ row.First_Holder_Pan }}</span>
              </div>

              <template v-if="!row.CMA_Sec_Hldr_Nm?.trim() && !row.CMA_Thrd_Hldr_Nm?.trim()">
                <div class="detail-row" v-if="row.iep_Cust_id">
                  <span class="detail-label">Cust ID</span>
                  <span class="detail-value">{{ row.iep_Cust_id }}</span>
                </div>
                <div class="detail-row" v-if="row.ClntAddr6">
                  <span class="detail-label">Ph</span>
                  <span class="detail-value">{{ row.ClntAddr6 }}</span>
                </div>
              </template>

              <div v-if="showEDDPI && (   props.productvalue === 'PledgeCreate' || row.CMA_Sec_Hldr_Nm?.trim() || row.CMA_Thrd_Hldr_Nm?.trim())"
                class="eddpi-wrapper">

              <div class="eddpi-row">
    <div class="eddpi-item mob-item" v-if="tableStore.pledgeMobile || row.First_Holder_Mobile">
        <span class="item-label">SMD Reg. Mobile</span>
        <span class="item-value">{{ tableStore.pledgeMobile || row.First_Holder_Mobile || '-' }}</span>
    </div>
    <div class="eddpi-item email-item" v-if="tableStore.pledgeEmail || row.First_Holder_Email">
        <span class="item-label">SMD Reg. Email</span>
        <span class="item-value">{{ tableStore.pledgeEmail || row.First_Holder_Email || '-' }}</span>
    </div>
</div>
<div class="eddpi-row">
    <div class="eddpi-item mob-item">
        <span class="item-label">DP Reg. Mobile</span>
        <span class="item-value">{{ row.First_Holder_Mobile || '-' }}</span>
    </div>
    <div class="eddpi-item email-item">
        <span class="item-label">DP Reg. Email</span>
        <span class="item-value">{{ row.First_Holder_Email || '-' }}</span>
    </div>
</div>
              </div>
            </div>
          </div>

          <div class="holder-mini" v-if="row.CMA_Sec_Hldr_Nm?.trim()">
            <div class="mini-info">
              <div class="line1">
                <span class="holder-name">{{ row.CMA_Sec_Hldr_Nm }}</span>
                <span class="holder-badge-mini badge-2nd">2nd</span>
              </div>
              <div class="line2">
                <span class="mchip pan-chip" v-if="row.Second_Holder_Pan">Pan: {{ row.Second_Holder_Pan }}</span>
              </div>
            </div>
          </div>

          <div class="holder-mini" v-if="row.CMA_Thrd_Hldr_Nm?.trim()">
            <div class="mini-info">
              <div class="line1">
                <span class="holder-name">{{ row.CMA_Thrd_Hldr_Nm }}</span>
                <span class="holder-badge-mini badge-3rd">3rd</span>
              </div>
              <div class="line2">
                <span class="mchip pan-chip" v-if="row.Third_Holder_Pan">Pan: {{ row.Third_Holder_Pan }}</span>
              </div>
            </div>
          </div>
        </div>


        <div class="section">
          <div class="section-label">
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8">
              <rect x="2" y="3" width="12" height="10" rx="2" />
              <path d="M2 7h12M5 11h3" />
            </svg>
            Account Details
          </div>
          <div class="info-rows">
            <div class="info-item">
              <span class="info-key">Status</span>
              <span class="status-pill" :class="statusColor(row.Status)">
                <span class="status-dot"></span>
                {{ row.Status }}
              </span>
            </div>
            <div class="info-item">
              <span class="info-key">Client Type</span>
              <span class="info-val">{{ row.ClntTyp || '-' }}</span>
            </div>
            <div class="info-item">
              <span class="info-key">Sub Type</span>
              <span class="info-val">{{ row.ST_Desc || '-' }}</span>
            </div>
            <div class="info-item">
              <span class="info-key">Client Category</span>
              <span class="info-val">{{ row.AcctCatg || '-' }}</span>
            </div>
            <div class="info-item">
              <span class="info-key">DP A/C Opening Date</span>
              <span class="info-val">{{ row.Dp_Ac_opening_date || '-' }}</span>
            </div>
          </div>
        </div>


        <div class="section">
          <div class="section-label">
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8">
              <circle cx="8" cy="8" r="6" />
              <path d="M8 5v3l2 2" />
            </svg>
            Scheme Details
          </div>
          <div class="info-rows">
            <div class="info-item">
              <span class="info-key">Scheme</span>
              <span class="info-val">{{ row.Scheme_name || '-' }}</span>
            </div>
            <div class="info-item">
              <span class="info-key">Balance</span>
              <span :class="Number(row.bal_amt) > 0 ? 'amount-pos' : 'amount-neg'">
                ₹ {{ row.bal_amt }}
              </span>
            </div>
            <div class="info-item">
              <span class="info-key">As On</span>
              <span class="info-val">{{ row.bal_date || '-' }}</span>
            </div>
          </div>
        </div>

     
        <div class="section">
          <div class="section-label">
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8">
              <path d="M8 1C5.24 1 3 3.24 3 6c0 4 5 9 5 9s5-5 5-9c0-2.76-2.24-5-5-5z" />
              <circle cx="8" cy="6" r="1.5" />
            </svg>
            Address
          </div>
          <div class="addr-block">
            <div v-for="(line, i) in addressLines" :key="i" class="addr-line">{{ line }}</div>
            <div v-if="addressLines.length" class="pin-chip">
              📍 {{ row.ClntAddr5 || '-' }}
            </div>
          </div>
        </div>

      </div>


      <div v-if="showRegionBranch" class="region-bar">
        <div class="region-bar-label">
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8">
            <path d="M2 12 L8 4 L14 12 Z" />
            <path d="M5 12 v-3 h2 v3" />
            <path d="M9 12 v-4 h2 v4" />
          </svg>
          Branch Selection
        </div>
       <RgnBrn class="rgnbrnlabel" webModeRights="No" ref="rgnBrnRef" @change="onRgnBrnChange" />

  <!-- <RegionBranch class="rgnbrnlabel" webModeRights="No" v-model="regionBranchModel" :change="onRegionChange"  :LabelVisible="false" /> -->

       
      </div>

    </div>


    <div v-if="showImage" class="image-modal" @click="showImage = false">
      <div class="image-box" @click.stop>
        <img :src="selectedImage" />
        <div class="close-btn" @click="showImage = false">✕</div>
      </div>
    </div>

   
    <div v-if="searched && !tableStore.loading && !tableStore.rows.length" class="no-data">
      🔍 No Client Data Found
    </div>

    
<div v-if="blockedMessage" class="blocked-box" :class="{ 'blocked-box-warning': isWarningOnly }">
    ⚠️ <span v-html="blockedMessage"></span>
</div>


<slot v-if="!isBlocked" name="Append"></slot>



    <div v-if="tableStore.error" class="error">{{ tableStore.error }}</div>
  </div>
</template>

<style scoped>
* { font-family: 'Jost'; }
.dpclnwhlcls { display: flex; }
.page { margin: auto; padding: 1px 40px 40px; }
.page-title {
  font-weight: 500; color: #1e4a91; font-size: 20px; padding: 9px 0 10px;
  display: flex; justify-content: center;
}

.search-card {
  display: flex;
  padding: 12px 16px;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
  margin-bottom: 25px;
  align-items: center;
  flex-wrap: wrap;
}

.submitbtn {
  display: flex; align-items: center; gap: 8px;
  background: #1976d2;
  color: white; border: none; padding: 11px 30px;
  border-radius: 10px; font-size: 14px; font-weight: 500;
  cursor: pointer; transition: transform 0.2s, box-shadow 0.2s;
  box-shadow: 0 4px 12px rgba(37,99,235,0.25);
}
.submitbtn:hover { transform: translateY(-1px); box-shadow: 0 6px 18px rgba(37,99,235,0.35); }

.reset-btn {
  display: inline-flex; align-items: center;
  background: #f9fafb; border: 1.5px solid #e5e7eb; color: #6b7280;
  padding: 10px 18px; border-radius: 10px; font-size: 12px;
  font-weight: 500; letter-spacing: 0.06em; text-transform: uppercase;
  cursor: pointer; transition: all 0.2s; margin-left: 15px;
}
.reset-btn:hover { background: #f1f5f9; border-color: #cbd5e1; color: #374151; }

.profile-root {
  background: linear-gradient(135deg, #0f2444 0%, #1c3d7a 40%, #2a5298 70%, #4a7cc7 100%);
  border-radius: 18px; overflow: hidden; color: #fff;
  animation: slideIn 0.45s cubic-bezier(0.22, 1, 0.36, 1);
  position: relative;
}
.profile-root::before {
  content: ''; position: absolute; inset: 0; pointer-events: none; z-index: 0;
}
@keyframes slideIn {
  from { transform: translateY(-16px) scale(0.99); opacity: 0; }
  to   { transform: translateY(0) scale(1); opacity: 1; }
}

.sections-grid {
  display: grid; grid-template-columns: repeat(4, 1fr);
  position: relative; z-index: 1;
}
.section { padding: 12px 8px; border-right: 1px solid rgba(255,255,255,0.09); }
.section:last-child { border-right: none; }

.section-label {
  font-size: 11px; font-weight: 500; letter-spacing: 1px;
  text-transform: uppercase; color: #fff; margin-bottom: 14px;
  display: flex; align-items: center; gap: 7px;
  background: linear-gradient(90deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.06) 100%);
  border: 1px solid rgba(255,255,255,0.22);
  border-left: 3px solid rgba(255,255,255,0.75);
  padding: 7px 12px; border-radius: 8px;
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.08);
}

.region-bar {
  position: relative; z-index: 1;
  display: flex; align-items: center; gap: 20px;
  padding: 5px 8px;
  border-top: 1px solid rgba(255,255,255,0.12);
  background: rgba(0,0,0,0.18);
  backdrop-filter: blur(4px);
}
.region-bar-label {
  display: flex; align-items: center; gap: 7px;
  font-size: 11px; font-weight: 500; letter-spacing: 1px;
  text-transform: uppercase; color: rgba(255,255,255,0.65);
  white-space: nowrap; flex-shrink: 0;
}

.holder-mini {
  display: flex; align-items: flex-start; gap: 10px;
  padding: 3px; border-radius: 11px;
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.11);
  margin-bottom: 8px; cursor: pointer;
  transition: background 0.2s, transform 0.2s, box-shadow 0.2s;
  position: relative; overflow: hidden;
}
.holder-mini::before {
  content: ''; position: absolute; inset: 0;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.04), transparent);
  transform: translateX(-100%); transition: transform 0.5s;
}
.holder-mini:hover::before { transform: translateX(100%); }
.holder-mini:last-child { margin-bottom: 0; }
.holder-mini:hover { background: rgba(255,255,255,0.11); transform: translateX(3px); box-shadow: 0 4px 16px rgba(0,0,0,0.15); }

.mini-info {
  flex: 1; min-width: 0;
  display: flex; flex-direction: column; gap: 4px;
}

.line1 {
  display: flex; align-items: center;
  justify-content: space-between; gap: 6px; width: 100%;
}

.line2 {
  display: flex; align-items: center;
  gap: 5px; flex-wrap: nowrap; overflow: hidden;
}

.holder-name {
  font-size: 14px; font-weight: 500; color: #fff;
  overflow: hidden; text-overflow: ellipsis;
  white-space: nowrap; flex: 1; min-width: 0;
}

.mchip { font-size: 12px; padding: 2px 7px; border-radius: 10px; display: inline-flex; align-items: center; gap: 3px; font-weight: 500; }
.pan-chip { background: rgba(253,230,138,0.12); border: 1px solid rgba(253,230,138,0.30); color: #fde68a; }

.holder-badge-mini {
  font-size: 9px; padding: 3px 8px; border-radius: 20px;
  flex-shrink: 0; font-weight: 500; letter-spacing: 0.5px; margin-top: 2px;
}
.badge-1st { background: rgba(253,230,138,0.18); color: #fde68a; border: 1px solid rgba(253,230,138,0.35); }
.badge-2nd { background: rgba(186,230,253,0.14); color: #bae6fd; border: 1px solid rgba(186,230,253,0.32); }
.badge-3rd { background: rgba(216,180,254,0.14); color: #d8b4fe; border: 1px solid rgba(216,180,254,0.32); }

.chip {
  display: inline-flex; align-items: center; gap: 5px;
  padding: 1px 3px; border-radius: 999px;
  font-size: 11px; font-weight: 500; border: 1px solid transparent;
  white-space: nowrap;
}
.chip.cust { background: rgba(94,234,212,0.12); border-color: rgba(94,234,212,0.35); color: #5eead4; flex-shrink: 0; }
.chip.pan  { background: rgba(253,230,138,0.12); border: 1px solid rgba(253,230,138,0.30); color: #fde68a; }
.chip.phone { background: rgba(197,241,167,0.12); border: 1px solid rgba(253,230,138,0.30); color: #8afdba; }
.icon { font-size: 12px; }

.eddpi-wrapper { display: flex; flex-direction: column; gap: 4px; margin-top: 6px; width: 100%; overflow: hidden; }
.eddpi-row { display: flex; gap: 6px; width: 100%; }
.eddpi-item { flex: 1; min-width: 0; display: flex; flex-direction: column; justify-content: center; padding: 5px 8px; border-radius: 8px; min-height: 32px; }
.mob-item   { color: #6ee7b7; background: rgba(16,185,129,0.08); }
.email-item { color: #c4b5fd; background: rgba(139,92,246,0.08); }
.item-label { font-size: 9px; font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase; opacity: 0.55; white-space: nowrap; }
.item-value { font-family: 'DM Mono', monospace; font-size: 11px; color: #fff !important; font-weight: 500 !important; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

.info-rows { display: flex; flex-direction: column; gap: 0; }
.info-item {
  display: flex; flex-direction: row; align-items: center;
  justify-content: space-between; gap: 10px; padding: 8px 10px;
  border-bottom: 1px solid rgba(255,255,255,0.07); transition: background 0.15s;
}
.info-item:first-child { border-radius: 8px 8px 0 0; }
.info-item:last-child  { border-bottom: none; border-radius: 0 0 8px 8px; }
.info-item:hover { background: rgba(255,255,255,0.05); }
.info-key { font-size: 14px; color: #fde68a; letter-spacing: 0.2px; white-space: nowrap; flex-shrink: 0; }
.info-val { font-size: 14px; font-weight: 500; color: #fff; text-align: right; }

.status-pill { display: inline-flex; align-items: center; gap: 5px; padding: 3px 10px; border-radius: 20px; font-size: 11px; font-weight: 700; letter-spacing: 0.3px; }
.status-dot  { width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
.status-active { background: rgba(22,163,74,0.18); border: 1px solid rgba(34,197,94,0.35); color: #6ee7b7; }
.status-warn   { background: rgba(202,138,4,0.18); border: 1px solid rgba(234,179,8,0.35);  color: #fde047; }
.status-danger { background: rgba(220,38,38,0.18); border: 1px solid rgba(248,113,113,0.35); color: #fca5a5; }
.wave-status .status-dot { animation: dotPulse 1.5s infinite; }
@keyframes dotPulse { 0%, 100% { transform: scale(1); opacity: 0.8; } 50% { transform: scale(1.6); opacity: 1; } }

.amount-pos { color: #34f2a6; font-weight: 500; font-size: 13px; }
.amount-neg { color: #fca5a5; font-weight: 500; font-size: 13px; }

.addr-block { display: flex; flex-direction: column; gap: 2px; }
.addr-line  { font-weight: 500; color: #fff; font-size: 12px; line-height: 1.7; padding: 3px 6px; border-radius: 5px; transition: background 0.15s; }
.addr-line:hover { background: rgba(255,255,255,0.05); }
.pin-chip {
  display: inline-flex; align-items: center; gap: 5px; margin-top: 10px;
  background: linear-gradient(90deg, rgba(255,215,50,0.12), rgba(255,215,50,0.06));
  border: 1px solid rgba(255,215,50,0.30); border-radius: 20px; padding: 4px 12px;
  font-size: 11px; font-weight: 500; color: #fde68a; letter-spacing: 0.3px; width: 50%;
}

.image-modal {
  position: fixed; top: 0; left: 0; width: 100%; height: 100%;
  background: rgba(0,0,0,0.80); display: flex; align-items: center; justify-content: center;
  backdrop-filter: blur(8px); z-index: 9999;
}
.image-box { position: relative; animation: zoomIn 0.25s cubic-bezier(0.22,1,0.36,1); }
.image-box img { max-width: 420px; border-radius: 16px; box-shadow: 0 24px 60px rgba(0,0,0,0.5); }
@keyframes zoomIn { from { transform: scale(0.8); opacity: 0; } to { transform: scale(1); opacity: 1; } }
.close-btn {
  position: absolute; top: -12px; right: -12px;
  background: white; width: 30px; height: 30px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  cursor: pointer; font-weight: 500; font-size: 14px; color: #333;
  box-shadow: 0 2px 10px rgba(0,0,0,0.25); transition: transform 0.15s;
}
.close-btn:hover { transform: scale(1.1); }

.no-data { background: white; padding: 30px; text-align: center; border-radius: 12px; color: #dc2626; font-weight: 500; font-size: 17px; box-shadow: 0 4px 12px rgba(0,0,0,0.06); }
.error { margin-top: 10px; color: #dc2626; }
.blocked-box {

  padding: 10px; 
  border-radius: 10px;
  background: #fee2e2; color: #b91c1c; font-weight: 500;
  text-align: center; border: 1px solid #fecaca;
  box-shadow: 0 4px 10px rgba(0,0,0,0.05);
}

:deep(.Flexlabel)    { min-width: 60px; }
:deep(.commonselect) { font-family: 'Outfit', sans-serif; }
:deep(.commoninput)  { font-family: 'Outfit', sans-serif; }
:deep(.form-label) {
  font-weight: 500; color: #1c355e; margin-bottom: 5px;
  width: 100px; align-items: center; align-content: center;
}
:deep(.MainDivflexrow) { gap: 15px; display: flex; margin: 0px; width: auto; }
:deep(.alert-msg) { margin: 4px 0 0 0; font-size: 16px; color: #6b7280; line-height: 1.5; }
:deep(.form-ui) { width: 142px !important; }

.rgnbrnlabel :deep(.form-label) {
  font-weight: 500; color: #ffffff; margin-bottom: 0px;
  width: 100px; align-items: center; align-content: center;
}
.rgnbrnlabel :deep(.MainDivflexrow) {
  gap: 20px; display: flex; margin: 0; width: auto; align-items: center;
}
.rgnbrnlabel :deep(.MainDivflexrow select) {
  width: 270px; background: rgba(255,255,255,0.10);
  border: 1px solid rgba(255,255,255,0.22); border-radius: 8px; color: #fff;
  padding: 6px 10px; font-size: 14px; font-family: 'Outfit', sans-serif; font-weight: 500;
  outline: none; transition: border-color 0.2s, background 0.2s; cursor: pointer;
}
.rgnbrnlabel :deep(.MainDivflexrow select:hover) { background: rgba(255,255,255,0.16); border-color: rgba(255,255,255,0.40); }
.rgnbrnlabel :deep(.MainDivflexrow select option) { background: #1c3d7a; color: #fff; }
.rgnbrnlabel :deep(.commonselect) { font-family: 'Outfit', sans-serif; }

.detail-row {
  display: flex; align-items: center; justify-content: space-between;
  gap: 8px; padding: 6px 8px;
  border-bottom: 1px solid rgba(255,255,255,0.07);
  border-radius: 6px; transition: background 0.15s;
}
.detail-row:last-child { border-bottom: none; }
.detail-row:hover { background: rgba(255,255,255,0.05); }
.detail-label {
  display: inline-flex; align-items: center; gap: 5px;
  font-size: 11px; font-weight: 500; letter-spacing: 0.4px;
  color: #fde68a; white-space: nowrap; flex-shrink: 0; text-transform: uppercase;
}
.detail-value { font-size: 12px; font-weight: 500; color: #fff; text-align: right; word-break: break-all; }
.detail-value.pan-val   { color: #fde68a; letter-spacing: 0.5px; }
.detail-value.phone-val { color: #8afdba; }

.status-active {
  position: relative; display: inline-block; padding: 4px 12px;
  border-radius: 12px; background-color: #28a745; color: #fff; font-weight: 500; overflow: hidden;
}
.status-active::after {
  content: ''; position: absolute; top: 0; left: -75%; width: 50%; height: 100%;
  background: linear-gradient(120deg, rgba(255,255,255,0.3), rgba(255,255,255,0.0), rgba(255,255,255,0.3));
  transform: skewX(-20deg); animation: shine 2s infinite;
}
@keyframes shine { 0% { left: -75%; } 100% { left: 125%; } }

.fade-slide-enter-active, .fade-slide-leave-active { transition: all 0.3s ease; }
.fade-slide-enter-from { opacity: 0; transform: translateY(-8px); }
.fade-slide-leave-to   { opacity: 0; transform: translateY(8px); }

.whlSubmitcls { display: flex; align-items: center; }

.page-title::after, .page-title::before { display: none !important; content: none !important; }
.page-title { border-bottom: none !important; text-decoration: none !important; box-shadow: none !important; outline: none !important; }

@media (max-width: 900px) {
  .sections-grid { grid-template-columns: repeat(2, 1fr); }
  .section { border-bottom: 1px solid rgba(255,255,255,0.09); }
  .section:nth-child(even) { border-right: none; }
  .region-bar { flex-wrap: wrap; gap: 12px; }
}
@media (max-width: 600px) {
  .page { padding: 1px 16px 24px; }
  .sections-grid { grid-template-columns: 1fr; }
  .section { border-right: none; }
  .search-card { flex-direction: column; gap: 16px; }
  .region-bar { flex-direction: column; align-items: flex-start; }
}
.blocked-box-warning {
    background: #ffffff;
    color: #15803d;
    border: 1px solid #ffffff;
}
</style>

