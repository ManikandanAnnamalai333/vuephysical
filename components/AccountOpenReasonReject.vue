<template>
  <div class="onboarding-container">
    <div class="header">
      <h1>Physical Account Onboarding</h1>
    </div>

    <NavigationBar activeTab="reject" />

      <div class="main-form-card">
        <div class="form-scroll-container">
          <div class="form-section">
            <h2 class="section-title">
              <i class="fas fa-comment-dots"></i> Final Remarks
            </h2>
            <div class="form-group">
              <label for="remarks">Remarks</label>
              <textarea
                id="remarks"
                v-model="remarks"
                class="form-control"
                maxlength="150"
                placeholder="Provide additional details or comments for rejection/pending status..."
                rows="4"
              ></textarea>
            </div>
          </div>
        </div>

        <div class="form-actions">
           <div class="error-message" v-show="errorMessage">{{ errorMessage }}</div>
          <div class="button-group">
            <button type="button" class="submit-button primary-btn" @click="submitRemarks">Confirm Remarks</button>
          </div>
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

const submitRemarks = () => {
  errorMessage.value = '';
  if (!remarks.value.trim()) {
    errorMessage.value = 'Remarks cannot be empty.';
    return;
  }
  console.log('Submitting final remarks:', remarks.value);
  
  // Simulate backend submission logic
  try {
    console.log('Application finalized successfully.');
    const ackNo = 'ACK123456'; // Mock AckNo from store/session
    router.push(`/SuccessPage?Flag=241&AckNo=${ackNo}`);
  } catch (error) {
    errorMessage.value = 'Failed to submit application. Please try again.';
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
.acacopenDetPersonaltle { padding-bottom: 0.875rem; margin-bottom: 2.5rem; font-size: 1.25rem; font-weight: 700; border-bottom: 2px solid #f1f5f9; color: #0f172a; display: flex; align-items: center; justify-content: space-between; }
.HoldersTemp { display: flex; align-items: center; gap: 0.875rem; }
.HoldersTemp font { color: #0f172a; }
.Logoacicon { width: 36px; border-radius: 50%; box-shadow: 0 2px 4px rgba(0,0,0,0.05); }

.Ac_container_Flex { display: flex; gap: 2.5rem; flex-wrap: wrap; width: 100%; }
.Ac_container_Flex_row { flex: 1; min-width: calc(50% - 1.25rem); display: flex; flex-direction: column; gap: 1.75rem; box-sizing: border-box; }
.acacopenDetHomeflexrow1 { display: flex; flex-direction: column; width: 100%; position: relative; }

.lblcls { font-size: 0.75rem; font-weight: 700; color: #64748b; margin-bottom: 0.5rem; display: block; text-transform: uppercase; letter-spacing: 0.05em; }
.text-input { width: 100%; display: block; position: relative; }
.txtcls { width: 100%; padding: 0.875rem 1.125rem; font-size: 0.95rem; color: #1e293b; border: 1px solid #cbd5e1; border-radius: 0.5rem; background-color: #f8fafc; transition: all 0.2s ease; box-sizing: border-box; font-family: inherit; resize: vertical; min-height: 100px; }
.txtcls:hover { border-color: #94a3b8; }
.txtcls:focus { outline: none; border-color: #3b82f6; box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.15); background-color: #ffffff; }
.txtcls::placeholder { color: #94a3b8; }

.error-message { color: #ef4444; font-size: 0.8rem; margin-top: 0.375rem; min-height: 1rem; font-weight: 500; display: block; }

.Ac_Btn { background: linear-gradient(135deg, #16a34a 0%, #22c55e 100%); color: #ffffff; padding: 1rem 2.5rem; font-size: 1rem; font-weight: 600; border: none; border-radius: 0.5rem; cursor: pointer; transition: all 0.3s ease; min-width: 200px; display: inline-flex; justify-content: center; align-items: center; text-transform: uppercase; letter-spacing: 0.025em; box-shadow: 0 4px 6px -1px rgba(34, 197, 94, 0.2); gap: 0.5rem; }
.Ac_Btn:hover { transform: translateY(-2px); box-shadow: 0 10px 15px -3px rgba(34, 197, 94, 0.3); background: linear-gradient(135deg, #15803d 0%, #16a34a 100%); }
.Ac_Btn:active { transform: translateY(0); box-shadow: 0 2px 4px -1px rgba(34, 197, 94, 0.2); }
</style>