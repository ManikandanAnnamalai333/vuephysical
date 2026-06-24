<template>

  <span class="emp-search-trigger" @click="ShowSTDCodeSearch = true">
    <!-- <img src="/src/assets/SearchImage.png" class="SearchImgIcon"> -->&#x1F4DE;
  </span>

  <div class="MaskContainer" v-if="ShowSTDCodeSearch">
    <div class="StdCdSearchContainer">

      <div class="StdCdSearchHeader">
        <div class="hdr-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.82 12 19.79 19.79 0 0 1 1.77 3.39 2 2 0 0 1 3.74 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.72a16 16 0 0 0 6.29 6.29l1.88-1.88a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
        </div>
        <span class="StdCdSearchTitle">STD Code Search</span>
        <!-- <button class="hdr-close-btn" @click="closeModal"> -->
        <button class="hdr-close-btn" @click="ShowSTDCodeSearch = false">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      </div>

      <TabsComponent :TabValueArray="MyTabs" TabWidth="33.33%" :DefaultActive="0" @TabClick="handleTabClick" TabType="ChipsTab"/>

      <div v-if="activeTab==='STD Code'" class="StdTabContent">
        <div class="LabelCls">
          <label>Select STD Code</label>
        </div>
        <div class="StdCdSearchInputDiv">
          <AppInput FieldType="Select" v-model="form.selectedStd" ref="selectedStdRef" :options="STDLoadData" :LabelVisible="false" :ErrorVisible="false"/>
          <BaseButton label="Set" variant="btn-navy-submit" icon="fas fa-arrow-right" iconPosition="right" @click="STDcodeGetFunction('SD')" />
          <!-- <button class="btn-primary" @click="onGet">Get</button> -->
        </div>
      </div>

      <div v-if="activeTab==='Location Name Search'" class="StdTabContent">
        <div>
          <label>Enter Location Name</label>
        </div>
        <div class="StdCdSearchInputDiv">
          <AppInput FieldType="Name" v-model="form.locationName" ref="locationNameRef" maxlength="50" :LabelVisible="false" :ErrorVisible="false"  />
          <BaseButton label="Search" variant="btn-navy-submit" icon="fas fa-search" @click="STDcodeGetFunction('STDName')" />
        </div>
      </div>

      <div v-if="activeTab==='STD Code Search'" class="StdTabContent">
        <div>
          <label>Enter STD Code</label>
        </div>
        <div class="StdCdSearchInputDiv">
          <AppInput FieldType="Numeric" v-model="form.manualStdCode" ref="manualStdCodeRef" maxlength="4" :LabelVisible="false" :ErrorVisible="false"  />
          <BaseButton label="Search" variant="btn-navy-submit" icon="fas fa-search" @click="STDcodeGetFunction('STDCode')" />
        </div>
      </div>

      <div v-if="form.searched && FetchedSTDCodeData.length === 0" class="no-result">
        No records found.
      </div>

      <div class="StdCodeDataReportContainer" v-if="FetchedSTDCodeData.length > 0">
        <div class='CmnReportWrap HeadDiv'>
          <div class="Head Snum">S.No</div>
          <div class="Head StdCode">STD Code</div>
        </div>
        <div class='CmnReportWrap ItemDiv' v-for="(row, index) in FetchedSTDCodeData" :key="index">
          <div class="Item Snum">{{ (index + 1) }}</div>
          <div class="Item StdCode">{{ row.std_name }} [ <span class="StdCodeCls" @click="SelectedSTDCode(row.std_code)"> {{ row.std_code }}</span> ]</div>
        </div>
      </div> 
      <br>

    </div>
    
    <AlertMask :visible="showAlert" :message="alertMessage" @close="closeAlert"/>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue';

import AppInput from '../../components/base/AppInput.vue';
import BaseButton from "@/components/base/Appbutton.vue";
import AlertMask from '../../components/form/AlertMask.vue';
import TabsComponent from '../../components/form/CustomTabContainer.vue';

import { CommonAlertMask } from '@/composables/CommonAlertMask';
import { useAuthStore } from '@/stores/authStore';
import { DPAPI } from "../../services/CommonAPI";

const authStore = useAuthStore();

const Emp_No = authStore.empid;
const Emp_Rgn = authStore.empregion;
const Emp_Brn = authStore.empbranch;

const ShowSTDCodeSearch = ref(false);

const MyTabs = ['STD Code','Location Name Search','STD Code Search'];

const form = reactive({ selectedStd: '0',locationName: '',manualStdCode: '',searched: false });
const activeTab = ref(null);
// const results = ref([]);
const STDLoadData = ref([]);
const PMIConncetion = "SD001CN-DDE5D82AA53BCA8C749DB8DC8B41D480";
const FetchedSTDCodeData = ref([]);
const selectedStdRef = ref(null),manualStdCodeRef = ref(null),locationNameRef = ref(null);

const {showAlert, alertMessage,showConfirm, confirmMessage,showAlertMask, closeAlert, askConfirm, onConfirmOk, onConfirmCancel,
showSuccess, successMessage, successRefNo, showSuccessMask, closeSuccess,showFailure, failureMessage, showFailureMask, closeFailure} = CommonAlertMask();

function handleTabClick(index) {
  activeTab.value = index;3
  form.locationName="",form.manualStdCode="",form.selectedStd = "0";
  FetchedSTDCodeData.value=[];
}

const StdCodeLoad = async () => {

  try {
    const response = await DPAPI({
      con: PMIConncetion,
      action: "CKYC",
      process: "IndiaSTDStateCodeLoad",
      payload: {},
    });

    const Json_Data = response.PayLoad.data;

    if (Json_Data) {
      STDLoadData.value = Json_Data.map(x => ({
        value: x.std_code,
        text: `${x.std_name} [${x.std_code}]`
      }));
    }
  } catch (err) {
    console.error(err);
  }
};

const STDcodeGetFunction = async (Type) =>
{

  if(Type !== "SD"){

    if(Type === 'STDName' && !form.locationName?.trim() ){
      showAlertMask("Please Enter Location Name", locationNameRef.value)
      form.locationName = form.locationName?.trim();
      return;
    }
    else if(Type === 'STDCode' && !form.manualStdCode?.trim()){
      form.manualStdCode = form.manualStdCode?.trim();
      showAlertMask("Please Enter STD Code", manualStdCodeRef.value)
      return;
    }
    else
    {

      const PayLoad = {[Type === 'STDName' ? 'Std_Name' : 'Std_Code']:  (Type === 'STDName' ? form.locationName : form.manualStdCode)}

      // console.log(PayLoad);

      try {
        const response = await DPAPI({
          con: PMIConncetion,
          action: "CKYC",
          process: (Type === 'STDName' ? "IndiaSTDStateCodeName" : "IndiaSTDStateCodeSearch"),
          payload: PayLoad,
        });

        const Json_Data = response.PayLoad.data;

        if (Json_Data) {
          FetchedSTDCodeData.value=Json_Data;
        }

      } 
      catch (err) {
        console.error(err);
      }
    
    }

  }
  else{
    if(form.selectedStd == '0'){
      showAlertMask("Please Select STD Code", selectedStdRef.value)
      return;
    }
    else{
      SelectedSTDCode(form.selectedStd)
    }
  }
}

onMounted(() => {
  handleTabClick('STD Code');
  StdCodeLoad();
});

const emit = defineEmits(['close', 'std-selected']);

function SelectedSTDCode(StdCode) {
  emit('std-selected', StdCode);
  ShowSTDCodeSearch.value = false
  // emit('close', "false");
}

function closeModal() {
  emit('close', "false");
}

</script>

<style scoped>

.StdCdSearchContainer {font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;border-radius: 6px;overflow: hidden;width: 80%;margin: 10px auto;}
:where(div, span, label, section, input, select, button, p, li, select) {font-family: 'Jost', sans-serif !important; font-size: 14px;}
:deep(.MainDivflexrow){width: 100%;}
:deep(.MainDivflexrow .form-ui) {width: 100%;padding: 6px 10px;font-size: 13px;border-radius: 6px;border: 1px solid #dfe3ee;transition: border-color .2s, box-shadow .2s;}
:deep(.MainDivflexrow .form-ui:focus) {border-color: #93c5fd;box-shadow: 0 0 0 3px rgba(37,99,235,0.08);}
:deep(.btn-navy-submit){padding: 7px 16px;height:35px;font-size:14px;font-weight: bold;background: linear-gradient(to right, #4484BA, #004680);}
:deep(.SubTabContainer){width:65%;}
:deep(.ChipsTab .SubTab-active){color: #fff;background: linear-gradient(to right, #4484BA, #004680);font-weight: 600;}

.HeadDiv{top: 0;position: sticky;}
.Item,.Head{padding: 10px;color: black;box-sizing: border-box;border-top: 1px solid #ddd;border-left: 1px solid #ddd;}
.Head{background: linear-gradient(to right, #4484BA, #004680);font-weight: 600;color:white;text-align: center;}
.StdCodeCls{color: #004680;font-weight: 600;text-decoration: underline;}
.StdCode{width:70%;} .Snum{width:30%;text-align: center;}

.StdCodeDataReportContainer{border-radius: 8px;border: 1px solid #e2e8f0;background-color: #f8fafc;font-size: 0.95rem;
  color: #475569;width: 50%;margin: auto;overflow-x: auto;max-height: 470px;}
  .CmnReportWrap {display: flex;}
.MaskContainer{position: fixed;z-index: 22222222222222;top: 0px !important;left: 0px !important;bottom: 0px !important;right: 0px !important;background-color: rgba(0, 0, 0, 0.507) !important;}
.StdCdSearchContainer {font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;border-radius: 6px;overflow: hidden;
background: #fff;width: 70%;margin: 10px auto;}
/* .StdCdSearchHeader {background: linear-gradient(135deg, #39689f 0%, #1a2a5e 100%);text-align: center;padding: 8px 12px;} */
.StdCdSearchHeader {background:linear-gradient(to right, #4484BA, #004680);padding:22px 26px;display:flex;align-items:center;gap:14px;position:relative;overflow:hidden;}
.StdCdSearchHeader ::before{content:'';position:absolute;top:-30px;right:-30px;width:120px;height:120px;border-radius:50%;background:rgba(255,255,255,.06);}
.StdCdSearchHeader ::after{content:'';position:absolute;bottom:-20px;left:40%;width:80px;height:80px;border-radius:50%;background:rgba(255,255,255,.04);}
.StdCdSearchTitle {color: #fff;font-size: 14px;font-weight: 600;letter-spacing: 0.06em;}
.StdCdSearchDivCls {display: flex;align-items: center;padding: 10px 16px;gap: 10px;background: #fff;}
.StdCdSearchLabel {font-size: 12px;font-weight: 700;color: #1a2a5e;min-width: 148px;text-align: right;white-space: nowrap;}
.StdCdSearchInputDiv {display: flex;align-items: center;gap: 6px;}
.StdCdSearchselect,
.StdCdSearchinput {flex: 1;height: 28px;padding: 0 8px;border: 1px solid #c8c8d8;border-radius: 4px;font-size: 12px;font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;color: #222;background: #fff;outline: none;transition: border-color 0.2s;}
.StdCdSearchselect:focus,
.StdCdSearchinput:focus {border-color: #1a2a5e;box-shadow: 0 0 0 2px rgba(26, 42, 94, 0.12);}
.StdCdSearchbtn {height: 28px;padding: 0 12px;border: none;border-radius: 4px;font-size: 11px;font-weight: 700;cursor: pointer;white-space: nowrap;transition: opacity 0.15s, transform 0.1s;}
.StdCdSearchbtn:hover  { opacity: 0.88; }
.StdCdSearchbtn:active { transform: scale(0.97); }
.StdCdSearchbtn--primary { background: #1a2a5e;  color: #fff; }
.StdCdSearchbtn--search  { background: #2e2e2e; color: #fff; }
.StdCdSearchdivider {text-align: center;padding: 2px 0;background: #f5f5f8;border-top: 1px solid #e0e0ea;border-bottom: 1px solid #e0e0ea;}
.StdCdSearchdivider span {font-size: 11px;font-weight: 700;color: #8b008b;}
.StdCdSearchresults {padding: 10px 16px 14px;border-top: 2px solid #1a2a5e;background: #fafafa;}
.StdCdSearchtable {width: 100%;border-collapse: collapse;font-size: 12px;}
.StdCdSearchtable thead tr { background: #1a2a5e; color: #fff; }
.StdCdSearchtable th {padding: 6px 10px;text-align: left;font-weight: 600;font-size: 11px;letter-spacing: 0.04em;}
.StdCdSearchtable td {padding: 6px 10px;border-bottom: 1px solid #e8e8f0;color: #222;}
.StdCdSearchresult-row { cursor: pointer; transition: background 0.15s; }
.StdCdSearchresult-row:hover { background: #f0f4ff; }
.StdCdSearchselect-btn {background: #c0002a;color: #fff;border: none;border-radius: 3px;padding: 3px 10px;font-size: 11px;font-weight: 700;cursor: pointer;transition: opacity 0.15s;}
.StdCdSearchselect-btn:hover { opacity: 0.85; }
.StdCdSearchno-result {padding: 14px;text-align: center;font-size: 12px;color: #888;border-top: 1px solid #e0e0ea;}
.result-slide-enter-active { transition: all 0.2s ease; }
.result-slide-enter-from   { opacity: 0; transform: translateY(-6px); }
.StdCdSearchHeader { justify-content: space-between; } /* add to existing rule */
.hdr-close-btn {margin-left: auto;background: rgba(255,255,255,0.15);border: none;border-radius: 6px;width: 32px; height: 32px;
  display: flex; align-items: center; justify-content: center;cursor: pointer;color: #fff;transition: background 0.2s;}

.hdr-close-btn:hover { background: rgba(255,255,255,0.28); }
/* Header */
.StdCdSearchHeader {background: linear-gradient(to right, #4484BA, #004680);padding: 10px;text-align: center;}
.StdTabs {display: flex;border-bottom: 1px solid #e5e7eb;}
.StdTabs button {flex: 1;padding: 10px;background: #f3f4f6;border: none;cursor: pointer;font-size: 13px;font-weight: 600;}
.StdTabs button.active {background: #1a2a5e;color: #fff;}
.StdTabContent {padding: 16px;display: flex;align-items: center;column-gap: 20px;width: 50%;margin: auto;}
.StdTabContent label {display: block;font-size: 14px;font-weight: 600;margin-bottom: 6px;color: #374151;}
.StdCdSearchInputDiv {display: flex;gap: 10px;align-items: center;width: 70%;}
:deep(.MainDivflexrow .form-ui) {height: 36px;border-radius: 6px;border: 1px solid #d1d5db;}
.btn-primary {background: #1a2a5e;color: #fff;border: none;padding: 0 16px;border-radius: 6px;cursor: pointer;font-size: 12px;}
.btn-primary:hover {opacity: 0.9;}
.no-result {text-align: center;padding: 14px;font-size: 12px;color: #6b7280;border-top: 1px solid #eee;}
.hdr-icon {width: 40px;height: 40px;border-radius: 10px;background: rgba(255, 255, 255, .18);display: flex;align-items: center;
  justify-content: center;color: #fff;flex-shrink: 0;
}

</style>


