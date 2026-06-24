var AadhaarStatus=true;
let holderDetails = [];
$(document).ready(function(){
    if ($("#Message_Container").html() != "") { InstaAlert($("#Message_Container").html(), "AcPantxt"); }
    $("#actemplate_3").css({"background-color": "#18375c","pointer-events":"none","color":" white","font-weight": "bold;"}); 
    $("#AcDOBtxt").Zebra_DatePicker({format:'d/m/Y',readonly_element:false,show_icon:true}).blur(function(){always_visible=true;});     
    $('#AcDOBtxt').keyup(function(e) {     
        var dateln= $("#AcDOBtxt").val()
        var len=$("#AcDOBtxt").val().length;
            if(e.which!=8)
            {   
                if(len==2)
                {
                    $("#AcDOBtxt").val(dateln.substr(0,2)+"/");
                }
                if(len==5)
                {
                    $("#AcDOBtxt").val(dateln.substr(0,2)+"/"+dateln.substr(3,2)+"/");
                }
                if(len==6)
                {
                    $("#AcDOBtxt").val(dateln.substr(0,2)+"/"+dateln.substr(3,2)+"/"+dateln.substr(6,4));
                }
            }
        });
    $("#AcIncome_"+$("#IncomeHide").val()).prop("checked",true);
    $('input[type=text]').css("text-transform","uppercase");    
    $(".acTempimg").hide();      
    if($("#ErrorHidden").val()=="NOTOK")
    {
        $("#ErrorMsgDivHide").hide();
        InstaAlert("Somethink Went Wrong Please Try Again...!");
        return false;
    }
    else
    {
        $("#ErrorMsgDivHide").show();
    }

    if($("#DigiJsonlabelBase").html()!="")
    {
        $("#DigilockerImage").html("<img src='data:jpg;base64,"+$("#DigiJsonlabelBase").html()+"'   style='width:90px;height:90px;border-radius:5px;' />");
    }
    else
    {
        $("#DigilockerImage").html("<img <img src='Images/avataricon.png' style='width:90px;height:90px;border-radius:5px;'> ");
    }

    if($("#HiddenEntrymode").val()=="S" || $("#HiddenEntrymode").val()=="D")
    {
        $("#DigilockerImageDivID").show();
        $("#AddressConDivID").hide();
    }
    else
    {
        $("#DigilockerImageDivID").hide();
        $("#AddressConDivID").show();
    }
    // actemplateshow();
    const CountryCode=document.getElementById("MobileCountryCode");
    CountryCode.addEventListener("change",function(){
        $("#AcMobiletxt").val("");
        if(CountryCode.value!=="101")
        {
            $("#AcMobiletxt").attr("maxlength","15")
        }
        else
        {
            $("#AcMobiletxt").attr("maxlength","10")
        }
    })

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
    
     const firstHolderRaw = parseHolderData("HiddenAccountInwardData");
     
    if (firstHolderRaw) 
    {
        holderDetails.push(
        {
            mobile: firstHolderRaw["First_Holder_mobile"] ? `91${firstHolderRaw["First_Holder_mobile"]}` : '',  
            email: firstHolderRaw["First_Holder_email"]?.toLowerCase() || '',
            aadhaar: firstHolderRaw["Frst_Hldr_Adhaar"]?.replace(/[\s-]/g, '') || '',  
            pan: firstHolderRaw["FrstHldr_PAN"]?.toUpperCase() || ''  
        });
    }
    const secondHolderRaw = parseHolderData("HiddenSecondHolderData");
         
    if (secondHolderRaw) {
        holderDetails.push({
            mobile: secondHolderRaw["Second_Holder_mobile"] ? `91${secondHolderRaw["Second_Holder_mobile"]}` : '',
            email: secondHolderRaw["Second_Holder_email"]?.toLowerCase() || '',
            aadhaar: secondHolderRaw["Sec_Hldr_Adhaar"]?.replace(/[\s-]/g, '') || '',
            pan: secondHolderRaw["SecHldr_PAN"]?.toUpperCase() || ''
        });
    }
    console.log(holderDetails)
    // Reject reason checkbox logic
    $(".RejectReasoncls").on("click", function() {
        let CurrentValue = $("#RejectReasonCheckboxval").val();
        if ($(this).is(":checked")) {
            $("#RejectReasonCheckboxval").val(CurrentValue + $(this).val() + ",");
        } else {
            let NewValue = CurrentValue.replace($(this).val() + ",", "");
            $("#RejectReasonCheckboxval").val(NewValue);
        }
    });

    // Remark input validation
    const remarkInput = document.getElementById('Remarkid'); 
    remarkInput.addEventListener('input', function(event) {
        const inputValue = event.target.value;         
        const allowedPattern = /^[a-zA-Z0-9\s]*$/; 
        if (!allowedPattern.test(inputValue)) {
            event.target.value = inputValue.replace(/[^a-zA-Z0-9\s]/g, '');                                   
        }
    });
     // Buttons
    const rejectBtn = document.getElementById('REJECTBtn');
    const pendingBtn = document.getElementById('PENDINGBtn');
    const cancelBtn = document.getElementById('CANCELBtn');  

    const HiderejectBtn = document.getElementById('HideREJECTBtn');
    const HidependingBtn = document.getElementById('HidePENDINGBtn');

    // Show Reject button
    HiderejectBtn.addEventListener('click', function() {      
        $("#RejReasHideDiv, #REJECTBtn").show(); 
        $("#HideREJECTBtn").hide();     
        $("#PENDINGBtn, #HidePENDINGBtn").hide();
        $("#CANCELBtn").show();
    });

    // Show Pending button
    HidependingBtn.addEventListener('click', function() {      
        $("#RejReasHideDiv, #PENDINGBtn").show(); 
        $("#HidePENDINGBtn").hide();     
        $("#REJECTBtn, #HideREJECTBtn").hide();
        $("#CANCELBtn").show();
    });

    // Reject button click
    rejectBtn.addEventListener('click', function() {     
        RejectReasonClick(2);
    });

    // Pending button click
    pendingBtn.addEventListener('click', function() {     
        RejectReasonClick(3);
    });

    // Cancel button
    cancelBtn.addEventListener('click', function() {
        $("#HideREJECTBtn, #HidePENDINGBtn").show();
        $("#REJECTBtn, #PENDINGBtn, #RejReasHideDiv, #CANCELBtn").hide();
        $(".RejectReasoncls:checked").prop('checked', false);
        $("#Remarkid").val("");
        $(".modal-overlay").hide();
    });     

});

var Flagcheck=false;
function PersonalValidate(isRejectPending = false, Type = null) 
{          
    $("#IncomeHide").val($("input[name=IncomeCheck]:checked").val());     

    const firstHolder = holderDetails.length > 0 ? holderDetails[0] : null;
    const secondHolder = holderDetails.length > 1 ? holderDetails[1] : null;
    const panValue = $.trim($("#AcPanNoTxt").val());     
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]$/;

    if ($.trim($("#AcAadhaarName").val()) == "") 
    {
        InstaAlert("Please, Enter Your Name", "AcAadhaarName");
        return false;
    }
    
    if (!$("#Gendermale").prop("checked") && !$("#Genderfemale").prop("checked")) 
    {
        InstaAlert("Please, Select Your Gender", "Gendermale");
        return false;

    }
     if ($.trim($("#AcPanNoTxt").val()) === "") {
        InstaAlert("Please, Enter Your PAN No", "AcPanNoTxt");        
        return false;
    }     
        
    if (!panRegex.test(panValue.toUpperCase())) 
    {
        InstaAlert("Please enter a valid PAN number format (e.g., ABCDE1234F).", "AcPanNoTxt");         
        return false;
    }
          
    const thirdHolderPan = $.trim($("#AcPanNoTxt").val()).toUpperCase();
    if ((firstHolder && firstHolder.pan && thirdHolderPan === firstHolder.pan) ||
        (secondHolder && secondHolder.pan && thirdHolderPan === secondHolder.pan)) {
        InstaAlert("Third Holder's PAN number cannot be the same as the First or Second Holder's.", "AcPanNoTxt");
        return false;
    }

    if ($("#AcPanNameTxt").val() == "") 
    {
        InstaAlert("Please, Enter Your Name", "AcPanNameTxt");
        return false;
    }

    if ($.trim($("#AcPanNameTxt").val()) == "" || $.trim($("#AcPanNameTxt").val()).length < 3)
     {
        InstaAlert("Please, Enter Your Valid Name", "AcPanNameTxt");
        return false;
    }
     
    if ($("#AcDOBtxt").val() == "") 
    {
        InstaAlert("Please, Select Your DOB", "AcDOBtxt");
        return false;
    }

    if ($("#AcDOBtxt").val().length < 10) 
    {
        InstaAlert("Please, Select Your Valid DOB", "AcDOBtxt");
        return false;
    }

    if (!$("#acSingle").prop("checked") && !$("#acmarried").prop("checked")) 
    {
        InstaAlert("Please, Select Your Marital Status", "acSingle");
        return false;
    }

    if ($("#MobileCountryCode").val() == "0" || $("#MobileCountryCode").val() == "" || $("#MobileCountryCode").val() == null) 
    {
        InstaAlert("Select Mobile Country Code", "MobileCountryCode");
        return false;
    }
     
    if ($("#MobileCountryCode").val() == "0" || $("#MobileCountryCode").val() == "" || $("#MobileCountryCode").val() == null) 
    {
        InstaAlert("Select Mobile Country Code", "MobileCountryCode");
        return false;
    }
     
    if ($("#MobileCountryCode").val() == "101") 
    {
        const mobileNum = $("#AcMobiletxt").val();
        const firstDigit = mobileNum.substr(0, 1);
        if (mobileNum.length < 10 || !['6', '7', '8', '9'].includes(firstDigit)) 
        {
            InstaAlert("Please, Enter valid Mobile Number", "AcMobiletxt");
            return false;
        } else if (mobileNum.length === 10 && ['9999999999', '8888888888', '7777777777', '6666666666'].includes(mobileNum)) {
            InstaAlert("Please, Enter valid Mobile Number", "AcMobiletxt");
            return false;
        }
    }
    // Check if Third Holder's Mobile is same as First or Second Holder's
    const thirdHolderMobile = `${$("#MobileCountryCode").val()}${$.trim($("#AcMobiletxt").val())}`;
    if ((firstHolder && firstHolder.mobile && thirdHolderMobile === firstHolder.mobile) ||
        (secondHolder && secondHolder.mobile && thirdHolderMobile === secondHolder.mobile)) 
    {
        InstaAlert("Third Holder's Mobile number cannot be the same as the First or Second Holder's.", "AcMobiletxt");
        return false;
    }
    // Mobile Flags
    if ($("#MobileFlag").val() === "0") {
        InstaAlert("Please select Family Flag for Mobile", "MobileFlag");
        return false;
    }
    // Sms Flags
    if ($("#SmsFlag").val() === "0") {
        InstaAlert("Please select SMS Flag", "SmsFlag");
        return false;
    }
    
    // --- Email ---
    if ($.trim($("#AcEmailtxt").val()) == "")
     {
        InstaAlert("Please, Enter Your Email-Id", "AcEmailtxt");
        return false;
    }
    if (email($("#AcEmailtxt").val()) == false) 
    {
        InstaAlert("You have entered an invalid Email-ID...!", "AcEmailtxt");
        return false;
    }
    // Check if Third Holder's Email is same as First or Second Holder's
    const thirdHolderEmail = $.trim($("#AcEmailtxt").val()).toLowerCase();
    if ((firstHolder && firstHolder.email && thirdHolderEmail === firstHolder.email) ||
        (secondHolder && secondHolder.email && thirdHolderEmail === secondHolder.email)) {
        InstaAlert("Third Holder's Email ID cannot be the same as the First or Second Holder's.", "AcEmailtxt");
        return false;
    }
     if ($("#EmailFlag").val() === "0") {
        InstaAlert("Please select Family Flag for Email", "EmailFlag");
        return false;
    }  
     if ($.trim($("#AcAadhaarNo").val()) == "") {
        InstaAlert("Please, Enter Your Aadhaar Number", "AcAadhaarNo");
        return false;
    }
    // if (AadhaarStatus == false || $("#AcAadhaarNo").val().length < 12) {
    //     InstaAlert("Please, Enter valid Aadhaar Number", "AcAadhaarNo");
    //     return false;
    // }    

    // Check if Second Holder's Aadhaar is same as First Holder's

    if (firstHolder && firstHolder.aadhaar && $.trim($("#AcAadhaarNo").val()).replace(/[\s-]/g, '') === firstHolder.aadhaar) {
        InstaAlert("Second Holder's Aadhaar number cannot be the same as the First Holder's.", "AcAadhaarNo");
        return false;
    } 
    // --- Family Details ---
    if ($.trim($("#acFatherNametxt").val()) == "") 
    {
        InstaAlert("Please, Enter Your Father Name", "acFatherNametxt");
        return false;
    }
    // --------------------------------------------New End-----------------------------------------
    if ($.trim($("#AcAadhaarNo").val()) == "") 
    {
        InstaAlert("Please, Enter Your Aadhaar Number", "AcAadhaarNo");
        return false;
    }
    if (AadhaarStatus == false || $("#AcAadhaarNo").val().length < 12)
     {
        InstaAlert("Please, Enter valid Aadhaar Number", "AcAadhaarNo");
        return false;
    }

    const thirdHolderAadhaar = $.trim($("#AcAadhaarNo").val()).replace(/[\s-]/g, '');

    if ((firstHolder && firstHolder.aadhaar && thirdHolderAadhaar === firstHolder.aadhaar) ||
        (secondHolder && secondHolder.aadhaar && thirdHolderAadhaar === secondHolder.aadhaar)) 
    {
        InstaAlert("Third Holder's Aadhaar number cannot be the same as the First or Second Holder's.", "AcAadhaarNo");
        return false;
    }                 
    // --- Mobile Number ---
    if ($.trim($("#AcMobiletxt").val()) == "") {
        InstaAlert("Please, Enter Your Mobile Number", "AcMobiletxt");
        return false;
    }
    if (isNaN($("#AcMobiletxt").val())) {
        InstaAlert("Please, Enter valid Mobile Number", "AcMobiletxt");
        return false;
    }
       
            
    if ($("#acmarried").prop("checked") == true && $.trim($("#acSpouseNametxt").val()) == "") 
    {
        InstaAlert("Please, Enter Your Spouse Name", "acSpouseNametxt");
        return false;
    }

    // --- Address validation -----------------------------------------------------------------------

    if ($("#CommunicationAdd").val() == "0") {
        InstaAlert("Please, Select Communication Adddress", "CommunicationAdd");
        return false;
    }

    if ($("#acacopenAddressddl").val() == "0")
    {
        InstaAlert("Please, Select Your Address Proof", "acacopenAddressddl");
        return false;
    }
    if ($.trim($("#acaddresstxt1").val()) == "") 
    {
        InstaAlert("Please, Enter Building name/ Appt name/ Block/ Door No details in Address line 1", "acaddresstxt1");
        return false;
    }
    if ($.trim($("#acaddresstxt1").val()).length < 3) 
    {
        InstaAlert("Please, Enter Valid Building name/ Appt name/ Block/ Door No details in Address line 1", "acaddresstxt1");
        return false;
    }
    if ($("#acaddresstxt2").val() != "" && $.trim($("#acaddresstxt2").val()).length < 3)
     {
        InstaAlert("Please, Enter Valid Road/ Street name/ Lane details in Address line 2", "acaddresstxt2");
        return false;
    }
    if ($("#acaddresstxt3").val() != "" && $.trim($("#acaddresstxt3").val()).length < 3)
     {
        InstaAlert("Please, Enter Valid Area/ Locality/ Taluka name details in Address line 3", "acaddresstxt3");
        return false;
    }
    if ($.trim($("#acaddressCitytxt").val()) == "") 
    {
        InstaAlert("Please, Enter Your City", "acaddressCitytxt");
        return false;
    }
    if ($.trim($("#acaddressCitytxt").val()).length < 3) 
    {
        InstaAlert("Please, Enter valid City", "acaddressCitytxt");
        return false;
    }
    if ($.trim($("#acaddressPincodetxt").val()) == "") 
    {
        InstaAlert("Please, Enter Your Pincode", "acacopenPincodetxt"); // Corrected ID based on common patterns if this was a typo
        return false;
    }
    if (isNaN($("#acaddressPincodetxt").val()) || $("#acaddressPincodetxt").val().length < 6) 
    {
        InstaAlert("Please, Enter Your valid Pincode", "acaddressPincodetxt");
        return false;
    }
    if ($("#acacopenCountryddl").val() == "0") 
    {
        InstaAlert("Please, Select Your Country", "acacopenCountryddl");
        return false;
    }
    if ($("#MobileCountryCode").val() !=$("#acacopenCountryddl").val())
    {
        InstaAlert("Please select the same value for both the Mobile Number Code and the Country Code fields","acacopenCountryddl");
        return false;
    }
    // State validation for India (Country code 91)
    if ($("#acacopenCountryddl").val() === "101") 
    {
        if ($("#acacopenStateddl").val() == "0") {
            InstaAlert("Please, Select Your State", "acacopenStateddl");
            return false;
        }
    }
   if (isRejectPending) {
        $("#RejReasHideDiv").show();

        if ($(".RejectReasoncls:checked").length <= 0) {
            let action = Type === 2 ? "Reject" : "Pending";
            InstaAlert(`Please check at least one reason for ${action}.`);
            return false;
        }

        if ($("#Remarkid").val() === "") {
            let action = Type === 2 ? "Reject" : "Pending";
            InstaAlert(`Please enter a remark for ${action}.`, "Remarkid");
            $("#Remarkid").focus();
            return false;
        }
         
        Flagcheck = true;
        return true;
    }
     
    $(".lmask").show();
    Flagcheck=true;
    return true;
} 
// function AadhaarCheck()
// {
//     AadhaarStatus = false;
//     if($("#AcAadhaarNo").val() != "" && ($("#AcAadhaarNo").val().length < 12 || parseInt($("#AcAadhaarNo").val(),12) <= 0))
//     {
//         AadhaarStatus = false;
//         InstaAlert("Invalid Aadhaar Number","AcAadhaarNo");
//         return false;
//     }
//     else if($("#AcAadhaarNo").val() != "" && $("#AcAadhaarNo").val().verhoeffCheck() == false)
//     {
//         AadhaarStatus = false;
//         InstaAlert("Invalid Aadhaar Number","AcAadhaarNo");
//         return false;
//     }
//     else if($("#AcAadhaarNo").val() != "" && $("#AcAadhaarNo").val().verhoeffCheck() == true)
//     {
//         AadhaarStatus = true;
//         return true;
//     }
// }


function MartialStatusChange()
{
    if ($("#acmarried").is(":checked") == true)
    {
        $("#SpouseName1Div").show();
    }
    else {
        $("#SpouseName1Div").hide();
    }
}
function MartialStatusChangeLoad()
{
    if ($("#acmarried").prop("checked") == true)
    {
        $("#SpouseName1Div").show();
    }
    else 
    {
        $("#SpouseName1Div").hide();
    }
}

function CUPpincodCheck(id,DDLID)
{
        if($("#"+id).val() == "")
        {
            InstaAlert("Please Enter Pincode",id);
            $("#"+DDLID).val("0");
            return false;
        }
        if($("#acacopenCountryddl").val()==="101")
        {
            if($("#"+id).val() != ""  && $("#"+id).val().length == 6)
            {
                var Path="Status=7&Cltpincode="+$("#"+id).val()+"&Cltpinstate="+$("#"+DDLID+" option:selected").text()+"";
                InitSmartAjax("POST","PDFbase64.aspx",Path,"application/x-www-form-urlencoded","text",success,failure)
                function success(datastate,status)
                {
                    if(datastate!="NOTOK")
                    {
                        $("#"+DDLID).val(datastate);
                        $("#"+DDLID).focus();
                    }
                    else
                    {
                        InstaAlert("Invalid Pincode",id);
                        $("#"+DDLID).val("0");
                        return false;
                    }
                }
                function failure(datastate,status)
                {
                    InstaAlert("failure");
                    return false;
                } 
            }
            else
            {
                InstaAlert("Please Enter Valid Pincode",id);
                return false;
            }
        }                  
}
function StateCode_Verification(Pid,DDLSID)
{
        if($("#"+Pid).val() == "")
        {
            InstaAlert("Please Enter Pincode",Pid);
            $("#"+DDLSID).val("0");
            return false;
        }
        if($("#acacopenCountryddl").val()==="101")
        {
            if($("#"+DDLSID).val() != "0" && $("#"+Pid).val() != "" &&  $("#"+Pid).val().length == 6)
            {
                var PincodeUrl="CustidPincodecheck.ashx?Pincode="+$("#"+Pid).val()+"&State="+$.trim($("#"+DDLSID+" option:selected").text());
                Init_Ajax("GET",PincodeUrl,"",PincodeSuccessStatus,PincodeFailureStatus);		
                function PincodeSuccessStatus(data)
                {			
                    var PincodeData = $.parseJSON(data);
                    if(PincodeData.Status.toUpperCase() == "YES")
                    {
                    
                    }
                    else if(PincodeData.Status.toUpperCase() == "STATE")
                    {
                        InstaAlert("Pincode and State Mismatch");
                        $("#"+DDLSID).val("0");
                    }
                    else if(PincodeData.Status.toUpperCase() == "NO")
                    {
                        InstaAlert("Invalid Pincode");
                        $("#"+DDLSID).val("0");
                    }			
                }	
                function PincodeFailureStatus(xhr, textStatus, error)
                {
                    InstaAlert("Failure");
                    return false;
                }
            }	
        }
    
}
 
function PincodeCheck(Id)
{
        if($("#"+Id).val() == "")
        {
            InstaAlert("Please Enter Valid Pincode");
            $("#"+Id).val("");
            $("#"+Id).focus();
            return false;
        }
        if($("#acacopenCountryddl").val()==="101")
        {
            
            if($("#"+Id).val() != "")
            {
                var PostData =  "Pincode="+$("#"+Id).val();
                InitSmartAjax("POST","PincodeCheck.ashx",PostData,"application/x-www-form-urlencoded","text",PincodeSuccessStatus,PincodeFailureStatus)
    
                function PincodeSuccessStatus(data)
                {
                    var PincodeData = $.parseJSON(data);
                    if(PincodeData.Status != "Valid")
                    {
                        InstaAlert(PincodeData.Status);
                        $("#"+Id).val("");
                        $("#"+Id).focus();
                        return false;
                    }
                }	
                function PincodeFailureStatus(xhr, textStatus, error)
                {
                    InstaAlert("Failure");
                    return false;
                }
            }
        }
    
}
DateDoCheckStatus=true;


function SameAddressClick(Box,type,Ind)
{
    if($("#SameBox"+Box).is(":checked")==true)
    {      
        if(type=="I" && Ind=="2")
        {
            $("#ac2addresstxt1").val($("#acaddresstxt1").val());
            $("#ac2addresstxt2").val($("#acaddresstxt2").val());
            $("#ac2addresstxt3").val($("#acaddresstxt3").val());
            $("#ac2addressCitytxt").val($("#acaddressCitytxt").val());
            $("#ac2addressPincodetxt").val($("#acaddressPincodetxt").val());
            $("#ac2acopenStateddl").val($("#acacopenStateddl").val());
        }
        else if(type=="I" && Ind=="3")
        {
            $("#ac3addresstxt1").val($("#acaddresstxt1").val());
            $("#ac3addresstxt2").val($("#acaddresstxt2").val());
            $("#ac3addresstxt3").val($("#acaddresstxt3").val());
            $("#ac3addressCitytxt").val($("#acaddressCitytxt").val());
            $("#ac3addressPincodetxt").val($("#acaddressPincodetxt").val());
            $("#ac3acopenStateddl").val($("#acacopenStateddl").val());
        }
    }
}


function GenderChange()
{
    if ($("#Gendermale").is(":checked") == true)
    {
        $("#acacopenOccupationddl").children('option[value^="3"]').show();
    }
    else
    {
        $("#acacopenOccupationddl").children('option[value^="3"]').hide();
    }
}
function DoDOBCheck(Dobid) {
     
    const dobValue = $("#" + Dobid).val();     
    if (dobValue === "") {
        return false;  
    } 
    const dateRegex = /^(\d{2})\/(\d{2})\/(\d{4})$/; 
     
    if (!dateRegex.test(dobValue) || dobValue.length !== 10) {
        InstaAlert("Please Enter Valid DOB in DD/MM/YYYY format", Dobid);
        $("#" + Dobid).val(""); 
        return false;
    }
     
    const parts = dobValue.match(dateRegex);  
     
    const day = parseInt(parts[1], 10);
    const month = parseInt(parts[2], 10) - 1;  
    const year = parseInt(parts[3], 10);

    const enteredDate = new Date(year, month, day);

     
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Reset time to midnight

   
    const isValidDate = (
        enteredDate.getFullYear() === year &&
        enteredDate.getMonth() === month &&
        enteredDate.getDate() === day
    );
     
    const isFutureDate = enteredDate > today;     
    if (!isValidDate || isFutureDate) {
        let errorMessage = "Please Enter a Valid Date of Birth.";
        if (isFutureDate) {
            errorMessage = "Date of Birth cannot be a future date.";
        } else if (!isValidDate) {
             errorMessage = "Please enter a valid day/month combination (e.g. 31/01/2000 is valid, 30/02/2000 is not).";
        }
        
        InstaAlert(errorMessage, Dobid);
        $("#" + Dobid).val(""); // Clear the invalid input
        return false;
    }

     
    return true;
}
function PAN_API_NAME_GET() {
    var panValue = $.trim($("#AcPanNoTxt").val());

    if (panValue == "") 
    {
        return false;
    }
    else if (!Pan(panValue) ||!["P", "H", "C", "F", "T"].includes(panValue.charAt(3).toUpperCase()))
    {
        InstaAlert("Please, Enter Your Valid PAN No", "AcPanNoTxt");
        return false;
    }
    else {
        $(".lmask").show();
        var Path = "Status=10&PAN=" + $("#AcPanNoTxt").val() + "";
        InitSmartAjax("POST", "PDFbase64.aspx", Path, "application/x-www-form-urlencoded", "text", success, failure)
        function success(data, status) {
            $(".lmask").hide();
            if (data != "") {
                var API_DATA = data.split("~~~~");
                if (API_DATA[0].toUpperCase() == "OK" && API_DATA[1].trim() != "") {
                    $("#AcPanNameTxt").val(API_DATA[1].trim());
                    $("#AcPanNameTxt").focus();
                   // $("#MobilenoTxt").focus();
                }
                else {
                    $("#AcPanNameTxt").focus();
                    $("#AcPanNameTxt").val();
                }
            }
            else {
                $("#AcPanNameTxt").focus();
            }
        }
        function failure(data, status) {
            $(".lmask").hide();
        }
    }
}
function actemplateshow(Tempval)
{
    
    const TempHind = Tempval;  
     
    $("#actemplate_3").css({
        "background-color": "#18375c",
        "pointer-events":"none",
        "color":" white",
        "font-weight": "bold;"
    }); 
    if (TempHind == "13") {
        window.location.href = "AccountOpenLogin.aspx";
        return; 
    }
    const pageCounts = {
        '1': 'AccountOpenHolder_1.aspx',
        '2': 'AccountOpenHolder_2.aspx',
        '3': 'AccountOpenHolder_3.aspx',
        '4': 'AccountOpenBank.aspx',
        '5': 'AccountOpenNominee.aspx',
        '8': 'AccountOpenHUF.aspx'
        // ,'9': 'AccountOpenReasonReject.aspx'
    };
     
    if (pageCounts[Tempval.toString()]) {         
        $(".lmask").show();
        window.location.href = pageCounts[Tempval.toString()];
    } else {         
        console.warn("No page found for template number: " + Tempval);
    }
    // const redirectFlag = $("#RedirectFlag").val().trim();
     
    // if (TempHind == "13") {
    //     window.location.href = "AccountOpenLogin.aspx";
    //     return; 
    // }
     
    // if (redirectFlag == "ADD") 
    // {
                
    // }     
    // else if (redirectFlag == "EDIT") {         
    //     let isValid = true;           
    //     if (!$("#Polyes").prop("checked") && !$("#Polyno").prop("checked")) {
    //         InstaAlert("Please, Fully Enter Personal Details", "Polyno");
    //         isValid = false;
    //     }         
    //     if (isValid) {                     
    //         if (TempHind == "6") {
    //             window.location.href = "AccountOpenBank.aspx";
    //             return; 
    //         }   
    //         else if (TempHind == "8") {
    //             window.location.href = "AccountOpenNominee.aspx";
    //             return; 
    //         }   
    //         else if (TempHind == "14") {
    //             window.location.href = "AccountOpenHUF.aspx";
    //             return; 
    //         }              
    //     }
       
    // } 
}
function AcToggleClick()
{
    $(".Acmobilehide").toggle();
}

function AcIndianOthercuntryChnage()
{
    // $("#acaddressPincodetxt").val("");
    if($("#acacopenCountryddl").val()!="101")
    {
        $("#acacopenStateddl").prop("disabled",true);
        $("#acacopenStateddl").val("0");
    }
    else
    {
        $("#acacopenStateddl").prop("disabled",false);
    }
}
function AcForeignCountryChange()
{     
    if($("#acacopenForeignCountryddl").val()!="101")
    {
        $("#FrgacacopenStateddl").prop("disabled",true);
        $("#acacopenStateddl").val("0");
    }
    else
    {
        $("#FrgacacopenStateddl").prop("disabled",false);
    }
}
// -----------------------------------Rejection and Pending----------------------------------------------------
function RejectReasonClick(Type) {     
    if (!PersonalValidate(true, Type)) {
        return false; 
    }
     
    $("#Flafstatus").html(Type === 2 ? "Do you want to Reject?" : "Do you want to Pending?");
    $(".modal-overlay").show();
    $("#ReasonFlag").val(Type === 2 ? "R" : "P");

    return true; 
}