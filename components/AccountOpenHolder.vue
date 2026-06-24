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
      <!-- Navigation Tabs matching Bank.vue style -->
      <div>
        <NavigationBar activeTab="personal" />
      </div>

      <div class="Main-card">
      <div class="acacopenDetmaindiv">
        
        <!-- ==================== PERSONAL DETAILS ==================== -->
        <div class="acacopenDetAddressdiv acmaintemp">
          <div class="acacopenDetPersonaltle" style="border-bottom:1px solid #8f8f8f">
            <div class="HoldersTemp">
              <i class="fas fa-user-circle" style="color:#1c355e; font-size: 28px;"></i>&nbsp;<font>{{ holderTitle }}</font> <font>Personal Details</font>&nbsp;
            </div>
          </div>
          
          <div class="acacopenDetHomeflex1">
            <div class="Ac_container_Main" style="width: 100%;">
              <div class="Ac_container_Flex">
                
                <!-- Column 1 -->
                <div class="Ac_container_Flex_row">
                  <div class="acacopenDetHomeflexrow1" v-if="holderIndex === 1" style="width:100%;">
                    <label class="lblcls" for="clientType">Client Type</label>
                    <span class="text-input">
                      <select v-model="formData.clientType" id="clientType" class="txtcls blurcls" @change="subTypeLoad">
                        <option value="0">Select</option>
                        <option value="1">Individual</option>
                        <option value="5">Corporate</option>
                        <option value="16">HUF</option>
                      </select>
                    </span>
                  </div>

                  <div class="acacopenDetHomeflexrow1" style="width:100%;">
                    <label class="lblcls" for="panNo">Pan Number</label>
                    <span class="text-input">
                      <input type="text" v-model="formData.panNo" id="panNo" class="txtcls blurcls" maxlength="10" @blur="panCheck" placeholder="Type a Pan Number ...">
                    </span>
                  </div>

                  <div class="acacopenDetHomeflexrow1" style="width:100%;">
                    <label class="lblcls" for="aadhaarNo">Aadhaar Number</label>
                    <span class="text-input">
                      <input type="text" v-model="formData.aadhaarNo" id="aadhaarNo" class="txtcls blurcls" maxlength="12" placeholder="Type Aadhaar number...">
                    </span>
                  </div>

                  <div class="acacopenDetHomeflexrow1" style="width:100%;">
                    <label class="lblcls" for="dob">Date of Birth</label>
                    <span class="text-input">
                      <input type="text" v-model="formData.dob" id="dob" class="txtcls blurcls" maxlength="10" placeholder="DD/MM/YYYY">
                    </span>
                  </div>

                  <div class="acacopenDetHomeflexrow1" style="width:100%;">
                    <label class="lblcls">Marital Status</label>
                    <div class="custom-radio-group">
                      <label class="custom-radio-lbl">
                        <input type="radio" v-model="formData.maritalStatus" value="Single" id="maritalSingle">
                        <span class="radio-mark"></span> Single
                      </label>
                      <label class="custom-radio-lbl">
                        <input type="radio" v-model="formData.maritalStatus" value="Married" id="maritalMarried">
                        <span class="radio-mark"></span> Married
                      </label>
                    </div>
                  </div>

                  <div class="acacopenDetHomeflexrow1" style="width:100%;">
                    <label class="lblcls" for="fatherName">Father's Name</label>
                    <span class="text-input">
                      <input type="text" v-model="formData.fatherName" id="fatherName" class="txtcls blurcls" maxlength="45" placeholder="Type Father's Name ...">
                    </span>
                  </div>

                  <div class="acacopenDetHomeflexrow1" style="width:100%;">
                    <label class="lblcls" for="email">Email ID</label>
                    <span class="text-input">
                      <input type="text" v-model="formData.email" id="email" class="txtcls blurcls" maxlength="75" placeholder="Type Email ID ...">
                    </span>
                  </div>

                  <div class="acacopenDetHomeflexrow1" style="width:100%;">
                    <label class="lblcls" for="smsFlag">SMS Flag</label>
                    <span class="text-input">
                      <select v-model="formData.smsFlag" id="smsFlag" class="txtcls blurcls">
                        <option value="0">SELECT</option>
                        <option value="Y">Yes</option>
                        <option value="N">No</option>
                      </select>
                    </span>
                  </div>

                  <div class="acacopenDetHomeflexrow1" v-if="holderIndex === 1" style="width:100%;">
                    <label class="lblcls" for="annualIncome">Annual Income</label>
                    <span class="text-input">
                      <select v-model="formData.annualIncome" id="annualIncome" class="txtcls blurcls">
                        <option value="0">Select</option>
                        <option value="06">> 1 CR</option>
                        <option value="05">25 LAC - 1 CR</option>
                        <option value="04">10 - 25 LAC</option>
                        <option value="03">5 - 10 LAC</option>
                        <option value="02">1 - 5 LAC</option>
                        <option value="01">Below 1 LAC</option>
                      </select>
                    </span>
                  </div>

                  <div class="acacopenDetHomeflexrow1" v-if="holderIndex === 1" style="width:100%;">
                    <label class="lblcls" for="bsdaFlag">BSDA Flag</label>
                    <span class="text-input">
                      <select v-model="formData.bsdaFlag" id="bsdaFlag" class="txtcls blurcls">
                        <option value="0">SELECT</option>
                        <option value="Y">Yes</option>
                        <option value="N">No</option>
                      </select>
                    </span>
                  </div>

                  <div class="acacopenDetHomeflexrow1" v-if="holderIndex === 1" style="width:100%;">
                    <label class="lblcls" for="chequePrintName">Cheque Print Name</label>
                    <span class="text-input">
                      <input type="text" v-model="formData.chequePrintName" id="chequePrintName" maxlength="50" class="txtcls blurcls">
                    </span>
                  </div>

                  <template v-if="isCorporatePan">
                    <div class="acacopenDetHomeflexrow1" style="width:100%;">
                      <label class="lblcls" for="netWorthDate">Net Worth Date</label>
                      <span class="text-input">
                        <input type="text" v-model="formData.netWorthDate" id="netWorthDate" class="txtcls blurcls" maxlength="10" placeholder="Type Net Worth Date...">
                      </span>
                    </div>
                  </template>
                  
                  <div class="acacopenDetHomeflexrow1" v-if="holderIndex === 1 && showDpClientId" style="width:100%;">
                    <label class="lblcls" for="dpClientId">Dp - Client Id</label>
                    <span class="text-input">
                      <select v-model="formData.dpClientId" id="dpClientId" class="txtcls blurcls"></select>
                    </span>
                  </div>
                </div>

                <!-- Column 2 -->
                <div class="Ac_container_Flex_row">
                  <div class="acacopenDetHomeflexrow1" v-if="holderIndex === 1" style="width:100%;">
                    <label class="lblcls" for="subType">Sub Type</label>
                    <span class="text-input">
                      <select v-model="formData.subType" id="subType" class="txtcls blurcls">
                        <option value="0">Select</option>
                      </select>
                    </span>
                  </div>

                  <div class="acacopenDetHomeflexrow1" style="width:100%;">
                    <label class="lblcls" for="panName">{{ holderIndex === 1 ? 'First Holder Name' : 'Pan Name' }}</label>
                    <span class="text-input">
                      <input type="text" v-model="formData.panName" id="panName" class="txtcls blurcls" maxlength="45" placeholder="Name as per PAN">
                    </span>
                  </div>

                  <div class="acacopenDetHomeflexrow1" style="width:100%;">
                    <label class="lblcls" for="name">Name (As per Aadhaar)</label>
                    <span class="text-input">
                      <input type="text" v-model="formData.name" id="name" class="txtcls blurcls" maxlength="45" placeholder="Type Aadhaar name ...">
                    </span>
                  </div>

                  <div class="acacopenDetHomeflexrow1" style="width:100%;">
                    <label class="lblcls">Gender</label>
                    <div class="custom-radio-group">
                      <label class="custom-radio-lbl">
                        <input type="radio" v-model="formData.gender" value="Male" id="genderMale" @change="genderChanged">
                        <span class="radio-mark"></span> Male
                      </label>
                      <label class="custom-radio-lbl">
                        <input type="radio" v-model="formData.gender" value="Female" id="genderFemale" @change="genderChanged">
                        <span class="radio-mark"></span> Female
                      </label>
                    </div>
                  </div>

                  <div class="acacopenDetHomeflexrow1" v-if="formData.maritalStatus === 'Married'" style="width:100%;">
                    <label class="lblcls" for="spouseName">Spouse's Name</label>
                    <span class="text-input">
                      <input type="text" v-model="formData.spouseName" id="spouseName" class="txtcls blurcls" maxlength="45" placeholder="Type Spouse's Name ...">
                    </span>
                  </div>

                  <div class="acacopenDetHomeflexrow1" style="width:100%;">
                    <label class="lblcls" for="mobile">Mobile Number</label>
                    <span class="text-input" style="display: flex; gap: 10px;">
                      <select v-model="formData.mobileCountryCode" id="mobileCountryCode" class="txtcls blurcls" style="width: 30%;">
                        <option value="101">+91</option>
                      </select>
                      <input type="text" v-model="formData.mobile" id="mobile" class="txtcls blurcls" maxlength="10" placeholder="Mobile Number" style="width: 70%;">
                    </span>
                  </div>

                  <div class="acacopenDetHomeflexrow1" style="width:100%;">
                    <label class="lblcls" for="familyFlagMobile">Family Flag for Mobile</label>
                    <span class="text-input">
                      <select v-model="formData.familyFlagMobile" id="familyFlagMobile" class="txtcls blurcls">
                        <option value="0">SELECT</option>
                        <option value="Y">Yes</option>
                        <option value="N">No</option>
                      </select>
                    </span>
                  </div>

                  <div class="acacopenDetHomeflexrow1" style="width:100%;">
                    <label class="lblcls" for="familyFlagEmail">Family Flag for Email</label>
                    <span class="text-input">
                      <select v-model="formData.familyFlagEmail" id="familyFlagEmail" class="txtcls blurcls">
                        <option value="0">SELECT</option>
                        <option value="Y">Yes</option>
                        <option value="N">No</option>
                      </select>
                    </span>
                  </div>

                  <div class="acacopenDetHomeflexrow1" v-if="holderIndex === 1" style="width:100%;">
                    <label class="lblcls" for="occupation">Occupation</label>
                    <span class="text-input">
                      <select v-model="formData.occupation" id="occupation" class="txtcls blurcls">
                        <option value="0">Select</option>
                      </select>
                    </span>
                  </div>

                  <div class="acacopenDetHomeflexrow1" v-if="holderIndex === 1" style="width:100%;">
                    <label class="lblcls" for="nsdlEcas">NSDL (E)CAS</label>
                    <span class="text-input">
                      <select v-model="formData.nsdlEcas" id="nsdlEcas" class="txtcls blurcls">
                        <option value="0">SELECT</option>
                        <option value="Y">Yes</option>
                        <option value="N">No</option>
                      </select>
                    </span>
                  </div>

                  <div class="acacopenDetHomeflexrow1" v-if="holderIndex === 1" style="width:100%;">
                    <label class="lblcls">Politically Exposed person</label>
                    <div class="custom-radio-group">
                      <label class="custom-radio-lbl">
                        <input type="radio" v-model="formData.pep" value="Yes" id="pepYes">
                        <span class="radio-mark"></span> Yes
                      </label>
                      <label class="custom-radio-lbl">
                        <input type="radio" v-model="formData.pep" value="No" id="pepNo">
                        <span class="radio-mark"></span> No
                      </label>
                    </div>
                  </div>

                  <div class="acacopenDetHomeflexrow1" v-if="holderIndex === 1" style="width:100%;">
                    <label class="lblcls" for="ddpi">DDPI</label>
                    <span class="text-input">
                      <select v-model="formData.ddpi" id="ddpi" class="txtcls blurcls">
                        <option value="0">Select</option>
                        <option value="Y">YES</option>
                        <option value="N">NO</option>
                      </select>
                    </span>
                  </div>

                  <template v-if="isCorporatePan">
                    <div class="acacopenDetHomeflexrow1" style="width:100%;">
                      <label class="lblcls" for="netAmount">Net Amount</label>
                      <span class="text-input">
                        <input type="text" v-model="formData.netAmount" id="netAmount" class="txtcls blurcls" maxlength="8" placeholder="Type Net Amount ...">
                      </span>
                    </div>
                  </template>

                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- ==================== ADDRESS DETAILS ==================== -->
        <div class="acacopenDetAddressdiv acmaintemp" style="margin-top: 2rem;">
          <div class="acacopenDetPersonaltle" style="border-bottom:1px solid #8f8f8f">
            <div class="HoldersTemp">
              <i class="fas fa-map-marked-alt" style="color:#1c355e; font-size: 28px;"></i>&nbsp;<font>Address</font> <font>Details</font>&nbsp;
            </div>
          </div>
          
          <div class="acacopenDetHomeflex1">
            <div class="Ac_container_Main" style="width: 100%;">
              <div class="Ac_container_Flex">
                
                <!-- Indian Address Block -->
                <div class="Ac_container_Flex_row address-section-box">
                  <h3 class="subsection-title"><i class="fas fa-home"></i> Indian Address</h3>
                  
                  <div class="acacopenDetHomeflexrow1" style="width:100%;">
                    <label class="lblcls" for="commAddress">Communication Address</label>
                    <span class="text-input">
                      <select v-model="formData.commAddress" id="commAddress" class="txtcls blurcls">
                        <option value="0">SELECT</option>
                        <option value="LOCAL">LOCAL</option>
                        <option value="CORRESPONDENCE">CORRESPONDENCE</option>
                      </select>
                    </span>
                  </div>

                  <div class="acacopenDetHomeflexrow1" style="width:100%;">
                    <label class="lblcls" for="proofOfAddress">Proof of Address</label>
                    <span class="text-input">
                      <select v-model="formData.proofOfAddress" id="proofOfAddress" class="txtcls blurcls">
                        <option value="0">Select</option>
                      </select>
                    </span>
                  </div>

                  <div class="acacopenDetHomeflexrow1" style="width:100%;">
                    <label class="lblcls" for="address1">Address Line-1</label>
                    <span class="text-input">
                      <input type="text" v-model="formData.address1" id="address1" class="txtcls blurcls" maxlength="50" placeholder="Type Address Line -1 ...">
                    </span>
                  </div>

                  <div class="acacopenDetHomeflexrow1" style="width:100%;">
                    <label class="lblcls" for="address2">Address Line-2</label>
                    <span class="text-input">
                      <input type="text" v-model="formData.address2" id="address2" class="txtcls blurcls" maxlength="50" placeholder="Type Address Line -2 ...">
                    </span>
                  </div>

                  <div class="acacopenDetHomeflexrow1" style="width:100%;">
                    <label class="lblcls" for="address3">Address Line-3</label>
                    <span class="text-input">
                      <input type="text" v-model="formData.address3" id="address3" class="txtcls blurcls" maxlength="50" placeholder="Type Address Line -3 ...">
                    </span>
                  </div>

                  <div style="display:flex; gap: 1rem; width: 100%;">
                    <div class="acacopenDetHomeflexrow1" style="width:50%;">
                      <label class="lblcls" for="city">City</label>
                      <span class="text-input">
                        <input type="text" v-model="formData.city" id="city" class="txtcls blurcls" maxlength="50" placeholder="Type City...">
                      </span>
                    </div>
                    <div class="acacopenDetHomeflexrow1" style="width:50%;">
                      <label class="lblcls" for="pinCode">Pin Code</label>
                      <span class="text-input">
                        <input type="text" v-model="formData.pinCode" id="pinCode" class="txtcls blurcls" maxlength="6" placeholder="Type Pin code...">
                      </span>
                    </div>
                  </div>

                  <div style="display:flex; gap: 1rem; width: 100%;">
                    <div class="acacopenDetHomeflexrow1" style="width:50%;">
                      <label class="lblcls" for="state">State</label>
                      <span class="text-input">
                        <select v-model="formData.state" id="state" class="txtcls blurcls">
                          <option value="0">Select</option>
                        </select>
                      </span>
                    </div>
                    <div class="acacopenDetHomeflexrow1" style="width:50%;">
                      <label class="lblcls" for="country">Country</label>
                      <span class="text-input">
                        <select v-model="formData.country" id="country" class="txtcls blurcls">
                          <option value="0">Select</option>
                        </select>
                      </span>
                    </div>
                  </div>
                </div>

                <!-- Foreign Address Block -->
                <div class="Ac_container_Flex_row address-section-box foreign-bg">
                  <h3 class="subsection-title"><i class="fas fa-globe"></i> Foreign/Correspondence Address</h3>
                  
                  <div class="acacopenDetHomeflexrow1" style="width:100%;">
                    <label class="lblcls" for="foreignProofOfAddress">Proof of Address</label>
                    <span class="text-input">
                      <select v-model="formData.foreignProofOfAddress" id="foreignProofOfAddress" class="txtcls blurcls">
                        <option value="0">Select</option>
                      </select>
                    </span>
                  </div>

                  <div class="acacopenDetHomeflexrow1" style="width:100%;">
                    <label class="lblcls" for="foreignAddress1">Address Line-1</label>
                    <span class="text-input">
                      <input type="text" v-model="formData.foreignAddress1" id="foreignAddress1" class="txtcls blurcls" maxlength="50" placeholder="Type Address Line -1 ...">
                    </span>
                  </div>

                  <div class="acacopenDetHomeflexrow1" style="width:100%;">
                    <label class="lblcls" for="foreignAddress2">Address Line-2</label>
                    <span class="text-input">
                      <input type="text" v-model="formData.foreignAddress2" id="foreignAddress2" class="txtcls blurcls" maxlength="50" placeholder="Type Address Line -2 ...">
                    </span>
                  </div>

                  <div class="acacopenDetHomeflexrow1" style="width:100%;">
                    <label class="lblcls" for="foreignAddress3">Address Line-3</label>
                    <span class="text-input">
                      <input type="text" v-model="formData.foreignAddress3" id="foreignAddress3" class="txtcls blurcls" maxlength="50" placeholder="Type Address Line -3 ...">
                    </span>
                  </div>

                  <div style="display:flex; gap: 1rem; width: 100%;">
                    <div class="acacopenDetHomeflexrow1" style="width:50%;">
                      <label class="lblcls" for="foreignCity">City</label>
                      <span class="text-input">
                        <input type="text" v-model="formData.foreignCity" id="foreignCity" class="txtcls blurcls" maxlength="50" placeholder="Type City...">
                      </span>
                    </div>
                    <div class="acacopenDetHomeflexrow1" style="width:50%;">
                      <label class="lblcls" for="foreignPinCode">Pin / Zip Code</label>
                      <span class="text-input">
                        <input type="text" v-model="formData.foreignPinCode" id="foreignPinCode" class="txtcls blurcls" maxlength="10" placeholder="Type Zip code...">
                      </span>
                    </div>
                  </div>

                  <div style="display:flex; gap: 1rem; width: 100%;">
                    <div class="acacopenDetHomeflexrow1" style="width:50%;">
                      <label class="lblcls" for="foreignState">State</label>
                      <span class="text-input">
                        <select v-model="formData.foreignState" id="foreignState" class="txtcls blurcls">
                          <option value="0">Select</option>
                        </select>
                      </span>
                    </div>
                    <div class="acacopenDetHomeflexrow1" style="width:50%;">
                      <label class="lblcls" for="foreignCountry">Country</label>
                      <span class="text-input">
                        <select v-model="formData.foreignCountry" id="foreignCountry" class="txtcls blurcls">
                          <option value="0">Select</option>
                        </select>
                      </span>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>

        <!-- ==================== INWARD DETAILS ==================== -->
        <div class="acacopenDetAddressdiv acmaintemp" v-if="holderIndex === 1" style="margin-top: 2rem;">
          <div class="acacopenDetPersonaltle" style="border-bottom:1px solid #8f8f8f">
            <div class="HoldersTemp">
              <i class="fas fa-file-invoice" style="color:#1c355e; font-size: 28px;"></i>&nbsp;<font>Inward</font> <font>Details</font>&nbsp;
            </div>
          </div>
          
          <div class="acacopenDetHomeflex1">
            <div class="Ac_container_Main" style="width: 100%;">
              <div class="Ac_container_Flex">
                
                <!-- Column 1 -->
                <div class="Ac_container_Flex_row">
                  <div class="acacopenDetHomeflexrow1" style="width:100%;">
                    <label class="lblcls" for="typeOfAccount">Type of Account</label>
                    <span class="text-input">
                      <select v-model="formData.typeOfAccount" id="typeOfAccount" class="txtcls blurcls" disabled>
                        <option value="0">Select</option>
                      </select>
                    </span>
                  </div>

                  <div class="acacopenDetHomeflexrow1" style="width:100%;">
                    <label class="lblcls">Plan Code</label>
                    <span class="text-input" style="display: flex; gap: 10px;">
                      <input type="text" v-model="formData.planCode" class="txtcls blurcls" disabled style="width: 30%;">
                      <input type="text" v-model="formData.planName" class="txtcls blurcls" disabled style="width: 70%;">
                    </span>
                  </div>

                  <div class="acacopenDetHomeflexrow1" style="width:100%;">
                    <label class="lblcls" for="applicationNo">Application No</label>
                    <span class="text-input">
                      <input type="text" v-model="formData.applicationNo" id="applicationNo" class="txtcls blurcls" disabled>
                    </span>
                  </div>

                  <div class="acacopenDetHomeflexrow1" style="width:100%;">
                    <label class="lblcls" for="ipvPersonId">IPV Person ID</label>
                    <span class="text-input">
                      <input type="text" v-model="formData.ipvPersonId" id="ipvPersonId" class="txtcls blurcls" maxlength="5" disabled>
                    </span>
                  </div>

                  <div class="acacopenDetHomeflexrow1" style="width:100%;">
                    <label class="lblcls" for="designationOfIpv">Designation of IPV Person</label>
                    <span class="text-input">
                      <input type="text" v-model="formData.designationOfIpv" id="designationOfIpv" class="txtcls blurcls" disabled>
                    </span>
                  </div>
                </div>

                <!-- Column 2 -->
                <div class="Ac_container_Flex_row">
                  <div class="acacopenDetHomeflexrow1" v-show="formData.typeOfAccount !== 'TRADING'" style="width:100%;">
                    <label class="lblcls" for="numberOfHolder">Number of Holders</label>
                    <span class="text-input">
                      <select v-model="formData.numberOfHolder" id="numberOfHolder" class="txtcls blurcls">
                        <option value="0">Select</option>
                        <option value="1">One</option>
                        <option value="2">Two</option>
                        <option value="3">Three</option>
                      </select>
                    </span>
                  </div>

                  <div class="acacopenDetHomeflexrow1" style="width:100%;">
                    <label class="lblcls">Amount</label>
                    <span class="text-input">
                      <input type="text" v-model="formData.amount" class="txtcls blurcls" disabled>
                    </span>
                  </div>

                  <div class="acacopenDetHomeflexrow1" style="width:100%;">
                    <label class="lblcls" for="category">Category</label>
                    <span class="text-input">
                      <select v-model="formData.category" id="category" class="txtcls blurcls">
                        <option value="0">SELECT</option>
                        <option value="1">Individual</option>
                        <option value="2">Non-Individual</option>
                      </select>
                    </span>
                  </div>

                  <div class="acacopenDetHomeflexrow1" style="width:100%;">
                    <label class="lblcls" for="nameOfIpv">Name of IPV Person</label>
                    <span class="text-input">
                      <input type="text" v-model="formData.nameOfIpv" id="nameOfIpv" class="txtcls blurcls" disabled>
                    </span>
                  </div>

                  <div class="acacopenDetHomeflexrow1" style="width:100%;">
                    <label class="lblcls" for="ipvDate">IPV Date / Branch</label>
                    <span class="text-input" style="display: flex; gap: 10px;">
                      <input type="text" v-model="formData.ipvDate" id="ipvDate" class="txtcls blurcls" maxlength="10" placeholder="DD/MM/YYYY" style="width: 50%;">
                      <input type="text" v-model="formData.ipvBranch" id="ipvBranch" class="txtcls blurcls" disabled style="width: 50%;">
                    </span>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>

        <!-- ==================== REJECTION REASON ==================== -->
        <div class="acacopenDetAddressdiv acmaintemp" v-show="showRejectionReason" style="margin-top: 2rem;">
          <div class="acacopenDetPersonaltle" style="border-bottom:1px solid #ef4444; color: #ef4444;">
            <div class="HoldersTemp">
              <i class="fas fa-exclamation-triangle" style="font-size: 28px;"></i>&nbsp;<font>Reason &</font> <font>Remarks</font>&nbsp;
            </div>
          </div>
          <div class="acacopenDetHomeflex1">
             <div class="acacopenDetHomeflexrow1" style="width:100%;">
                <label class="lblcls" for="remark" style="color: #ef4444;">Remark(s)</label>
                <span class="text-input">
                  <input type="text" v-model="formData.remark" id="remark" class="txtcls blurcls" style="text-transform: uppercase; border-color: #ef4444;" maxlength="150" placeholder="Enter reason/remark">
                </span>
             </div>
          </div>
        </div>

        <!-- ==================== FOOTER BUTTONS ==================== -->
        <div id="Footerbtndiv" style="width: 100%; margin-top: 2rem;">
          <center>
            <div class="button-group">
              <button type="button" class="Ac_Btn" @click="submitForm">Continue <i class="fas fa-arrow-right"></i></button>
              <template v-if="isReviewMode">
                <button type="button" class="Ac_Btn danger-btn" @click="setReason('Reject')">Reject</button>
                <button type="button" class="Ac_Btn warning-btn" @click="setReason('Pending')">Pending</button>
                <button type="button" class="Ac_Btn secondary-btn" @click="cancelReason" v-show="showRejectionReason">Cancel</button>
              </template>
            </div>
          </center>
          <br><br>
        </div>

      </div>
    </div>

    <!-- Alert Mask / Validation Summary -->
    <div class="alert-mask" v-if="isAlertVisible">
      <div class="alert-box error-theme">
        <div class="alert-header">
          <div class="icon-circle"><i class="fas fa-exclamation-triangle"></i></div>
          <span>Validation Errors</span>
        </div>
        <div class="alert-body">
          <ul v-if="Array.isArray(alertMessage) && alertMessage.length > 0" class="validation-summary">
            <li v-for="(msg, idx) in alertMessage" :key="idx">{{ msg }}</li>
          </ul>
          <p v-else>{{ alertMessage }}</p>
        </div>
        <div class="alert-footer">
          <button @click="closeAlert" class="Ac_Btn">Review Fields</button>
        </div>
      </div>
    </div>

  </div>
  </div>
</template>

<script setup>
import { ref, computed, reactive, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import NavigationBar from './NavigationBar.vue';

const props = defineProps({
  id: {
    type: [String, Number],
    default: 1
  }
});

const router = useRouter();

const holderIndex = computed(() => Number(props.id));

const holderTitle = computed(() => {
  if (holderIndex.value === 1) return 'First Holder';
  if (holderIndex.value === 2) return 'Second Holder';
  if (holderIndex.value === 3) return 'Third Holder';
  return 'Holder';
});

const isAlertVisible = ref(false);
const alertMessage = ref('');
const focusFieldId = ref('');

const showRejectionReason = ref(false);
const isReviewMode = ref(false);

const formData = reactive({
  clientType: '0',
  subType: '0',
  name: '',
  panNo: '',
  dob: '',
  mobileCountryCode: '101',
  mobile: '',
  smsFlag: 'N',
  email: '',
  occupation: '0',
  nsdlEcas: 'Y',
  aadhaarNo: '',
  fatherName: '',
  chequePrintName: '',
  rbiRefNo: '',
  dpClientId: '0',
  netWorthDate: '',
  netAmount: '',
  gender: '',
  panName: '',
  maritalStatus: 'Single',
  familyFlagMobile: 'N',
  familyFlagEmail: 'Y',
  annualIncome: '0',
  bsdaFlag: 'N',
  pep: 'No',
  ddpi: '0',
  rbiDate: '',
  spouseName: '',

  // Address
  commAddress: 'LOCAL',
  proofOfAddress: '0',
  address1: '',
  address2: '',
  address3: '',
  city: '',
  pinCode: '',
  country: '0',
  state: '0',
  foreignProofOfAddress: '0',
  foreignAddress1: '',
  foreignAddress2: '',
  foreignAddress3: '',
  foreignCity: '',
  foreignPinCode: '',
  foreignCountry: '0',
  foreignState: '0',

  // Inward details
  typeOfAccount: '0',
  numberOfHolder: '1',
  planCode: '',
  planName: '',
  amount: '',
  applicationNo: '',
  category: '0',
  ipvPersonId: '',
  nameOfIpv: '',
  designationOfIpv: '',
  ipvDate: '',
  ipvBranch: '',

  remark: ''
});

const isCorporatePan = computed(() => {
  return formData.panNo && formData.panNo.length >= 4 && formData.panNo[3].toUpperCase() === 'C';
});

const showDpClientId = computed(() => {
  return formData.typeOfAccount === 'TRADING';
});

const subTypeLoad = () => {
  // Logic to load subtype based on client type
};

const panCheck = () => {
  // Logic to validate PAN
};

const genderChanged = () => {
  // Adjust occupation visibility based on gender
};

const InstaAlert = (msg, fieldId) => {
  alertMessage.value = msg;
  focusFieldId.value = fieldId || '';
  isAlertVisible.value = true;
};

const closeAlert = () => {
  isAlertVisible.value = false;
  if (focusFieldId.value) {
    const el = document.getElementById(focusFieldId.value);
    if (el) {
      el.focus();
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }
};

const validateForm = () => {
  const hIndex = holderIndex.value;
  const fourthChar = formData.panNo.trim()[3]?.toUpperCase();
  const errors = [];
  let firstErrorField = '';

  const addError = (msg, field) => {
    errors.push(msg);
    if (!firstErrorField) firstErrorField = field;
  };

  if (hIndex === 1) {
      if (formData.clientType === '0') addError("Please, Select Client Type", "clientType");
      if (formData.subType === '0') addError("Please, Select Sub Type", "subType");
  }

  if (!formData.name.trim()) addError("Please, Enter Your Name", "name");

  if (fourthChar !== 'C') {
      if (!formData.gender) addError("Please, Select Your Gender", "genderMale");
  }

  if (!formData.panNo.trim()) {
      addError("Please enter the PAN Number.", "panNo");
  } else {
      const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]$/;
      if (!panRegex.test(formData.panNo.toUpperCase())) {
          addError("Please enter a valid PAN number format (e.g., ABCDE1234F).", "panNo");
      } else {
          if (hIndex === 1) {
              if (formData.clientType === '16' && fourthChar !== 'H') {
                  addError("The PAN entered is not a valid HUF PAN. The 4th character must be 'H'.", "panNo");
              } else if (formData.clientType === '5' && fourthChar !== 'C') {
                  addError("The PAN entered is not a valid Corporate PAN. The 4th character must be 'C'.", "panNo");
              } else if (formData.clientType !== '5' && formData.clientType !== '16' && fourthChar !== 'P') {
                  addError("The PAN entered is not a valid Individual (Normal) PAN. The 4th character must be 'P'.", "panNo");
              }
          } else {
              if (fourthChar !== 'P') addError("The PAN entered is not a valid Individual (Normal) PAN. The 4th character must be 'P'.", "panNo");
          }
      }
  }

  if (!formData.panName.trim() || formData.panName.trim().length < 3) {
      addError("Please, Enter Your Valid Name", "panName");
  }

  if (!formData.dob.trim()) {
      addError("Please, Enter Your DOB", "dob");
  } else if (formData.dob.length < 10) {
      addError("Please, Enter Your Valid DOB", "dob");
  } else {
      const parts = formData.dob.split('/');
      if (parts.length === 3) {
          const dobDate = new Date(parts[2], parts[1] - 1, parts[0]);
          if (isNaN(dobDate) || dobDate > new Date()) {
              addError("DOB cannot be a future date or is invalid", "dob");
          }
      }
  }

  if (fourthChar !== 'C') {
      if (!formData.maritalStatus) addError("Please, Select Your Marital Status", "maritalSingle");
  }

  if (formData.mobileCountryCode === '0' || !formData.mobileCountryCode) {
      addError("Select Mobile Country Code", "mobileCountryCode");
  }

  if (!formData.mobile.trim()) {
      addError("Please, Enter Your Mobile Number", "mobile");
  } else if (!/^\d+$/.test(formData.mobile)) {
      addError("Please, Enter valid Mobile Number", "mobile");
  } else if (formData.mobileCountryCode === '101') {
      const firstDigit = parseInt(formData.mobile.charAt(0));
      if (formData.mobile.length < 10 || ![6, 7, 8, 9].includes(firstDigit)) {
          addError("Please, Enter valid Mobile Number (India)", "mobile");
      } else if (formData.mobile.length === 10 && ['9999999999', '8888888888', '7777777777', '6666666666'].includes(formData.mobile)) {
          addError("Please, Enter valid Mobile Number (India)", "mobile");
      }
  }

  if (formData.familyFlagMobile === '0') addError("Please select Family Flag for Mobile", "familyFlagMobile");
  if (formData.smsFlag === '0') addError("Please select SMS Flag", "smsFlag");

  if (!formData.email.trim()) {
      addError("Please, Enter Your Email-Id", "email");
  } else {
      const emailRegex = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
      if (!emailRegex.test(formData.email.toLowerCase())) {
          addError("You have entered an invalid Email-ID!", "email");
      }
  }

  if (formData.familyFlagEmail === '0') addError("Please select Family Flag for Email", "familyFlagEmail");

  if (hIndex === 1 && fourthChar !== 'C') {
      if (formData.occupation === '0') addError("Please, Select Your Occupation", "occupation");
      if (formData.annualIncome === '0') addError("Please, Select Your Annual Income", "annualIncome");
  }

  if (hIndex === 1) {
      if (formData.nsdlEcas === '0') addError("Please, Select Nsdl Ecas", "nsdlEcas");
      if (formData.bsdaFlag === '0') addError("Please select BSDA Flag", "bsdaFlag");
  }

  if (fourthChar !== 'H') {
      if (!formData.aadhaarNo.trim()) {
          addError("Please, Enter Your Aadhaar Number", "aadhaarNo");
      } else if (formData.aadhaarNo.length < 12) {
          addError("Please, Enter valid Aadhaar Number", "aadhaarNo");
      }
  }

  if (fourthChar !== 'C') {
      if (hIndex === 1 && !formData.pep) addError("Please, Select Your Politically Exposed Person Status", "pepNo");
      if (!formData.fatherName.trim()) addError("Please, Enter Your Father Name", "fatherName");
  }

  if (hIndex === 1) {
      if (!formData.chequePrintName.trim()) addError("Please enter Cheque Print Name", "chequePrintName");
  }

  if (errors.length > 0) {
      InstaAlert(errors, firstErrorField);
      return false;
  }

  return true;
};

const submitForm = () => {
  if (validateForm()) {
    console.log("Submitting form data", formData);
    router.push('/bank'); // Redirect successfully
  }
};

const setReason = (type) => {
  if (!validateForm()) return;
  showRejectionReason.value = true;
};

const cancelReason = () => {
  showRejectionReason.value = false;
  formData.remark = '';
};

onMounted(() => {
  // Init data
});
</script>

<style scoped>
@import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css');

.onboarding-container { max-width: 76rem; margin: 0 auto; font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif; color: #1f2937; }
.header h1 { font-size: 2rem; font-weight: 800; margin-bottom: 0.5rem; text-align: center; color: #1c355e; }

.Main-card { background: #ffffff; border: 1px solid #e5e7eb; border-radius: 0.5rem; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06); overflow: hidden; padding: 2rem; margin-top: 1.5rem; }
.acacopenDetmaindiv { width: 100%; }
.acacopenDetAddressdiv { width: 100%; }
.acacopenDetPersonaltle { padding-bottom: 1rem; margin-bottom: 1.5rem; font-size: 1.5rem; font-weight: 600; color: #111827; }
.HoldersTemp { display: flex; align-items: center; gap: 0.75rem; }

.acacopenDetHomeflex1 { display: flex; flex-wrap: wrap; width: 100%; }
.Ac_container_Main { width: 100%; }
.Ac_container_Flex { display: flex; gap: 3rem; flex-wrap: wrap; }
.Ac_container_Flex_row { flex: 1; min-width: 320px; display: flex; flex-direction: column; }
.acacopenDetHomeflexrow1 { display: flex; flex-direction: column; margin-bottom: 1.25rem; }

.lblcls { font-size: 0.85rem; font-weight: 600; color: #4b5563; margin-bottom: 0.35rem; text-transform: uppercase; }
.txtcls { width: 100%; padding: 0.65rem 0.85rem; font-size: 0.95rem; border: 1px solid #d1d5db; border-radius: 0.375rem; background-color: #f9fafb; transition: border-color 0.2s, box-shadow 0.2s; box-sizing: border-box; }
.txtcls:focus { outline: none; border-color: #1c355e; box-shadow: 0 0 0 3px rgba(28, 53, 94, 0.1); background-color: #ffffff; }
.txtcls:disabled { background-color: #e5e7eb; color: #6b7280; cursor: not-allowed; border-color: #d1d5db; }

/* Custom Radio Buttons matching Bank.vue Checkbox aesthetics */
.custom-radio-group { display: flex; gap: 1rem; padding: 0.25rem 0; }
.custom-radio-lbl { display: flex; align-items: center; font-size: 0.9rem; font-weight: 600; color: #374151; cursor: pointer; position: relative; padding-left: 28px; }
.custom-radio-lbl input[type="radio"] { position: absolute; opacity: 0; cursor: pointer; height: 0; width: 0; }
.radio-mark { position: absolute; top: 50%; left: 0; transform: translateY(-50%); height: 20px; width: 20px; background-color: #fff; border: 2px solid #d1d5db; border-radius: 50%; transition: all 0.2s; }
.custom-radio-lbl:hover input ~ .radio-mark { border-color: #1c355e; }
.custom-radio-lbl input:checked ~ .radio-mark { background-color: #1c355e; border-color: #1c355e; }
.radio-mark:after { content: ""; position: absolute; display: none; }
.custom-radio-lbl input:checked ~ .radio-mark:after { display: block; }
.custom-radio-lbl .radio-mark:after { top: 5px; left: 5px; width: 6px; height: 6px; border-radius: 50%; background: white; }

.address-section-box { padding: 1.5rem; border: 1px solid #e5e7eb; border-radius: 0.5rem; background-color: #ffffff; }
.foreign-bg { background-color: #f8fafc; border-color: #cbd5e1; }
.subsection-title { font-size: 1.1rem; font-weight: 700; color: #1c355e; margin-bottom: 1.5rem; border-bottom: 2px dashed #e5e7eb; padding-bottom: 0.5rem; }

.button-group { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; }
.Ac_Btn { background-color: #1c355e; color: #fff; padding: 0.75rem 2.5rem; font-size: 1rem; font-weight: 600; border: none; border-radius: 0.375rem; cursor: pointer; text-transform: uppercase; transition: background-color 0.2s, transform 0.1s; box-shadow: 0 1px 2px rgba(0,0,0,0.05); display: flex; align-items: center; gap: 0.5rem; }
.Ac_Btn:hover { background-color: #152847; transform: translateY(-1px); }
.Ac_Btn:active { transform: translateY(0); }
.danger-btn { background-color: #dc2626; }
.danger-btn:hover { background-color: #b91c1c; }
.warning-btn { background-color: #f59e0b; }
.warning-btn:hover { background-color: #d97706; }
.secondary-btn { background-color: #6b7280; }
.secondary-btn:hover { background-color: #4b5563; }

/* Modern Alert Mask */
.alert-mask { position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background-color: rgba(17, 24, 39, 0.7); display: flex; justify-content: center; align-items: center; z-index: 1000; backdrop-filter: blur(5px); }
.alert-box { background: #ffffff; border-radius: 12px; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25); max-width: 450px; width: 90%; overflow: hidden; animation: popIn 0.3s cubic-bezier(0.16, 1, 0.3, 1); }
.alert-box.error-theme { border-top: 4px solid #ef4444; }
.alert-header { padding: 1.5rem 1.5rem 1rem; display: flex; flex-direction: column; align-items: center; gap: 0.75rem; border-bottom: 1px solid #f3f4f6; }
.icon-circle { width: 48px; height: 48px; border-radius: 50%; background-color: #fef2f2; color: #ef4444; display: flex; align-items: center; justify-content: center; font-size: 1.5rem; }
.alert-header span { font-size: 1.25rem; font-weight: 700; color: #111827; }
.alert-body { padding: 1.5rem; color: #4b5563; font-size: 0.95rem; max-height: 50vh; overflow-y: auto; text-align: left; }
.validation-summary { margin: 0; padding-left: 1.25rem; }
.validation-summary li { margin-bottom: 0.5rem; color: #ef4444; }
.alert-footer { padding: 1rem 1.5rem; background-color: #f9fafb; display: flex; justify-content: center; border-top: 1px solid #f3f4f6; }
.alert-footer .Ac_Btn { background-color: #111827; width: 100%; justify-content: center; border-radius: 8px; margin: 0; }
.alert-footer .Ac_Btn:hover { background-color: #374151; }

@keyframes popIn {
  0% { opacity: 0; transform: scale(0.95); }
  100% { opacity: 1; transform: scale(1); }
}

@media (max-width: 768px) {
  .Ac_container_Flex { gap: 1rem; }
  .address-section-box { padding: 1rem; }
  .grid-div { grid-template-columns: 1fr; }
}
</style>