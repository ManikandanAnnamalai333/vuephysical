<template>
  <div class="app-wrapper">
    <header class="app-header">
      <div class="header-container">
        <div class="logo-group">
          <div class="logo-icon-wrapper"><i class="fas fa-file-invoice"></i></div>
          <h1>Physical Account Onboarding</h1>
        </div>
        <div class="header-status">
          <span class="status-badge"><i class="fas fa-shield-alt"></i> Secure Portal</span>
        </div>
      </div>
    </header>

    <div class="onboarding-container">
      <div class="navigation-wrapper">
        <NavigationBar activeTab="bank" />
      </div>
      <div v-html="branchNumber"></div>
      <div class="Main-card">
        <form @submit.prevent="LetStartBankCheck">
          <div class="acacopenDetPersonaltle">
            <div class="HoldersTemp" id="HoldersTemp1">
              <i class="fas fa-university Logoacicon" style="font-size: 24px; color: #1c355e;"></i>&nbsp;<font>Bank & Trading Details</font>
            </div>
          </div>
                  <div class="Ac_container_Flex" id="Ac_container_Flex_id">
                    <div class="Ac_container_Flex_row">
                      <div class="">
                        <div class="acacopenDetHomeflexrow1" style="width:100%;">
                          <label class="lblcls" for="Ac_IFSCTxt_Id">IFSC CODE</label>
                          <span class="text-input">
                            <input type="text" class="txtcls IfsccodeJs blurcls" maxlength="15" id="Ac_IFSCTxt_Id" @blur="IFSCFill" v-model="bankDetails.ifsc" placeholder="Type a IFSC Code ...">
                          </span>
                          <div id="IFSCError" class="error-message" v-show="errors.ifsc">{{ errors.ifsc }}</div>
                        </div>

                        <div class="acacopenDetHomeflexrow1" style="width:100%;">
                          <label class="lblcls" for="Ac_AccnoTxt_Id">AC Number</label>
                          <span class="text-input">
                            <input type="text" class="txtcls NumberJs blurcls" maxlength="16" id="Ac_AccnoTxt_Id" v-model="bankDetails.accountNumber" placeholder="Type a Account Number ...">
                          </span>
                          <div id="AcnoError" class="error-message" v-show="errors.accountNumber">{{ errors.accountNumber }}</div>
                        </div>

                        <div class="acacopenDetHomeflexrow1" style="width:100%;">
                          <label class="lblcls" for="Ac_BanknameDDL">Bank Name</label>
                          <span class="text-input">
                            <select class="txtcls blurcls" id="Ac_BanknameDDL" v-model="bankDetails.bankName">
                              <option value="0">Select Bank</option>
                            </select>
                          </span>
                          <div id="AcBankError" class="error-message" v-show="errors.bankName">{{ errors.bankName }}</div>
                        </div>

                        <div class="acacopenDetHomeflexrow1" style="width:100%;">
                          <label class="lblcls" for="BankAccType">Bank Account Type</label>
                          <span class="text-input">
                            <select class="txtcls blurcls" id="BankAccType" v-model="bankDetails.accountType">
                               <option value="0">Select Type</option>
                            </select>
                          </span>
                          <div id="AcBankTypeError" class="error-message" v-show="errors.accountType">{{ errors.accountType }}</div>
                        </div>

                        <div class="BankAddCon">
                          <div class="acacopenDetHomeflexrow1" style="width:100%;">
                            <label class="lblcls" for="Ac_MicrcodeTxt_Id">MICR Code</label>
                            <span class="text-input">
                              <input type="text" class="txtcls MicrcodeJs" maxlength="9" id="Ac_MicrcodeTxt_Id" v-model="bankDetails.micr" placeholder="Type a MICR Code ...">
                            </span>
                            <div id="MicrError" class="error-message" v-show="errors.micr">{{ errors.micr }}</div>
                          </div>
                          <div class="acacopenDetHomeflexrow1" style="width:100%;">
                            <label class="lblcls" for="Ac_Address1Txt_Id">Address Line-1</label>
                            <span class="text-input">
                              <input type="text" class="txtcls AddressJs" maxlength="50" id="Ac_Address1Txt_Id" v-model="bankDetails.address1" placeholder="Type a Address Line-1 ...">
                            </span>
                            <div id="AddressError-1" class="error-message" v-show="errors.address1">{{ errors.address1 }}</div>
                          </div>
                          <div class="acacopenDetHomeflexrow1" style="width:100%;">
                            <label class="lblcls" for="Ac_Address2Txt_Id">Address Line-2</label>
                            <span class="text-input">
                              <input type="text" class="txtcls AddressJs" maxlength="50" id="Ac_Address2Txt_Id" v-model="bankDetails.address2" placeholder="Type a Address Line-2 ...">
                            </span>
                          </div>
                          <div class="acacopenDetHomeflexrow1" style="width:100%;">
                            <label class="lblcls" for="Ac_Address3Txt_Id">Address Line-3</label>
                            <span class="text-input">
                              <input type="text" class="txtcls AddressJs" maxlength="50" id="Ac_Address3Txt_Id" v-model="bankDetails.address3" placeholder="Type a Address Line-3 ...">
                            </span>
                          </div>
                          <div class="acacopenDetHomeflexrow1" style="width:100%;">
                            <label class="lblcls" for="Ac_CityTxt_Id">City</label>
                            <span class="text-input">
                              <input type="text" class="txtcls CityJs" maxlength="50" id="Ac_CityTxt_Id" v-model="bankDetails.city" placeholder="Type a Address City ...">
                            </span>
                            <div id="AddressError-4" class="error-message" v-show="errors.city">{{ errors.city }}</div>
                          </div>
                          <div class="acacopenDetHomeflexrow1" style="width:100%;">
                            <label class="lblcls" for="Ac_PincodeTxt_Id">Pincode</label>
                            <span class="text-input">
                              <input type="text" class="txtcls PincodeJs" maxlength="6" id="Ac_PincodeTxt_Id" v-model="bankDetails.pincode" placeholder="Type a Pincode ...">
                            </span>
                            <div id="PincodeError" class="error-message" v-show="errors.pincode">{{ errors.pincode }}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div class="Ac_container_Flex_row">
                      <div class="Ac_Content_1">
                        <div class="acacopenDetHomeflexrow">
                          <label class="acacopenDetHomelab">Exchanges NSE&nbsp;&nbsp;& BSE</label>
                        </div>
                        <br>
                        <div class="acacopenDetHomeflexrow">
                          <label class="acacopenDetHomelab">Segments</label> 
                          <div class="container containerflex containertop">
                            <div class="round1">
                              <div class="round">
                                <input type="checkbox" class="Accheckbox" id="ModeofTrdCash" v-model="segments.cash" checked disabled>
                                <label for="ModeofTrdCash"></label>
                                <span class="accheckboxspan">CASH & MUTUAL FUND</span>
                              </div>
                            </div>
                            <div class="round1">
                              <div class="round">
                                <input type="checkbox" class="Accheckbox" id="ModeofTrdFO" v-model="segments.fo">
                                <label for="ModeofTrdFO"></label>
                                <span class="accheckboxspan">F&O CURRENCY</span>
                              </div>
                            </div>
                          </div>
                          <div class="round1" style="width: 68%;">
                            <div class="round">
                              <input type="checkbox" class="Accheckbox" id="ModeofTrdMcx" v-model="segments.mcx">
                              <label for="ModeofTrdMcx"></label>
                              <span class="accheckboxspan">COMMODITY DERIVATIVES (MCX)</span>
                            </div>
                          </div>
                        </div>
                        <br>
                        <div class="acacopenDetHomeflexrow">
                          <label class="acacopenDetHomelab">Mode Of Trade</label> 
                          <div class="container containerflex containertop">
                            <div class="round1">
                              <div class="round">
                                <input type="checkbox" class="Accheckbox" id="TradeInternetCheck" v-model="tradeMode.internet" disabled>
                                <label for="TradeInternetCheck"></label>
                                <span class="accheckboxspan">INTERNET TRADING</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <br>
                        <div class="acacopenDetHomeflexrow">
                          <div class="TradingimageFlex">
                            <div class="TradingimageFlexrow">
                              <div class="acacopenDetHomeflexrow">
                                <label class="acacopenDetHomelabavail" style="margin-bottom: 10px;display: inline-block;">Schedule of Scheme</label> 
                                <div class="acmsg">I/We have read and understood the <span style="font-weight: bold;color:#0064ff;font-size: 13px;" @click="SchemeDetailsMask('SCH')" class="Factalink">SCHEME DETAILS</span> and hereby accept the same.</div>
                              </div>
                              <br>
                              <div class="acacopenDetHomeflexrow">
                                <label class="acacopenDetHomelabavail" for="AcDDPI_Check" style="margin-bottom: 10px;display: inline-block;">DDPI Form</label> 
                                <div class="acmsg"><input type="checkbox" name="AcDDPI_Check" id="AcDDPI_Check" v-model="ddpiAccepted" @click="DDPI_Checked_click()">I/We have read and understood the <span style="font-weight: bold;color:#0064ff;font-size: 13px;" @click="SchemeDetailsMask('DDPI')" class="Factalink">DDPI FORM</span> and hereby accept the same.</div>
                              </div>
                              <br>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div id="Footerbtndiv" style="width: 100%; margin-top: 2rem;">
                    <div id="Message_Container" class="error-message" v-show="message" style="justify-content: center; margin-bottom: 1rem; font-size: 1rem;">{{ message }}</div>
                    <center>
                      <button type="submit" class="Ac_Btn" id="Ac_VerifyBtn_Id">Continue</button>
                    </center>
                    <br>
                    <br>
                  </div>
                </form>
      </div>
    </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import NavigationBar from './NavigationBar.vue';

const router = useRouter();

const branchNumber = ref('');
const bankDetails = reactive({
  ifsc: '',
  accountNumber: '',
  bankName: '0',
  accountType: '0',
  micr: '',
  address1: '',
  address2: '',
  address3: '',
  city: '',
  pincode: '',
});

const segments = reactive({
  cash: true,
  fo: false,
  mcx: false,
});

const tradeMode = reactive({
  internet: true,
});

const ddpiAccepted = ref(false);
const message = ref('');
const errors = reactive({
  ifsc: '',
  accountNumber: '',
  bankName: '',
  accountType: '',
  micr: '',
  address1: '',
  city: '',
  pincode: '',
});

const IFSCFill = async () => {
  if (bankDetails.ifsc.length > 0) {
    console.log(`Fetching details for IFSC: ${bankDetails.ifsc}`);
    try {
      // In a real app, you would fetch this from your backend which calls the ashx handler
      // const response = await fetch(`/api/IfscDetail?IFSC=${bankDetails.ifsc.toUpperCase()}`);
      // const data = await response.json();
      const data = { Status: "VALID", BankCode: "SOMEBANK", MicrCode: "123456789", BrnAddr1: "123 Main St", BrnCity: "Anytown", Pin: "123456" }; // Mock data
      if (data.Status.toUpperCase() === "VALID") {
        bankDetails.bankName = data.BankCode;
        bankDetails.micr = data.MicrCode;
        bankDetails.address1 = data.BrnAddr1;
        bankDetails.city = data.BrnCity;
        bankDetails.pincode = data.Pin;
      } else {
        alert("Invalid IFSC Code.");
      }
    } catch (error) {
      console.error("Failed to fetch IFSC details", error);
    }
  }
};

const validate = () => {
    let isValid = true;
    Object.keys(errors).forEach(key => errors[key] = '');

    if (!bankDetails.ifsc) {
        errors.ifsc = 'Please, Enter IFSC Code..!';
        isValid = false;
    }
    if (!bankDetails.accountNumber) {
        errors.accountNumber = 'Please, Enter Your Account Number..!';
        isValid = false;
    } else if (bankDetails.accountNumber.length < 5) {
        errors.accountNumber = 'Please, Enter Valid Bank Account Number';
        isValid = false;
    }
    if (bankDetails.bankName === '0') {
        errors.bankName = 'Please, Select Your Bank Name';
        isValid = false;
    }
    if (bankDetails.accountType === '0') {
        errors.accountType = 'Please, Select Your Bank Type';
        isValid = false;
    }
    if (!bankDetails.address1) {
        errors.address1 = 'Please, Enter Your Address Line-1';
        isValid = false;
    }
    if (!bankDetails.city) {
        errors.city = 'Please, Enter Your City';
        isValid = false;
    }
    if (!bankDetails.pincode) {
        errors.pincode = 'Please, Enter Your Pincode';
        isValid = false;
    }
    if (!ddpiAccepted.value) {
        alert("Please, Select DDPI Declaration");
        isValid = false;
    }

    return isValid;
}

const LetStartBankCheck = () => {
  if (validate()) {
    console.log("Validation passed. Submitting bank details:", bankDetails);
    // Here you would make an API call to your backend to save the data
    // For now, we'll just navigate to the next page
    router.push('/nominee'); // Placeholder for next page
  } else {
    console.log("Validation failed.");
  }
};

const DDPI_Checked_click = () => {
  if (!ddpiAccepted.value) {
    // The original code had an alert here. You might want to handle this differently.
    console.log("DDPI unchecked");
  }
};

const SchemeDetailsMask = (type) => {
  alert(`Showing details for ${type}`);
  // PDF viewer logic would go here
};

onMounted(() => {
  console.log('Bank details component mounted.');
});
</script>

<style scoped>
@import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css');
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

.app-wrapper { min-height: 100vh; background-color: #f8fafc; padding-bottom: 3rem; font-family: 'Inter', system-ui, -apple-system, sans-serif; }
.app-header { background: #ffffff; border-bottom: 1px solid #e2e8f0; padding: 1.25rem 0; position: sticky; top: 0; z-index: 50; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.02); margin-bottom: 2.5rem; }
.header-container { max-width: 1200px; margin: 0 auto; padding: 0 1.5rem; display: flex; justify-content: space-between; align-items: center; }
.logo-group { display: flex; align-items: center; gap: 1rem; }
.logo-icon-wrapper { background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%); color: #ffffff; width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; border-radius: 12px; font-size: 1.25rem; box-shadow: 0 4px 10px rgba(59, 130, 246, 0.3); }
.logo-group h1 { font-size: 1.35rem; font-weight: 700; color: #0f172a; margin: 0; letter-spacing: -0.02em; }
.status-badge { display: inline-flex; align-items: center; gap: 0.375rem; background: #f0fdf4; color: #15803d; padding: 0.375rem 0.875rem; border-radius: 9999px; font-size: 0.75rem; font-weight: 700; border: 1px solid #bbf7d0; text-transform: uppercase; letter-spacing: 0.05em; }

.onboarding-container { max-width: 1200px; margin: 0 auto; padding: 0 1.5rem; box-sizing: border-box; }
.navigation-wrapper { margin-bottom: 2rem; }

.Main-card { background: #ffffff; border: 1px solid #e2e8f0; border-radius: 1.25rem; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.01); padding: 3rem; box-sizing: border-box; width: 100%; transition: box-shadow 0.3s ease; }
.acacopenDetmaindiv { width: 100%; }
.acacopenDetPersonaltle { padding-bottom: 0.875rem; margin-bottom: 2.5rem; font-size: 1.25rem; font-weight: 700; border-bottom: 2px solid #f1f5f9; color: #0f172a; display: flex; align-items: center; justify-content: space-between; }
.HoldersTemp { display: flex; align-items: center; gap: 0.875rem; }
.HoldersTemp font { color: #0f172a; }
.HoldersTemp span { color: #64748b; font-weight: 500; font-size: 0.95rem; }
.Logoacicon { width: 36px; border-radius: 50%; box-shadow: 0 2px 4px rgba(0,0,0,0.05); }

.Ac_container_Flex { display: flex; gap: 2.5rem; flex-wrap: wrap; width: 100%; }
.Ac_container_Flex_row { flex: 1; min-width: calc(50% - 1.25rem); display: flex; flex-direction: column; gap: 1.75rem; box-sizing: border-box; }
.acacopenDetHomeflexrow1 { display: flex; flex-direction: column; width: 100%; position: relative; }

.lblcls { font-size: 0.75rem; font-weight: 700; color: #64748b; margin-bottom: 0.5rem; display: block; text-transform: uppercase; letter-spacing: 0.05em; }
.text-input { width: 100%; display: block; position: relative; }
.txtcls { width: 100%; padding: 0.875rem 1.125rem; font-size: 0.95rem; color: #1e293b; border: 1px solid #cbd5e1; border-radius: 0.5rem; background-color: #f8fafc; transition: all 0.2s ease; box-sizing: border-box; font-family: inherit; resize: vertical; min-height: 40px; }
textarea.txtcls { min-height: 100px; }
.txtcls:hover { border-color: #94a3b8; }
.txtcls:focus { outline: none; border-color: #3b82f6; box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.15); background-color: #ffffff; }
.txtcls::placeholder { color: #94a3b8; }

.error-message { color: #ef4444; font-size: 0.8rem; margin-top: 0.375rem; min-height: 1rem; font-weight: 500; display: flex; align-items: center; gap: 0.25rem; }
.error-message::before { content: "•"; color: #ef4444; }

.radio-options { display: flex; gap: 2rem; margin-top: 0.25rem; }
.radio-options label { display: flex; align-items: center; cursor: pointer; font-size: 0.95rem; color: #475569; font-weight: 500; transition: color 0.2s ease; }
.radio-options label:hover { color: #0f172a; }
.radio-options input[type="radio"] { margin-right: 0.625rem; accent-color: #2563eb; width: 1.25rem; height: 1.25rem; cursor: pointer; }

.acmsg { font-size: 0.95rem; color: #475569; display: flex; align-items: center; gap: 0.75rem; line-height: 1.5; background: #f8fafc; padding: 1rem; border-radius: 0.5rem; border: 1px solid #e2e8f0; margin-top: 0.5rem; }
.acmsg input[type="checkbox"] { width: 1.25rem; height: 1.25rem; cursor: pointer; accent-color: #2563eb; flex-shrink: 0; }

.Ac_Btn { background: linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%); color: #ffffff; padding: 1rem 2.5rem; font-size: 1rem; font-weight: 600; border: none; border-radius: 0.5rem; cursor: pointer; transition: all 0.3s ease; min-width: 200px; display: inline-flex; justify-content: center; align-items: center; text-transform: uppercase; letter-spacing: 0.025em; box-shadow: 0 4px 6px -1px rgba(37, 99, 235, 0.2); gap: 0.5rem; }
.Ac_Btn:hover { transform: translateY(-2px); box-shadow: 0 10px 15px -3px rgba(37, 99, 235, 0.3); background: linear-gradient(135deg, #1e3a8a 0%, #1d4ed8 100%); }
.Ac_Btn:active { transform: translateY(0); box-shadow: 0 2px 4px -1px rgba(37, 99, 235, 0.2); }

.Ac_Btn_Confirm { background: linear-gradient(135deg, #16a34a 0%, #22c55e 100%); color: #ffffff; padding: 1rem 2.5rem; font-size: 1rem; font-weight: 600; border: none; border-radius: 0.5rem; cursor: pointer; transition: all 0.3s ease; min-width: 200px; display: inline-flex; justify-content: center; align-items: center; text-transform: uppercase; letter-spacing: 0.025em; box-shadow: 0 4px 6px -1px rgba(34, 197, 94, 0.2); gap: 0.5rem; }
.Ac_Btn_Confirm:hover { transform: translateY(-2px); box-shadow: 0 10px 15px -3px rgba(34, 197, 94, 0.3); background: linear-gradient(135deg, #15803d 0%, #16a34a 100%); }
.Ac_Btn_Confirm:active { transform: translateY(0); box-shadow: 0 2px 4px -1px rgba(34, 197, 94, 0.2); }

.delete-btn { background: #fee2e2; color: #ef4444; border: none; border-radius: 0.5rem; width: 36px; height: 36px; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.2s; }
.delete-btn:hover { background: #fca5a5; color: #b91c1c; }

/* Custom styles for Bank Component */
.BankAddCon { display: flex; flex-direction: column; gap: 1.25rem; margin-top: 1.5rem; padding-top: 1.5rem; border-top: 1px dashed #cbd5e1; }
.acacopenDetHomeflexrow { margin-bottom: 2rem; }
.acacopenDetHomelab, .acacopenDetHomelabavail { font-size: 1.05rem; font-weight: 700; color: #1e293b; margin-bottom: 1rem; display: block; letter-spacing: -0.01em; }
.containerflex { display: flex; flex-direction: column; gap: 1rem; }

.round1 { padding: 1rem 1.25rem; border: 1px solid #e2e8f0; border-radius: 0.75rem; background-color: #f8fafc; display: flex; align-items: center; transition: all 0.2s ease; cursor: pointer; }
.round1:hover { border-color: #cbd5e1; background-color: #f1f5f9; }

.round { position: relative; width: 24px; height: 24px; flex-shrink: 0; }
.round label { background-color: #ffffff; border: 2px solid #cbd5e1; border-radius: 50%; cursor: pointer; height: 24px; left: 0; position: absolute; top: 0; width: 24px; box-sizing: border-box; transition: all 0.2s ease; }
.round label:after { border: 2px solid #ffffff; border-top: none; border-right: none; content: ""; height: 6px; left: 5px; opacity: 0; position: absolute; top: 6px; transform: rotate(-45deg); width: 12px; box-sizing: border-box; transition: opacity 0.2s ease; }
.round input[type="checkbox"] { visibility: hidden; margin: 0; }
.round input[type="checkbox"]:checked + label { background-color: #10b981; border-color: #10b981; }
.round input[type="checkbox"]:checked + label:after { opacity: 1; }
.accheckboxspan { font-size: 0.95rem; font-weight: 600; color: #334155; margin-left: 1rem; cursor: pointer; }

.Factalink { color: #2563eb; font-weight: 600; cursor: pointer; text-decoration: none; transition: color 0.2s; border-bottom: 1px solid transparent; }
.Factalink:hover { color: #1d4ed8; border-bottom-color: #1d4ed8; }
</style>