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
        <NavigationBar activeTab="nominee" />
      </div>

    <div class="Main-card">
      <form @submit.prevent="submitForm">
        <div class="acacopenDetPersonaltle">
          <div class="HoldersTemp">
            <i class="fas fa-users Logoacicon" style="font-size: 24px; color: #1c355e;"></i>&nbsp;<font>Nominee Details</font>
          </div>
        </div>

                  <div class="Ac_container_Flex">
                    <div class="Ac_container_Flex_row">
                      <div class="acacopenDetHomeflexrow1" style="width:100%;">
                        <label class="lblcls">Wish to avail of the Nominee facility?</label>
                        <div class="radio-options" style="display: flex; gap: 15px; margin-top: 0.5rem;">
                          <label style="display: flex; align-items: center; cursor: pointer; font-size: 0.95rem;">
                            <input type="radio" v-model="wantsNominee" value="yes"> Yes
                          </label>
                          <label style="display: flex; align-items: center; cursor: pointer; font-size: 0.95rem;">
                            <input type="radio" v-model="wantsNominee" value="no"> No
                          </label>
                        </div>
                      </div>
                      
                      <div class="acacopenDetHomeflexrow1" style="width:100%;" v-if="wantsNominee === 'yes'">
                        <label class="lblcls" for="nomineeNumberSelect">Number of Nominees</label>
                        <span class="text-input">
                          <select id="nomineeNumberSelect" class="txtcls blurcls" v-model.number="numberOfNominees">
                            <option value="0">Select Number</option>
                            <option value="1">1 Nominee</option>
                            <option value="2">2 Nominees</option>
                            <option value="3">3 Nominees</option>
                          </select>
                        </span>
                      </div>
                    </div>
                    <div class="Ac_container_Flex_row">
                        <!-- Empty to keep grid balanced -->
                    </div>
                  </div>

                  <div v-if="wantsNominee === 'yes'">
                    <div v-for="(nominee, index) in nominees" :key="nominee.id" style="margin-top: 2rem; border-top: 1px dashed #e5e7eb; padding-top: 1.5rem;">
                      <div class="acacopenDetPersonaltle" style="font-size: 1.2rem; border-bottom: none; display: flex; justify-content: space-between; align-items: center; padding-bottom: 0.5rem; margin-bottom: 1rem;">
                        <div class="HoldersTemp">
                          <i class="fas fa-user-plus" style="color: #1c355e;"></i>&nbsp;<font>Nominee {{ index + 1 }}</font>
                        </div>
                        <span style="font-size: 0.9rem; font-weight: 600; color: #4b5563;">Share: {{ nominee.sharePercentage }}%</span>
                      </div>

                      <div class="Ac_container_Flex">
                        <div class="Ac_container_Flex_row">
                          <div class="acacopenDetHomeflexrow1" style="width:100%;">
                            <label class="lblcls">Share Percentage (%)</label>
                            <span class="text-input">
                              <input type="number" class="txtcls blurcls" v-model.number="nominee.sharePercentage" @change="adjustShares(index)">
                            </span>
                          </div>
                          <div class="acacopenDetHomeflexrow1" style="width:100%;">
                            <label class="lblcls">Full Name</label>
                            <span class="text-input">
                              <input type="text" class="txtcls blurcls" v-model="nominee.name">
                            </span>
                          </div>
                          <div class="acacopenDetHomeflexrow1" style="width:100%;">
                            <label class="lblcls">Relationship</label>
                            <span class="text-input">
                              <select class="txtcls blurcls" v-model="nominee.relationship">
                                <option value="0">Select</option>
                                <option v-for="rel in relationships" :key="rel.value" :value="rel.value">{{ rel.text }}</option>
                              </select>
                            </span>
                          </div>
                        </div>

                        <div class="Ac_container_Flex_row">
                          <div class="acacopenDetHomeflexrow1" style="width:100%;">
                            <label class="lblcls">Date of Birth</label>
                            <span class="text-input">
                              <input type="text" class="txtcls blurcls" v-model="nominee.dob" placeholder="DD/MM/YYYY" @blur="checkIfMinor(index)">
                            </span>
                          </div>
                          <div class="acacopenDetHomeflexrow1" style="width:100%;">
                            <label class="lblcls">Mobile Number</label>
                            <span class="text-input">
                              <input type="text" class="txtcls blurcls" v-model="nominee.mobile">
                            </span>
                          </div>
                          <div class="acacopenDetHomeflexrow1" style="width:100%;">
                            <label class="lblcls">Email ID</label>
                            <span class="text-input">
                              <input type="email" class="txtcls blurcls" v-model="nominee.email">
                            </span>
                          </div>
                        </div>
                      </div>

                      <h3 style="font-size: 1.1rem; color: #1f2937; margin: 1.5rem 0 1rem; font-weight: 600;">Nominee Address</h3>
                      <div class="Ac_container_Flex">
                        <div class="Ac_container_Flex_row">
                          <div class="acacopenDetHomeflexrow1" style="width:100%;">
                            <label class="lblcls">Address Proof</label>
                            <span class="text-input">
                              <select class="txtcls blurcls" v-model="nominee.addressProofType">
                                <option value="0">Select</option>
                                <option v-for="proof in addressProofs" :key="proof.value" :value="proof.value">{{ proof.text }}</option>
                              </select>
                            </span>
                          </div>
                          <div class="acacopenDetHomeflexrow1" style="width:100%;">
                            <label class="lblcls">Address Proof ID</label>
                            <span class="text-input">
                              <input type="text" class="txtcls blurcls" v-model="nominee.addressProofId">
                            </span>
                          </div>
                          
                          <div class="acacopenDetHomeflexrow1" style="width:100%;">
                            <div class="acmsg" style="margin-top: 0.5rem;">
                              <input type="checkbox" :id="'sameAddress' + index" @change="copyFirstHolderAddress(index, $event)">
                              <label :for="'sameAddress' + index" style="font-weight: 600; color: #4b5563; font-size: 0.85rem; text-transform: uppercase;">Same as First Holder's Address</label>
                            </div>
                          </div>
                          
                          <div class="acacopenDetHomeflexrow1" style="width:100%;">
                            <label class="lblcls">Address Line 1</label>
                            <span class="text-input">
                              <input type="text" class="txtcls blurcls" v-model="nominee.address1">
                            </span>
                          </div>
                          <div class="acacopenDetHomeflexrow1" style="width:100%;">
                            <label class="lblcls">Address Line 2</label>
                            <span class="text-input">
                              <input type="text" class="txtcls blurcls" v-model="nominee.address2">
                            </span>
                          </div>
                        </div>

                        <div class="Ac_container_Flex_row">
                          <div class="acacopenDetHomeflexrow1" style="width:100%;">
                            <label class="lblcls">City</label>
                            <span class="text-input">
                              <input type="text" class="txtcls blurcls" v-model="nominee.city">
                            </span>
                          </div>
                          <div class="acacopenDetHomeflexrow1" style="width:100%;">
                            <label class="lblcls">Pincode</label>
                            <span class="text-input">
                              <input type="text" class="txtcls blurcls" v-model="nominee.pincode">
                            </span>
                          </div>
                          <div class="acacopenDetHomeflexrow1" style="width:100%;">
                            <label class="lblcls">Country</label>
                            <span class="text-input">
                              <select class="txtcls blurcls" v-model="nominee.country" @change="toggleState(index, 'nominee')">
                                <option value="0">Select</option>
                                <option v-for="c in countries" :key="c.value" :value="c.value">{{ c.text }}</option>
                              </select>
                            </span>
                          </div>
                          <div class="acacopenDetHomeflexrow1" style="width:100%;" v-if="nominee.country === '101'">
                            <label class="lblcls">State</label>
                            <span class="text-input">
                              <select class="txtcls blurcls" v-model="nominee.state">
                                <option value="0">Select</option>
                                <option v-for="s in states" :key="s.value" :value="s.value">{{ s.text }}</option>
                              </select>
                            </span>
                          </div>
                        </div>
                      </div>

                      <!-- Guardian Section -->
                      <div v-if="nominee.isMinor" style="margin-top: 1.5rem; padding-top: 1rem; border-top: 1px dashed #e5e7eb;">
                        <h3 style="font-size: 1.1rem; color: #1f2937; margin: 0 0 1rem; font-weight: 600;">Guardian Details (for Minor Nominee)</h3>
                        
                        <div class="Ac_container_Flex">
                          <div class="Ac_container_Flex_row">
                            <div class="acacopenDetHomeflexrow1" style="width:100%;">
                              <div class="acmsg">
                                <input type="checkbox" :id="'sameAddressG' + index" @change="copyNomineeAddressToGuardian(index, $event)">
                                <label :for="'sameAddressG' + index" style="font-weight: 600; color: #4b5563; font-size: 0.85rem; text-transform: uppercase;">Same as Nominee's Address</label>
                              </div>
                            </div>
                            <div class="acacopenDetHomeflexrow1" style="width:100%;">
                              <label class="lblcls">Guardian Name</label>
                              <span class="text-input">
                                <input type="text" class="txtcls blurcls" v-model="nominee.guardian.name">
                              </span>
                            </div>
                            <div class="acacopenDetHomeflexrow1" style="width:100%;">
                              <label class="lblcls">Guardian Date of Birth</label>
                              <span class="text-input">
                                <input type="text" class="txtcls blurcls" v-model="nominee.guardian.dob" placeholder="DD/MM/YYYY">
                              </span>
                            </div>
                            <div class="acacopenDetHomeflexrow1" style="width:100%;">
                              <label class="lblcls">Guardian Address Proof</label>
                              <span class="text-input">
                                <select class="txtcls blurcls" v-model="nominee.guardian.addressProofType">
                                  <option value="0">Select</option>
                                  <option v-for="proof in addressProofs" :key="proof.value" :value="proof.value">{{ proof.text }}</option>
                                </select>
                              </span>
                            </div>
                            <div class="acacopenDetHomeflexrow1" style="width:100%;">
                              <label class="lblcls">Guardian Address Proof ID</label>
                              <span class="text-input">
                                <input type="text" class="txtcls blurcls" v-model="nominee.guardian.addressProofId">
                              </span>
                            </div>
                          </div>

                          <div class="Ac_container_Flex_row">
                            <div class="acacopenDetHomeflexrow1" style="width:100%;">
                              <label class="lblcls">Address Line 1</label>
                              <span class="text-input">
                                <input type="text" class="txtcls blurcls" v-model="nominee.guardian.address1">
                              </span>
                            </div>
                            <div class="acacopenDetHomeflexrow1" style="width:100%;">
                              <label class="lblcls">City</label>
                              <span class="text-input">
                                <input type="text" class="txtcls blurcls" v-model="nominee.guardian.city">
                              </span>
                            </div>
                            <div class="acacopenDetHomeflexrow1" style="width:100%;">
                              <label class="lblcls">Pincode</label>
                              <span class="text-input">
                                <input type="text" class="txtcls blurcls" v-model="nominee.guardian.pincode">
                              </span>
                            </div>
                            <div class="acacopenDetHomeflexrow1" style="width:100%;">
                              <label class="lblcls">Country</label>
                              <span class="text-input">
                                <select class="txtcls blurcls" v-model="nominee.guardian.country" @change="toggleState(index, 'guardian')">
                                  <option value="0">Select</option>
                                  <option v-for="c in countries" :key="c.value" :value="c.value">{{ c.text }}</option>
                                </select>
                              </span>
                            </div>
                            <div class="acacopenDetHomeflexrow1" style="width:100%;" v-if="nominee.guardian.country === '101'">
                              <label class="lblcls">State</label>
                              <span class="text-input">
                                <select class="txtcls blurcls" v-model="nominee.guardian.state">
                                  <option value="0">Select</option>
                                  <option v-for="s in states" :key="s.value" :value="s.value">{{ s.text }}</option>
                                </select>
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div id="Footerbtndiv" style="width: 100%; margin-top: 2rem;">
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
</template>

<script setup>
import { ref, reactive, watch, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import NavigationBar from './NavigationBar.vue';

const router = useRouter();

const wantsNominee = ref('no');
const numberOfNominees = ref(0);
const nominees = reactive([]);

// Mock data for dropdowns
const relationships = ref([]);
const countries = ref([]);
const states = ref([]);
const addressProofs = ref([]);

const firstHolderAddress = {
    address1: '123, Holder Street',
    address2: 'Holder Area',
    city: 'Holder City',
    pincode: '600001',
    state: '24',
    country: '101'
};

const createNewNominee = (id) => ({
    id,
    sharePercentage: 0, name: '', relationship: '0', dob: '', mobile: '', email: '',
    addressProofType: '0', addressProofId: '', address1: '', address2: '', city: '',
    pincode: '', country: '0', state: '0', isMinor: false,
    guardian: {
        name: '', dob: '', addressProofType: '0', addressProofId: '', address1: '',
        city: '', pincode: '', country: '0', state: '0',
    }
});

watch(numberOfNominees, (newCount, oldCount) => {
    const diff = newCount - (oldCount || 0);
    if (diff > 0) {
        for (let i = 0; i < diff; i++) {
            nominees.push(createNewNominee(nominees.length + 1));
        }
    } else if (diff < 0) {
        nominees.splice(newCount);
    }
    distributeShares();
});

watch(wantsNominee, (newValue) => {
    if (newValue === 'no') {
        numberOfNominees.value = 0;
    } else if (numberOfNominees.value === 0) {
        numberOfNominees.value = 1;
    }
});

function distributeShares() {
    if (nominees.length > 0) {
        const share = Math.floor(100 / nominees.length);
        const remainder = 100 % nominees.length;
        nominees.forEach((nominee, index) => {
            nominee.sharePercentage = index < remainder ? share + 1 : share;
        });
    }
}

function getAge(dobString) {
    if (!/^\d{2}\/\d{2}\/\d{4}$/.test(dobString)) return null;
    const parts = dobString.split('/');
    const dob = new Date(parseInt(parts[2]), parseInt(parts[1]) - 1, parseInt(parts[0]));
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const m = today.getMonth() - dob.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) age--;
    return age;
}

function checkIfMinor(index) {
    const age = getAge(nominees[index].dob);
    nominees[index].isMinor = age !== null && age < 18;
}

function copyFirstHolderAddress(index, event) {
    const nominee = nominees[index];
    if (event.target.checked) {
        Object.assign(nominee, firstHolderAddress);
        setTimeout(() => { nominee.state = firstHolderAddress.state; }, 0);
    }
}

function copyNomineeAddressToGuardian(index, event) {
    const { guardian, ...nomineeAddress } = nominees[index];
    if (event.target.checked) {
        Object.assign(nominees[index].guardian, nomineeAddress);
        setTimeout(() => { nominees[index].guardian.state = nomineeAddress.state; }, 0);
    }
}

function toggleState() {}

function validateForm() {
    if (wantsNominee.value === 'no') return true;
    if (numberOfNominees.value === 0) { alert('Please select the number of nominees.'); return false; }
    const totalShare = nominees.reduce((acc, n) => acc + (Number(n.sharePercentage) || 0), 0);
    if (totalShare !== 100) { alert(`Total share percentage must be 100%. Current total is ${totalShare}%.`); return false; }
    for (const nominee of nominees) {
        if (!nominee.name) { alert('Please enter a name for all nominees.'); return false; }
    }
    return true;
}

function submitForm() {
    if (validateForm()) {
        console.log("Form is valid. Submitting data:", { wantsNominee: wantsNominee.value, nominees });
        router.push('/coparceners');
    }
}

onMounted(() => {
    // Mock data population
    relationships.value = [{ text: 'Spouse', value: '1' }, { text: 'Son', value: '2' }, { text: 'Daughter', value: '3' }];
    countries.value = [{ text: 'India', value: '101' }, { text: 'USA', value: '201' }];
    states.value = [{ text: 'Tamil Nadu', value: '24' }, { text: 'California', value: '51' }];
    addressProofs.value = [{ text: 'Aadhaar Card', value: '02' }, { text: 'PAN Card', value: '01' }];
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

.acmsg { font-size: 0.95rem; color: #475569; display: flex; align-items: flex-start; gap: 0.75rem; line-height: 1.6; background: #f8fafc; padding: 1.25rem; border-radius: 0.75rem; border: 1px solid #e2e8f0; }
.acmsg input[type="checkbox"] { width: 1.25rem; height: 1.25rem; margin-top: 0.125rem; cursor: pointer; accent-color: #2563eb; flex-shrink: 0; }
.Factalink { color: #2563eb; font-weight: 600; cursor: pointer; text-decoration: none; transition: color 0.2s; border-bottom: 1px solid transparent; }
.Factalink:hover { color: #1d4ed8; border-bottom-color: #1d4ed8; }
</style>