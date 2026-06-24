<template>
  <div class="app-wrapper">
    <!-- Top Colorful Band -->
    <div class="top-accent-band"></div>

    <!-- Header -->
    <header class="app-header">
      <div class="header-container">
        <div class="header-left">
          <div class="brand-icon">
            <FileText :size="20" :stroke-width="2" />
          </div>
          <h1 class="page-title">
            Physical Account Onboarding
          </h1>
        </div>
        <div class="header-right">

        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="main-content">
      
      <!-- Floating Search Section -->
      <div class="search-section">

        
        <div class="form-grid">
          <!-- Select Type -->
          <div class="form-group">
            <label for="selectType" class="form-label">Select Type</label>
            <select
              id="selectType"
              v-model="selectType"
              @change="handleTypeChange"
              class="form-control"
            >
              <option value="0">Select</option>
              <option value="1">Region & Branch Wise</option>
              <option value="2">Branch Ref No</option>
            </select>
          </div>

          <!-- Region & Branch Filters -->
          <template v-if="selectType === '1'">
            <div class="form-group fade-in">
              <label for="region" class="form-label">Region</label>
              <select
                id="region"
                v-model="selectedRegion"
                @change="handleRegionChange"
                class="form-control"
              >
                <option value="0">----Select Region----</option>
                <option value="100000000">ALL</option>
                <option v-for="reg in regionList" :key="reg.Value" :value="reg.Value">
                  {{ reg.Text }}
                </option>
              </select>
            </div>

            <div class="form-group fade-in delay-1">
              <label for="branch" class="form-label">Branch</label>
              <select
                id="branch"
                v-model="selectedBranch"
                class="form-control"
              >
                <option value="00">----Select Branch----</option>
                <option v-if="selectedRegion !== '0'" value="100000000">ALL</option>
                <option v-for="br in filteredBranches" :key="br.ActualValue" :value="br.ActualValue">
                  {{ br.Text }}
                </option>
              </select>
            </div>
          </template>

          <!-- Branch Ref No Filter -->
          <div v-if="selectType === '2'" class="form-group fade-in">
            <label for="branchRefNo" class="form-label">Branch Ref No.</label>
            <input
              type="text"
              id="branchRefNo"
              v-model="branchRefNo"
              maxlength="10"
              placeholder="Enter Reference No."
              class="form-control"
            />
          </div>

          <!-- Submit Button -->
          <div class="form-actions">
            <button
              type="button"
              @click="submitFilter"
              :disabled="isLoading"
              class="btn-primary"
            >
              <Search :size="16" class="btn-icon" />
              Search Records
            </button>
          </div>
        </div>
      </div>

      <!-- Data Table Card -->
      <div v-if="onlineDataList.length > 0" class="card fade-in-up">
        <div class="table-responsive">
          <table class="data-table">
            <thead>
              <tr>
                <th v-for="heading in ['SNo', 'Region', 'Branch', 'First Holder Name', 'PAN', 'Status', 'Branch Ref No', 'AckNo', 'Action']" :key="heading">
                  {{ heading }}
                </th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(item, index) in onlineDataList" :key="index">
                <td class="text-muted fw-bold">{{ index + 1 }}</td>
                <td>{{ item.ac_region }}</td>
                <td>{{ item.ac_branch }}</td>
                <td class="font-medium text-main">{{ item.AC_First_Holder_Name }}</td>
                <td class="text-muted font-mono">{{ item.Ac_First_Hol_PAN_No }}</td>
                <td>
                  <span 
                    class="status-badge"
                    :class="{
                      'badge-approved': item.Ho_Verified_Status === 'APPROVED',
                      'badge-pending': item.Ho_Verified_Status === 'PENDING',
                      'badge-default': item.Ho_Verified_Status !== 'APPROVED' && item.Ho_Verified_Status !== 'PENDING'
                    }"
                  >
                    {{ item.Ho_Verified_Status }}
                  </span>
                </td>
                <td class="text-muted">{{ item.Ac_Mstr_RefNo }}</td>
                <td class="text-muted">{{ item.New_Ack }}</td>
                <td>
                  <button
                    @click="handleAction(item)"
                    class="action-btn"
                    :class="item.NewExistingFlag === 'C' ? 'action-continue' : 'action-new'"
                  >
                    <span>{{ item.NewExistingFlag === 'C' ? 'Continue' : 'New' }}</span>
                    <ChevronRight :size="16" class="chevron-icon" />
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </main>

    <!-- Loading Overlay -->
    <div v-if="isLoading" class="overlay loader-overlay">
      <div class="loader-box zoom-in">
        <Loader2 class="spinner" />
        <p>Processing request...</p>
      </div>
    </div>

    <!-- Alert Dialog -->
    <div v-if="alertConfig.visible" class="overlay alert-overlay">
      <div class="alert-dialog zoom-in">
        <div class="alert-body">
          <AlertCircle class="alert-icon" />
          <div class="alert-content">
            <h3>Notice</h3>
            <p>{{ alertConfig.message }}</p>
          </div>
        </div>
        <div class="alert-footer">
          <button @click="closeAlert" class="btn-secondary">OK</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { FileText, ShieldCheck, AlertCircle, Loader2, ChevronRight, Search } from 'lucide-vue-next';

// --- MOCK DATA ---
const MOCK_ONLINE_DATA = [
  { ac_region: 'SOUTH', ac_branch: 'CHENNAI', AC_First_Holder_Name: 'ARUN KUMAR', Ac_First_Hol_PAN_No: 'ABCDE1234F', Ho_Verified_Status: 'DRAFT', Ac_Mstr_RefNo: '12345', New_Ack: 'ACK123', NewExistingFlag: 'C' },
  { ac_region: 'NORTH', ac_branch: 'DELHI', AC_First_Holder_Name: 'PRIYA SHARMA', Ac_First_Hol_PAN_No: 'FGHIJ5678K', Ho_Verified_Status: 'PENDING', Ac_Mstr_RefNo: '67890', New_Ack: 'ACK456', NewExistingFlag: 'C' },
  { ac_region: 'WEST', ac_branch: 'MUMBAI', AC_First_Holder_Name: 'RAJESH PATEL', Ac_First_Hol_PAN_No: 'LMNOP9012G', Ho_Verified_Status: 'APPROVED', Ac_Mstr_RefNo: '54321', New_Ack: 'ACK789', NewExistingFlag: 'N' },
];

const MOCK_REGIONS = [
  { Value: '1', Text: 'SOUTH' },
  { Value: '2', Text: 'NORTH' },
  { Value: '3', Text: 'WEST' },
  { Value: '4', Text: 'EAST' }
];

const MOCK_BRANCHES = [
  { ActualValue: 'S1', Text: 'CHENNAI', Region: 'SOUTH' },
  { ActualValue: 'S2', Text: 'BANGALORE', Region: 'SOUTH' },
  { ActualValue: 'N1', Text: 'DELHI', Region: 'NORTH' },
  { ActualValue: 'W1', Text: 'MUMBAI', Region: 'WEST' },
  { ActualValue: 'E1', Text: 'KOLKATA', Region: 'EAST' },
];

// --- STATE ---
const selectType = ref('1');
const selectedRegion = ref('0');
const selectedBranch = ref('00');
const branchRefNo = ref('');

const regionList = ref([]);
const branchList = ref([]);
const onlineDataList = ref([]);

const isLoading = ref(false);
const alertConfig = ref({ visible: false, message: '' });

// --- INITIALIZATION ---
onMounted(() => {
  try {
    regionList.value = MOCK_REGIONS;
    branchList.value = MOCK_BRANCHES;
  } catch (e) {
    console.error("Failed to load initial region/branch data", e);
  }
});

// --- COMPUTED ---
const filteredBranches = computed(() => {
  if (selectedRegion.value === '0') return [];
  if (selectedRegion.value === '100000000') return branchList.value;
  
  const selectedRegionText = regionList.value.find(r => r.Value === selectedRegion.value)?.Text || '';
  return branchList.value.filter(b => b.Region?.trim() === selectedRegionText.trim());
});

// --- HANDLERS ---
const handleTypeChange = () => {
  selectedRegion.value = '0';
  selectedBranch.value = '00';
  branchRefNo.value = '';
};

const handleRegionChange = () => {
  selectedBranch.value = '00';
};

const showAlert = (message) => {
  alertConfig.value = { visible: true, message };
};

const closeAlert = () => {
  alertConfig.value = { visible: false, message: '' };
};

const submitFilter = () => {
  if (selectType.value === '0') {
    showAlert('Please select a filter type.');
    return;
  }

  if (selectType.value === '1') {
    if (selectedRegion.value === '0') {
      showAlert('Please select a region to continue.');
      return;
    }
    if (selectedBranch.value === '00') {
      showAlert('Please select a branch to continue.');
      return;
    }
  }

  if (selectType.value === '2') {
    if (!branchRefNo.value.trim()) {
      showAlert('Please enter a valid Branch Reference Number.');
      return;
    }
  }

  isLoading.value = true;
  onlineDataList.value = [];

  setTimeout(() => {
    onlineDataList.value = MOCK_ONLINE_DATA;
    isLoading.value = false;
  }, 600);
};

const handleAction = (item) => {
  showAlert(`Simulating navigation to Holder 1 for: ${item.AC_First_Holder_Name}`);
};
</script>

<style scoped>
/* Base Variables - Colorful Modern Theme */
.app-wrapper {
  /* Vibrant Gradients and Colors */
  --color-primary: #0ea5e9;
  --color-secondary: #2dd4bf;
  --gradient-primary: linear-gradient(135deg, #0ea5e9, #3b82f6);
  --gradient-accent: linear-gradient(135deg, #2dd4bf, #0ea5e9);
  
  --color-success: #10b981;
  --color-warning: #f59e0b;
  
  /* Very light background to let white elements float */
  --bg-page: #f4f7f9; 
  --bg-card: #ffffff;
  
  --text-main: #1e293b;
  --text-muted: #64748b;
  --text-label: #475569;
  
  --border-color: #e2e8f0; 
  --border-focus: #0ea5e9;
  
  /* Floating element shadows */
  --shadow-floating: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03);
  --shadow-card: 0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.025);
  --shadow-btn: 0 4px 14px rgba(14, 165, 233, 0.3);
  
  --font-family: 'Inter', system-ui, -apple-system, sans-serif;
}

/* Base Layout */
.app-wrapper {
  min-height: 100vh;
  background-color: var(--bg-page);
  font-family: var(--font-family);
  color: var(--text-main);
  -webkit-font-smoothing: antialiased;
}

/* Top Accent Band */
.top-accent-band {
  height: 6px;
  width: 100%;
  background: var(--gradient-accent);
}

/* Header */
.app-header {
  background-color: var(--bg-card);
  border-bottom: 1px solid var(--border-color);
  position: sticky;
  top: 0;
  z-index: 10;
  box-shadow: 0 2px 10px rgba(0,0,0,0.02);
}

.header-container {
  max-width: 80rem;
  margin: 0 auto;
  padding: 0 1rem;
  height: 3.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.brand-icon {
  background: var(--gradient-primary);
  padding: 0.5rem;
  border-radius: 8px;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: var(--shadow-btn);
}

.page-title {
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--color-primary);
  letter-spacing: -0.01em;
  margin: 0;
}

.secure-badge {
  display: flex;
  align-items: center;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-success);
  background-color: #ecfdf5;
  padding: 0.375rem 1rem;
  border-radius: 9999px;
  border: 1px solid #a7f3d0;
}

.secure-icon {
  margin-right: 0.375rem;
}

/* Main Content Area */
.main-content {
  max-width: 80rem;
  margin: 0 auto;
  padding: 1.5rem 1rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

/* Search Section (Borderless, matching screenshot) */
.search-section {
  padding: 0;
}



/* Forms */
.form-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
  align-items: flex-end;
}

@media (min-width: 768px) {
  .form-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

/* Uppercase Labels matching screenshot */
.form-label {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--text-label);
}

/* Floating White Inputs */
.form-control {
  width: 100%;
  border: 1px solid var(--border-color);
  border-radius: 8px;
  padding: 0.625rem 1rem;
  font-size: 0.9rem;
  color: var(--text-main);
  background-color: var(--bg-card);
  box-shadow: var(--shadow-floating);
  transition: all 0.2s ease;
  box-sizing: border-box;
  height: 2.75rem;
  cursor: pointer;
}

.form-control:focus {
  outline: none;
  border-color: var(--border-focus);
  box-shadow: 0 0 0 3px rgba(14, 165, 233, 0.15);
}

.form-actions {
  display: flex;
  justify-content: flex-start; /* Aligned left in its column */
}

@media (max-width: 767px) {
  .form-actions {
    justify-content: stretch;
  }
  .btn-primary {
    width: 100%;
  }
}

/* Vibrant Buttons */
.btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0 1.5rem;
  height: 2.75rem;
  border: none;
  font-size: 0.875rem;
  font-weight: 600;
  border-radius: 8px;
  color: white;
  background: var(--gradient-primary);
  cursor: pointer;
  transition: transform 0.1s, box-shadow 0.2s;
  box-shadow: var(--shadow-btn);
}

.btn-primary:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 6px 20px rgba(14, 165, 233, 0.4);
}

.btn-primary:active:not(:disabled) {
  transform: translateY(1px);
}

.btn-primary:disabled {
  background: #cbd5e1;
  box-shadow: none;
  cursor: not-allowed;
}

.btn-secondary {
  display: inline-flex;
  padding: 0.5rem 1.5rem;
  background-color: white;
  border: 1px solid var(--border-color);
  border-radius: 8px;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text-main);
  cursor: pointer;
  transition: background-color 0.15s;
}

.btn-secondary:hover {
  background-color: #f8fafc;
}

.btn-icon {
  margin-right: 0.5rem;
}

/* Data Table Card */
.card {
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  box-shadow: var(--shadow-card);
  border-radius: 12px;
  overflow: hidden;
}

.table-responsive {
  overflow-x: auto;
}

.data-table {
  width: 100%;
  min-width: 100%;
  border-collapse: collapse;
}

.data-table th {
  padding: 1rem 1.5rem;
  text-align: left;
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--text-label);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  background-color: #f8fafc;
  border-bottom: 2px solid var(--border-color);
}

.data-table td {
  padding: 1rem 1.5rem;
  font-size: 0.875rem;
  border-bottom: 1px solid #f1f5f9;
  white-space: nowrap;
}

.data-table tbody tr {
  transition: background-color 0.15s ease;
  background-color: #ffffff;
}

.data-table tbody tr:hover {
  background-color: #f0f9ff; /* Colorful light blue hover */
}

/* Typography Utility Classes */
.text-main { color: var(--text-main); }
.text-muted { color: var(--text-muted); }
.font-medium { font-weight: 600; }
.fw-bold { font-weight: 700; }
.font-mono {
  font-family: 'Fira Code', ui-monospace, SFMono-Regular, Consolas, monospace;
}

/* Colorful Status Badges */
.status-badge {
  display: inline-flex;
  align-items: center;
  padding: 0.25rem 0.75rem;
  border-radius: 6px;
  font-size: 0.75rem;
  font-weight: 700;
}

.badge-approved {
  background-color: #dcfce7;
  color: #15803d;
}

.badge-pending {
  background-color: #fef3c7;
  color: #b45309;
}

.badge-default {
  background-color: #f1f5f9;
  color: #475569;
}

/* Action Links */
.action-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  background: none;
  border: none;
  font-size: 0.875rem;
  font-weight: 700;
  cursor: pointer;
  padding: 0;
}

.action-btn .chevron-icon {
  transition: transform 0.2s;
}

.action-btn:hover .chevron-icon {
  transform: translateX(3px);
}

.action-continue {
  color: var(--color-primary);
}

.action-continue:hover {
  color: #0284c7;
}

.action-new {
  color: var(--color-success);
}

.action-new:hover {
  color: #047857;
}

/* Modals & Overlays */
.overlay {
  position: fixed;
  inset: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
}

.loader-overlay {
  background-color: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(4px);
}

.alert-overlay {
  background-color: rgba(15, 23, 42, 0.6);
  backdrop-filter: blur(2px);
}

.loader-box {
  background-color: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.spinner {
  width: 2.5rem;
  height: 2.5rem;
  color: var(--color-primary);
  animation: spin 1s linear infinite;
}

.alert-dialog {
  background-color: white;
  border-radius: 12px;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  max-width: 26rem;
  width: 100%;
  overflow: hidden;
}

.alert-body {
  padding: 1.5rem;
  display: flex;
  align-items: flex-start;
  gap: 1rem;
}

.alert-icon {
  width: 1.5rem;
  height: 1.5rem;
  color: var(--color-primary);
  flex-shrink: 0;
  margin-top: 0.125rem;
}

.alert-content h3 {
  margin: 0;
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--text-main);
}

.alert-content p {
  margin: 0.5rem 0 0 0;
  font-size: 0.875rem;
  color: var(--text-muted);
  line-height: 1.5;
}

.alert-footer {
  background-color: #f8fafc;
  padding: 1rem 1.5rem;
  border-top: 1px solid var(--border-color);
  display: flex;
  justify-content: flex-end;
}

/* Animations */
@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateX(-8px); }
  to { opacity: 1; transform: translateX(0); }
}

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes zoomIn {
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
}

.fade-in {
  animation: fadeIn 0.3s ease-out forwards;
}

.fade-in.delay-1 {
  animation-delay: 0.075s;
  opacity: 0;
}

.fade-in-up {
  animation: fadeInUp 0.4s ease-out forwards;
}

.zoom-in {
  animation: zoomIn 0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
</style>

