$(document).ready(function() {     
    var globalMinorCheck=false;
    var categoryFlag=false;
    let currentNomineeCount = 0,currentActiveNominee = 1,
    nomineeData = [],completedNominees = [],
    nomineeIdCounter = 1,guardianIdCounter = 4,
    allNomineeData = [],holderDetails = [];
    var dobString = ""; 
    var FIRST_HOLDER_ADDRESS = {};
    const firstHolderRaw = parseHolderData("HiddenAccountInwardData");
    if (firstHolderRaw) 
    {
        holderDetails.push({
            mobile: firstHolderRaw["First_Holder_mobile"] ? `91${firstHolderRaw["First_Holder_mobile"]}` : '',  
            email: firstHolderRaw["First_Holder_email"]?.toLowerCase() || '',
            aadhaar: firstHolderRaw["Frst_Hldr_Adhaar"]?.replace(/[\s-]/g, '') || '',  
            pan: firstHolderRaw["FrstHldr_PAN"]?.toUpperCase() || '',
            Dob:  firstHolderRaw["FrstHldr_DOB"] ,               
            Category:  firstHolderRaw["Acc_Acct_Catg"]                
        });
    }      
    if(holderDetails[0]["Category"]!="" && holderDetails[0]["Category"]=="2")
    {
        categoryFlag=true;
    }
    console.log(categoryFlag);
    
    console.log(holderDetails[0]["Category"]);
        
    dobString=holderDetails[0]["Dob"];
	//dobString="04/08/2000";
    console.log(dobString);

    const secondHolderRaw = parseHolderData("HiddenSecondHolderData");
    if (secondHolderRaw) {
        holderDetails.push({
            mobile: secondHolderRaw["Second_Holder_mobile"] ? `91${secondHolderRaw["Second_Holder_mobile"]}` : '',
            email: secondHolderRaw["Second_Holder_email"]?.toLowerCase() || '',
            aadhaar: secondHolderRaw["Sec_Hldr_Adhaar"]?.replace(/[\s-]/g, '') || '', 
            pan: secondHolderRaw["SecHldr_PAN"]?.toUpperCase() || ''                 
        });
    }

    const thirdHolderRaw = parseHolderData("HiddenThirdHolderData");
    if (thirdHolderRaw) {
        holderDetails.push({
            mobile: thirdHolderRaw["Third_Holder_mobile"] ? `91${thirdHolderRaw["Third_Holder_mobile"]}` : '',
            email: thirdHolderRaw["Third_Holder_email"]?.toLowerCase() || '',
            aadhaar: thirdHolderRaw["thrd_Hldr_Adhaar"]?.replace(/[\s-]/g, '') || '', 
            pan: thirdHolderRaw["ThrdHldr_PAN"]?.toUpperCase() || ''                 
        });
    }
    const NOMINEE_RELATIONSHIPS = JSON.parse($("#HiddenNomineeRelationships").val());
    const COUNTRIES = JSON.parse($("#HiddenCountryLoad").val()) ;     
    const COUNTRIESCODE = JSON.parse($("#HiddenCountryCodeLoad").val()) ;     
    const INDIAN_STATES =  JSON.parse($("#HiddenStateLoad").val()) ;    
    const ADDRESS_PROOFS =  JSON.parse($("#HiddenAddressProof").val()) ;    
    const ADDRESS_PROOFS2 = [
        { value: "0", text: "Select Address Proof" },
        { value: "01", text: "Pan Card" },         
        { value: "02", text: "Aadhaar Card" },
        { value: "03", text: "Driving license" },         
        { value: "04", text: "Passport" }        
    ];
             
	if (dobString && dobString.trim() !== "") {
    var parts = dobString.split("/"); 
    var dob = new Date(parts[2], parts[1] - 1, parts[0]);      
    if (!isNaN(dob.getTime())) {
        var today = new Date();
        var age = today.getFullYear() - dob.getFullYear();
        var m = today.getMonth() - dob.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
            age--;
        }
        if (age < 18) {               
            var ddl = $("#nomineeGuardianDDL");
            ddl.val("G").prop("disabled", true);
            globalMinorCheck = true;
			$("#nomineeCountSelect").val("yes");
			$("#NomineeAddNoDiv").hide();
			$("#Nomineeguardlbl").html("Do you want to add Guardian?");             
			$("#nomineeNumberGroup").hide();             
            
            if(!categoryFlag)             
                {
                    createNomineeForm(1,dobString); 
                    $("#guardianDobTxt-1").val(dobString).prop("readonly", true)
                    .css({
                        "background-color": "#e9ecef",
                        "color": "#6c757d",
                        "cursor": "not-allowed"
                    });
					$("#GuardianDoblbl").html("Minor Date of Birth *");
                }
            else
            {
                $("#nomineeGuardianDDL").val("0").prop("disabled", true);
            }

        } else {
            $("#nomineeGuardianDDL").val("N").prop("disabled", true);
            $("#nomineeNumberGroup").show();
            console.log("Holder is 18 or older");
        }
    }
}     
   $('#nomineeDobTxt-1, #nomineeDobTxt-2, #nomineeDobTxt-3').keyup(function(e) {
        var dateln = $(this).val();
        var len = dateln.length;
        if (e.which !== 8) {
            if (len === 2 || len === 5) {
                $(this).val(dateln + "/");
            }
        }
    });

function parseHolderData(elementId) {
    const elem = document.getElementById(elementId);
    if (elem && elem.value) {
        try {
            return JSON.parse(elem.value);
        } catch (e) {
            console.error(`Could not parse JSON from ${elementId}. Error:`, e, "Raw data:", elem.value);
            return null;
        }
    }
    return null;
}
  
// console.log(holderDetails);

function populateFirstHolderAddress() 
{      
    if ($.trim($("#_FAddrHidden").val()) != "") 
    {     
        var SpltHldrAddr = $.trim($("#_FAddrHidden").val()).split('@');         
        var SpltFstAddr = $.trim(SpltHldrAddr[0]).split('|');       
        FIRST_HOLDER_ADDRESS.Address1Txt = SpltFstAddr[0] || "";
        FIRST_HOLDER_ADDRESS.Address2Txt = SpltFstAddr[1] || "";
        FIRST_HOLDER_ADDRESS.Address3Txt = SpltFstAddr[2] || "";
        FIRST_HOLDER_ADDRESS.CityTxt     = SpltFstAddr[3] || "";         
        FIRST_HOLDER_ADDRESS.StateDdl    = SpltFstAddr[5] || "0";      
        FIRST_HOLDER_ADDRESS.PincodeJs   = SpltFstAddr[6] || ""; 
        FIRST_HOLDER_ADDRESS.CountryDDL  = SpltFstAddr[7] || "";  
    }
} 
 
populateFirstHolderAddress();     
          
function getNomineeDataFromHiddenFields() {
        const nominees = []; 
                 
        for (let i = 1; i <= 3; i++) {
            const hiddenFieldValue = $(`#NomineeJson_${i}`).val();
            if (hiddenFieldValue && hiddenFieldValue.trim() !== "") {
                try {
                    const nominee = JSON.parse(hiddenFieldValue);                     
                    nominees.push(Array.isArray(nominee) ? nominee[0] : nominee); 
                } catch (error) {
                    // console.error(`Error parsing NomineeJson_${i}:`, error);
                }
            }
        }
                
       for (let g = 4; g <= 6; g++) {

        const guardianFieldValue = $(`#NomineeJson_${g}`).val();

        if (guardianFieldValue && guardianFieldValue.trim() !== "") {              
                const guardian = JSON.parse(guardianFieldValue);
                const parsedGuardian = Array.isArray(guardian) ? guardian[0] : guardian;

                const nomineeIndex = g - 4;

                //Case 1: Nominee exists → attach guardian
                if (nominees[nomineeIndex]) {

                    nominees[nomineeIndex].guardian = parsedGuardian;

                } 
                //Case 2: Nominee does NOT exist (First holder minor case)
                else {

                    nominees[nomineeIndex] = {
                        guardian: parsedGuardian,
                        isMinorHolder: true
                    };

                }             
        }
        }                
        return nominees;
    }     
    function showConfirm(message, callback) {
        $('#confirmText').text(message);
        $('#confirmModal').fadeIn();
        $('#confirmModal').data('callback', callback);
    }

    function hideConfirm() {
        $('#confirmModal').fadeOut();
        $('#confirmModal').removeData('callback');
    }
     
    $('#confirmYesBtn').on('click', function() {
        const callback = $('#confirmModal').data('callback');
        $("#showDataBtn").hide();
        if (callback) callback();
        hideConfirm();
    });
    $('#confirmNoBtn').on('click', hideConfirm);
      
             
    const hiddenNomineeData = getNomineeDataFromHiddenFields();
    // console.log(hiddenNomineeData)                   ;
                
    if (hiddenNomineeData.length != 0) {                   
        const nomineeCount = hiddenNomineeData.length;
        $('#nomineeCountSelect').val('yes');
        if(!globalMinorCheck)
        {
            $('#nomineeNumberGroup').show();
        }
        updateNomineeCount(nomineeCount);
        $('#nomineeNumberSelect').val(nomineeCount);
         
        setTimeout(function() {
            populateWithHiddenFieldData();                 
        }, 500);
    }   
                 
            
 function populateWithHiddenFieldData() {

    const nomineeData = getNomineeDataFromHiddenFields();
    allNomineeData = nomineeData;

    if (!nomineeData || nomineeData.length === 0) {
        // alert('No nominee data found in hidden fields.');
        return;
    }

    const countToIterate = Math.min(currentNomineeCount, nomineeData.length);

    for (let i = 1; i <= countToIterate; i++) {

        const data = nomineeData[i - 1];

        // -------------------------------
        // Populate Nominee (ALWAYS if exists)
        // -------------------------------

        if (data.Nominee_Name) {

            $(`#sharePercentage-${i}`).val(data.Nominee_share_Percentage);
            $(`#nomineeNameTxt-${i}`).val(data.Nominee_Name).trigger('input');
            $(`#nomineeRelationshipDdl-${i}`).val(data.Nominee_Relationship);
            $(`#nomineeDobTxt-${i}`).val(data.Nominee_Minor_DOB);
            $(`#mobileNoTxt-${i}`).val(data.Nominee_Mobile_No);
            $(`#emailidTxt-${i}`).val(data.Nominee_Email_ID);
            $(`#NomineeAddrProofDdl-${i}`).val(data.Nominee_ID_Prf);
            $(`#NomineeAddressPrfTxt-${i}`).val(data.Nominee_ID_Prf_Value);

            if (data.Nominee_Address_1) {
                $(`#Address1Txt-${i}`).val(data.Nominee_Address_1);
                $(`#Address2Txt-${i}`).val(data.Nominee_Address_2);
                $(`#Address3Txt-${i}`).val(data.Nominee_Address_3);
                $(`#CityTxt-${i}`).val(data.Nominee_Address_4);
                $(`#CountryDDL-${i}`).val(data.Country_code).trigger('change');
                $(`#mobileNoCode-${i}`).val(data.Country_code).trigger('change');
                $(`#PincodeJs-${i}`).val(data.Nominee_Pin_code);

                setTimeout(() => {
                    if (data.State_code)
                        $(`#StateDdl-${i}`).val("0" + data.State_code);
                }, 200);
            }
        }

        // -------------------------------
        // Populate Guardian (only if exists)
        // -------------------------------

        const guardianData = data.guardian;
        console.log(guardianData.Nominee_ID_Prf);
        
        if (guardianData) {

            $(`#guardianNameTxt-${i}`).val(guardianData.Nominee_Name);
            $(`#guardianRelationshipDdl-${i}`).val(guardianData.Nominee_Relationship);
            $(`#guardianMobileTxt-${i}`).val(guardianData.Nominee_Mobile_No);
            $(`#guardianEmailTxt-${i}`).val(guardianData.Nominee_Email_ID);
            $(`#guardianDobTxt-${i}`).val(guardianData.Nominee_Minor_DOB);
            $(`#guardianAddrProofDdl-${i}`).val(parseInt(guardianData.Nominee_ID_Prf, 10));
            $(`#guardianAddressPrfTxt-${i}`).val(guardianData.Nominee_ID_Prf_Value);
            $(`#GuardianmobileNoCode-${i}`).val("0" + guardianData.State_code);

            if (guardianData.Nominee_Address_1) {
                $(`#guardianAddress1Txt-${i}`).val(guardianData.Nominee_Address_1);
                $(`#guardianAddress2Txt-${i}`).val(guardianData.Nominee_Address_2);
                $(`#guardianAddress3Txt-${i}`).val(guardianData.Nominee_Address_3);
                $(`#guardianCityTxt-${i}`).val(guardianData.Nominee_Address_4);
                $(`#guardianCountryDDL-${i}`).val(guardianData.Country_code).trigger('change');
                $(`#guardianPincodeTxt-${i}`).val(guardianData.Nominee_Pin_code);

                setTimeout(() => {
                    if (guardianData.State_code)
                        $(`#guardianStateDdl-${i}`).val("0" + guardianData.State_code);
                }, 200);
            }
        }
    }
}   

$('#nomineeCountSelect').data('pre', $('#nomineeCountSelect').val());

$('#nomineeCountSelect').on('change', function() {        
    const value = $(this).val();
    const prevValue = $(this).data('pre');          

    if (prevValue === 'yes' && value === 'no') {
        const confirmClear = confirm("Switching to 'No' will delete all entered nominee data. Are you sure?");
        if (!confirmClear) {             
            $(this).val('yes');            
            return false; 
        }                  
    }
     
    $(this).data('pre', value);
     
    if (value === 'yes') 
    {         
        if(globalMinorCheck)
        {
            $('#nomineeNumberGroup').hide();         
            createNomineeForm(1, dobString);         
            populateWithHiddenFieldData();
        }
        else
        {
            $('#nomineeNumberGroup').show();         
        }  
    } else {
        // alert("9999999999999")
        $('#nomineeNumberGroup').slideUp();
        clearAllNominees();
    }
});

    $('#nomineeNumberSelect').on('change', function() {
        
        $("#nomineeDobTxt-1,#nomineeDobTxt-2,#nomineeDobTxt-3").Zebra_DatePicker({format:'d/m/Y',readonly_element:false,show_icon:true}).blur(function(){always_visible=true;});
        const newCount = parseInt($(this).val());
        $("#showDataBtn").hide();
        if (newCount > 0) {
            if (newCount < currentNomineeCount) {
                showConfirm(`This will remove ${currentNomineeCount - newCount} nominee(s). Do you want to continue?`, function() {
                    updateNomineeCount(newCount);
                   
                });
            } else {
                updateNomineeCount(newCount);
                
            }
        } else {
            clearAllNominees();
        }
    });

    function updateNomineeCount(newCount) {
        
        const container = $('#nomineeFormsContainer');
        $("#nomineeDobTxt-1,#nomineeDobTxt-2,#nomineeDobTxt-3").Zebra_DatePicker({format:'d/m/Y',readonly_element:false,show_icon:true}).blur(function(){always_visible=true;});
        if (newCount > currentNomineeCount) {
            // Add new nominees     
            if(!globalMinorCheck)
            {
                for (let i = currentNomineeCount + 1; i <= newCount; i++) {
                    createNomineeForm(i);
                }
            }
            
           
           
        } else if (newCount < currentNomineeCount) {
            // Remove nominees
            for (let i = currentNomineeCount; i > newCount; i--) {
                $(`#nominee-${i}`).remove();
            }
            completedNominees = completedNominees.filter(id => id <= newCount);
        }
        
        currentNomineeCount = newCount;
        currentActiveNominee = 1;        
        updateSharePercentages();
        updateStepIndicator();
        updateNomineeAccess();         

          
        const CountryCode=document.getElementById("mobileNoCode-"+currentNomineeCount);
        CountryCode.addEventListener("change",function(){                 
            $("#mobileNoTxt").val("");
            if(CountryCode.value!=="101")
            {

                $("#mobileNoTxt-"+currentNomineeCount).attr("maxlength","15")
            }
            else
            {
                $("#mobileNoTxt-"+currentNomineeCount).attr("maxlength","10")
            }
        })
           
    }

    function clearAllNominees() {
        $('#nomineeFormsContainer').empty();
        $('#stepIndicator').hide();
        $("#nomineeNumberSelect").val("0");
        currentNomineeCount = 0;
        currentActiveNominee = 1;
        completedNominees = [];
    }

    function updateSharePercentages() {
        if (currentNomineeCount > 0) {
            const sharePercentage = Math.floor(100 / currentNomineeCount);
            const remainder = 100 % currentNomineeCount;
            
            for (let i = 1; i <= currentNomineeCount; i++) {
                const share = i <= remainder ? sharePercentage + 1 : sharePercentage;
                $(`#sharePercentage-${i}`).val(share);
            }
        }
    }

    function updateStepIndicator() {
        if (currentNomineeCount > 0) {
            $('#stepIndicator').show()//.text(`Step by Step Validation: Currently on Nominee ${currentActiveNominee} of ${currentNomineeCount}`);
        } else {
            $('#stepIndicator').hide();
        }
    }

    function updateNomineeAccess() {
        for (let i = 1; i <= currentNomineeCount; i++) {
            const card = $(`#nominee-${i}`);
            const header = card.find('.nominee-header');
            
            if (i <= currentActiveNominee || completedNominees.includes(i)) {
                // Unlock this nominee
                card.removeClass('locked');
                header.removeClass('locked');
                card.find('input, select').prop('disabled', false);
            } else {
                // Lock this nominee
                // card.addClass('locked');
                // header.addClass('locked');
                // card.find('input, select').prop('disabled', true);
                // card.find('.form-content').hide();
            }
        }
    }

    function createNomineeForm(nomineeId,firstHolderDob) {     
         
        var minor =globalMinorCheck;                                   
        var minorFlag=minor?"Minor":"Major";         
        var guardianDisplay=minor?"block":"none";
        var btnflag=minor?"none":"block";
        var minorFlagPlus=minor?"-":"+";
        var nameDisplay=minor?"Guardian":"Nominee";

        const nomineeCard = `
            <div class="nominee-card" id="nominee-${nomineeId}">
                <div class="nominee-header">
                    <h3 id="nomineeTitle-${nomineeId}" style="display:${btnflag}">Nominee ${nomineeId}</h3>
                    <div class="nominee-actions" style="display:${btnflag}">
                        <button type="button" id='toggleid_${nomineeId}' class="toggle-btn" onclick="toggleNomineeForm(${nomineeId},'${minorFlag}')">${minorFlagPlus}</button>
                        <button type="button" class="remove-btn" aria-label="Remove nominee" onclick="removeNominee(${nomineeId})"><i class="fa fa-trash" aria-hidden="true"></i></button>
                    </div>
                </div>
                <div class="form-content" id="formContent-${nomineeId}" style="display:none;">
                    <div class="form-section">
                        <h4>Nominee Details</h4>
                        <div class="input-group">
                            <div class="input-item">
                                <label for="sharePercentage-${nomineeId}">Share Percentage (%) *</label>
                                <input type="number" id="sharePercentage-${nomineeId}" min="1" max="100" >
                            </div>
                            <div class="input-item">
                                <label for="nomineeNameTxt-${nomineeId}">Full Name *</label>
                                <input type="text" class="NameJs" id="nomineeNameTxt-${nomineeId}" maxlength="45" >
                            </div>
                        </div>
                        <div class="input-group">
                            <div class="input-item">
                                <label for="nomineeRelationshipDdl-${nomineeId}">Relationship *</label>
                                <select id="nomineeRelationshipDdl-${nomineeId}" ></select>
                            </div>
                            <div class="input-item">
                                <label for="nomineeDobTxt-${nomineeId}">Date of Birth *</label>
                                <input type="text" class="DateJs" id="nomineeDobTxt-${nomineeId}" maxlength="10" >
                            </div>
                        </div>
                        <div class="input-group">
                            <div class="input-item">
                                <label for="mobileNoTxt-${nomineeId}">Mobile Number *</label>
                                <div style='display:flex;gap:10px;'>
                                    <select id='mobileNoCode-${nomineeId}' style='width:90px;'></select>
                                    <input type="text" class="NumberJs" id="mobileNoTxt-${nomineeId}"  maxlength="10" >
                                </div>
                            </div>
                            <div class="input-item">
                                <label for="emailidTxt-${nomineeId}">Email ID *</label>
                                <input type="email" class="EmailidJs" id="emailidTxt-${nomineeId}" maxlength="50" >
                            </div>
                        </div>
                    </div>

                    <div class="form-section">
                        <h4>Nominee Address</h4>
                        
                        <div class="input-group">
                            <div class="input-item">
                                <label for="Address1Txt-${nomineeId}">Address Line 1 *</label>
                                <input type="text" class="AddressJsacopen" id="Address1Txt-${nomineeId}" maxlength="36" >
                            </div>
                            <div class="input-item">
                                <label for="Address2Txt-${nomineeId}">Address Line 2</label>
                                <input type="text" class="AddressJsacopen" id="Address2Txt-${nomineeId}" maxlength="36">
                            </div>
                        </div>
                        <div class="input-group">
                            <div class="input-item">
                                <label for="Address3Txt-${nomineeId}">Address Line 3</label>
                                <input type="text" class="AddressJsacopen" id="Address3Txt-${nomineeId}" maxlength="36">
                            </div>
                            <div class="input-item">
                                <label for="CityTxt-${nomineeId}">City *</label>
                                <input type="text" class="NameJs" id="CityTxt-${nomineeId}"  maxlength="50">
                            </div>
                        </div>
                        <div class="input-group">
                            <div class="input-item">
                                <label for="CountryDDL-${nomineeId}">Country *</label>
                                <select id="CountryDDL-${nomineeId}" ></select>
                            </div>
                            <div class="input-item" id="stateItem-${nomineeId}" style="display: none;">
                                <label for="StateDdl-${nomineeId}">State *</label>
                                <select id="StateDdl-${nomineeId}"></select>
                            </div>
                        </div>
                        <div class="input-group">
                            <div class="input-item">
                                <label for="PincodeJs-${nomineeId}">Pincode *</label>
                                <input type="text" class="PincodeJs" id="PincodeJs-${nomineeId}"  maxlength="6" >
                            </div>
                            <div class="input-item">
                                <label for="NomineeAddrProofDdl-${nomineeId}">Nominee Id Proof *</label>
                                <select id="NomineeAddrProofDdl-${nomineeId}" ></select>
                            </div>
                        </div>
                        <div class="input-group">
                            <div class="input-item">
                                <label for="NomineeAddressPrfTxt-${nomineeId}">Address Proof ID *</label>
                                <input type="text" id="NomineeAddressPrfTxt-${nomineeId}" maxlength="17">
                            </div>
                        </div> 
                    </div>                    
                </div>
                <div class="form-section">
                <div class="guardian-section" id="guardianSection-${nomineeId}" style="display:${guardianDisplay};">
                            <h4>Guardian Details ( for minors)</h4>
                            <div class="checkbox-group" style="display:${btnflag}">
                                <input type="checkbox" id="sameAsNomineeAddress-${nomineeId}">
                                <label for="sameAsNomineeAddress-${nomineeId}">Same as Nominee Address</label>
                            </div>
                             <div class="input-group">
                                <div class="input-item">
                                    <label for="guardianDobTxt-${nomineeId}" id="GuardianDoblbl">Guardian Date of Birth *</label>
                                    <input type="text" class="DateJs" id="guardianDobTxt-${nomineeId}" maxlength="10">
                                </div>
                            </div>
                            <div class="input-group">
                                <div class="input-item">
                                    <label for="guardianNameTxt-${nomineeId}">Guardian Name *</label>
                                    <input type="text" class="NameJs" id="guardianNameTxt-${nomineeId}" maxlength="45">
                                </div>                               
                            </div>
                                                      
                            <div class="input-group">
                                <div class="input-item">
                                    <label for="guardianAddress1Txt-${nomineeId}">Guardian Address Line 1 *</label>
                                    <input type="text" id="guardianAddress1Txt-${nomineeId}" maxlength="36">
                                </div>
                                <div class="input-item">
                                    <label for="guardianAddress2Txt-${nomineeId}">Guardian Address Line 2</label>
                                    <input type="text" id="guardianAddress2Txt-${nomineeId}" maxlength="36">
                                </div>
                            </div>
                            <div class="input-group">
                                <div class="input-item">
                                    <label for="guardianAddress3Txt-${nomineeId}">Guardian Address Line 3</label>
                                    <input type="text" id="guardianAddress3Txt-${nomineeId}" maxlength="36">
                                </div>
                                <div class="input-item">
                                    <label for="guardianCityTxt-${nomineeId}">Guardian City *</label>
                                    <input type="text" class="NameJs" id="guardianCityTxt-${nomineeId}" maxlength="50">
                                </div>
                            </div>
                            <div class="input-group">
                                <div class="input-item">
                                    <label for="guardianCountryDDL-${nomineeId}">Guardian Country *</label>
                                    <select id="guardianCountryDDL-${nomineeId}"></select>
                                </div>
                                <div class="input-item" id="guardianStateItem-${nomineeId}" style="display: nones;">
                                    <label for="guardianStateDdl-${nomineeId}">Guardian State *</label>
                                    <select id="guardianStateDdl-${nomineeId}"></select>
                                </div>
                            </div>
                            <div class="input-group">
                                <div class="input-item">
                                    <label for="guardianPincodeTxt-${nomineeId}">Guardian Pincode *</label>
                                    <input type="text"  class="PincodeJs"  id="guardianPincodeTxt-${nomineeId}"   maxlength="6">
                                </div>
                                <div class="input-item">
                                    <label for="guardianAddrProofDdl-${nomineeId}">Guardian Id Proof *</label>
                                    <select id="guardianAddrProofDdl-${nomineeId}" ></select>
                                </div>
                            </div>                             
                        </div>
                        </div>
                    </div>
        </div>`;

        $('#nomineeFormsContainer').append(nomineeCard);
        
        // Populate dropdowns
        populateDropdown(`#nomineeRelationshipDdl-${nomineeId}`, NOMINEE_RELATIONSHIPS);
        populateDropdown(`#CountryDDL-${nomineeId}`, COUNTRIES);
        populateDropdown(`#NomineeAddrProofDdl-${nomineeId}`, ADDRESS_PROOFS2);
        populateDropdown(`#guardianAddrProofDdl-${nomineeId}`, ADDRESS_PROOFS);
        populateDropdown(`#guardianRelationshipDdl-${nomineeId}`, NOMINEE_RELATIONSHIPS);
        populateDropdown(`#guardianCountryDDL-${nomineeId}`, COUNTRIES);
        populateDropdownValueonly(`#mobileNoCode-${nomineeId}`, COUNTRIESCODE);
        populateDropdownValueonly(`#GuardianmobileNoCode-${nomineeId}`, COUNTRIESCODE);

        // Set up event handlers for this nominee
        setupNomineeEventHandlers(nomineeId);
    }

    function populateDropdown(selector, options) {
        const $select = $(selector);
        $select.empty();
        options.forEach(function(option) {
            $select.append(`<option value="${option.value}">${option.text}</option>`);
        });
        //$select.val("0");
    }

    function populateDropdownValueonly(selector, options) {
        const $select = $(selector);
        $select.empty();
        options.forEach(function(option) {
            $select.append(`<option value="${option.value}">${option.value}</option>`);
        });
    }

    function setupNomineeEventHandlers(nomineeId) {         
        $(`#nomineeNameTxt-${nomineeId}`).on('input', function() {
            let name = $(this).val();                     
            const cleanName = name.replace(/[^a-zA-Z\s]/g, '');                     
            if (name !== cleanName) {
                $(this).val(cleanName);
                name = cleanName;  
            }
        
            const trimmedName = name.trim();
            const title = trimmedName ? `Nominee ${nomineeId} (${trimmedName})` : `Nominee ${nomineeId}`;
            $(`#nomineeTitle-${nomineeId}`).text(title);
        });
         
        $(`#nomineeDobTxt-${nomineeId}`).on('blur', function() {
            checkNomineeAge(nomineeId);
        });

        if(!globalMinorCheck)
        {
            $(`#guardianDobTxt-${nomineeId}`).on('blur', function() {
            checkGuardianAge(nomineeId);
        });
        }                 

        // Country change handlers
        $(`#CountryDDL-${nomineeId}`).on('change', function() {
            toggleStateField($(this), `#StateDdl-${nomineeId}`, `#stateItem-${nomineeId}`);
        });

        $(`#guardianCountryDDL-${nomineeId}`).on('change', function() {
            toggleStateField($(this), `#guardianStateDdl-${nomineeId}`, `#guardianStateItem-${nomineeId}`);
        });

        // Same address checkboxes
        $(`#sameAsFirstHolder-${nomineeId}`).on('change', function() {
            sameAsFirstHolderAddress(nomineeId, $(this).is(':checked'));
        });

        $(`#sameAsNomineeAddress-${nomineeId}`).on('change', function() {
            sameAsNomineeAddress(nomineeId, $(this).is(':checked'));
        });
        const selector = `#NomineeAddressPrfTxt-${nomineeId}`;         
        $(selector).on('input', function() {
            let value = $(this).val();                 
            value = value.toUpperCase();                 
            const cleanedValue = value.replace(/[^0-9A-Z]/g, '');                 
            if (value !== cleanedValue) {
                $(this).val(cleanedValue);
            }
        });
    }

    function toggleStateField(countrySelect, stateSelectId, stateItemId) {
        const stateItem = $(stateItemId);
        const stateSelect = $(stateSelectId);

        if (countrySelect.val() === '101') {
            stateItem.show();
            populateDropdown(stateSelectId, INDIAN_STATES);
        } else {
            stateItem.hide();
            stateSelect.val('');
        }

    }

    function sameAsFirstHolderAddress(nomineeId, isChecked) {
        if (isChecked) {
            $(`#Address1Txt-${nomineeId}`).val(FIRST_HOLDER_ADDRESS.Address1Txt);
            $(`#Address2Txt-${nomineeId}`).val(FIRST_HOLDER_ADDRESS.Address2Txt);
            $(`#Address3Txt-${nomineeId}`).val(FIRST_HOLDER_ADDRESS.Address3Txt);
            $(`#CityTxt-${nomineeId}`).val(FIRST_HOLDER_ADDRESS.CityTxt);
            $(`#CountryDDL-${nomineeId}`).val(FIRST_HOLDER_ADDRESS.CountryDDL);
            $(`#PincodeJs-${nomineeId}`).val(FIRST_HOLDER_ADDRESS.PincodeJs);
            $(`#CountryDDL-${nomineeId}`).trigger('change');
            setTimeout(function() {
                $(`#StateDdl-${nomineeId}`).val(FIRST_HOLDER_ADDRESS.StateDdl);
            }, 100);
        }
    }

    function sameAsNomineeAddress(nomineeId, isChecked) {
         
        if (isChecked) {
            $(`#guardianAddress1Txt-${nomineeId}`).val($(`#Address1Txt-${nomineeId}`).val());
            $(`#guardianAddress2Txt-${nomineeId}`).val($(`#Address2Txt-${nomineeId}`).val());
            $(`#guardianAddress3Txt-${nomineeId}`).val($(`#Address3Txt-${nomineeId}`).val());
            $(`#guardianCityTxt-${nomineeId}`).val($(`#CityTxt-${nomineeId}`).val());
            $(`#guardianCountryDDL-${nomineeId}`).val($(`#CountryDDL-${nomineeId}`).val());
            $(`#guardianPincodeTxt-${nomineeId}`).val($(`#PincodeJs-${nomineeId}`).val());
            $(`#guardianCountryDDL-${nomineeId}`).trigger('change');
            setTimeout(function() {
                $(`#guardianStateDdl-${nomineeId}`).val($(`#StateDdl-${nomineeId}`).val());
            }, 100);
        }
        else
        {
            $(`#guardianAddress1Txt-${nomineeId}`).val("");
            $(`#guardianAddress2Txt-${nomineeId}`).val("");
            $(`#guardianAddress3Txt-${nomineeId}`).val("");
            $(`#guardianCityTxt-${nomineeId}`).val("");
            $(`#guardianCountryDDL-${nomineeId}`).val("");
            $(`#guardianPincodeTxt-${nomineeId}`).val("");
            $(`#guardianCountryDDL-${nomineeId}`).trigger('change');
            setTimeout(function() {
                $(`#guardianStateDdl-${nomineeId}`).val("0");
            }, 100);
        }
    }

 

function checkNomineeAge(nomineeId) {
    const input = $(`#nomineeDobTxt-${nomineeId}`);
    const dobValue = input.val().trim();
    const guardianSec = $(`#guardianSection-${nomineeId}`);

    // 1. If empty, hide guardian and exit
    if (!dobValue) {
        guardianSec.slideUp();
        return true;
    }
     
    const dateRegex = /^(\d{2})\/(\d{2})\/(\d{4})$/;
    const match = dobValue.match(dateRegex);

    if (!match) {
        guardianSec.slideUp(); // Hide if format is wrong
        InstaAlert("Invalid format. Please use DD/MM/YYYY .", `nomineeDobTxt-${nomineeId}`);
        return false;
    }

    const day = parseInt(match[1], 10);
    const month = parseInt(match[2], 10);
    const year = parseInt(match[3], 10);
     
    // Validate Date Validity
    const lastDayOfMonth = new Date(year, month, 0).getDate();
    if (month < 1 || month > 12 || day < 1 || day > lastDayOfMonth) {
        guardianSec.slideUp();
        InstaAlert("Invalid date entered.", `nomineeDobTxt-${nomineeId}`);
        return false;
    }
     
    const dob = new Date(year, month - 1, day);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (dob > today) {
        guardianSec.slideUp();
        InstaAlert("Date of Birth cannot be in the future.", `nomineeDobTxt-${nomineeId}`);
        return false;
    }
     
    // 2. Age Calculation
    let age = today.getFullYear() - dob.getFullYear();
    const m = today.getMonth() - dob.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
        age--;
    }
     
    // 3. THE TRIGGER: Only show if strictly below 18
    if (age < 18) {
        guardianSec.slideDown();
        
        // Re-initialize DatePicker only if not already initialized
        const guardianInput = $(`#guardianDobTxt-${nomineeId}`);
        if (!guardianInput.data('Zebra_DatePicker')) {
            guardianInput.Zebra_DatePicker({ 
                format: 'd/m/Y', 
                readonly_element: false, 
                show_icon: true 
            });
        }
    } else {
        // Hide if 18 or older
        guardianSec.slideUp();
        // Clear guardian values so old data isn't submitted
        guardianSec.find('input').val(''); 
    }

    return true;
    }
        
   function checkGuardianAge(nomineeId) {
    const input = $(`#guardianDobTxt-${nomineeId}`);
    const dobValue = input.val().trim();
    if (!dobValue) return true;     
    const dateRegex = /^(\d{2})\/(\d{2})\/(\d{4})$/;
    const match = dobValue.match(dateRegex);

    if (!match) {
        InstaAlert("Guardian date must be in DD/MM/YYYY format (e.g., 01/01/1980).", `guardianDobTxt-${nomineeId}`);
        return false;
    }

    const day = parseInt(match[1], 10);
    const month = parseInt(match[2], 10);
    const year = parseInt(match[3], 10);

    // 2. STRICT CALENDAR CHECK
    if (month < 1 || month > 12) {
        InstaAlert("Invalid month in Guardian Date of Birth.", `guardianDobTxt-${nomineeId}`);
        return false;
    }

    // This correctly handles months with 30 vs 31 days and Leap Years
    const lastDayOfMonth = new Date(year, month, 0).getDate();
    if (day < 1 || day > lastDayOfMonth) {
        InstaAlert(`Invalid day. The chosen month only has ${lastDayOfMonth} days.`, `guardianDobTxt-${nomineeId}`);
        return false;
    }

    const dob = new Date(year, month - 1, day);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // 3. FUTURE DATE CHECK
    if (dob > today) {
        InstaAlert("Guardian Date of Birth cannot be in the future.", `guardianDobTxt-${nomineeId}`);
        return false;
    }

    // 4. AGE CALCULATION
    let age = today.getFullYear() - dob.getFullYear();
    const m = today.getMonth() - dob.getMonth();
    const d = today.getDate() - dob.getDate();

    if (m < 0 || (m === 0 && d < 0)) {
        age--;
    }

    // 5. ADULT CHECK (Guardian must be 18+)
    if (age < 18) {
        InstaAlert("Guardian must be at least 18 years old.", `guardianDobTxt-${nomineeId}`);
        return false;
    }

    return true;
}
     
 window.toggleNomineeForm = function(nomineeId, Flag) {       
    const formContent = $(`#formContent-${nomineeId}`);
    const card = $(`#nominee-${nomineeId}`);
    const toggleBtn = $("#toggleid_" + nomineeId);
     
    const isVisible = formContent.is(':visible');

    // Toggle the button symbol
    toggleBtn.html(isVisible ? "+" : "-");
    
    if (isVisible) {
        formContent.slideUp();
        card.removeClass('active');
    } else {
        formContent.slideDown(400, function() {
            $(`#nomineeDobTxt-${nomineeId}`).focus();
        });
        card.addClass('active');
    }

    // Datepicker initialization (example for 3 nominees)
    $("#nomineeDobTxt-1,#nomineeDobTxt-2,#nomineeDobTxt-3").Zebra_DatePicker({
        format:'d/m/Y',
        readonly_element:false,
        show_icon:true
    }).blur(function(){ always_visible = true; });

    // Auto-format DOB
    $('#nomineeDobTxt-1,#nomineeDobTxt-2,#nomineeDobTxt-3,#guardianDobTxt-1,#guardianDobTxt-2,#guardianDobTxt-3')
        .off('keyup')
        .on('keyup', function(e) {
            checkNomineeAge(nomineeId);
            var dateln = $(this).val();
            var len = dateln.length;
            if (e.which !== 8) {
                if (len === 2 || len === 5) {
                    $(this).val(dateln + "/");
                }
            }
        });

    // Minor-specific guardian toggle
    const guardianSection = $("#guardianSection-" + nomineeId);
    if (Flag === "Minor") {
        guardianSection.css("display", isVisible ? "none" : "block");
    } else {
        // Ensure guardian section is hidden for Major accounts
        guardianSection.hide();
    }
};

    window.removeNominee = function(nomineeId) {
        // if (currentNomineeCount <= 1) {
        //     InstaAlert("You must have at least one nominee.");
        //     return;
        // }

        showConfirm(`Are you sure you want to remove Nominee ${nomineeId}?`, function() {
            $(`#nominee-${nomineeId}`).remove();
            
            // Update counters
            currentNomineeCount--;
            $('#nomineeNumberSelect').val(currentNomineeCount);
            
            // Update completed nominees array
            completedNominees = completedNominees.filter(id => id !== nomineeId);
            
            // Reset currentActiveNominee if needed
            if (currentActiveNominee > currentNomineeCount) {
                currentActiveNominee = currentNomineeCount;
            }
            
            // Renumber remaining nominees
            renumberNominees();
            updateStepIndicator();
            updateNomineeAccess();
            updateSharePercentages();
        });
    };

    function renumberNominees() {
        const cards = $('.nominee-card');
        cards.each(function(index) {
            const newId = index + 1;
            const oldId = $(this).attr('id').split('-')[1];
            
            // Update all IDs and references
            $(this).attr('id', `nominee-${newId}`);
            $(this).data('id', newId);
            
            // Update all element IDs within the card
            $(this).find('[id]').each(function() {
                const currentId = $(this).attr('id');
                const newElementId = currentId.replace(`-${oldId}`, `-${newId}`);
                $(this).attr('id', newElementId);
            });
            
            // Update labels
            $(this).find('label[for]').each(function() {
                const currentFor = $(this).attr('for');
                const newFor = currentFor.replace(`-${oldId}`, `-${newId}`);
                $(this).attr('for', newFor);
            });
            
            // Update onclick attributes
            $(this).find('.toggle-btn').attr('onclick', `toggleNomineeForm(${newId})`);
            $(this).find('.remove-btn').attr('onclick', `removeNominee(${newId})`);
            
            // Update title
            const name = $(`#nomineeNameTxt-${newId}`).val().trim();
            const title = name ? `Nominee ${newId} (${name})` : `Nominee ${newId}`;
            $(`#nomineeTitle-${newId}`).text(title);
            
            // Re-setup event handlers
            setupNomineeEventHandlers(newId);
        });
        
        // Update completed nominees array with new IDs
        completedNominees = completedNominees.map(id => {
            const cardIndex = $('.nominee-card').index($(`#nominee-${id}`));
            return cardIndex + 1;
        }).filter(id => id > 0);
    }
     
    function validateNomineeWithDetails(nomineeId,Flag) 
    {          
        let firstErrorField = null;
        let errorMessage = "";         
        if(Flag!="Minor")
        {
            const setError = (fieldId, msg) => 
            {
                if (!firstErrorField) 
                {
                    firstErrorField = fieldId;
                    errorMessage = `Nominee ${nomineeId}: ${msg}`;
                }
                return { isValid: false, firstErrorField, errorMessage };
            };
        
            const getValue = (selector) => $(selector).val()?.trim();
        
            // Share Percentage validation
            const sharePercentage = parseInt(getValue(`#sharePercentage-${nomineeId}`));
            if (isNaN(sharePercentage) || sharePercentage <= 0 || sharePercentage > 100)
            {
                return setError(`sharePercentage-${nomineeId}`, "Please enter a valid share percentage (1-100).");
            }
        
            // Nominee Name validation
            const nomineeName = getValue(`#nomineeNameTxt-${nomineeId}`);
            if (!nomineeName) 
            {
                return setError(`nomineeNameTxt-${nomineeId}`, "Please enter the nominee name.");
            }
        
            // Relationship validation
            const relationship = getValue(`#nomineeRelationshipDdl-${nomineeId}`);
            if (!relationship || relationship === '0') 
            {
                return setError(`nomineeRelationshipDdl-${nomineeId}`, "Please select a relationship.");
            }
        
            // Date of birth validation
            const dob = getValue(`#nomineeDobTxt-${nomineeId}`);
            if (!dob) 
            {
                return setError(`nomineeDobTxt-${nomineeId}`, "Please enter the date of birth.");
            } 
            else 
            {
                const dobDate = new Date(dob);
                const today = new Date();
        
                if (dobDate > today) 
                {
                    return setError(`nomineeDobTxt-${nomineeId}`, "Date of birth cannot be in the future.");
                }
        
                const age = today.getFullYear() - dobDate.getFullYear();
                const monthDiff = today.getMonth() - dobDate.getMonth();
                const dayDiff = today.getDate() - dobDate.getDate();
                const actualAge = monthDiff < 0 || (monthDiff === 0 && dayDiff < 0) ? age - 1 : age;
        
                const isMinor = actualAge < 18;
                const guardianSection = $(`#guardianSection-${nomineeId}`);
        
                if (isMinor && !guardianSection.is(':visible')) 
                {
                    return setError(`nomineeDobTxt-${nomineeId}`, "Nominee is a minor (under 18 years). Guardian details are .");
                }
            }
                
            const selectedCountryCode = getValue(`#mobileNoCode-${nomineeId}`);
            if (!selectedCountryCode || selectedCountryCode === "0" || selectedCountryCode === "Select") 
            {
                return setError(`mobileNoCode-${nomineeId}`, "Please select the country code for the mobile number.");
            }
        
            // Mobile Number validation
            const mobile = getValue(`#mobileNoTxt-${nomineeId}`);
            if (!mobile) 
            {
                return setError(`mobileNoTxt-${nomineeId}`, "Please enter the mobile number.");
            }
        
            // Specific validation for India (+91)
            if (selectedCountryCode === "101") 
            {
                const mobileRegexIndia = /^[6-9]\d{9}$/;
                if (!mobileRegexIndia.test(mobile)) 
                {
                    return setError(`mobileNoTxt-${nomineeId}`, "Please enter a valid 10-digit Indian mobile number (must start with 6, 7, 8, or 9).");
                }
            } else {
                // Generic mobile number validation for other countries (7 to 15 digits)
                const genericMobileRegex = /^\d{7,15}$/;
                if (!genericMobileRegex.test(mobile)) 
                {
                    return setError(`mobileNoTxt-${nomineeId}`, "Please enter a valid mobile number (7-15 digits).");
                }
            }
        
            // Email validation
            const email = getValue(`#emailidTxt-${nomineeId}`);
            const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
            if (!email)
            {
                return setError(`emailidTxt-${nomineeId}`, "Please enter the email address.");
            }
            else if(!emailRegex.test(email)) 
            {
                return setError(`emailidTxt-${nomineeId}`, "Please enter a valid email address.");
            }
        
            // Address Line 1 validation
            const address1 = getValue(`#Address1Txt-${nomineeId}`);
            if (!address1) {
                return setError(`Address1Txt-${nomineeId}`, "Please enter Address Line 1.");
            }
        
            // City validation
            const city = getValue(`#CityTxt-${nomineeId}`);
            if (!city) {
                return setError(`CityTxt-${nomineeId}`, "Please enter the city.");
            }
        
            // Country validation
            const country = getValue(`#CountryDDL-${nomineeId}`);
            if (!country || country === '0') {
                return setError(`CountryDDL-${nomineeId}`, "Please select a country.");
            }
        
            // State validation for India
            if (country === '101') {
                const state = getValue(`#StateDdl-${nomineeId}`);
                if (!state || state === '0') {
                    return setError(`StateDdl-${nomineeId}`, "Please select a state.");
                }
            }
        
            // Pincode validation
            const pincode = getValue(`#PincodeJs-${nomineeId}`);
            const pincodeRegex = /^\d{6}$/;
            if (!pincode) {
                return setError(`PincodeJs-${nomineeId}`, "Please enter the pincode.");
            } else if (country === '101' && !pincodeRegex.test(pincode)) {
                return setError(`PincodeJs-${nomineeId}`, "Please enter a valid 6-digit Indian pincode.");
            } else if (country !== '101' && (!/^\d{3,10}$/.test(pincode))) {
                return setError(`PincodeJs-${nomineeId}`, "Please enter a valid pincode (3-10 digits).");
            }
        
            // Address Proof Type validation
            const addrProof = getValue(`#NomineeAddrProofDdl-${nomineeId}`);
            if (!addrProof || addrProof === '0') {
                return setError(`NomineeAddrProofDdl-${nomineeId}`, "Please select an address proof.");
            }
        
            // Address Proof ID validation

            const addrProofId = getValue(`#NomineeAddressPrfTxt-${nomineeId}`);
            if (!addrProofId) {
                return setError(`NomineeAddressPrfTxt-${nomineeId}`, "Please enter the address proof ID.");
            }
        
            // Specific Address Proof ID format validation

            let formattedAddrProofId = addrProofId;
            if (addrProof === '02') 
            {  
                const cleanAadhaarId = addrProofId.replace(/[\s-]/g, '');
                if (!/^[2-9]\d{11}$/.test(cleanAadhaarId))
                {
                    return setError(`NomineeAddressPrfTxt-${nomineeId}`, "Aadhaar Card ID must be 12 digits and cannot start with 0 or 1.");
                }
                formattedAddrProofId = cleanAadhaarId;

            } 
            else if (addrProof === '01')// PAN
            { 
                const upperPanId = addrProofId.toUpperCase();
                if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(upperPanId)) 
                {
                    return setError(`NomineeAddressPrfTxt-${nomineeId}`, "PAN Card ID must be 10 characters (e.g., ABCDE1234F).");
                }
                formattedAddrProofId = upperPanId; 

            } else if (addrProof === '03') { // Driving License
                const upperDlId = addrProofId.toUpperCase();
                if (!/^[A-Z]{2}\d{2}[A-Z]{2}\d{4}\d{7}$/.test(upperDlId)) 
                {
                    return setError(`NomineeAddressPrfTxt-${nomineeId}`, "Driving License ID must be in a valid format (e.g., AA00AANNNNNNN).");
                }
                formattedAddrProofId = upperDlId;
            } 
            else if (addrProof === '04')
            { // Passport
                const upperPassportId = addrProofId.toUpperCase();
                if (!/^[A-Z]{1,2}\d{7}$/.test(upperPassportId)) 
                {
                    return setError(`NomineeAddressPrfTxt-${nomineeId}`, "Passport ID must be in a valid format (e.g., A1234567 or AB1234567).");
                }
                formattedAddrProofId = upperPassportId;
            }           
            const currentNomineeMobile = selectedCountryCode + mobile;
            const currentNomineeEmail = email.toLowerCase(); 
            const currentNomineeAddrProofValue = addrProofId ? `${addrProof}-${formattedAddrProofId}` : '';  
        
            //  for (const otherNominee of allNomineeData)
            //  {
            //     if (otherNominee.id === nomineeId) continue;
        
            //     // Mobile Number Uniqueness
            //     const otherNomineeMobile = otherNominee.selectedCountryCode + otherNominee.mobile;
            //     if (currentNomineeMobile === otherNomineeMobile) {
            //         return setError(`mobileNoTxt-${nomineeId}`, `This mobile number is already used by Nominee ${otherNominee.id}.`);
            //     }
        
            //     // Email ID Uniqueness
            //     if (currentNomineeEmail === otherNominee.email.toLowerCase()) { // Compare case-insensitively
            //         return setError(`emailidTxt-${nomineeId}`, `This email address is already used by Nominee ${otherNominee.id}.`);
            //     }
        
            //     // Address Proof ID Uniqueness (if proof type and ID match)
            //     const otherNomineeAddrProofValue = otherNominee.addrProofId ? `${otherNominee.addrProof}-${otherNominee.formattedAddrProofId}` : '';
            //     if (currentNomineeAddrProofValue && currentNomineeAddrProofValue === otherNomineeAddrProofValue) 
            //     {
            //         return setError(`NomineeAddressPrfTxt-${nomineeId}`,
            //          `This ${addrProof === '02' ? 'Aadhaar' : addrProof === '01' ? 'PAN' : addrProof === '03' ? 'Driving License' 
            //         : addrProof === '04' ? 'Passport' : 'Address Proof'} ID is already used by Nominee ${otherNominee.id}.`);
            //     }
            // }
        
            
            for (const holder of holderDetails) 
            {             
                if (holder.mobile && currentNomineeMobile === holder.mobile) {
                    return setError(`mobileNoTxt-${nomineeId}`, `This mobile number is already used by an account holder.`);
                }
                    
                if (holder.email && currentNomineeEmail === holder.email.toLowerCase()) 
                {  
                    return setError(`emailidTxt-${nomineeId}`, `This email address is already used by an account holder.`);
                }
                    
                if (addrProof === '02' && holder.aadhaar && currentNomineeAddrProofValue === `02-${holder.aadhaar}`) 
                {
                    return setError(`NomineeAddressPrfTxt-${nomineeId}`, `This Aadhaar ID is already used by an account holder.`);
                }

                if (addrProof === '01' && holder.pan && currentNomineeAddrProofValue === `01-${holder.pan}`) 
                {
                    return setError(`NomineeAddressPrfTxt-${nomineeId}`, `This PAN ID is already used by an account holder.`);
                }
            }

            
            // Guardian details validation (if section is visible)
            const guardianSection = $(`#guardianSection-${nomineeId}`);
            if (guardianSection.is(':visible'))
            {
                const guardianValid = validateGuardianWithDetails(nomineeId);
                if (!guardianValid.isValid)
                {
                    return guardianValid;
                }
            }  
        }
        else
        {                              
            const guardianSection = $(`#guardianSection-${nomineeId}`);
            if (guardianSection.is(':visible'))
            {
                const guardianValid = validateGuardianWithDetails(nomineeId);
                if (!guardianValid.isValid)
                {
                    return guardianValid;
                }
            }
        }
        
      
        return { isValid: true, firstErrorField: null, errorMessage: "" };
      }
    
     

      function validateGuardianWithDetails(nomineeId, allNomineeData, holderData = []) { // Added holderData parameter
        let firstErrorField = null;
        let errorMessage = "";
    
        const setError = (fieldId, msg) => {
            if (!firstErrorField) { // Only set the first error encountered
                firstErrorField = fieldId;
                errorMessage = `Nominee ${nomineeId} Guardian: ${msg}`;
            }
            return { isValid: false, firstErrorField, errorMessage };
        };
    
        // Helper to get value safely
        const getValue = (selector) => $(selector).val()?.trim();
    
        // Guardian Name
        const guardianName = getValue(`#guardianNameTxt-${nomineeId}`);
        if (!guardianName) {
            return setError(`guardianNameTxt-${nomineeId}`, "Please enter the guardian name.");
        }
                                             
        // Guardian Date of Birth
        if(categoryFlag)
        {
            const guardianDob = getValue(`#guardianDobTxt-${nomineeId}`);
            if (!guardianDob) {
                return setError(`guardianDobTxt-${nomineeId}`, "Please enter the guardian date of birth.");
            } else {
                const dobDate = new Date(guardianDob);
                const today = new Date();
                const age = today.getFullYear() - dobDate.getFullYear();
                const monthDiff = today.getMonth() - dobDate.getMonth();
                const dayDiff = today.getDate() - dobDate.getDate();
                const actualAge = monthDiff < 0 || (monthDiff === 0 && dayDiff < 0) ? age - 1 : age;
        
                if (dobDate > today) {
                    return setError(`guardianDobTxt-${nomineeId}`, "Guardian date of birth cannot be in the future.");
                } else if (actualAge < 18) {
                    return setError(`guardianDobTxt-${nomineeId}`, `Guardian must be 18 years or older. Current age: ${actualAge} years.`);
                }
        }
        }
        
    
        // Guardian Address Line 1
        const guardianAddress1 = getValue(`#guardianAddress1Txt-${nomineeId}`);
        if (!guardianAddress1) {
            return setError(`guardianAddress1Txt-${nomineeId}`, "Please enter guardian address line 1.");
        }
    
        // Guardian City
        const guardianCity = getValue(`#guardianCityTxt-${nomineeId}`);
        if (!guardianCity) {
            return setError(`guardianCityTxt-${nomineeId}`, "Please enter guardian city.");
        }
    
        // Guardian Country
        const guardianCountry = getValue(`#guardianCountryDDL-${nomineeId}`);
        if (!guardianCountry || guardianCountry === "0") {
            return setError(`guardianCountryDDL-${nomineeId}`, "Please select guardian country.");
        }
        
        // Guardian State (Conditional for India)
        if (guardianCountry === '101') { // Assuming '91' is the value for India
            const guardianState = getValue(`#guardianStateDdl-${nomineeId}`);
            if (!guardianState || guardianState === "0") {
                return setError(`guardianStateDdl-${nomineeId}`, "Please select guardian state.");
            }
        }
        
        if($("#guardianStateDdl-"+nomineeId).val()=="0")
        {
           const guardianState = getValue(`#guardianStateDdl-${nomineeId}`);
            if (!guardianState || guardianState === "0") {
                return setError(`guardianStateDdl-${nomineeId}`, "Please select guardian state.");
            } 
        }
        // Guardian Pincode
        const guardianPincode = getValue(`#guardianPincodeTxt-${nomineeId}`);
        if (!guardianPincode) {
            return setError(`guardianPincodeTxt-${nomineeId}`, "Please enter guardian pincode.");
        } else if (guardianCountry === '101') { // Indian pincode validation
            const pincodeRegexIndia = /^\d{6}$/;
            if (!pincodeRegexIndia.test(guardianPincode)) {
                return setError(`guardianPincodeTxt-${nomineeId}`, "Please enter a valid 6-digit Indian pincode.");
            }
        } else { // Generic international pincode/zip code validation
            const genericPincodeRegex = /^\d{3,10}$/; // Allow 3 to 10 digits for other countries
            if (!genericPincodeRegex.test(guardianPincode)) {
                return setError(`guardianPincodeTxt-${nomineeId}`, "Please enter a valid pincode (3-10 digits).");
            }
        }
    
        // Guardian Address Proof Type
        const addrProof = getValue(`#guardianAddrProofDdl-${nomineeId}`);
        if (!addrProof || addrProof === "0") {
            return setError(`guardianAddrProofDdl-${nomineeId}`, "Please select an address proof.");
        }
    
        // Guardian Address Proof ID
        // const addrProofId = getValue(`#guardianAddressPrfTxt-${nomineeId}`);
        // if (!addrProofId) {
        //     return setError(`guardianAddressPrfTxt-${nomineeId}`, "Please enter the address proof ID.");
        // }                
        // const currentGuardianMobile = guardianMobileCountryCode + guardianMobile;
        // const currentGuardianEmail = guardianEmail.toLowerCase(); // Compare emails case-insensitively
        // const currentGuardianAddrProofValue = addrProofId ? `${addrProof}-${formattedGuardianAddrProofId}` : '';
         
        // for (const nominee of allNomineeData) {
             
        //     if (nominee.id !== nomineeId && nominee.guardian && nominee.guardian.guardianMobileCountryCode && nominee.guardian.guardianMobile) {
        //         const otherGuardian = nominee.guardian;
    
        //         // Guardian Mobile Uniqueness
        //         const otherGuardianMobile = otherGuardian.guardianMobileCountryCode + otherGuardian.guardianMobile;
        //         if (currentGuardianMobile === otherGuardianMobile) {
        //             return setError(`guardianMobileTxt-${nomineeId}`, `This guardian mobile number is already used by Nominee ${nominee.id}'s guardian.`);
        //         }
    
        //         // Guardian Email Uniqueness
        //         if (otherGuardian.guardianEmail && currentGuardianEmail === otherGuardian.guardianEmail.toLowerCase()) {
        //             return setError(`guardianEmailTxt-${nomineeId}`, `This guardian email address is already used by Nominee ${nominee.id}'s guardian.`);
        //         }
    
        //         // Guardian Address Proof ID Uniqueness
        //         const otherGuardianAddrProofValue = otherGuardian.addrProofId ? `${otherGuardian.addrProof}-${otherGuardian.formattedGuardianAddrProofId}` : ''; // Use formatted ID
        //         if (currentGuardianAddrProofValue && currentGuardianAddrProofValue === otherGuardianAddrProofValue) {
        //             return setError(`guardianAddressPrfTxt-${nomineeId}`, `This ${addrProof === '02' ? 'Aadhaar' : addrProof === '01' ? 'PAN' : addrProof === '03' ? 'Driving License' : addrProof === '04' ? 'Passport' : 'Address Proof'} ID is already used by Nominee ${nominee.id}'s guardian.`);
        //         }
        //     }
    
        //     // Nominee Mobile Uniqueness vs Current Guardian Mobile
        //     const nomineeMobile = nominee.selectedCountryCode + nominee.mobile;
        //     if (currentGuardianMobile === nomineeMobile) {
        //         return setError(`guardianMobileTxt-${nomineeId}`, `This guardian mobile number is already used by Nominee ${nominee.id}.`);
        //     }
    
        //     // Nominee Email Uniqueness vs Current Guardian Email
        //     if (nominee.email && currentGuardianEmail === nominee.email.toLowerCase()) {
        //         return setError(`guardianEmailTxt-${nomineeId}`, `This guardian email address is already used by Nominee ${nominee.id}.`);
        //     }
    
        //     // Nominee Address Proof ID Uniqueness vs Current Guardian Address Proof ID
        //     const nomineeAddrProofValue = nominee.addrProofId ? `${nominee.addrProof}-${nominee.formattedAddrProofId}` : ''; // Use formatted ID
        //     if (currentGuardianAddrProofValue && currentGuardianAddrProofValue === nomineeAddrProofValue) {
        //         return setError(`guardianAddressPrfTxt-${nomineeId}`, `This ${addrProof === '02' ? 'Aadhaar' : addrProof === '01' ? 'PAN' : addrProof === '03' ? 'Driving License' : addrProof === '04' ? 'Passport' : 'Address Proof'} ID is already used by Nominee ${nominee.id}.`);
        //     }
        // }
    
        // --- Uniqueness checks against account holders ---
        // for (const holder of holderData) {
        //     // Mobile Number Uniqueness
        //     if (holder.mobile && currentGuardianMobile === holder.mobile) {
        //         return setError(`guardianMobileTxt-${nomineeId}`, `This guardian mobile number is already used by an account holder.`);
        //     }
    
        //     // Email ID Uniqueness
        //     if (holder.email && currentGuardianEmail === holder.email.toLowerCase()) {
        //         return setError(`guardianEmailTxt-${nomineeId}`, `This guardian email address is already used by an account holder.`);
        //     }
    
        //     // Address Proof ID Uniqueness (Aadhaar and PAN)
        //     if (addrProof === '02' && holder.aadhaar && currentGuardianAddrProofValue === `02-${holder.aadhaar}`) {
        //         return setError(`guardianAddressPrfTxt-${nomineeId}`, `This Aadhaar ID is already used by an account holder.`);
        //     }
        //     if (addrProof === '01' && holder.pan && currentGuardianAddrProofValue === `01-${holder.pan}`) {
        //         return setError(`guardianAddressPrfTxt-${nomineeId}`, `This PAN ID is already used by an account holder.`);
        //     }
        // }
    
    
        // If all checks pass
        return { isValid: true, firstErrorField: null, errorMessage: "" };
    }
    function validateSharePercentages() {
        let totalShare = 0;
        for (let i = 1; i <= currentNomineeCount; i++) {
            const share = parseInt($(`#sharePercentage-${i}`).val()) || 0;
            totalShare += share;
        }

        return totalShare === 100;
    }

    function collectNomineeData() {
    const data = [];
    let currentGuardianId = guardianIdCounter;

    for (let i = 1; i <= currentNomineeCount; i++) {

        const nomineeSection = $(`#formContent-${i}`);
        const guardianSection = $(`#guardianSection-${i}`);

        const nomineeDbId = nomineeIdCounter + (i - 1);

        // ✅ ONLY push nominee if nominee section is visible
        if (nomineeSection.is(':visible')) {

            const nomineeObj = {
                id: nomineeDbId,
                type: "Nominee",
                nomineeId: i,
                sharePercentage: Number($(`#sharePercentage-${i}`).val()) || 0,
                nomineeName: $(`#nomineeNameTxt-${i}`).val().trim(),
                relationship: $(`#nomineeRelationshipDdl-${i}`).val() || null,
                dateOfBirth: $(`#nomineeDobTxt-${i}`).val() || null,
                mobileNumber: $(`#mobileNoTxt-${i}`).val().trim() || null,
                email: $(`#emailidTxt-${i}`).val().trim() || null,
                addressLine1: $(`#Address1Txt-${i}`).val().trim() || null,
                addressLine2: $(`#Address2Txt-${i}`).val().trim() || null,
                addressLine3: $(`#Address3Txt-${i}`).val().trim() || null,
                city: $(`#CityTxt-${i}`).val().trim() || null,
                country: $(`#CountryDDL-${i}`).val() || null,
                state: $(`#StateDdl-${i}`).val() || null,
                pincode: $(`#PincodeJs-${i}`).val().trim() || null,
                addressProofType: $(`#NomineeAddrProofDdl-${i}`).val() || null,
                addressProofId: $(`#NomineeAddressPrfTxt-${i}`).val().trim() || null
            };

            data.push(nomineeObj);
        }

        // ✅ Push guardian if visible
        if (guardianSection.is(':visible')) {

            const guardianObj = {
                id: currentGuardianId++,
                type: "Guardian",
                guardianId: i,
                nomineeId: nomineeDbId,
                name: $(`#guardianNameTxt-${i}`).val().trim() || null,
                // relationship: $(`#guardianRelationshipDdl-${i}`).val() || null,
                // mobileNumber: $(`#guardianMobileTxt-${i}`).val().trim() || null,
                // email: $(`#guardianEmailTxt-${i}`).val().trim() || null,
                dateOfBirth: $(`#guardianDobTxt-${i}`).val() || null,
                addressLine1: $(`#guardianAddress1Txt-${i}`).val().trim() || null,
                addressLine2: $(`#guardianAddress2Txt-${i}`).val().trim() || null,
                addressLine3: $(`#guardianAddress3Txt-${i}`).val().trim() || null,
                city: $(`#guardianCityTxt-${i}`).val().trim() || null,
                country: $(`#guardianCountryDDL-${i}`).val() || null,
                state: $(`#guardianStateDdl-${i}`).val() || null,
                pincode: $(`#guardianPincodeTxt-${i}`).val().trim() || null,
                addressProofType: $(`#guardianAddrProofDdl-${i}`).val() || null,
                // addressProofId: $(`#guardianAddressPrfTxt-${i}`).val().trim() || null
            };

            data.push(guardianObj);
        }
    }

    return data;
}
 $('#submitBtn').on('click', function() 
 {     
     
    if(categoryFlag)
    {
        $("#nomineeCountSelect").val("no");
        $(".lmask").show();  
        $("#realSubmitBtn").click(); 
        return false;
    }
    else
    {
        if ($("#nomineeCountSelect").val() == "0") {
        alert('Please select if you want to add a nominee.');
        $("#nomineeCountSelect").focus();
        return false;
        }

        // 2. Handle "No Nominee" Case
        if ($("#nomineeCountSelect").val() == "no") {
            $(".lmask").show(); // Show loader
            $("#realSubmitBtn").click(); 
            return true;
        }
        
        if (currentNomineeCount === 0 && !globalMinorCheck) 
        {
            alert('Please add at least one nominee before submitting.');
            $("#nomineeNumberSelect").focus();
            return false;
        }     
        if (globalMinorCheck) {         
        currentNomineeCount = 1;
        for (let i = 1; i <= currentNomineeCount; i++) {
            const validation = validateNomineeWithDetails(i, "Minor");

            if (!validation.isValid) {
                const errorFieldId = validation.firstErrorField;
                InstaAlert(validation.errorMessage, errorFieldId);

                if (errorFieldId) {
                    const $errorField = $(`#${errorFieldId}`);
                    const formContent = $(`#guardian-section-${i}`);

                    if (!formContent.is(':visible')) {
                        formContent.slideDown(400, function() {
                            $errorField.focus();
                        });
                    } else {
                        $errorField.focus();
                    }
                }
                return false;// stop after first invalid
            }
        }
    } else {
        for (let i = 1; i <= currentNomineeCount; i++) {
            const validation = validateNomineeWithDetails(i);

            if (!validation.isValid) {
                const errorFieldId = validation.firstErrorField;
                const formContent = $(`#formContent-${i}`);
                const card = $(`#nominee-${i}`);

                InstaAlert(validation.errorMessage, errorFieldId);
                card.addClass('active');

                if (errorFieldId) {
                    const $errorField = $(`#${errorFieldId}`);

                    if (!formContent.is(':visible')) {
                        formContent.slideDown(400, function() {
                            $errorField.focus();
                        });
                    } else {
                        $errorField.focus();
                    }
                }
                return false; // stop after first invalid
            }
        }
    }
        if (!validateSharePercentages() && !globalMinorCheck) {
            let totalShare = 0;
            for (let i = 1; i <= currentNomineeCount; i++) {
                totalShare += parseInt($(`#sharePercentage-${i}`).val()) || 0;
            }
            alert(`Total share percentage must be 100%. Current total: ${totalShare}%`);
            $('#sharePercentage-1').focus();
            return false;
        }
        
        nomineeData = collectNomineeData();
        $('#nomineeDataJson').val(JSON.stringify(nomineeData));
        
        $(".lmask").show();  
        $("#realSubmitBtn").click(); 
    }
    
}); 

// $("#nomineeGuardianDDL").on("change",function()
// {
//     createNomineeForm(1,dobString); 
// })
}); 
function isUnder18(dobString) {
    if (!dobString || dobString.trim() === "") return false;

    // Split dd/MM/yyyy format
    var parts = dobString.split('/');
    var dob = new Date(parts[2], parts[1]-1, parts[0]); // year, month-1, day

    if (isNaN(dob.getTime())) return false;

    var today = new Date();
    var age = today.getFullYear() - dob.getFullYear();
    var m = today.getMonth() - dob.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
        age--;
    }

    return age < 18;
}