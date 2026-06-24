<template>
  <div class="search-trigger-wrapper" @click="openseachmask">
    <Search class="premium-search-icon" />
  </div>



  <div v-if="isOpen" class="overlay">
    <div class="popup">
      <!-- Top Bar -->
      <div class="topbar">
        <div class="topbar-left">
          <!-- <div class="avatar-wrap">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
                  class="avatar-img"
                />
              </div> -->
          <!-- <div class="topbar-text">
                <span class="topbar-label">Logged in as</span>
                <span class="topbar-name">Admin</span>
              </div> -->
        </div>
        <div class="topbar-right">
          <!-- <button class="icon-btn">🔔</button> -->
          <button class="close-btn" @click="close">✕</button>
        </div>
      </div>

      <!-- Title -->
      <div class="title-area">
        <h1 class="main-title">IEP Client Search</h1>
        <p class="main-sub">— Refined redesigned for IEP Client Search —</p>
      </div>

      <!-- Navy section: tabs + search -->
      <div class="navy-section">
        <!-- Tabs -->
        <div class="tabs">
          <button v-for="tab in searchTabs" :key="tab.id" class="tab" :class="{ active: activeTab === tab.id }"
            @click="setActiveTab(tab.id)">
            <component :is="tab.icon" class="tab-icon" />{{ tab.label }}
          </button>
        </div>

        <!-- Search Row -->
        <div class="search-row">
          <div class="search-box">
            <span class="s-icon">
              <Search class="btn-chevron" />
            </span>
            <input v-if="activeTab === 'name'" v-model="name" class="s-input" maxlength="40" :placeholder="ph"
              @keypress="allowLetters" @keyup.enter="performSearch" />

            <input v-if="activeTab === 'mobile'" v-model="mobile" class="s-input" maxlength="10" :placeholder="ph"
              @keypress="allowDigits" @keyup.enter="performSearch" />
            <input v-if="activeTab === 'phonetab'" v-model="phoneno" class="s-input" maxlength="10" :placeholder="ph"
              @keypress="allowDigits" @keyup.enter="performSearch" />
            <input v-if="activeTab === 'pan'" v-model="pan" class="s-input" :placeholder="ph" maxlength="10"
              @keyup.enter="performSearch" />
            <input v-if="activeTab === 'dob'" v-model="dob" class="s-input" :placeholder="ph" maxlength="10"
              @keyup.enter="performSearch" />
            <input v-if="activeTab === 'email'" v-model="email" maxlength="45" class="s-input" :placeholder="ph"
              @keyup.enter="performSearch" />
            <input v-if="activeTab === 'trade'" v-model="tradecode" class="s-input" :placeholder="ph" maxlength="10"
              @keyup.enter="performSearch" />
            <input v-if="activeTab === 'policy'" v-model="policyno" class="s-input" :placeholder="ph" maxlength="10"
              @keyup.enter="performSearch" />
            <input v-if="activeTab === 'pran'" v-model="pranno" class="s-input" :placeholder="ph" maxlength="12"
              @keyup.enter="performSearch" />
            <input v-if="activeTab === 'custtab'" v-model="custidno" class="s-input" :placeholder="ph" maxlength="6"
              @keypress="allowDigits" @keyup.enter="performSearch" />
            <input v-if="activeTab === 'familytab'" v-model="familyidno" class="s-input" :placeholder="ph" maxlength="6"
              @keypress="allowDigits" @keyup.enter="performSearch" />

            <input v-if="activeTab === 'cdsltab'" v-model="cdslno" class="s-input" :placeholder="ph" maxlength="16"
              @keypress="allowDigits" @keyup.enter="performSearch" />

            <template v-if="activeTab === 'dpclnt'">
              <select v-model="dpid" class="s-select">
                <option value="0">Select DP ID</option>
                <option value="IN300441">IN300441</option>
                <option value="IN301313">IN301313</option>
                <option value="IN300757">IN300757</option>
              </select>
              <input v-model="Clientid" class="s-input" placeholder="Enter Client ID" maxlength="8"
                @keypress="allowDigits" @keyup.enter="performSearch" />
            </template>
            <template v-if="activeTab === 'agetab'">
              <input v-model="fromage" class="s-input" placeholder="Enter From Age" maxlength="2" style="width:100px"
                @keypress="allowDigits" @keyup.enter="performSearch" />
              <input v-model="toage" class="s-input" placeholder="Enter To Age" maxlength="3" @keypress="allowDigits"
                @keyup.enter="performSearch" />
            </template>

            <template v-if="activeTab === 'otherdp'">
              <input v-model="secdpid" class="s-input" placeholder="Enter DP ID" maxlength="8" style="width:100px;"
                @keyup.enter="performSearch" />
              <input v-model="secClientid" class="s-input" placeholder="Enter Client ID" maxlength="8"
                @keypress="allowDigits" @keyup.enter="performSearch" />
            </template>
          </div>
          <button class="search-btn" :disabled="searchInProgress" @click="performSearch">
            <span v-if="!searchInProgress">Search </span>
            <span v-else class="spinner"></span>
          </button>
        </div>
      </div>

      <!-- Results area -->
      <div class="results-area">
        <!-- Table header row -->
        <div v-if="results.length" class="tbl-head-row">
          <span>SNo</span>
          <span>Cust ID</span>
          <span>Name</span>
          <span>PAN</span>
          <span>Email</span>
          <span>Mobile</span>
          <span>Code</span>
          <span>Action</span>
        </div>

        <!-- Data Rows -->
        <div v-for="(item, index) in paginatedResults" :key="item.Iep_Cust_Id" class="tbl-row"
          :class="{ 'row-active': openMenuIndex === index }">
          <span class="col-sno">{{ (currentPage - 1) * pageSize + index + 1 }}</span>
          <span class="col-cid">{{ item.Iep_Cust_Id }}</span>
          <span class="col-name">{{ item.Client_Name }}</span>
          <span class="col-pan">{{ item.Pan_No }}</span>
          <span class="col-email">
            <span class="email-text">{{ item.Email_id }}</span>
            <span class="mini-icon">✉</span>
          </span>
          <span class="col-mobile">
            {{ item.cell_no }}
            <span class="mini-icon phone">📞</span>
          </span>
          <span class="col-code">{{ item.ISL_Market_Code }}</span>
          <span class="col-action" style="position: relative">
            <button class="dots-btn" @click="toggleMenu(index)">
              <Copy class="btn-chevron" @click="selectCustomer(item)" />
            </button>
            <!-- <div v-if="openMenuIndex === index" class="drop">
                  <button class="drop-item primary" @click="selectCustomer(item.Iep_Cust_Id)">
                    <span>✔</span> Select Client
                  </button>
                  <button class="drop-item" @click="openMenuIndex = null">
                    <span>👁</span> View Details
                  </button>
                  <button class="drop-item" @click="openMenuIndex = null">
                    <span>✏</span> Edit
                  </button>
                </div> -->
          </span>
        </div>

        <!-- No data -->
        <div v-if="noData" class="no-data">No Records Found</div>

        <!-- Footer -->
        <div v-if="results.length" class="tbl-footer">
          <span class="footer-count">{{ results.length }} Result{{ results.length !== 1 ? "s" : "" }} Found for
            "{{ lastQuery }}"</span>
          <div class="pager">
            <button class="pg-btn" :disabled="currentPage === 1" @click="currentPage--">
              Previous
            </button>
            <span class="pg-num">{{ currentPage }}</span>
            <button class="pg-btn" :disabled="currentPage >= totalPages" @click="currentPage++">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
  import {
    User,
    Smartphone,
    Contact2,
    Calendar,
    Mail,
    Building2,
    CreditCard,
    FileText,
    FileStack,
    UserCircle,
    Search,
    Copy,
    Clipboard, Users
  } from "lucide-vue-next";
  import { ref, computed } from "vue";
  import { DPAPI } from "@/services/CommonAPI";
  // import Swal from 'sweetalert2';
  const emit = defineEmits(["select", "close"]);

  const isOpen = ref(false);
  const activeTab = ref("name");
  const searchInProgress = ref(false);
  const results = ref([]);
  const noData = ref(false);
  const openMenuIndex = ref(null);
  const lastQuery = ref("");
  const currentPage = ref(1);
  const pageSize = 10;

  const name = ref("");
  const mobile = ref("");
  const pan = ref("");
  const dob = ref("");
  const email = ref("");
  const dpid = ref("0");
  const Clientid = ref("");
  const secdpid = ref("");
  const secClientid = ref("");
  const tradecode = ref("");
  const policyno = ref("");
  const pranno = ref("");
  const custidno = ref("");
  const familyidno = ref("");
  const cdslno = ref("");
  const phoneno = ref("");
  const fromage = ref("");
  const toage = ref("");
  const searchTabs = [
    { id: "name", label: "Name Wise", icon: User },
    { id: "mobile", label: "Mobile Wise", icon: Smartphone },
    { id: "pan", label: "PAN Wise", icon: Contact2 },
    { id: "dob", label: "DOB Wise", icon: Calendar },
    { id: "email", label: "Email Wise", icon: Mail },
    { id: "dpclnt", label: "DP & Clnt ID Wise", icon: Building2 },
    { id: "trade", label: "SMD Code wise", icon: CreditCard },
    { id: "policy", label: "Policy No Wise", icon: FileText },
    { id: "pran", label: "Pran No Wise", icon: FileStack },
    { id: "custtab", label: "Cust ID Wise", icon: UserCircle },
    { id: "familytab", label: "Family ID Wise", icon: Users },
    { id: "otherdp", label: "Other NSDL Wise", icon: Users },
    { id: "cdsltab", label: "CDSL Wise", icon: Users },
    { id: "phonetab", label: "Phone Wise", icon: Users },
    { id: "agetab", label: "Age Wise", icon: Users },
  ];

  const placeholders = {
    name: "Enter Client Name",
    mobile: "Enter Mobile Number",
    pan: "AAAAA9999A",
    dob: "DD/MM/YYYY",
    email: "Enter Email",
    trade: "Enter Trading Code",
    policy: "Enter Policy No",
    pran: "Enter Pran No",
    custtab: "Enter Customer ID",
    dpclnt: "Enter Client ID",
    familytab: "Enter Family ID",
    cdsltab: "Enter 16 Digit CDSL No",
    otherdp: "Enter Client ID",
    phonetab: "Enter Phone No",

  };
  const ph = computed(() => placeholders[activeTab.value] || "");

  const totalPages = computed(() =>
    Math.max(1, Math.ceil(results.value.length / pageSize))
  );
  const paginatedResults = computed(() =>
    results.value.slice((currentPage.value - 1) * pageSize, currentPage.value * pageSize)
  );

  function setActiveTab(t) {
    activeTab.value = t;
    results.value = [];
    noData.value = false;
    openMenuIndex.value = null;
    currentPage.value = 1;
  }
  function toggleMenu(i) {
    openMenuIndex.value = openMenuIndex.value === i ? null : i;
  }
  function allowDigits(e) {
    if (!/[0-9]/.test(e.key)) e.preventDefault();
  }
  function allowLetters(e) {
    if (!/[a-zA-Z ]/.test(e.key)) e.preventDefault();
  }
  function ValidateMobile(m) {
    return /^[6-9]\d{9}$/.test(m);
  }
  function ValidateEmail(e) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
  }

  const canSearch = computed(() => {
    if (activeTab.value === "name") return name.value.length >= 1;
    if (activeTab.value === "mobile") return ValidateMobile(mobile.value);
    if (activeTab.value === "pan") return pan.value.length === 10;
    if (activeTab.value === "dob") return /^\d{2}\/\d{2}\/\d{4}$/.test(dob.value);
    if (activeTab.value === "email") return ValidateEmail(email.value);
    if (activeTab.value === "dpclnt")
      return dpid.value !== "0" && Clientid.value.length === 8;
    if (activeTab.value === "otherdp")
      return secdpid.value !== "" && secClientid.value.length === 8;
    if (activeTab.value === "trade") return tradecode.value.trim().length > 0;
    if (activeTab.value === "policy") return policyno.value.trim().length > 0;
    if (activeTab.value === "pran") return pranno.value.trim().length > 0;
    if (activeTab.value === "custtab") return String(custidno.value).trim().length > 0;
    if (activeTab.value === "familytab") return String(familyidno.value).trim().length > 0;
    if (activeTab.value === "phonetab") return String(phoneno.value).trim().length > 3;
    if (activeTab.value === "cdsltab") {
      const val = String(cdslno.value).trim(); return val.length === 16;
    }
    if (activeTab.value === "agetab") {
      return fromage.value != "" && toage.value != "";
    }


  });

  function getMessage() {

    if (activeTab.value === "name") return "Enter at least 1 letter";
    if (activeTab.value === "mobile") return "Enter valid mobile number";
    if (activeTab.value === "phonetab") return "Enter valid Phone no";
    if (activeTab.value === "pan") return "Enter valid PAN (10 chars)";
    if (activeTab.value === "dob") return "Enter DOB in DD/MM/YYYY";
    if (activeTab.value === "email") return "Enter valid Email";
    if (activeTab.value === "dpclnt")
      return dpid.value === "0" ? "Select DP ID" : "Enter valid 8-digit Client ID";
    if (activeTab.value === "trade") return "Enter Trading Code";
    if (activeTab.value === "policy") return "Enter Policy No";
    if (activeTab.value === "pran") return "Enter Pran No";
    if (activeTab.value === "custtab") return "Enter valid Cust ID";
    if (activeTab.value === "familytab") return "Enter valid FamilY ID";
    if (activeTab.value === "cdsltab") return "Enter valid 16 Digit No";
    if (activeTab.value === "otherdp") {
      return secdpid.value === "" ? "Select DP ID" : "Enter valid 8-digit Client ID";
    }
    if (activeTab.value === "agetab") {
      return fromage.value === "" ? "Enter From Age" : "Enter To Age";
    }
  }

  function getCurrentValue() {
    if (activeTab.value === "name") return name.value;
    if (activeTab.value === "mobile") return mobile.value;
    if (activeTab.value === "pan") return pan.value;
    if (activeTab.value === "dob") return dob.value;
    if (activeTab.value === "email") return email.value;
    if (activeTab.value === "trade") return tradecode.value;
    if (activeTab.value === "policy") return policyno.value;
    if (activeTab.value === "pran") return pranno.value;
    if (activeTab.value === "custtab") return custidno.value;
    if (activeTab.value === "familytab") return familyidno.value;
    if (activeTab.value === "dpclnt") return `${dpid.value}/${Clientid.value}`;
    if (activeTab.value === "otherdp") return `${secdpid.value}/${secClientid.value}`;
    if (activeTab.value === "cdsltab") return cdslno.value;
    if (activeTab.value === "phonetab") return phoneno.value;
    if (activeTab.value === "agetab") return `${fromage.value}/${toage.value}`;
  }

  function getproc() {
    const m = {
      name: "namewise",
      mobile: "mobwise",
      pan: "panwise",
      dob: "dobwise",
      email: "emailwise",
      dpclnt: "dpclntidwise",
      trade: "tradecdislwise",
      policy: "policywise",
      pran: "pranwise",
      custtab: "custidwise",
      familytab: "familyidwise",
      cdsltab: "cdslwise",
      otherdp: "otherdpidwise",
      phonetab: "phonewise",
      agetab: "agewise"
    };
    return m[activeTab.value];
  }

  function getpayload() {
    const fullId = String(cdslno.value).trim();
    if (activeTab.value === "name") return { empno: "M00400", Client_Name: name.value };
    if (activeTab.value === "mobile") return { Cell_No: mobile.value };
    if (activeTab.value === "pan") return { Pan_No: pan.value };
    if (activeTab.value === "dob") {
      const [d, mo, y] = dob.value.split("/");
      return { DOB: `${y}${mo}${d}` };
    }
    if (activeTab.value === "email") return { Email_id: email.value };
    if (activeTab.value === "dpclnt") return { DP_ID: dpid.value, Clnt_Id: Clientid.value };
    if (activeTab.value === "trade") return { ISL_Market_Code: tradecode.value };
    if (activeTab.value === "policy") return { PolicyNo: policyno.value };
    if (activeTab.value === "pran") return { Pran_No: pranno.value };
    if (activeTab.value === "custtab") return { Iep_Cust_Id: custidno.value };
    if (activeTab.value === "familytab") return { Iep_Cust_Id: familyidno.value };
    if (activeTab.value === "cdsltab") return { DP_ID: fullId.substring(0, 8), Clnt_Id: fullId.substring(8, 16) };
    if (activeTab.value === "otherdp") return { DP_ID: secdpid.value, Clnt_Id: secClientid.value };
    if (activeTab.value === "phonetab") return { Phone_No: phoneno.value };
    if (activeTab.value === "agetab") return { Ref_No: fromage.value, Iep_Cust_Id: toage.value };
  }

  const performSearch = async () => {

    if (!canSearch.value) {
      alert(getMessage());
      return;
    }
    searchInProgress.value = true;
    results.value = [];
    noData.value = false;
    openMenuIndex.value = null;
    currentPage.value = 1;
    lastQuery.value = getCurrentValue();
    try {
      const response = await DPAPI({
        con: "SD001CN-DDE5D82AA53BCA8C749DB8DC8B41D480",
        action: "CustID_View",
        process: getproc(),
        payload: getpayload(),
      });
      if (response.RESULTJSON?.length > 0) results.value = response.RESULTJSON;
      else noData.value = true;
    } catch (e) {
      console.error(e);
    } finally {
      searchInProgress.value = false;
    }
  };

  function selectCustomer(item) {
    emit('select', {
      custId: item.Iep_Cust_Id,
      clientName: item.Client_Name,
      panNo: item.Pan_No,
    });
    resetForm();
    close();
  }

  function close() {
    resetForm();
    isOpen.value = false;
    emit("close");
  }
  function openseachmask() {
    isOpen.value = true;
  }
  function resetForm() {
    // reset all inputs
    name.value = '';
    mobile.value = '';
    pan.value = '';
    dob.value = '';
    email.value = '';
    dpid.value = '0';
    Clientid.value = '';
    secdpid.value = '';
    secClientid.value = '';
    tradecode.value = '';
    policyno.value = '';
    pranno.value = '';
    custidno.value = '';
    familyidno.value = '';
    cdslno.value = '';
    phoneno.value = '';
    fromage.value = '';
    toage.value = '';

    // reset UI state
    activeTab.value = 'name';
    results.value = [];
    noData.value = false;
    currentPage.value = 1;
    lastQuery.value = '';
  }
  defineExpose({ openseachmask, setActiveTab });
</script>

<style scoped>
  @import url("https://fonts.googleapis.com/css2?family=Lora:wght@400;600;700&family=Inter:wght@300;400;500;600&display=swap");

  .searchkey {
    padding: 5px;
    border: 1px solid #ddd;
    background: #fff;
    border-radius: 6px;
    margin: 10px;
    cursor: pointer;
  }

  /* Overlay */
  .overlay {
    position: fixed;
    inset: 0;
    background: #ffffff00;
    backdrop-filter: blur(4px);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 9999;
  }

  /* Popup — warm beige exactly like screenshot 2 */
  .popup {
    width: 1200px;
    max-width: 96vw;
    max-height: 92vh;
    height: 90%;
    background: #f5efe4;
    border-radius: 20px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    box-shadow: 0 28px 80px rgba(0, 0, 0, 0.4);
  }

  /* ── Topbar ── */
  .topbar {
    background: #f5efe4;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 14px 22px 8px;
  }

  .topbar-left {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .avatar-wrap {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    overflow: hidden;
    border: 2px solid #c9a86a;
    background: #e8ddd0;
  }

  .avatar-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .topbar-text {
    display: flex;
    flex-direction: column;
  }

  .topbar-label {
    font-family: "Inter", sans-serif;
    font-size: 10.5px;
    color: #aaa;
  }

  .topbar-name {
    font-family: "Inter", sans-serif;
    font-size: 13px;
    font-weight: 600;
    color: #1a1a2e;
  }

  .topbar-right {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .icon-btn {
    width: 36px;
    height: 36px;
    background: none;
    border: 1.5px solid #d5cdbf;
    border-radius: 50%;
    cursor: pointer;
    font-size: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .close-btn {
    width: 36px;
    height: 36px;
    background: none;
    border: 1.5px solid #d5cdbf;
    border-radius: 50%;
    font-size: 14px;
    cursor: pointer;
    color: #888;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.18s;
    z-index: 1;
  }

  .close-btn:hover {
    background: #ff4d4f;
    color: #fff;
    border-color: #ff4d4f;
    transform: rotate(90deg);
  }

  /* ── Title ── */
  .title-area {
    background: #f5efe4;
    padding: 2px 24px 16px;
    margin-top: -51px;
  }

  .main-title {
    font-family: "Lora", serif;
    font-size: 30px;
    font-weight: 700;
    color: #0d1c44;
    margin: 0 0 3px;
  }

  .main-sub {
    font-family: "Inter", sans-serif;
    font-size: 11px;
    color: #b08850;
    margin: 0;
    letter-spacing: 0.4px;
  }

  /* ── Navy block ── */
  .navy-section {
    background: radial-gradient(circle at 50% 50%, #13315c 0%, #0b1d3a 45%, #050c1a 100%);
    margin: 0 14px;
    border-radius: 16px;
    padding: 20px 22px 22px;
  }

  /* Tabs */
  .tabs {
    display: flex;
    flex-wrap: wrap;
    gap: 2px;
    justify-content: center;
    margin-bottom: 18px;
  }

  .tab {
    font-family: "Inter", sans-serif;

    font-weight: 400;
    padding: 8px 18px;
    font-size: 13px;
    min-width: 110px;
    border-radius: 999px;
    background: #081428;
    border: 1.5px solid rgba(255, 255, 255, 0.18);
    color: rgba(255, 255, 255, 0.7);
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 10px 5px;
    transition: all 0.14s;
    white-space: nowrap;
  }

  .tab:hover {
    border-color: rgba(255, 255, 255, 0.45);
    color: #fff;
  }

  .tab.active {
    background: rgba(201, 168, 106, 0.14);
    border-color: #d4a017;
    color: #e8d5a0;
    box-shadow: inset 0 1px 4px rgba(0, 0, 0, 0.3);
  }

  .tab-icon,
  .btn-chevron {
    width: 15px;
    color: #c9a86a;
  }

  /* ── Search row ── */
  .search-row {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0;
    width: 56%;
    /* ← made a bit wider */
    max-width: 620px;
    margin: 0 auto 8px;
  }

  .search-box {
    display: flex;
    align-items: center;
    background: #0f1e38;
    /* darker but not pitch black */
    border: 1.5px solid #c9a86a33;
    /* very subtle gold border initially */
    border-radius: 12px 0 0 12px;
    padding: 0 16px;
    gap: 12px;
    flex: 1;
    min-height: 52px;
    transition: all 0.18s ease;

  }

  .search-box:hover {
    border-color: #c9a86a80;
    background: #11243f;
  }

  .search-box:focus-within {
    border-color: #d4a017;
    box-shadow: 0 0 0 3px rgba(201, 168, 106, 0.22);
    background: #11243f;
  }

  .s-icon {
    color: #d4a017;
    flex-shrink: 0;
    opacity: 0.9;
  }

  .s-input,
  .s-select {
    flex: 1;
    height: 48px;
    border: none;
    outline: none;
    font-family: "Inter", sans-serif;
    font-size: 15px;
    /* ← slightly larger */
    font-weight: 400;
    color: #e8e8ff;
    background: transparent;
    padding: 0 4px;
    text-transform: uppercase;
    letter-spacing: 0.3px;
  }

  .s-input::placeholder,
  .s-select option {
    color: #a0a0c0;
    font-weight: 400;
    text-transform: none;
    opacity: 0.8;
  }

  .s-select {
    background: #0b1a30;
    color: #e0e0ff;
    border-radius: 6px;
    padding: 0 10px;
    appearance: none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23c9a86a' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 12px center;
    background-size: 12px;
    cursor: pointer;
  }

  /* When inside dpclnt / otherdp – better spacing */
  .search-box:has(.s-select) {
    gap: 10px;
    padding-right: 8px;
  }

  .search-box:has(.s-select) .s-input {
    width: 160px;
    /* client id field */
    flex: none;
  }

  .search-box>.s-input+.s-input {
    border-left: 1px solid #2a4060;
    border-radius: 0;
    padding-left: 14px;
  }

  /* Search button – slightly taller to match */
  .search-btn {
    height: 52px;
    min-width: 110px;
    font-size: 15px;
    padding: 0 32px;
    background: linear-gradient(to bottom, #c19c5e, #e9c47e 48%, #b38a4d);
    border: 1.5px solid #d4a017;
    border-radius: 0 12px 12px 0;
    color: #0f1c38;
    font-weight: 600;
    letter-spacing: 0.4px;
    transition: all 0.18s;
  }

  .search-btn:hover:not(:disabled) {
    background: linear-gradient(to bottom, #d4ae70, #f0d08f 48%, #c19c5e);
    transform: translateY(-1px);
    box-shadow: 0 4px 16px rgba(201, 168, 106, 0.35);
  }

  /* ── Results ── */
  .results-area {
    flex: 1;
    overflow: auto;
    background: #fff;
    margin: 14px 14px 14px;
    border-radius: 14px;
    border: 1px solid #e6ddd0;
  }

  /* Table header */
  .tbl-head-row {
    display: grid;
    grid-template-columns: 4% 8% 17% 11% 25% 16% 11% 8%;
    padding: 12px 18px;
    background: #fff;
    border-bottom: 1px solid #ebe4d8;
    font-family: "Inter", sans-serif;
    font-size: 12.5px;
    color: #bbb;
    font-weight: 600;
    position: sticky;
    top: 0;
    z-index: 2;
  }

  /* Data row */
  .tbl-row {
    display: grid;
    grid-template-columns: 4% 8% 17% 11% 25% 16% 11% 8%;
    padding: 14px 18px;
    border-bottom: 1px solid #f0ead8;
    font-family: "Inter", sans-serif;
    font-size: 13.5px;
    color: #2a2a3d;
    align-items: center;
    transition: background 0.12s;
  }

  .tbl-row:hover {
    background: #fdf7ee;
  }

  .tbl-row.row-active {
    background: #fdf3e3;
  }

  .tbl-row:last-of-type {
    border-bottom: none;
  }

  .tbl-row span {
    overflow-wrap: anywhere;
  }

  .col-sno {
    color: #aaa;
    font-size: 13px;
  }

  .col-cid {
    color: #1a1a2e;
    font-weight: 500;
    font-size: 13px;
  }

  .col-name {
    color: #0d1c44;
    font-weight: 700;
    font-size: 13.5px;
  }

  .col-email {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 12.5px;
    color: #666;
    overflow: hidden;
  }

  .email-text {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .col-mobile {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 13px;
  }

  .col-code {
    font-size: 13px;
    color: #555;
  }

  .col-action {
    display: flex;
    align-items: center;
  }

  .mini-icon {
    font-size: 13px;
    opacity: 0.5;
    flex-shrink: 0;
  }

  .mini-icon.phone {
    opacity: 0.6;
  }

  /* Dots */
  .dots-btn {
    background: #fff;
    border: 1.5px solid #ddd;
    border-radius: 8px;
    padding: 4px 11px;
    font-size: 18px;
    cursor: pointer;
    color: #666;
    letter-spacing: 1px;
    line-height: 1;
    transition: border-color 0.14s;
  }

  .dots-btn:hover {
    border-color: #c9a86a;
  }

  /* Dropdown */
  .drop {
    position: absolute;
    right: 0;
    top: calc(100% + 4px);
    background: #fff;
    border: 1px solid #e5ddd0;
    border-radius: 10px;
    box-shadow: 0 8px 28px rgba(0, 0, 0, 0.12);
    min-width: 155px;
    z-index: 50;
    overflow: hidden;
    animation: dropIn 0.13s ease;
  }

  @keyframes dropIn {
    from {
      opacity: 0;
      transform: translateY(-6px);
    }

    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .drop-item {
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    padding: 10px 14px;
    background: none;
    border: none;
    font-family: "Inter", sans-serif;
    font-size: 13px;
    color: #444;
    cursor: pointer;
    text-align: left;
    transition: background 0.1s;
  }

  /* .drop-item:hover {
      background: #fdf7ee;
    } */
  .drop-item.primary {
    color: #0d1c44;
    font-weight: 600;
  }

  /* Footer */
  .tbl-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 18px;
    border-top: 1px solid #ebe4d8;
    background: #faf5ec;
    border-radius: 0 0 14px 14px;
  }

  .footer-count {
    font-family: "Inter", sans-serif;
    font-size: 12.5px;
    color: #999;
    font-style: italic;
  }

  .pager {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .pg-btn {
    font-family: "Inter", sans-serif;
    font-size: 12.5px;
    font-weight: 500;
    padding: 5px 14px;
    border: 1.5px solid #ddd;
    border-radius: 8px;
    background: #fff;
    color: #0d1c44;
    cursor: pointer;
    transition: all 0.13s;
  }

  .pg-btn:hover:not(:disabled) {
    border-color: #c9a86a;
    background: #fdf7ee;
  }

  .pg-btn:disabled {
    opacity: 0.35;
    cursor: not-allowed;
  }

  .pg-num {
    width: 28px;
    height: 28px;
    background: #0d1c44;
    color: #fff;
    border-radius: 7px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: "Inter", sans-serif;
    font-size: 13px;
    font-weight: 600;
  }

  /* No data */
  .no-data {
    text-align: center;
    padding: 40px;
    font-family: "Inter", sans-serif;
    color: #ef4444;
    font-weight: 600;
  }

  .primary {
    background: linear-gradient(to bottom,
        #b38a4d 0%,
        /* Top: Deep gold */
        #e9c47e 50%,
        /* Middle: Bright highlight */
        #a87b3a 100%
        /* Bottom: Shadowed bronze */
      );
  }

  .icontab {
    padding: 0px 10px;
    border: 1px solid gainsboro;
    margin: 10px;
    width: 35px;
    background: #13315c;
  }

  .search-trigger-wrapper {
    width: 42px;
    height: 42px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    margin: 10px;
    /* Glassmorphism Effect */
    background: rgba(221, 159, 65, 0.47);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 10px;
    border-color: #b38a4d;
    /* Smooth transition for the hover effect */

  }

  .premium-search-icon {
    width: 20px;
    height: 20px;
    color: #0d1c44;
  }

  .search-trigger-wrapper:hover {
    background: rgba(179, 138, 77, 0.1);
    transform: translateY(-2px);
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  }

  .search-trigger-wrapper:hover .premium-search-icon {
    color: #e9c47e;
  }

  /*----------------------*/
  /* Custom Alert Styling */
  .iep-custom-popup {
    background: #fdf5e6 !important;
    /* Matches your cream background */
    border: 2px solid #b38a4d !important;
    border-radius: 16px !important;
    font-family: 'Segoe UI', sans-serif !important;
  }

  .iep-title {
    color: #13315c !important;
    /* Deep navy */
    font-weight: 700 !important;
  }

  .iep-confirm-button {
    background: linear-gradient(to bottom, #b38a4d, #e9c47e) !important;
    color: #1a1a1a !important;
    border-radius: 8px !important;
    font-weight: bold !important;
    padding: 10px 25px !important;
    border: none !important;
  }

  .spinner {
    width: 15px;
    height: 15px;
    border: 2px solid #fff;
    border-top-color: transparent;
    border-radius: 50%;
    animation: spin 0.7s linear infinite;
    display: inline-block;
  }

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
</style>