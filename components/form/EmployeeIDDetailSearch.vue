
<template>
 
  <span class="emp-search-trigger" @click="ShowEmpIdSearch = true" title="Search Employee">
   <!-- <i class="fa-solid fa-magnifying-glass" style="font-size: 18px;"></i> -->
    <img src="/src/assets/SearchImage.png" class="SearchImgIcon">
  </span>

  <div class="EmplDtlRptBodyComtainer" v-if="ShowEmpIdSearch">
    <div class="EmplDtlRptMainBox">

      <div style="position: relative;">
        <!-- <div class="EmplDtlRptCloseBtn" @click="emit('close')" > -->
        <div class="EmplDtlRptCloseBtn" @click="ShowEmpIdSearch = false" >
            <span class="CloseSpan">x</span>
        </div>
      </div>  
        
      <!-- <Tablecomponent  :rows="EmployeeDetailReport"  :pagination="false" :search="true" auto >
         <template #cell-action="{ row }">
          <span @click="SelectedEmpId(row['Employee Id'], row['Employee Name'])" style="cursor:pointer;color:green">
            <i class="fa-solid fa-circle-check"></i>
          </span>
        </template>
      </Tablecomponent> -->

       <div style="margin-bottom: 15px;text-align: center;width: 350px">
        <input v-model="searchText" type="text" placeholder="Search Employee Details" class="EmpSearchInput form-ui"/>
      </div>

      <div class="EmpDetailReport" v-if="filteredEmployees.length > 0">
          <div class="EmpDetailRowFlex EmpDetailHeaderDiv">
            <div class="EmpDetailHeadItem EmpRgn">Region Name</div>
            <div class="EmpDetailHeadItem EmpBrn">Branch Name</div>
            <div class="EmpDetailHeadItem EmpId">Emp Id</div>
            <div class="EmpDetailHeadItem EmpName">Employee Name</div>
            <div class="EmpDetailHeadItem EmpDesign">Designation</div>
            <div class="EmpDetailHeadItem EmpAction">Action</div>
          </div>
          <div  v-for="(EmpData, i) in filteredEmployees" :key="i" class="EmpDetailRowFlex EmpDetailItemDiv">
            <div class="EmpDetailHeadItem EmpRgn">{{EmpData.Rgn_Name}}</div>
            <div class="EmpDetailHeadItem EmpBrn">{{EmpData.Brn_Name}}</div>
            <div class="EmpDetailHeadItem EmpId">{{EmpData.EmpNo}}</div>
            <div class="EmpDetailHeadItem EmpName">{{EmpData.Empname}}</div>
            <div class="EmpDetailHeadItem EmpDesign">{{EmpData.Designation}}</div>
            <div class="EmpDetailHeadItem EmpAction" style="text-align: center;">
              <span @click="SelectedEmpId(EmpData.EmpNo,EmpData.Empname)"><i class="fa-solid fa-circle-check"></i></span>
              <!-- <BaseButton label="Select" variant="btn-navy-submit" icon="fas fa-check-circle" iconPosition="left" @click="SelectedEmpId(EmpData.empno,EmpData.EmployeeName,EmpData.Empname)" /> -->
            </div>
          </div>
        </div>

    </div>
  </div>

</template>

<script setup>

  import { ref, reactive, onMounted, watch , computed } from 'vue';
  import AppInput from "@/components/base/AppInput.vue";
  import { CommonAlertMask } from "@/composables/CommonAlertMask";
  import FormHeader from "@/components/base/AppHeader.vue";
  import { useAuthStore } from "@/stores/authStore"
  import { HRAPI } from "@/services/CommonAPI";
  import Tablecomponent from  "@/components/form/Tablecomponent.vue"
  
  const authStore = useAuthStore();

  const Emp_No = authStore.empid;
  const Emp_Rgn = authStore.empregion;
  const Emp_Brn = authStore.empbranch;
  const EMPHRMSTRConncetion  = "SD005CN-07B2C13B52EF5BFD11F5A06F591C954A";
  
  const EmployeeDetailReport = ref([]);
  const ShowEmpIdSearch = ref(false);
  // const emit = defineEmits(['SelectEmployeeId', 'close'])
  const emit = defineEmits(['SelectEmployeeId']);
  const searchText = ref('');

  // ── Alert Composable ──
  const {
    showAlert, alertMessage, showConfirm, confirmMessage,showAlertMask, closeAlert, askConfirm, onConfirmOk, onConfirmCancel,
    showSuccess, successMessage, successRefNo, showSuccessMask, closeSuccess,showFailure, failureMessage, showFailureMask, closeFailure
  } = CommonAlertMask();


    onMounted(() => {
       EmpNoSearchFunc();
    });

  const EmpNoSearchFunc = async () => {

    const payload = {
      "Option_Head": null
    };

    try {
        
      const response = await HRAPI({
          con: EMPHRMSTRConncetion,
          action: "HR",
          process: "EmplyeeIDDetailSearch",
          payload: payload,
      })
                
      const Json_Data = response.PayLoad;
      // console.log(Json_Data.data)

      if(Json_Data != null && Json_Data != "" && Json_Data != "undefined") {
          if(Json_Data.data.length > 0){

            // console.log(Json_Data.data)

          // EmployeeDetailReport.value = Json_Data.data?.map(x => ({
          //   RegionName: x.Rgn_Name,BranchName: x.Brn_Name,EmployeeId: x.EmpNo,EmployeeName: x.Empname,
          //   Status: x.Status,Designation: x.Designation})) || [];

           EmployeeDetailReport.value = Json_Data.data || [];

            // console.log(EmployeeDetailReport.value)
          
          }
      }
      else{ 
        console.log("No Data Found"); 
      }            
    } 

    catch (err) { console.error(err) }

  }

  const SelectedEmpId = (EmpNum, EmpName) => {
    emit('SelectEmployeeId', { empid: EmpNum, empname: EmpName })
    ShowEmpIdSearch.value = false;
    // emit('close')
  }

  const filteredEmployees = computed(() => {
    if (!searchText.value) {
      return EmployeeDetailReport.value
    }

    const search = searchText.value.toLowerCase()

    return EmployeeDetailReport.value.filter((emp) => {
      return (
        String(emp.Rgn_Name || '').toLowerCase().includes(search) ||
        String(emp.Brn_Name || '').toLowerCase().includes(search) ||
        String(emp.EmpNo || '').toLowerCase().includes(search) ||
        String(emp.Empname || '').toLowerCase().includes(search) ||
        String(emp.Designation || '').toLowerCase().includes(search)
      )
    })
  })

</script>

<style scoped>

@import "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css";

.SearchImgIcon{width: 30px;height: 24px;}
:deep(*) {font-family: Calibri !important;font-size:15px;}
:where(div, span, label, section, input, select, button, p, li, select , td,tr,th) {
  font-family:'calibri' !important;word-wrap: break-word;}
:deep(.search-bar){margin: 1% auto;}
.EmplDtlRptMainBox{background-color: white;width: 80%;border-radius: 5px;margin: 1% auto;height: auto;padding: 20px;
 box-shadow: rgba(229, 227, 232, 0.25) 0px 54px 55px, rgba(229, 227, 232, 0.25) 0px -12px 30px, rgba(0, 0, 0, 0.12) 0px 4px 6px,
 rgba(0, 0, 0, 0.17) 0px 12px 13px, rgba(0, 0, 0, 0.09) 0px -3px 5px;}
.EmplDtlRptBodyComtainer {position: fixed;inset: 0;background: rgba(0, 0, 0, 0.45);z-index: 1000;animation: overlayFadeIn 0.18s ease;
  align-items: center;}
.EmplDtlRptCloseBtn {background: rgba(255, 255, 255, 0.12);border: 0.5px solid rgba(255, 255, 255, 0.22);border-radius: 6px;width:100%;
  height: 28px;display: flex;justify-content: end;cursor: pointer;color: #e8f0fb;font-size: 13px;transition: background 0.15s;}
.EmplDtlRptCloseBtn:hover {background: rgba(255, 255, 255, 0.22);}
.CloseSpan{font-size: 22px;width: 30px;height: 30px;align-items: center;display: flex;color: white;background: red;
 border-radius: 50%;justify-content: center;padding: 0px 3px 5px 3px;border: 1px solid #ddd;}
:deep(.header-label){font-size:15px;}

.EmpDetailReport{overflow-y: auto;max-height: 400px;}
.EmpDetailHeaderDiv{font-size: 14px;font-weight: bold;text-align: center;top: 0;position: sticky;
  background:#1c518f !important;color: white;}
.EmpDetailHeadItem{padding:8px;border-right: 1px solid #ddd;border-bottom: 1px solid #ddd;}
.EmpDetailRowFlex{display: flex;flex-wrap: wrap;}
.EmpAction{width:5%;}
.EmpId{width:10%;}
.EmpName,.EmpBrn{width:26%;}
.EmpRgn{width:18%;border-left:1px solid #ddd;}
.EmpDesign{width:15%;}
.fa-check-circle:before, .fa-circle-check:before {font-size: 20px;color: green;cursor: pointer;}
.form-ui{width: 40%;height: 40px;padding: 0 .85rem;border: 1.5px solid #d0d8e8;border-radius: 10px;font-size: .88rem;
color: var(--text);transition: border-color .2s, box-shadow .2s, background .2s;outline: none;margin: auto;}
.form-ui:hover {border-color: #94a3b8;}
.form-ui:focus {border-color: #4a90d9;background: #fff;box-shadow: 0 0 0 3px rgba(74, 144, 217, .12);}
.fa-classic, .fa-regular, .fa-solid, .far, .fas {font-family: "Font Awesome 6 Free" !important;}

.emp-search-trigger {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  /* padding: 6px; */
  border-radius: 4px;
  color: #1a3a6b;
  font-size: 18px !important;
  transition: background 0.15s;
}
.emp-search-trigger:hover {
  background: #e8f0fb;
}



</style>

