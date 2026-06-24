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
        <NavigationBar activeTab="confirm" />
      </div>

      <div class="Main-card">
        <form @submit.prevent="submitForm">
          <div class="acacopenDetPersonaltle">
            <div class="HoldersTemp">
              <i class="fas fa-check-circle Logoacicon" style="font-size: 24px; color: #16a34a;"></i>&nbsp;<font>Final Submission</font>
            </div>
          </div>

          <div class="Ac_container_Flex">
            <div class="Ac_container_Flex_row" style="min-width: 100%;">
              <div class="acacopenDetHomeflexrow1">
                <label class="lblcls" for="remarks">Remarks</label>
                <span class="text-input">
                  <textarea
                    id="remarks"
                    class="txtcls"
                    v-model="remarks"
                    maxlength="150"
                    placeholder="Provide any final comments or remarks before submitting..."
                    rows="4"
                  ></textarea>
                </span>
              </div>
            </div>
          </div>

          <div id="Footerbtndiv" style="width: 100%; margin-top: 2.5rem;">
            <div class="error-message" v-show="errorMessage" style="text-align: center; margin-bottom: 1rem; font-size: 1rem;">{{ errorMessage }}</div>
            <center>
              <button type="submit" class="Ac_Btn_Confirm" id="Ac_VerifyBtn_Id">
                <i class="fas fa-paper-plane"></i>&nbsp;Confirm & Submit Application
              </button>
            </center>
            <br><br>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import NavigationBar from './NavigationBar.vue';

const router = useRouter();
const remarks = ref('');
const errorMessage = ref('');

const submitForm = async () => {
  errorMessage.value = '';
  console.log('Submitting application with remarks:', remarks.value);

  // This simulates the logic from AccountOpenReasonReject.aspx.cs.
  // In a real application, this would be a single API call to your backend.
  try {
    // const response = await fetch('/api/finalize-application', { ... });
    // if (!response.ok) throw new Error('Failed to submit application');
    
    console.log('Application submitted successfully!');
    const ackNo = 'ACK123456'; // Mock AckNo from session/store
    router.push(`/SuccessPage?Flag=241&AckNo=${ackNo}`);

  } catch (error) {
    errorMessage.value = error.message;
    console.error('Submission error:', error);
  }
};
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

.Ac_Btn { background: linear-gradient(135deg, #16a34a 0%, #22c55e 100%); color: #ffffff; padding: 1rem 2.5rem; font-size: 1rem; font-weight: 600; border: none; border-radius: 0.5rem; cursor: pointer; transition: all 0.3s ease; min-width: 200px; display: inline-flex; justify-content: center; align-items: center; text-transform: uppercase; letter-spacing: 0.025em; box-shadow: 0 4px 6px -1px rgba(34, 197, 94, 0.2); gap: 0.5rem; }
.Ac_Btn:hover { transform: translateY(-2px); box-shadow: 0 10px 15px -3px rgba(34, 197, 94, 0.3); background: linear-gradient(135deg, #15803d 0%, #16a34a 100%); }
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

.acmsg { font-size: 0.95rem; color: #475569; display: flex; align-items: flex-start; gap: 0.75rem; line-height: 1.6; background: #f8fafc; padding: 1.25rem; border-radius: 0.75rem; border: 1px solid #e2e8f0; }
.acmsg input[type="checkbox"] { width: 1.25rem; height: 1.25rem; margin-top: 0.125rem; cursor: pointer; accent-color: #2563eb; flex-shrink: 0; }
.Factalink { color: #2563eb; font-weight: 600; cursor: pointer; text-decoration: none; transition: color 0.2s; border-bottom: 1px solid transparent; }
.Factalink:hover { color: #1d4ed8; border-bottom-color: #1d4ed8; }
</style>