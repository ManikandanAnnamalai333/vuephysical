
<template>

  <span class="emp-search-trigger" @click="ShowEmpIdSearch = true" title="Search Employee">
   <!-- <i class="fa-solid fa-magnifying-glass"></i> -->
    <!-- <img src="/src/assets/SearchImage.png" class="SearchImgIcon"> -->
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
</svg>
  </span>

  <div class="help-mask-overlay" v-if="ShowEmpIdSearch">
    <div class="help-mask-panel">

      <div class="help-mask-header">
        <div class="help-mask-header-left">
          <i class="fas fa-id-badge help-mask-header-icon" aria-hidden="true"></i>
          <FormHeader content="Employee Id Search Mask" variant="prime" width="100%" headerAlign="center" textAlign="left" />
        </div>
        <!-- <button class="help-mask-close-btn" @click="emit('close')" >
          <span style="font-size:20px;">x</span>
        </button> -->
         <button class="help-mask-close-btn" @click="ShowEmpIdSearch = false" >
          <span style="font-size:20px;">x</span>
        </button>
      </div>

      <!-- Body -->
      <div class="help-mask-body">
        <div class="emp-search-body">
          <div class="emp-search-input-wrap">
            <AppInput FieldType="Name" v-model="form.EmpNameSearch" ref="EmpNameSearchRef" ErrorMessage="Enter Employee Name" placeholder="Enter Employee Name" :LabelVisible="true" :ErrorVisible="false" LabelCaption="Employee Name" maxlength="50" />
          </div>
          <div class="emp-search-btn-wrap">
            <BaseButton label="Search" variant="btn-navy-submit" icon="fas fa-search" iconPosition="left" @click="EmpNoSearchFunc" />
          </div>
        </div>

        <div class="EmpDetailReport" v-if="EmployeeDetailReport.length > 0">
          <div class="EmpDetailRowFlex EmpDetailHeaderDiv">
            <div class="EmpDetailHeadItem EmpId">Emp Id</div>
            <div class="EmpDetailHeadItem EmployeeName">Employee Name</div>
            <div class="EmpDetailHeadItem EmpAction">Action</div>
          </div>
          <div  v-for="(EmpData, i) in EmployeeDetailReport" :key="i" class="EmpDetailRowFlex EmpDetailItemDiv">
            <div class="EmpDetailHeadItem EmpId">{{EmpData.empno}}</div>
            <div class="EmpDetailHeadItem EmployeeName">{{EmpData.Empname}}</div>
            <div class="EmpDetailHeadItem EmpAction" style="text-align: center;">
               <span @click="SelectedEmpId(EmpData.empno,EmpData.EmployeeName,EmpData.Empname)"><i class="fa-solid fa-circle-check"></i></span>
              <!-- <BaseButton label="Select" variant="btn-navy-submit" icon="fas fa-check-circle" iconPosition="left" @click="SelectedEmpId(EmpData.empno,EmpData.EmployeeName,EmpData.Empname)" /> -->
            </div>
          </div>
        </div>

      </div>

    </div>
  </div>

  <AlertMask :visible="showAlert" :message="alertMessage" @close="closeAlert" />
  <FailureMask :visible="showFailure" :message="failureMessage" @close="closeFailure" />

</template>

<script setup>

  import AlertMask from '@/components/form/AlertMask.vue';
  import FailureMask from "@/components/form/FailureMask.vue";
  import { ref, reactive, onMounted, computed, watch, nextTick } from 'vue';
  import AppInput from "@/components/base/AppInput.vue";
  import { CommonAlertMask } from "@/composables/CommonAlertMask";
  import BaseButton from "@/components/base/Appbutton.vue";
  import FormHeader from "@/components/base/AppHeader.vue";
  import { useAuthStore } from "@/stores/authStore"
  import { HRAPI } from "@/services/CommonAPI";
  
  const authStore = useAuthStore();

  const Emp_No = authStore.empid;
  const Emp_Rgn = authStore.empregion;
  const Emp_Brn = authStore.empbranch;
  const EMPHRMSTRConncetion  = "SD005CN-07B2C13B52EF5BFD11F5A06F591C954A";
  
  const form = reactive({EmpNameSearch: ''})
  const EmpNameSearchRef = ref(null);
  const EmployeeDetailReport = ref([]);
  const ShowEmpIdSearch = ref(false);

  const emit = defineEmits(['SelectEmployeeId'])
  // const emit = defineEmits(['SelectEmployeeId', 'close'])



  // ── Alert Composable ──
  const {
    showAlert, alertMessage, showConfirm, confirmMessage,showAlertMask, closeAlert, askConfirm, onConfirmOk, onConfirmCancel,
    showSuccess, successMessage, successRefNo, showSuccessMask, closeSuccess,showFailure, failureMessage, showFailureMask, closeFailure
  } = CommonAlertMask();


  const EmpNoSearchFunc = async () => {

    if(form.EmpNameSearch.trim() === ''){
       showAlertMask("Please Enter Employee Name", EmpNameSearchRef.value);
       form.EmpNameSearch = form.EmpNameSearch.trim();
       return false;
    }
    else{

        const payload = {
          "empname": form.EmpNameSearch.trim()
        };

          try {
                const response = await HRAPI({
                  con: EMPHRMSTRConncetion,
                  action: "HR",
                  process: "EmplyeeIDSearch",
                  payload: payload,
                })
                const Json_Data = response.PayLoad;

                // console.log(Json_Data.data)

                if(Json_Data != null && Json_Data != "" && Json_Data != "undefined") {
                  if(Json_Data.data.length > 0){
                    EmployeeDetailReport.value=Json_Data.data; 
                    // console.log(EmployeeDetailReport.value)
                  }
                  else{
                     showFailureMask("No Data Found", null);
                  }
                }
                else{ 
                  console.log("No Data Found"); 
                }            
            } 
          catch (err) { console.error(err) }
    };

  }

  const SelectedEmpId = (EmpNum, EmpName) => {
    emit('SelectEmployeeId', { empid: EmpNum, empname: EmpName })
    ShowEmpIdSearch.value = false;
    // emit('close')
  }

  watch(
      () => form.EmpNameSearch,
      () => {EmployeeDetailReport.value = [];}
  );

</script>

<style scoped>

@import "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css";

.SearchImgIcon{width: 30px;height: 24px;}
:where(div, span, label, section, input, select, button, p, li, select) {
  font-family:'calibri'!important;word-wrap: break-word;}
.help-mask-overlay {position: fixed;inset: 0;background: rgba(0, 0, 0, 0.45);z-index: 1000;animation: overlayFadeIn 0.18s ease;
  align-items: center;}
.help-mask-panel {background: #ffffff;border-radius: 8px;width: 560px;max-width: 95vw;max-height: 90vh;display: flex;
  flex-direction: column;overflow: hidden;box-shadow: 0 8px 32px rgba(0, 0, 0, 0.22);animation: panelSlideIn 0.2s ease;
  width: 50%;margin:1% auto;}
.EmpDetailReport{overflow-y: auto;max-height: 400px;}
.help-mask-header {background: #1a3a6b;padding: 12px 18px;display: flex;align-items: center;justify-content: space-between;flex-shrink: 0;}
.help-mask-header-left {display: flex;align-items: center;gap: 10px;}
.help-mask-header-icon {font-size: 16px;color: #a8c4f0;}
.help-mask-header :deep(*) {color: #e8f0fb !important;font-size: 15px;font-weight: 500;}
.help-mask-close-btn {background: rgba(255, 255, 255, 0.12);border: 0.5px solid rgba(255, 255, 255, 0.22);border-radius: 6px;width: 28px;
  height: 28px;display: flex;justify-content: center;cursor: pointer;color: #e8f0fb;font-size: 13px;transition: background 0.15s;}
.help-mask-close-btn:hover {background: rgba(255, 255, 255, 0.22);}
.help-mask-body {padding: 20px 24px 24px;}
.emp-search-body {display: flex;align-items: center;gap: 10px;margin-bottom: 18px;justify-content: center;}
.emp-search-input-wrap {width: 450px;}
.emp-search-btn-wrap {flex: 0 0 auto;padding-bottom: 2px;}
.emp-search-results {border: 0.5px solid #d6dce8;border-radius: 6px;overflow: hidden;min-height: 0;}

:deep(.emp-search-input-wrap .input-wrapper){width: 62%;}
:deep(.input-wrapper){width: 40%;}
:deep(.MainDivflexrow){width: 100%;display: flex;column-gap: 10px;align-items: center;}
:deep(.btn-navy-submit){height:32px;font-size: 14px;}

.EmpDetailHeaderDiv{font-size: 14px;font-weight: bold;text-align: center;top: 0;position: sticky;
  background:#1c518f !important;color: white;}
.EmpDetailHeadItem{padding:8px;border-right: 1px solid #ddd;border-bottom: 1px solid #ddd;}
.EmpDetailRowFlex{display: flex;}
.EmpAction,.EmpId{width:20%;}
.EmployeeName{width:60%;}
.EmpId{border-left:1px solid #ddd;text-align: center;}
.fa-check-circle:before, .fa-circle-check:before {font-size: 20px;color: green;cursor: pointer;}

.emp-search-trigger {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 6px;
  border-radius: 4px;
  color: #1a3a6b;
  font-size: 18px;
  transition: background 0.15s;
}
.emp-search-trigger:hover {
  background: #e8f0fb;
}

/* .EmpDetailItemDiv .EmpAction{padding: 0px;} */

@media (max-width: 480px) {
  .emp-search-body {
    flex-direction: column;
    align-items: stretch;
  }
  .emp-search-btn-wrap {
    padding-bottom: 0;
  }
}

@keyframes overlayFadeIn {
  from { opacity: 0; }
  to   { opacity: 1; }
}

@keyframes panelSlideIn {
  from { opacity: 0; transform: translateY(-16px); }
  to   { opacity: 1; transform: translateY(0); }
}

</style>

