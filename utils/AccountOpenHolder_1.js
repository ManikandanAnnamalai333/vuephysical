var AadhaarStatus=true;
$(document).ready(function()
{         
    $("#actemplate_3").css({"background-color": "#18375c","pointer-events":"none","color":" white","font-weight": "bold;"}); 
    if ($("#Message_Container").html() != "") { InstaAlert($("#Message_Container").html(), "AcPantxt"); }
    $('input[type=text]').css("text-transform","uppercase");
    $("#AcEmailtxt").css("text-transform","lowercase");         
    $("#AcDOBtxt,#NetWorthDatetxt,#IPVDateId,#RbiDateId").Zebra_DatePicker({format:'d/m/Y',readonly_element:false,show_icon:true}).blur(function(){always_visible=true;});     
    $('#AcDOBtxt, #NetWorthDatetxt, #IPVDateId, #RbiDateId').keyup(function(e) {
        var dateln = $(this).val();
        var len = dateln.length;
        if (e.which !== 8) {
            if (len === 2 || len === 5) {
                $(this).val(dateln + "/");
            }
        }
    });

    $('#AcEmailtxt').on('input blur', function () {        
        if ($("#AcEmailtxt").val() == "") {
            showError("AcEmailtxt", "EmailError", "Enter Valid Email ID...!");
            return false;
        }
        hideError("AcEmailtxt", "EmailError");
        return true;
    });
 
    $('#AcNametxt').on('input blur', function () {
        
        if ($("#AcNametxt").val() == "") {
            // showError("AcNametxt", "PannameError", "Enter Valid Pan Name...!");
            return false;
        }
        hideError("AcNametxt", "PannameError");
        return true;
    });
    $('#AcMobiletxt').on('input blur', function () {
        if ($("#AcMobiletxt").val() == "") {
            showError("AcMobiletxt", 'mobileError', "Enter Valid Mobile Number...!");
            return false;
        }
        hideError("AcMobiletxt", "mobileError");
        return true;
    });

    $('#AcDOBtxt').on('input blur', function () {
        
        if ($("#AcDOBtxt").val() == "") {
            showError("AcDOBtxt", "DOBError", "Please, Enter Your DOB");
            return false;
        }
        else {
            hideError("AcDOBtxt", "DOBError");
            return true;
        }
    });

    $('#acacopenAccountperddl').on('input blur', function () {
        
        if ($("#acacopenAccountperddl").val() == "") {
            showError("acacopenAccountperddl", "HacctypeError", "Please, Select ac Account type");
            return false;
        }
        
        else {
            hideError("acacopenAccountperddl", "HacctypeError");
            return true;
        }
    });
   
    $("#AcIncome_"+$("#IncomeHide").val()).prop("checked",true);
    $('input[type=text]').css("text-transform","uppercase");
              
    $("#actemplate_3").css("pointer-events","none"); 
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
    // actemplateshow(3);
    if($("#acaddressPincodetxt").val()!="")
    {
        CUPpincodCheck("acaddressPincodetxt","acacopenStateddl");
    }
    //Coroperate Account
    if($("#AcPantxt").val().trim()!="")
    {
        const fourthChar = $("#AcPantxt").val().trim()[3];
        if(fourthChar.toUpperCase()=="C")
        {
            $(".corperate-pan-div").show();
        }
        else
        {
            $(".corperate-pan-div").hide();
        }
    }
    function showError(input, error, message) {
        $(".error-message").removeClass('error').addClass('success');
        $(".error-message").hide();
        $("#" + input).removeClass('success').addClass('error');
        $("#" + error).text(message).show();
    }

    function hideError(input, error) {
        $("#" + input).removeClass('error').addClass('success');
        $("#" + error).hide();
    }
    $('#subtype').on('change', function() {         
        const selectedValue = $(this).val();
        $("#Subtypevalue").val(selectedValue);
        const clientTypeVal=document.getElementById("clienttype");
        const subType=document.getElementById("subtype");
        var rbiRefno=document.getElementById("RbiRefNo");
        var rbiRefDate=document.getElementById("RbiDateId");
        // alert(clientTypeVal.value)
        // alert(subType.value)
        rbiRefno.setAttribute('readonly', false);
        rbiRefDate.setAttribute('readonly', false);     
        if(clientTypeVal.value.toString()=="4" && subType.value.toString()=="2")
        {             
            rbiRefno.value="UNDER GENERAL PERMISSION";
            let d = new Date();
            let day = String(d.getDate()).padStart(2, "0");
            let month = String(d.getMonth() + 1).padStart(2, "0");
            let year = d.getFullYear();
            let d1 = day + "/" + month + "/" + year;
            rbiRefDate.value=d1;

            rbiRefno.setAttribute('readonly', true);
            rbiRefDate.setAttribute('readonly', true);           
        }
        else
        {
            rbiRefno.removeAttribute('readonly', false);
            rbiRefDate.removeAttribute('readonly', false); 
            rbiRefno.value="";          
            rbiRefDate.value="";
        }         
    });         
    const CountryCode=document.getElementById("MobileCountryCode");
    CountryCode.addEventListener("change",function(){
        // $("#AcMobiletxt").val("");
        if(CountryCode.value!=="101")
        {
            $("#AcMobiletxt").attr("maxlength","15")
        }
        else
        {
            $("#AcMobiletxt").attr("maxlength","10")
        }
    })
    const firstHolderValue=document.getElementById("FirstHolderAllDetails").value;         

    if (firstHolderValue) 
    {
        try {
            const parsedData = JSON.parse(firstHolderValue);             
            function setValue(id, value) {
                const element = document.getElementById(id);
                if (element)
                {
                    element.value = (value !== null && value !== undefined) ? String(value).trim() : '';
                } 
                else 
                {
                    console.warn(`Element with ID '${id}' not found.`);
                }
            }             
            setValue("clienttype", parsedData["Acc_Type_Cd"]);  
            const targetSubtypeValue = parsedData["Acc_Sub_Type"] ? String(parsedData["Acc_Sub_Type"]).trim() : ''; 
            if (typeof subTypeLoad === 'function')
            {                 
                subTypeLoad(targetSubtypeValue);
            }                        

        } catch (error) {
            console.error("Error parsing JSON from FirstHolderAllDetails:", error);
        }
    }
    else {
        console.log("FirstHolderAllDetails input is empty.");
    } 
    
    const closeModalBtn = document.getElementById('closeModal');
    const closeModal = () => { $(".modal-overlay").hide(); };
    closeModalBtn.addEventListener('click', closeModal);
    cancelButton.addEventListener('click', closeModal);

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
    const currentPageSelect =$("#CurrentPageCount").val();          
    accessiblePages = getAccessiblePages(currentPageSelect,TempHind);                           
     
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
function getAccessiblePages(currentPageName,TempHind) {    
    // alert(TempHind)        
    const currentPageNumeric = parseInt(currentPageName);
    // alert(currentPageNumeric)
    const accessiblePageFilenames = [];
     
    if (currentPageNumeric == 9) {
        return {
            accessible: Object.keys(pageCounts).map(key => pageCounts[key])
        };
    }
     
    for (const pageKey in pageCounts) {
        const pageKeyNumeric = parseInt(pageKey);
        if (pageKeyNumeric <= currentPageNumeric) {
            accessiblePageFilenames.push(pageCounts[pageKey]);
        }
    }
    // alert(accessiblePageFilenames);
    const userAttemptedPageFilename = pageCounts[TempHind];     
    if (accessiblePageFilenames.includes(userAttemptedPageFilename)) 
    {        
        // if(userAttemptedPageFilename==userAttemptedPageFilename)        
        // {
        //     alert(`You are currently allowed to access pages this page only`);
        //     return false;    
        // }
        $(".lmask").show();
        window.location.href=userAttemptedPageFilename;
    } 
    else 
    {         
        // alert()
        // console.log(`Access Denied: ${userAttemptedPageFilename} is not in accessible pages.`);
        // console.log("Accessible pages:", accessibleFilenames);
    }

     
}
function AcToggleClick()
{
    $(".Acmobilehide").toggle();
}
function TypeofAccChange()
{
    $("#DpIdClntIdLblDiv").hide();
    if($("#acacopenAccoutntyoeddl").val() == "TRADING")
    {
        $("#acacopenHolderddl").val("1");
        $("#NoofHolderDdlDiv").hide();         
    }
    else
    {
         $("#NoofHolderDdlDiv").show();        
    }
    if($("#_TypeofAccStatusHidden").val().toUpperCase() == "Y")
	{
		if($("#acacopenAccoutntyoeddl").val() == "TRADING" || $("#acacopenAccoutntyoeddl").val() == "DEMAT-TRADING")
		{
			InstaAlert("You are already having Trading Account with us \nso you can open and choose Type of Account Demat only");
			$("#acacopenAccoutntyoeddl").val("0");
			return false;
		}
		
	}
    else if($("#_TypeofAccStatusHidden").val().toUpperCase() == "N")
    {
        if($("#acacopenAccoutntyoeddl").val() == "TRADING")
		{
		   $("#NoofHolderDdlDiv").hide();

			if($("#_ClntDetailsHidden").val() == "")
			{
				InstaAlert("You don't have Dp Id - Client Id");
				$("#acacopenAccoutntyoeddl").val("0");
				return false;				
			}
            else
            {
                $("#DpIdClntIdLblDiv").show();
            }
		}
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
    today.setHours(0, 0, 0, 0);  

   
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
var Flagcheck=false;
function PersonalValidate(isRejectPending = false, Type = null) 
{
    const fourthChar = $("#AcPantxt").val().trim()[3];
    const clientType = $("#clienttype").val();     
    const panInput = $("#AcPantxt");
    const panValue = $.trim(panInput.val());
     
    $("#IncomeHide").val($("input[name=IncomeCheck]:checked").val());               

    function email(emailAddr) {
        const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(emailAddr).toLowerCase());
    }     
    function trimAndCheckLength(value, minLength) {
        return $.trim(value) !== "" && $.trim(value).length >= minLength;
    }
    // -------------New----------------------
    
    if ($("#clienttype").val() == "0") {
        InstaAlert("Please, Select Client Type", "clienttype");
        return false;
    }
    else if ($("#subtype").val() == "0") {
        InstaAlert("Please, Select Sub Type", "subtype");
        return false;
    }

    else if ($.trim($("#AcAadhaarName").val()) == "") {
        InstaAlert("Please, Enter Your Name", "AcAadhaarName");
        return false;
    }
    if (fourthChar.toUpperCase() != "C") 
    {
        if ($("#Gendermale").prop("checked") == false && $("#Genderfemale").prop("checked") == false) {
            InstaAlert("Please, Select Your Gender", "Gendermale");
            return false;
        }
    }
                       
    if (panValue === "") {
        InstaAlert("Please enter the PAN Number.", "AcPantxt");
        panInput.addClass('border-red-500'); 
        return false;
    }
    
     if (clientType == "16") 
    {
        // --- HUF Validation (Client Type 16) ---
        if (!isHufPan(panValue)) {
            InstaAlert("The PAN entered is not a valid HUF PAN. The 4th character must be 'H'.", "AcPantxt");
            panInput.addClass('border-red-500');
            return false;
        }
    } 
    else if (clientType == "5") 
    {
        // --- Corporate Validation (Client Type 5) ---
        if (!isCorporatePan(panValue)) {
            InstaAlert("The PAN entered is not a valid Corporate PAN. The 4th character must be 'C'.", "AcPantxt");
            panInput.addClass('border-red-500');
            return false;
        }
    } 
    else 
    {
        // --- Normal/Individual Validation (All Other Client Types) ---
        if (!isNormalPan(panValue)) {
            InstaAlert("The PAN entered is not a valid Individual (Normal) PAN. The 4th character must be 'P'.", "AcPantxt");
            panInput.addClass('border-red-500');
            return false;
        }
    }

      // Personal Details Validation
    if (!trimAndCheckLength($("#AcNametxt").val(), 3)) {
        InstaAlert("Please, Enter Your Valid Name", "AcNametxt"); 
        return false;
    }

    if ($.trim($("#AcDOBtxt").val()) == "") {
        InstaAlert("Please, Enter Your DOB", "AcDOBtxt");
        return false;
    }
    if ($("#AcDOBtxt").val().length < 10) {
        InstaAlert("Please, Enter Your Valid DOB", "AcDOBtxt");
        return false;
    }
    const dobString = $("#AcDOBtxt").val();  

     
    const parts = dobString.split('/');
    const day = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10) - 1;  
    const year = parseInt(parts[2], 10);
    
    // Create a new Date object using the parsed parts
    const dob = new Date(year, month, day);
    
    if (isNaN(dob.getTime()) || dob > new Date()) { // Check for invalid date and future date
        InstaAlert("DOB cannot be a future date or is invalid", "AcDOBtxt");
        return false;
    }

    if (fourthChar.toUpperCase() != "C") 
    {
        if ($("#acSingle").prop("checked") == false && $("#acmarried").prop("checked") == false) {
        InstaAlert("Please, Select Your Marital Status", "acSingle");
        return false;
        }
    }
    
    if ($("#MobileCountryCode").val()=="0" || $("#MobileCountryCode").val()=="" || $("#MobileCountryCode").val()==null) {
        InstaAlert("Select Mobile Country Code", "MobileCountryCode");
        return false;
    }
    if ($.trim($("#AcMobiletxt").val()) == "") {
        InstaAlert("Please,Enter Your Mobile Number", "AcMobiletxt");
        return false;
    }
    // Corrected numeric check for mobile number
    if (!/^\d+$/.test($("#AcMobiletxt").val())) {
        InstaAlert("Please,Enter valid Mobile Number", "AcMobiletxt");
        return false;
    }
     // Specific mobile number validation for India (Country Code "101")
    if ($("#MobileCountryCode").val() === "101") {
        const mobileNum = $("#AcMobiletxt").val();
        const firstDigit = parseInt(mobileNum.substr(0, 1));
        if (mobileNum.length < 10 || (firstDigit !== 6 && firstDigit !== 7 && firstDigit !== 8 && firstDigit !== 9)) {
            InstaAlert("Please, Enter valid Mobile Number (India)", "AcMobiletxt");
            return false;
        }
        if (mobileNum.length === 10 && (mobileNum === "9999999999" || mobileNum === "8888888888" || mobileNum === "7777777777" || mobileNum === "6666666666")) {
            InstaAlert("Please, Enter valid Mobile Number (India)", "AcMobiletxt");
            return false;
        }
    }

     // Flags
    if ($("#MobileFlag").val() === "0") {
        InstaAlert("Please select Family Flag for Mobile", "MobileFlag");
        return false;
    }
     // Sms Flags
    if ($("#SmsFlag").val() === "0") {
        InstaAlert("Please select SMS Flag", "SmsFlag");
        return false;
    }
    // Email Validation
    if ($.trim($("#AcEmailtxt").val()) == "") {
        InstaAlert("Please, Enter Your Email-Id", "AcEmailtxt");
        return false;
    }
    if (email($("#AcEmailtxt").val()) == false) {
        InstaAlert("You have entered an invalid Email-ID!", "AcEmailtxt");
        return false;
    }
    if ($("#EmailFlag").val() === "0") {
        InstaAlert("Please select Family Flag for Email", "EmailFlag");
        return false;
    }
    // Occupation and Income Validation
    if (fourthChar.toUpperCase() != "C") 
    {
         if ($("#acacopenOccupationddl").val() == "0") {
        InstaAlert("Please, Select Your Occupation", "acacopenOccupationddl");
        return false;
        }
        if ($("#IncomeCheck").val() == "0") {
            InstaAlert("Please, Select Your Annual Income", "IncomeCheck");
            return false;
        }
    }
   
    if ($("#NsdlEcas").val() === "0") {
        InstaAlert("Please, Select Nsdl Ecas", "NsdlEcas");
        return false;
    }
    if ($("#BSDAFlag").val() === "0") {
        InstaAlert("Please select BSDA Flag", "BSDAFlag");
        return false;
    }
    if (fourthChar.toUpperCase() != "H") 
    {
        if ($.trim($("#AcAadhaarNo").val()) == "") 
        {
            InstaAlert("Please, Enter Your Aadhaar Number", "AcAadhaarNo");
            return false;
        }    
        if (AadhaarStatus === false || $("#AcAadhaarNo").val().length < 12) 
        {
            InstaAlert("Please, Enter valid Aadhaar Number", "AcAadhaarNo");
            return false;
        }
    
    }
   
    if (fourthChar.toUpperCase() != "C") 
    {
         if ($("#Polyes").prop("checked") == false && $("#Polyno").prop("checked") == false) {
        InstaAlert("Please, Select Your Politically Exposed Person Status", "Polyno");
        return false;
        }
        if ($.trim($("#acFatherNametxt").val()) == "") {
            InstaAlert("Please, Enter Your Father Name", "acFatherNametxt");
            return false;
        }
    }
   
    if ($("#POADDL").val() == "0") {
        InstaAlert("Please, Select POA", "POADDL");
        return false;
    }
    if ($.trim($("#ChequePrintNameId").val()) === "") {
        InstaAlert("Please enter Cheque Print Name", "ChequePrintNameId");
        return false;
    }
    // RBI Details
    if($("#clienttype").val()=="4")
    {
        if ($.trim($("#RbiRefNo").val()) === "") {
            InstaAlert("Please enter RBI Ref No", "RbiRefNo");
            return false;
        }
        if ($.trim($("#RbiDateId").val()) === "") {
            InstaAlert("Please enter RBI Date", "RbiDateId");
            return false;
        }
         
        if (CompareTwoDate("RbiDateId", "RbiDateId") == false) { 
            InstaAlert("Please Enter Valid Date", "RbiDateId");
            $("#RbiDateId").val("");
            return false;
        }
    }
   if ($("#IdentityProofDDl").val() == "0") {
        InstaAlert("Please, Select Your Identity Proof", "IdentityProofDDl");
        return false;
    }

    if($("#clienttype").val()!="NRI" || $("#clienttype").val()!="FOREIGN NATIONAL" )
    {
        // -------------------------Address validation---------------------------------------------------
        if ($("#CommunicationAdd").val() == "0") {
        InstaAlert("Please, Select Communication Adddress", "CommunicationAdd");
        return false;
        }
        if ($("#acacopenAddressddl").val() == "0") {
            InstaAlert("Please, Select Your Address Proof", "acacopenAddressddl");
            return false;
        }
        if (!trimAndCheckLength($("#acaddresstxt1").val(), 3)) {
            InstaAlert("Please, Enter Building name/ Appt name/ Block/ Door No details in Address line 1", "acaddresstxt1");
            return false;
        }
        if ($("#acaddresstxt2").val() != "" && !trimAndCheckLength($("#acaddresstxt2").val(), 3)) {
            InstaAlert("Please, Enter Valid Road/ Street name/ Lane details in Address line 2", "acaddresstxt2");
            return false;
        }
        if ($("#acaddresstxt3").val() != "" && !trimAndCheckLength($("#acaddresstxt3").val(), 3)) {
            InstaAlert("Please, Enter Valid Area/ Locality/ Taluka name details in Address line 3", "acaddresstxt3");
            return false;
        }
        if (!trimAndCheckLength($("#acaddressCitytxt").val(), 3)) {
            InstaAlert("Please, Enter valid City", "acaddressCitytxt");
            return false;
        }
        if ($.trim($("#acaddressPincodetxt").val()) == "") {
            InstaAlert("Please, Enter Your Pincode", "acaddressPincodetxt");
            return false;
        }
        if (!/^\d+$/.test($("#acaddressPincodetxt").val()) || $("#acaddressPincodetxt").val().length < 6) {
            InstaAlert("Please, Enter Your valid Pincode", "acaddressPincodetxt");
            return false;
        }
        if ($("#acacopenCountryddl").val() == "0") {
            InstaAlert("Please, Select Your Country", "acacopenCountryddl");
            return false;
        }
        if ($("#MobileCountryCode").val() !=$("#acacopenCountryddl").val())
        {
            InstaAlert("Please select the same value for both the Mobile Number Code and the Country Code fields","acacopenCountryddl");
            return false;
        }
        // Moved the country-specific validation for State here
        if ($("#acacopenCountryddl").val() === "101") { // "101" likely represents India's country code in your dropdown
            if ($("#acacopenStateddl").val() == "0") {
                InstaAlert("Please, Select Your State", "acacopenStateddl");
                return false;
            }
        }
    }
    

    if($("#clienttype").val()=="4" || $("#clienttype").val()=="7" )
    {
        if ($("#acacopenForeignAddressddl").val() == "0") {
            InstaAlert("Please, Select Your Foreign Address Proof", "acacopenForeignAddressddl");
            return false;
        }
        if (!trimAndCheckLength($("#acForeignAddresstxt1").val(), 3)) {
            InstaAlert("Please, Enter Building name/ Appt name/ Block/ Door No details in Address line 1", "acForeignAddresstxt1");
            return false;
        }
        if ($("#acForeignAddresstxt2").val() != "" && !trimAndCheckLength($("#acForeignAddresstxt2").val(), 3)) {
            InstaAlert("Please, Enter Valid Road/ Street name/ Lane details in Address line 2", "acForeignAddresstxt2");
            return false;
        }
        if ($("#acForeignAddresstxt3").val() != "" && !trimAndCheckLength($("#acForeignAddresstxt3").val(), 3)) {
            InstaAlert("Please, Enter Valid Area/ Locality/ Taluka name details in Address line 3", "acForeignAddresstxt3");
            return false;
        }
        if (!trimAndCheckLength($("#acForeignAddressCitytxt").val(), 3)) {
            InstaAlert("Please, Enter valid City", "acForeignAddressCitytxt");
            return false;
        }
        if ($.trim($("#acForeignAddressPincodetxt").val()) == "") {
            InstaAlert("Please, Enter Your Pincode", "acForeignAddressPincodetxt");
            return false;
        }
        if (!/^\d+$/.test($("#acForeignAddressPincodetxt").val()) || $("#acForeignAddressPincodetxt").val().length < 6) {
            InstaAlert("Please, Enter Your valid Pincode", "acForeignAddressPincodetxt");
            return false;
        }
        if ($("#acacopenForeignCountryddl").val() == "0") {
            InstaAlert("Please, Select Your Country", "acacopenForeignCountryddl");
            return false;
        }
             
        if ($("#acacopenStateddl").val() == "0") {
            InstaAlert("Please, Select Your State", "acacopenStateddl");
            return false;
        }         
    }

    if ($("#acacopenAccoutntyoeddl").val() == "0") {
        InstaAlert("Please, Select Account Type", "acacopenAccoutntyoeddl");
        return false;
    }
    // if ($("#acacopenHolderddl").val() == "0") {
    //     InstaAlert("Please, Select Number of Holder", "acacopenHolderddl");
    //     return false;
    // }     
    if ($("#acacopenAccoutntyoeddl").val() == "TRADING") {
        if ($("#acopenAccoutntDpidddl").val() == "0") {
            InstaAlert("Please, Select Dp Id - Client Id Details", "acopenAccoutntDpidddl");
            return false;
        }
        if ($("#TradingStatusHidden").val().toUpperCase() != "VALID" && $("#TradingStatusHidden").val().toUpperCase() != "") {
            InstaAlert($("#TradingStatusHidden").val());
            return false;
        }
        if ($("#_TypeofAccStatusHidden").val().toUpperCase() == "N" && $("#_ClntDetailsHidden").val() == "") {
            InstaAlert("You don't have Dp Id - Client Id");
            $("#acacopenAccoutntyoeddl").val("0"); 
            return false;
        }
    }
    if ($("#acacopenHolderddl").val() == "0") {
        InstaAlert("Please, Select Number of Holder", "acacopenHolderddl");
        return false;
    }   
    if ($("#Categoryid").val() === "0") {
        InstaAlert("Please select Category", "Categoryid");
        return false;
    }
    if ($.trim($("#IPVpersonId").val()) === "") {
        InstaAlert("Please enter IPV person ID", "IPVpersonId");
        return false;
    }
    if ($.trim($("#IPVDateId").val()) === "") {
        InstaAlert("Please enter IPV Date", "IPVDateId");
        return false;
    }
     
    if (CompareTwoDate("IPVDateId", "IPVDateId") == false) {  
        InstaAlert("Please Enter Valid Date", "IPVDateId");
        $("#IPVDateId").val("");
        return false;
    }
    if ($("#ContractNoteId").val() === "0") {
        InstaAlert("Please select Contract Note", "ContractNoteId");
        return false;
    }
    //--------------New End------------------ 
                            
    if (fourthChar.toUpperCase() == "C") {
        $(".corperate-pan-div").show();
        if ($.trim($("#NetWorthDatetxt").val()) == "") {
            InstaAlert("Please, Enter Net Worth Date", "NetWorthDatetxt");
            return false;
        }
        if ($("#NetWorthDatetxt").val().length < 10) {
            InstaAlert("Please, Enter Your Valid NetWorthDate", "NetWorthDatetxt");
            return false;
        }
         
        if ($("#NetWorthDatetxt").val() != "" && CompareTwoDate("NetWorthDatetxt", "NetWorthDatetxt") == false) {
            InstaAlert("Please Enter Valid NetWorthDate", "NetWorthDatetxt");
            $("#NetWorthDatetxt").val("");
            return false;
        }
        if ($.trim($("#NetAmounttxt").val()) == "") {
            InstaAlert("Please, Enter Net Amount", "NetAmounttxt");
            return false;
        }
    }
    else
    {
        $(".corperate-pan-div").hide();
    }

                
    if (fourthChar.toUpperCase() != "C") 
    {         
        if ($("#acmarried").prop("checked") == true && $.trim($("#acSpouseNametxt").val()) == "") {
            InstaAlert("Please, Enter Your Spouse Name", "acSpouseNametxt");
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
function PAN_API_NAME_GET() 
{         
   var panValue = $.trim($("#AcPantxt").val());
    if (panValue == "") 
    {
        return false;
    }
    else if (Pan(panValue) == false ||!["P", "H", "C", "F", "T"].includes(panValue.substr(3, 1).toUpperCase())) 
    {
        InstaAlert("Please, Enter Your Valid PAN No", "AcPantxt");
        return false;
    }
    else  {
        $(".lmask").show();
        var Path = "Status=10&PAN=" + $("#AcPantxt").val() + "";
        InitSmartAjax("POST", "PDFbase64.aspx", Path, "application/x-www-form-urlencoded", "text", success, failure)
        function success(data, status) {
            $(".lmask").hide();
            if (data != "") {
                var API_DATA = data.split("~~~~");
                if (API_DATA[0].toUpperCase() == "OK" && API_DATA[1].trim() != "") {
                    $("#AcNametxt").val(API_DATA[1].trim());
                    $("#AcNametxt").focus();
                   // $("#MobilenoTxt").focus();
                }
                else {
                    $("#AcNametxt").focus();
                    $("#AcNametxt").val("");
                }
            }
            else {
                $("#AcNametxt").focus();
            }
        }
        function failure(data, status) {
            $(".lmask").hide();
        }
    }
}
function acpanCheck(Pantxt,Panlbl,PanverifySpan,PanInd,PanVer)
{
    if($.trim($("#"+Pantxt).val()) == "")
    {
        InstaAlert("Please, Enter Your PAN No",Pantxt);
        return false;
    }
    // else if((Pan($("#"+Pantxt).val()) == false || $.trim($("#"+Pantxt).val()).substr(3,1).toUpperCase() != "P"))
    // {
    //     InstaAlert("Please, Enter Your Valid PAN No",Pantxt);
    //     return false;
    // }
    // // else
    // // {
    // //     var maskwidth=$(window).width();
    // //     $(".ring").css({"margin-top":$(window).scrollTop()});
    // //     $(".lmask").show();
    // //     var Path="Status=11&HolderPanStatus=Y&HolderPanTxt="+$("#"+Pantxt).val().trim()+"&AcHolderStatus="+PanInd+"";
    // //     InitSmartAjax("POST","acAccountOpenAjax.aspx",Path,"application/x-www-form-urlencoded","text",success11,failure11)
    // //     function success11(data11,status11)
    // //     {
    // //         $(".lmask").hide();
    // //         if(data11!="")
    // //         {
    // //             var Ajaxpanval=data11.split("||||");
    // //             if(Ajaxpanval[0]!="" && Ajaxpanval[0]!="OK" )
    // //             {
    // //                 InstaAlert(Ajaxpanval[0],Pantxt); 
    // //             }
    // //             else
    // //             {
    // //                 $("#"+Panlbl).html(Ajaxpanval[1]);
    // //                 $("#"+Pantxt).css("background-color","gainsboro");
    // //                 $("#"+Pantxt).prop("disabled",true);
    // //                 $("#"+PanverifySpan).html("<img src='Images/TempSuccess.gif'  style='vertical-align: middle;width:26px;height:92%;border-left:2px solid gainsboro;'>");
    // //                 $("#"+PanverifySpan).css("background-color","white");
    // //                 $("#"+PanverifySpan).css("pointer-events","none");
    // //                 $("#"+PanVer).val("V");
    // //             }
    // //         }
            
    // //     }
    // //     function failure11(data11,status11)
    // //     {
    // //         $(".lmask").hide();
    // //         InstaAlert("failure");
    // //     } 
    //     return true;
    // }
}
 
function AadhaarCheck()
{
    AadhaarStatus = false;
    if($("#AcAadhaarNo").val() != "" && ($("#AcAadhaarNo").val().length < 12 || parseInt($("#AcAadhaarNo").val(),12) <= 0))
    {
        AadhaarStatus = false;
        InstaAlert("Invalid Aadhaar Number","AcAadhaarNo",true);
        return false;
    }
    else if($("#AcAadhaarNo").val() != "" && $("#AcAadhaarNo").val().verhoeffCheck() == false)
    {
        AadhaarStatus = false;
        InstaAlert("Invalid Aadhaar Number","AcAadhaarNo",true);
        return false;
    }
    else if($("#AcAadhaarNo").val() != "" && $("#AcAadhaarNo").val().verhoeffCheck() == true)
    {
        AadhaarStatus = true;
        return true;
    }
}

function PanVerifyClick()
{
    if($.trim($("#PANNoTxt").val()) == "")
    {
        InstaAlert("Please, Enter Your PAN No","PANNoTxt",true);
        return false;
    }
    else if(Pan($("#PANNoTxt").val()) == false || $.trim($("#PANNoTxt").val()).substr(3,1).toUpperCase() != "P")
    {
        InstaAlert("Please, Enter Your Valid PAN No","PANNoTxt",true);
        return false;
    }
    else
    {
        ShowProgress();
        return true;
    }
}

function MartialStatusChange()
{     
    if ($("#acmarried").is(":checked") == true)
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
            InstaAlert("Please Enter Pincode",id,true);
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
                        InstaAlert("Invalid Pincode",id,true);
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
                InstaAlert("Please Enter Valid Pincode",id,true);
                return false;
            }
        }                  
}
function StateCode_Verification(Pid,DDLSID)
{
        if($("#"+Pid).val() == "")
        {
            InstaAlert("Please Enter Pincode",Pid,true);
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
                        InstaAlert("Pincode and State Mismatch",null,true);
                        $("#"+DDLSID).val("0");
                    }
                    else if(PincodeData.Status.toUpperCase() == "NO")
                    {
                        InstaAlert("Invalid Pincode",null,true);
                        $("#"+DDLSID).val("0");
                    }			
                }	
                function PincodeFailureStatus(xhr, textStatus, error)
                {
                    InstaAlert("Failure",null,true);
                    return false;
                }
            }	
        }
    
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
        $("#FrgacacopenStateddl").val("0");
    }
    else
    {
        $("#FrgacacopenStateddl").prop("disabled",false);
    }
}
function PincodeCheck(Id)
{
        if($("#"+Id).val() == "")
        {
            InstaAlert("Please Enter Valid Pincode",Id,true);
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
                        InstaAlert(PincodeData.Status,null,true);
                        $("#"+Id).val("");
                        $("#"+Id).focus();
                        return false;
                    }
                }	
                function PincodeFailureStatus(xhr, textStatus, error)
                {
                    InstaAlert("Failure",null,true);
                    return false;
                }
            }
        }
    
}
DateDoCheckStatus=true;
function DoDOBCheck1(id,Ind)
{
    if($("#"+id).val()=="")
    {
        return false;
    }
    else if($("#"+id).val() != "" && $("#"+id).val().length<10)
	{
		InstaAlert("Please Enter Valid DOB",id,true);
		$("#"+id).val("");
		return false;
    }
    else if($("#"+id).val() != "" && CompareTwoDate(id,id) == false)
    {
        InstaAlert("Please Enter Valid DOB",id,true);
		$("#"+id).val("");
		return false;
    }
	else 
	{
        if(Ind!="N")
        {
            var Path="DOB="+$("#"+id).val().split('/')[2]+$("#"+id).val().split('/')[1]+$("#"+id).val().split('/')[0];
            InitSmartAjax("POST","DobCheck.ashx",Path,"application/x-www-form-urlencoded","text",success18,failure18)
            function success18(data18,status18)
            {
                $(".lmask").hide();
                var DOBData = $.parseJSON(data18);
                if(parseInt(DOBData.Status) <= 0)
                {
                    // InstaAlert("Minor Nominee cannot be registered as a nominee in this medium. Please submit the physical nomination form in our Branch after opening the account",id);
                    // return false;
                }
            }
            function failure18(data18,status18)
            {
                $(".lmask").hide();
                InstaAlert("failure",nuu,true);
            } 
        }
        return true;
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
 
function subTypeLoad(targetValue)
{                  
   if ($("#clienttype").val() == "5") 
    {                  
        $("#Categoryid").val("2").prop("disabled", true);
    }     
    else
    {
        $("#Categoryid").prop("disabled", false)
    }
    // console.log(targetValue);
    var Path="Status=2&clientType="+$("#clienttype").val()+"";     
    InitSmartAjax("POST","AccountOpenHUFAjax.aspx",Path,"application/x-www-form-urlencoded","text",success18,failure18)
    function success18(data18,status18)
    {                                    
        if (data18) {             
                         
            var _data = JSON.parse(data18);
            var dropdown = $('#subtype');
                         
            dropdown.empty();
                         
            var defaultOption = $('<option></option>').val('0').text('SELECT');
            dropdown.append(defaultOption); 
            
             
            $.each(_data, function(index, item) {
                var option = $('<option></option>').val(item.Value).text(item.Text.toUpperCase());
                dropdown.append(option);
            }); 
            
             
            if (targetValue && targetValue !== '0' && targetValue.length > 0) {
                dropdown.val(targetValue);
                dropdown.trigger('change'); 
            } 
        } else {
             
            var dropdown = $('#subtype');
            dropdown.empty();
            var defaultOption = $('<option></option>').val('0').text('SELECT');
            dropdown.append(defaultOption); 
        }                 
    }
    function failure18(data18,status18)
    {
        InstaAlert("failure");
    } 
} 
 
function validateDateAndFutureCheck(fieldId) {
    var dateValue = $("#" + fieldId).val();
    var $field = $("#" + fieldId);
         
    var dateRegex = /^\d{2}\/\d{2}\/\d{4}$/; 

    if (dateValue === "") {        
        return true; 
    }
     
    if (!dateRegex.test(dateValue)) {
        InstaAlert("Please enter the date in **dd/mm/yyyy** format.", fieldId);
        $field.val("");
        return false;
    }
     
    var parts = dateValue.split('/');
    var year = parseInt(parts[2], 10);
    var month = parseInt(parts[1], 10);
    var day = parseInt(parts[0], 10);
     
    if (year < 1900 || year > 2100) {
         InstaAlert("Please enter a valid year.", fieldId);
         $field.val("");
         return false;
    }
     
    var enteredDate = new Date(year, month - 1, day);
    
    var currentDate = new Date();     
    currentDate.setHours(0, 0, 0, 0); 
     
    if (
        isNaN(enteredDate.getTime()) || 
        enteredDate.getFullYear() != year || 
        (enteredDate.getMonth() + 1) != month || 
        enteredDate.getDate() != day
    ) {
        InstaAlert("Please enter a valid calendar date.", fieldId);
        $field.val("");
        return false;
    } 
         
    enteredDate.setHours(0, 0, 0, 0); 
    
    if (enteredDate > currentDate) {
        InstaAlert("Date cannot be a future date.", fieldId);
        $field.val("");
        return false;
    }     
    
    return true;
}
  
function isHufPan(pan) {
    if (!pan) return false;
    const cleanPan = pan.toUpperCase();     
    const correctHufPanRegex = /^[A-Z]{3}H[A-Z][0-9]{4}[A-Z]$/;
    return correctHufPanRegex.test(cleanPan);
}
 
function isCorporatePan(pan) {
    if (!pan) return false;
    const cleanPan = pan.toUpperCase();     
    const correctCorporatePanRegex = /^[A-Z]{3}C[A-Z][0-9]{4}[A-Z]$/;
    return correctCorporatePanRegex.test(cleanPan);
}
 
function isNormalPan(pan) {
    if (!pan) return false;
    const cleanPan = pan.toUpperCase();     
    const normalPanRegex = /^[A-Z]{3}P[A-Z][0-9]{4}[A-Z]$/;
    return normalPanRegex.test(cleanPan);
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