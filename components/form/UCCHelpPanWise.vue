<template>

  <div v-if="loading" class="loading-mask">
    <div class="spinner"></div>
    <div>Loading...</div>
  </div>

  <div class="UCCReportContainer">
    <div class="UCCReportFlexRow UCCReportFlexHeadRow">
        <div class="UCCCmnReportCells UCCSnum">#</div>
        <div class="UCCCmnReportCells UCCDpId">DP ID</div>
        <div class="UCCCmnReportCells UCCClientId">Client ID</div>
        <div class="UCCCmnReportCells UCCPan">PAN</div>
        <div class="UCCCmnReportCells UCCHolder">Holder</div>
        <div class="UCCCmnReportCells UCCExCode">Exchange Code</div>
        <div class="UCCCmnReportCells UCCSegCode">Segment Code</div>
        <div class="UCCCmnReportCells UCCTradeCode">Trading Menber Code</div>
        <div class="UCCCmnReportCells UCCCmId">CM ID</div>
        <div class="UCCCmnReportCells UCCClientCode">Client Code</div>
        <div class="UCCCmnReportCells UCCBPName">Bp Name</div>
        <div class="UCCCmnReportCells UCCBPSts">Bp Status</div>
    </div>
    <div v-for="(item, index) in UCCDetailsReport" :key="index"  class="UCCReportFlexRow UCCReportFlexItemRow">
        <div class="UCCCmnReportCells UCCSnum">{{ index + 1 }}</div>
        <div class="UCCCmnReportCells UCCDpId">{{ item.Dp_Id }}</div>
        <div class="UCCCmnReportCells UCCClientId">{{ item.Clnt_Id }}</div>
        <div class="UCCCmnReportCells UCCPan">{{ item.PAN }}</div>
        <div class="UCCCmnReportCells UCCHolder">{{ item.Holder_Indicator }}</div>
        <div class="UCCCmnReportCells UCCExCode">{{ item.Exchange_Code }}</div>
        <div class="UCCCmnReportCells UCCSegCode">{{ item.Segment_Code }}</div>
        <div class="UCCCmnReportCells UCCTradeCode">{{ item.Trading_Member_Code }}</div>
        <div class="UCCCmnReportCells UCCCmId">{{ item.CM_ID }}</div>
        <div class="UCCCmnReportCells UCCClientCode">{{ item.Unique_Client_Code }}</div>
        <div class="UCCCmnReportCells UCCBPName">{{ item.BP_Name }}</div>
        <div class="UCCCmnReportCells UCCBPSts">{{ item.BP_Stat }}</div>
    </div> 
  </div>

</template>

<script setup>

  import AlertMask from '@/components/form/AlertMask.vue';
  import FailureMask from "@/components/form/FailureMask.vue";
  import { CommonAlertMask } from "@/composables/CommonAlertMask";
  import BaseButton from "@/components/base/Appbutton.vue";
  import FormHeader from "@/components/base/AppHeader.vue";
  import { useAuthStore } from "@/stores/authStore";
  import { DPAPI } from '@/services/CommonAPI';

  import { ref, reactive, onMounted, computed, watch, nextTick } from 'vue';

  const authStore = useAuthStore();
  const Emp_No = authStore.empid;
  const Emp_Rgn = authStore.empregion;
  const Emp_Brn = authStore.empbranch;

  const Tdate = new Date().toLocaleDateString('en-GB');
  const PMIConncetion  = "SD002CN-97E56DFB12E854624249B5CE3390C90C";
  const loading = ref(false);

  const UCCDetailsReport   = ref([]);

  const props = defineProps({
    PanNumber: {
        type: String,
        default: ''
    }
 })

  onMounted(() => {
    // console.log(props.PanNumber)
    if (props.PanNumber) {
       GetUCCDataPanWise(props.PanNumber); 
    }
  });

  const GetUCCDataPanWise = async (PanNum) => {

    if(PanNum !== "" && PanNum !== null){
        
       loading.value = true;

       const payload = {"PAN" : PanNum}

        try {
      const response = await DPAPI({
        con: PMIConncetion,
        action: 'MutualFund',
        process: 'UCCHelpPanWise',
        payload: payload,
      });

    //   console.log(response)

      const FData = response.PayLoad.data;
      if (FData.length > 0) {

        // console.log(FData) 
        UCCDetailsReport.value = FData;


      } else {
        showFailureMask("No Data Found", null);
      }

    }
        catch (err) { console.error(err); }

        loading.value = false;
        
        }
    

    
  };

</script>


<style scoped>

  div, span, label, input, select, button, a, b, p {
  font-family: glametrix, Tahoma, Geneva, sans-serif !important;word-wrap: break-word;}

  .UCCReportContainer{width: 95%;margin: 10px auto;}
  .UCCreportWrap { border: 1px solid #e2e8f0; border-radius: 9px; overflow: hidden; overflow-x: auto; }
  .UCCReportFlexRow { display:flex; flex-wrap:wrap; }
  .UCCReportFlexHeadRow { background: linear-gradient(135deg,#1a2a6c 0%,#2a3d8f 90%,#1e5fa8 100%);}
  .UCCReportFlexHeadRow .UCCCmnReportCells {font-size: 11px;font-weight: 500;text-transform: uppercase;letter-spacing: .4px;
   color: white;padding: 11px 10px; border-right: 1px solid rgba(255,255,255,.12);}
  .UCCReportFlexHeadRow .UCCCmnReportCells:last-child { border-right: none; }
  .UCCReportFlexItemRow { border-bottom: 1px solid #ddd; transition: background .12s; }
  /* .UCCReportFlexItemRow:last-child { border-bottom: none; } */
  .UCCReportFlexItemRow:hover { background: #f8fbff; }
  .UCCReportFlexItemRow:nth-child(even) { background: #fafbff; }
  .UCCReportFlexItemRow:nth-child(even):hover { background: #f0f6ff; }
  .UCCCmnReportCells {padding: 10px; font-size: 13px; color: #1e293b;display: flex; align-items: center; overflow: hidden;
  border-right: 1px solid #ddd;}
  .UCCCmnReportCells:last-child { border-right: none; }


  .UCCSnum{width:3%;border-left: 1px solid #ddd;} .UCCDpId{width:6%;} .UCCClientId{width:6%;}
  .UCCPan{width:7%;} .UCCHolder{width:10%;} .UCCExCode{width:8%;} .UCCSegCode{width:10%;}
  .UCCTradeCode{width:11%;} .UCCClientCode{width:7%;} .UCCCmId{width:7%;} .UCCBPName{width:15%;} 
  .UCCBPSts{width:10%;border-right: 1px solid #ddd !important;}

</style>
