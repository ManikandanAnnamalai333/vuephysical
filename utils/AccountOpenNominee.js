var AadhaarStatus = true;
$(document).ready(function () 
{
    $("#nritemplate_8").css({
        "background-color": "rgb(24, 55, 92)",
        "pointer-events": "none",
        "color":"white"
    });            
    $('#NomineeDobTxt').keyup(function (e) {
        var dateln = $("#NomineeDobTxt").val()
        var len = $("#NomineeDobTxt").val().length;
        if (e.which != 8) {
            if (len == 2) {
                $("#NomineeDobTxt").val(dateln.substr(0, 2) + "/");
            }
            if (len == 5) {
                $("#NomineeDobTxt").val(dateln.substr(0, 2) + "/" + dateln.substr(3, 2) + "/");
            }
            if (len == 6) {
                $("#NomineeDobTxt").val(dateln.substr(0, 2) + "/" + dateln.substr(3, 2) + "/" + dateln.substr(6, 4));
            }
        }
    });
    $("#NomineeDobTxt").Zebra_DatePicker({format:'d/m/Y',readonly_element:false,show_icon:true}).blur(function(){always_visible=true;});
    $('input[type=text]').css("text-transform","uppercase");
    $("#EmailidTxt").css("text-transform","lowercase");
    if($("#NomineeYes").prop("checked") ==true)
    {
        $("#submitBtn").prop("disabled",true);
        $("#addNomineeBtn").prop("disabled",false);
        $("#saveBtn,#closeFormBtn").prop("disabled",false);
    }
    else if($("#NomineeNo").prop("checked") ==true)
    {
        $("#submitBtn").prop("disabled",false);
        $("#addNomineeBtn").prop("disabled",true);
        $("#saveBtn,#closeFormBtn").prop("disabled",true);
    }

    if($("#NomineeAddrProofDdl").val() == "1")
    {
        $("#NomineeAddressPrfTxt").attr("class","txtcls PannoJs");
        $("#NomineeAddressPrfTxt").attr("maxlength","10");
        $("#NomineeAddressPrfTxt").attr("placeholder","Enter PAN No");
        
    }
    else if($("#NomineeAddrProofDdl").val() == "2")
    {
        $("#AadhaarMsgDiv").show();
        $("#NomineeAddressPrfTxt").attr("class","txtcls AadhaaridJs");
        $("#NomineeAddressPrfTxt").attr("maxlength","12");
        $("#NomineeAddressPrfTxt").attr("placeholder","Enter Aadhaar No");
        $("#NomineeAddressPrfTxt").attr("onblur","AadhaarCheck()");
    }

    $('#sharePercentage').on('input blur', function() 
    {  
        if($("#sharePercentage").val()=="")
        {
            showError("sharePercentage","Percentageerror","Please, Enter Nominee sharePercentage");
            return false;
        }
        hideError("sharePercentage", "Percentageerror");
        return true;
    });

    $('#NomineeDobTxt').on('input blur', function() 
    {  
        if($("#NomineeDobTxt").val()=="")
        {
            showError("NomineeDobTxt","DOBerror","Please, Enter Nominee DOB");
            return false;
        }
        hideError("NomineeDobTxt", "DOBerror");
        return true;
    });

    $('#NomineeNameTxt').on('input blur', function() 
    {  
        if($("#NomineeNameTxt").val()=="")
        {
            showError("NomineeNameTxt","Nameerror","Please, Enter Nominee Name");
            return false;
        }
        hideError("NomineeNameTxt", "Nameerror");
        return true;
    });

    $('#NomineeRelationshipDdl').on('input blur', function() 
    {  
        if($("#NomineeRelationshipDdl").val()=="0")
        {
            showError("NomineeRelationshipDdl","Relationerror","Please, Select Nominee relationship");
            return false;
        }
        hideError("NomineeRelationshipDdl", "Relationerror");
        return true;
    });

    $('#Address1Txt').on('input blur', function() 
    {  
        if($("#Address1Txt").val()=="")
        {
            showError("Address1Txt","Address1error","Please, Enter Building name/ Appt name/ Block/ Door No details in Address line 1");
            return false;
        }
        
        hideError("Address1Txt", "Address1error");
        return true;
    });

    $('#Address2Txt').on('input blur', function() 
    {  
        if($("#Address2Txt").val() != "" &&  $.trim($("#Address2Txt").val()).length < 3)
        {
            showError("Address2Txt","Address2error","Please, Enter Building name/ Appt name/ Block/ Door No details in Address line 2");
            return false;
        }
        hideError("Address2Txt", "Address2error");
        return true;
    });

    $('#Address3Txt').on('input blur', function() 
    {  
        if($("#Address3Txt").val() != "" &&  $.trim($("#Address3Txt").val()).length < 3)
        {
            showError("Address3Txt","Address3error","Please, Enter Building name/ Appt name/ Block/ Door No details in Address line 3");
            return false;
        }
        hideError("Address3Txt", "Address3error");
        return true;
    });
    $('#CityTxt').on('input blur', function() 
    {  
        if($.trim($("#CityTxt").val()) == "")
        {
            showError("CityTxt","Cityerror","Please, Enter Your Nominee City");
            return false;
        }
        
        hideError("CityTxt", "Cityerror");
        return true;
    });

    $('#Address5Txt').on('input blur', function() 
    {  
        if($.trim($("#Address5Txt").val()) == "")
        {
            showError("Address5Txt","Pincodeerror","Please, Enter Your Nominee Pincode");
            return false;
        }
        
        hideError("Address5Txt", "Pincodeerror");
        return true;
    });

    $('#StateDdl').on('input blur', function() 
    {  
        if($("#StateDdl").val()=="0")
        {
            showError("StateDdl","Stateerror","Please, Select Your State");
            return false;
        }
        hideError("StateDdl", "Stateerror");
        return true;
    });

    $('#NomineeAddrProofDdl').on('input blur', function() 
    {  
        if($("#NomineeAddrProofDdl").val()=="0")
        {
            showError("NomineeAddrProofDdl","Prooferror","Please Select Nominee Address Proof");
            return false;
        }
        hideError("NomineeAddrProofDdl", "Prooferror");
        return true;
    });

    $('#NomineeAddressPrfTxt').on('input blur', function() 
    {  
        if($("#NomineeAddressPrfTxt").val() == "")
        {
            showError("NomineeAddressPrfTxt","Proofiderror","Please, Enter Nominee  PAN No");
            return false;
        }
        
        hideError("NomineeAddressPrfTxt", "Proofiderror");
        return true;
    });
    
   
    function showError(input, error, message) {
        $(".error-message").removeClass('error').addClass('success');
        $(".error-message").hide();
        $("#"+input).removeClass('success').addClass('error');
        $("#"+error).text(message).show();
    }

    function hideError(input, error) {
        $("#"+input).removeClass('error').addClass('success');
        $("#"+error).hide();
    }
    // actemplateshow(8);
	
// if($("#NomineeJson_1").val()!="")
// {
//     $("#_NomineeHidden").val("Y");
// 	//alert($("#NomineeJson_1").val());
//     var NomineeJson=JSON.parse($("#NomineeJson_1").val());
//     if(NomineeJson[0].Res=="OK")
//     {
//         $("#NomineeStatus").val("Y");
//         $("#NomineeYes").prop("checked",true);
      
//         if(NomineeJson[0].Nominee_Mobile_No=="0")
//         {
//             MobilenoJson="";
//         }
//         else
//         {
//             MobilenoJson=NomineeJson[0].Nominee_Mobile_No;
//         }
//         var ProofidJson="";
//         if(NomineeJson[0].Nominee_ID_Prf=="01"){ProofidJson="1";}
//         if(NomineeJson[0].Nominee_ID_Prf=="02"){ProofidJson="2";}
// 		if(NomineeJson[0].Nominee_ID_Prf=="03"){ProofidJson="3";}
// 		if(NomineeJson[0].Nominee_ID_Prf=="04"){ProofidJson="4";}
// 		//alert(NomineeJson[0].Country_code);
//         const nominee = {
//             name: NomineeJson[0].Nominee_Name,
//             sharePercentage: NomineeJson[0].Nominee_share_Percentage,
//             dob: NomineeJson[0].Nominee_Minor_DOB,

//             phoneNo: MobilenoJson,
//             emailId: NomineeJson[0].Nominee_Email_ID,
//             relationship: NomineeJson[0].Nominee_Relationship,
//             nomineeProof: ProofidJson,
//             nomineeProofData: ProofidJson,
//             Proofid:NomineeJson[0].Nominee_ID_Prf_Value,
//             address:
//             {
//                 roadStreet: NomineeJson[0].Nominee_Address_1,
//                 area1: NomineeJson[0].Nominee_Address_2,
//                 area2: NomineeJson[0].Nominee_Address_3,
//                 city: NomineeJson[0].Nominee_Address_4,
//                 pincode: NomineeJson[0].Nominee_Pin_code,
//                 state: NomineeJson[0].State_code,
// 				country: NomineeJson[0].Country_code,
//             }
//         };
//         console.log(nominee);
//         if (editIndex === -1) {
//             nominees.push(nominee);
//             // console.log(nominees);
//         } else {
//             nominees[editIndex] = nominee;
//         }
//         $("#_NomineeJson").val(nominee);
	
//     }
//     else
//     {
//         $("#NomineeStatus").val("N");
//         $("#NomineeNo").prop("Checked",true);
//     }
// }
// if($("#NomineeJson_2").val()!="")
// {
//     var NomineeJson=JSON.parse($("#NomineeJson_2").val());
//     if(NomineeJson[0].Res=="OK")
//     {
//         $("#NomineeYes").prop("checked",true);
//         var MobilenoJson="";
//         if(NomineeJson[0].Nominee_Mobile_No=="0")
//         {
//             MobilenoJson="";
//         }
//         else
//         {
//             MobilenoJson=NomineeJson[0].Nominee_Mobile_No;
//         }
//         var ProofidJson="";
//         if(NomineeJson[0].Nominee_ID_Prf=="01"){ProofidJson="1";}
//         if(NomineeJson[0].Nominee_ID_Prf=="02"){ProofidJson="2";}
// 		if(NomineeJson[0].Nominee_ID_Prf=="03"){ProofidJson="3";}
// 		if(NomineeJson[0].Nominee_ID_Prf=="04"){ProofidJson="4";}
//         const nominee = {
//             name: NomineeJson[0].Nominee_Name,
//             sharePercentage: NomineeJson[0].Nominee_share_Percentage,
//             dob: NomineeJson[0].Nominee_Minor_DOB,

//             phoneNo: MobilenoJson,
//             emailId: NomineeJson[0].Nominee_Email_ID,
//             relationship: NomineeJson[0].Nominee_Relationship,
//             nomineeProof: ProofidJson,
//             nomineeProofData: ProofidJson,
//             Proofid:NomineeJson[0].Nominee_ID_Prf_Value,
//             address:
//             {
//                 roadStreet: NomineeJson[0].Nominee_Address_1,
//                 area1: NomineeJson[0].Nominee_Address_2,
//                 area2: NomineeJson[0].Nominee_Address_3,
//                 city: NomineeJson[0].Nominee_Address_4,
//                 pincode: NomineeJson[0].Nominee_Pin_code,
//                 state: NomineeJson[0].State_code,
// 				country: NomineeJson[0].Country_code,
//             }
//         };

//         if (editIndex === -1) {
//             nominees.push(nominee);
//             console.log(nominees);
//         } else {
//             nominees[editIndex] = nominee;
//         }
//     }
//     else
//     {
//         $("#NomineeNo").prop("Checked",true);
//     }
// }
if($("#NomineeJson_3").val()!="")
{
    var NomineeJson=JSON.parse($("#NomineeJson_3").val());
    if(NomineeJson[0].Res=="OK")
    {
        $("#NomineeYes").prop("checked",true);
        var MobilenoJson="";
        if(NomineeJson[0].Nominee_Mobile_No=="0")
        {
            MobilenoJson="";
        }
        else
        {
            MobilenoJson=NomineeJson[0].Nominee_Mobile_No;
        }
        var ProofidJson="";
        if(NomineeJson[0].Nominee_ID_Prf=="01"){ProofidJson="1";}
        if(NomineeJson[0].Nominee_ID_Prf=="02"){ProofidJson="2";}
		if(NomineeJson[0].Nominee_ID_Prf=="03"){ProofidJson="3";}
		if(NomineeJson[0].Nominee_ID_Prf=="04"){ProofidJson="4";}
        const nominee = {
            name: NomineeJson[0].Nominee_Name,
            sharePercentage: NomineeJson[0].Nominee_share_Percentage,
            dob: NomineeJson[0].Nominee_Minor_DOB,

            phoneNo: MobilenoJson,
            emailId: NomineeJson[0].Nominee_Email_ID,
            relationship: NomineeJson[0].Nominee_Relationship,
            nomineeProof: ProofidJson,
            nomineeProofData: ProofidJson,
            Proofid:NomineeJson[0].Nominee_ID_Prf_Value,
            address:
            {
                roadStreet: NomineeJson[0].Nominee_Address_1,
                area1: NomineeJson[0].Nominee_Address_2,
                area2: NomineeJson[0].Nominee_Address_3,
                city: NomineeJson[0].Nominee_Address_4,
                pincode: NomineeJson[0].Nominee_Pin_code,
                state: NomineeJson[0].State_code,
				country: NomineeJson[0].Country_code,
            }
        };

        if (editIndex === -1) {
            nominees.push(nominee);
            console.log(nominees);             
        } else {
            nominees[editIndex] = nominee;
        }
    }
    else
    {
        $("#NomineeNo").prop("Checked",true);
    }
}
// displayNominees();
// const nomineesJson = JSON.stringify(nominees, null, 2);
// //console.log('Submitted Nominees:', nomineesJson);

// $("#NomineeFulldetails").val(nomineesJson);
// updateAddNomineeButtonload();
// AddressChange ();
});
// window.onload = function () {
//     alert("DFD");
//     updateAddNomineeButton(); // Ensure button state is correct on load
// };
function updateAddNomineeButtonload() {
               
    const addNomineeBtn = document.getElementById('addNomineeBtn');
    const totalShare = calculateTotalShare();
    if (nominees.length >= 3 || totalShare >= 100) {
        addNomineeBtn.style.display = 'none'; // Hide the button if 3 or more nominees or total share is 100% or more
        $("#addNomineeBtn").prop("disabled", true);
        $("#submitBtn").prop("disabled", false);
    } 
    else {
        if($("#NomineeYes").prop("checked")==true)
        {
        addNomineeBtn.style.display = 'block'; // Show the button if less than 3 nominees and total share is less than 100%
        }
        $("#addNomineeBtn").prop("disabled", false);
        $("#submitBtn").prop("disabled", true);
    }
}
function Checkboxshareclick()
{
    var Indexvar="";
    $(".Ac_Nominee_Det").each(function (index) 
    {
        Indexvar=index+1
    });
    $(".Ac_Nominee_Det").each(function (index) 
    {
        if($("#ShareYes").is(":checked")==true)
        {
            if(Indexvar=="1")
            {
                $(this).find("input[id*=Ac_SharepercentageTxt_Id_").val("100");
            }
            if(Indexvar=="2")
            {
                $(this).find("input[id*=Ac_SharepercentageTxt_Id_").val("50");
            }
            if(Indexvar=="3")
            {
                if(index==0)
                {
                    $(this).find("input[id*=Ac_SharepercentageTxt_Id_").val("34");
                }
                $(this).find("input[id*=Ac_SharepercentageTxt_Id_").val("33");
            }
        }
        else
        {
            $(this).find("input[id*=Ac_SharepercentageTxt_Id_").val("");
        }
    });
    
}
function actemplateshow(Tempval)
{    
    const TempHind = Tempval;  
     
    $("#nritemplate_8").css({
        "background-color": "rgb(24, 55, 92)",
        "pointer-events": "none",
        "color":"white"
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
     
    if (pageCounts[Tempval.toString()]) 
    {   
        $(".lmask").show();        
        window.location.href = pageCounts[Tempval.toString()];
    } 
    // const currentPageSelect =$("#CurrentPageCount").val();          
    // accessiblePages = getAccessiblePages(currentPageSelect,TempHind);                           
     
}
// const pageCounts = {
//     '1': 'AccountOpenHolder_1.aspx',
//     '2': 'AccountOpenHolder_2.aspx',
//     '3': 'AccountOpenHolder_3.aspx',
//     '4': 'AccountOpenBank.aspx',
//     '5': 'AccountOpenNominee.aspx',
//     '8': 'AccountOpenHUF.aspx',
//     '9': 'AccountOpenReasonReject.aspx'
// };      
// function getAccessiblePages(currentPageName,TempHind) 
// {             
//     // alert(currentPageName)  
//     const currentPageNumeric = parseInt(currentPageName);
//     // alert(currentPageNumeric)
//     const accessiblePageFilenames = [];
     
//     if (currentPageNumeric == 9) {
//         return {
//             accessible: Object.keys(pageCounts).map(key => pageCounts[key])
//         };
//     }
     
//     for (const pageKey in pageCounts) {
//         const pageKeyNumeric = parseInt(pageKey);
//         if (pageKeyNumeric <= currentPageNumeric) {
//             accessiblePageFilenames.push(pageCounts[pageKey]);
//         }
//     }
//     // alert(accessiblePageFilenames);
//     const userAttemptedPageFilename = pageCounts[TempHind];     
//     if (accessiblePageFilenames.includes(userAttemptedPageFilename)) 
//     {        
//         // if(userAttemptedPageFilename==userAttemptedPageFilename)        
//         // {
//         //     alert(`You are currently allowed to access pages this page only`);
//         //     return false;    
//         // }
//         $(".lmask").show();
//         window.location.href=userAttemptedPageFilename;
//     } 
//     else 
//     {
//         // alert(`Access Denied! You are currently allowed to access pages up to: ${currentMaxAllowedPageKey}.`);
//         // console.log(`Access Denied: ${userAttemptedPageFilename} is not in accessible pages.`);
//         // console.log("Accessible pages:", accessibleFilenames);
//     }     
// }
function NomineeStatusChange()
{
    if($("#_NomineeHidden").val()=="Y" && $("#NomineeNo").is(":checked")==true)
    {
        if ($("#_NomineeJson").val() != "") {
            $("#MaskData_Container").show();
        }
        else {
            $(".button-15").prop("disabled", false);
            $(".button-41").prop("disabled", true);
            $("#saveBtn,#closeFormBtn").prop("disabled", true);
            $("#NomineeNo").prop("checked", true);
            document.getElementById('nomineeForm').style.display = 'none';
            $("#dynamicContainer").html("");
            nominees.splice(0, 3);
            //console.log(nominees);
        }
        return false;
    }

       
    if($("#NomineeYes").prop("checked") ==true)
    {
        if($("#NomineeStatus").val()!="Y")
        {
            $("#addNomineeBtn").click();
            $("#_NomineeHidden").val("Y");
            $("#submitBtn").prop("disabled",true);
            // $("#addNomineeBtn").prop("disabled",false);
            $("#saveBtn,#closeFormBtn").prop("disabled",false);
        }
        // $("#addNomineeBtn").prop("disabled",true);
    }
    else if($("#NomineeNo").prop("checked") ==true)
    {
        $("#_NomineeHidden").val("N");
        $("#submitBtn").prop("disabled",false);
        $("#addNomineeBtn").prop("disabled",true);
        $("#saveBtn,#closeFormBtn").prop("disabled",true);
    }
}
function NextbtnValidate()
{
	
    if($.trim($("#sharePercentage").val()) == "")
    {
        DigiAlert("Please, Enter Nominee sharePercentage","sharePercentage"); 
        return false;
    }
    else if($("#NomineeDobTxt").val() == "")
    {
        DigiAlert("Please, Enter Nominee DOB","NomineeDobTxt");
        return false;
    }
    // else if(CompareTwoDate("NomineeDobTxt","NomineeDobTxt") == false)
	// {
	// 	return false;
    // }
   
    else if($.trim($("#NomineeNameTxt").val()) == "")
    {
        DigiAlert("Please, Enter Nominee Name","NomineeNameTxt"); 
        return false;
    }
	else if ($.trim($("#MobileNoTxt").val()) == "")
	{
		DigiAlert("Please, Enter Nominee Mobile Number","MobileNoTxt");       
        return false;
	}
    else if($("#CountryDdl").val()== "101" && ($.trim($("#MobileNoTxt").val()) != "" && ($("#MobileNoTxt").val().length < 10 || ($("#MobileNoTxt").val().substr(0,1)!=6 && $("#MobileNoTxt").val().substr(0,1)!=7 && $("#MobileNoTxt").val().substr(0,1)!=8 && $("#MobileNoTxt").val().substr(0,1)!=9))))
    {
        DigiAlert("Please, Enter Nominee valid Mobile Number","MobileNoTxt");       
        return false;
    }
    else if($("#CountryDdl").val()== "101" && ($.trim($("#MobileNoTxt").val()) != "" && $("#MobileNoTxt").val().length == 10 && ($("#MobileNoTxt").val() == "9999999999" || $("#MobileNoTxt").val() == "8888888888" || $("#MobileNoTxt").val() == "7777777777" || $("#MobileNoTxt").val() == "6666666666")))
    {
        DigiAlert("Please, Enter Nominee valid Mobile Number","MobileNoTxt");
        return false;
    }
	else if ($.trim($("#EmailidTxt").val()) == "")
	{
		DigiAlert("Please, Enter Nominee Email-ID!","EmailidTxt");       
        return false;
	}
    else if($.trim($("#EmailidTxt").val()) != "" && email($("#EmailidTxt").val()) == false)
    {
        DigiAlert("You have entered an invalid Email-ID!","EmailidTxt");
        return false;
    }
    else if($("#NomineeRelationshipDdl").val() == "0")
    {
        DigiAlert("Please, Enter Nominee Relationship","NomineeRelationshipDdl");
        return false;
    }

    if(DateDoCheckStatus==false)
    {
        if($.trim($("#GuardianNameTxt").val()) == "") {
            DigiAlert("Please, Enter Guardian Name","GuardianNameTxt"); 
            return false;
        } else if($.trim($("#GuardianAddress1Txt").val()) == "") {
            DigiAlert("Please, Enter Building name/ Appt name/ Block/ Door No details in Address line 1","GuardianAddress1Txt");
            return false;
        } else if($.trim($("#GuardianAddress1Txt").val()).length < 3) {
            DigiAlert("Please, Enter Valid Building name/ Appt name/ Block/ Door No details in Address line 1","GuardianAddress1Txt");
            return false;
        } else if($("#GuardianAddress2Txt").val() != "" && $.trim($("#GuardianAddress2Txt").val()).length < 3) { 
            DigiAlert("Please, Enter Valid Road/ Street name/ Lane details in Address line 2","GuardianAddress2Txt");
            return false;
        } else if($("#GuardianAddress3Txt").val() != "" && $.trim($("#GuardianAddress3Txt").val()).length < 3) {
            DigiAlert("Please, Enter Valid Area/ Locality/ Taluka name details in Address line 3","GuardianAddress3Txt");
            return false;
        } else if($.trim($("#GuardianAddress5Txt").val()) == "") {
            DigiAlert("Please, Enter Your Nominee Pincode","GuardianAddress5Txt");
            return false;
        }
    }
    else
    {
        if($.trim($("#Address1Txt").val()) == "")
        {
            DigiAlert("Please, Enter Building name/ Appt name/ Block/ Door No details in Address line 1","Address1Txt");
            return false;
        }
        else if($.trim($("#Address1Txt").val()).length < 3)
        {
            DigiAlert("Please, Enter Valid Building name/ Appt name/ Block/ Door No details in Address line 1","Address1Txt");
            return false;
        }
        else if($("#Address2Txt").val() != "" &&  $.trim($("#Address2Txt").val()).length < 3)
        {        
            DigiAlert("Please, Enter Valid Road/ Street name/ Lane details in Address line 2","Address2Txt");
            return false;
        }
        else if($("#Address3Txt").val()!= "" &&  $.trim($("#Address3Txt").val()).length < 3)
        {
            DigiAlert("Please, Enter Valid Area/ Locality/ Taluka name details in Address line 3","Address3Txt");
            return false;
        }
        else if($.trim($("#CityTxt").val()) == "")
        {
            DigiAlert("Please, Enter Your Nominee City","CityTxt");
            return false;
        }
        else if($("#CityTxt").val() == false || $.trim($("#CityTxt").val()).length < 3)
        {
            DigiAlert("Please, Enter valid Nominee City","CityTxt");
            return false;
        }
        else if($("#CountryDdl").val()== "0")
        {
            DigiAlert("Please, Select Your Country","countyDdl");
            return false;
        }
        else if($.trim($("#Address5Txt").val()) == "")
        {
            DigiAlert("Please, Enter Your Nominee Pincode","Address5Txt");
            return false;
        }
        else if($("#CountryDdl").val()== "101" && (Number($("#Address5Txt").val()) == false || $("#Address5Txt").val().length < 6))
        {
            DigiAlert("Please, Enter Your valid Nominee Pincode","Address5Txt");
            return false;
        }  
        else if($("#CountryDdl").val()== "101" && $("#StateDdl").val()== "0")
        {
            DigiAlert("Please, Select Your State","StateDdl");
            return false;
        }
        else if($("#NomineeAddrProofDdl").val() == "0")
        {
        
            DigiAlert("Please Select Nominee Address Proof","NomineeAddrProofDdl");
            return false;
        }    
        else if($("#NomineeAddrProofDdl").val() == "1" && $("#NomineeAddressPrfTxt").val() == "")
        {
        
            DigiAlert("Please, Enter Nominee  PAN No","NomineeAddressPrfTxt");
            return false;
        }
        else if($("#NomineeAddrProofDdl").val() == "1" && $("#NomineeAddressPrfTxt").val() != "" && $.trim($("#NomineeAddressPrfTxt").val()).substr(3,1).toUpperCase()!= "P" && ($("#NomineeAddressPrfTxt").val().length<10 || $("#NomineeAddressPrfTxt").val().length>10))
        {
            DigiAlert("Please, Enter valid Nominee  PAN No","NomineeAddressPrfTxt");
            return false;
        }
        else if($("#NomineeAddrProofDdl").val() == "1" &&  Pan($("#NomineeAddressPrfTxt").val()) == false )
        {
            DigiAlert("Please, Enter Your Valid PAN No","NomineeAddressPrfTxt");
            return false;
        }
        else if($("#NomineeAddrProofDdl").val() == "2" && $("#NomineeAddressPrfTxt").val() == "")
        {
            DigiAlert("Please, Enter Nominee Aadhaar Number","NomineeAddressPrfTxt");
            return false;
        }
        else if($("#NomineeAddrProofDdl").val() == "2" && $("#NomineeAddressPrfTxt").val() != "" && ($("#NomineeAddressPrfTxt").val().length<12 || $("#NomineeAddressPrfTxt").val().length>12) )
        {
            DigiAlert("Please, Enter valid Nominee Aadhaar Number","NomineeAddressPrfTxt");
            return false;
        }
        else if ($("#NomineeAddrProofDdl").val() == "2" && $("#NomineeAddressPrfTxt").val() != "" && $("#NomineeAddressPrfTxt").val().verhoeffCheck() == false)
        {
            DigiAlert("Please, Enter valid Nominee Aadhaar Number", "NomineeAddressPrfTxt");
            return false;
        }
        else if($("#NomineeAddrProofDdl").val() == "3" && $("#NomineeAddressPrfTxt").val() == "")
        {
            DigiAlert("Please, Enter Nominee Passport Number","NomineeAddressPrfTxt");
            return false;
        }
        else if($("#NomineeAddrProofDdl").val() == "3" && $("#NomineeAddressPrfTxt").val() != "" && ($("#NomineeAddressPrfTxt").val().length < 8 || parseInt($("#NomineeAddressPrfTxt").val(),8) <= 0))
        {
            DigiAlert("Please, Enter valid Nominee Passport Number","NomineeAddressPrfTxt");
            return false;
        }
        else if($("#NomineeAddrProofDdl").val() == "4" && $("#NomineeAddressPrfTxt").val() == "")
        {
            DigiAlert("Please, Enter Nominee-1 Driving Licence Number","NomineeAddressPrfTxt");
            return false;
        }
        else if($("#NomineeAddrProofDdl").val() == "4" && $("#NomineeAddressPrfTxt").val() != "" && ($("#NomineeAddressPrfTxt").val().length < 15 || parseInt($("#NomineeAddressPrfTxt").val(),15) <= 0))
        {
            DigiAlert("Please, Enter valid Nominee Driving Licence Number","NomineeAddressPrfTxt");
            return false;
        }
        else if($("#NomineeAddrProofDdl").val() == "5" && $("#NomineeAddressPrfTxt").val() == "")
        {
            DigiAlert("Please, Enter Nominee Voter Id Number","NomineeAddressPrfTxt");
            return false;
        }
        else if($("#NomineeAddrProofDdl").val() == "5" && $("#NomineeAddressPrfTxt").val() != "" && ($("#NomineeAddressPrfTxt").val().length < 10 || parseInt($("#NomineeAddressPrfTxt").val(),10) <= 0))
        {
            InstaAlert("Please, Enter valid Nominee Voter Id Number","NomineeAddressPrfTxt");
            return false;
        }

    }
             
    NomineeGostatus="NOTOK";
    $(".lmask").show();
    var DOBUrl="PDFbase64.aspx";
    var _PostData = "Status=8&PAN_Aadhaar="+$("#NomineeAddressPrfTxt").val()+"&Addressproofid="+$("#NomineeAddrProofDdl").val()+"&Email="+$("#EmailidTxt").val()+"&Mobile="+$("#MobileNoTxt").val()+"&Nominee_Refno="+$("#_NomineeHidden_Ref").val()+"&Nominee_Ind="+$("#NomineeInd").val()+"";
    //alert(_PostData)
    Init_Ajax("POST",DOBUrl,_PostData,DOBSuccessStatus,DOBFailureStatus);	
    function DOBSuccessStatus(data)
    {
        $(".lmask").hide();
        var Nomineesplit=data.split("~~~~");
        if(Nomineesplit[0].toUpperCase()=="NOTOK")
        {
            DigiAlert(Nomineesplit[1],"NomineeAddressPrfTxt");
            return false;
        }
        else
        {
            saveNominee();
        }
    }	
    function DOBFailureStatus(xhr, textStatus, error)
    {
        $(".lmask").hide();
        DigiAlert("Failure","NomineeAddressPrfTxt");
        return false;
    }
    
    // if(NomineeGostatus=="OK")
    // {
    //     saveNominee();
    // }
}


function PincodeCheck(Id)
{
	if($("#"+Id).val() != "" && Number($("#"+Id).val()) == false)
	{
		DigiAlert("Please Enter Valid Pincode1");
		$("#"+Id).val("");
		$("#"+Id).focus();
		return false;
	}
	else if($("#"+Id).val() != "" && Number($("#"+Id).val()) == true)
	{
		var PincodeUrl="PincodeCheck.ashx";
        var _PostData = "Pincode="+$("#"+Id).val();
		Init_Ajax("POST",PincodeUrl,_PostData,PincodeSuccessStatus,PincodeFailureStatus);	
		function PincodeSuccessStatus(data)
		{
			var PincodeData = $.parseJSON(data);
			if(PincodeData.Status != "Valid")
			{
				DigiAlert(PincodeData.Status);
				$("#"+Id).val("");
				$("#"+Id).focus();
				return false;
			}
		}	
		function PincodeFailureStatus(xhr, textStatus, error)
		{
			//$("#"+RContainer).html(xhr.statusText+"<br/>"+textStatus);
			//alert(xhr.statusText); alert(textStatus); alert(error);
		}
	}
}

function DoDOBCheck1()
{
    var $birthday = $('#NomineeDobTxt').val();
    //alert(calculateAge($birthday))
    if($('#NomineeDobTxt').val() != "" && parseInt(calculateAge($birthday)) <= 18)
    {
        DigiAlert("Please Enter Valid Nominee One DOB"); DoDOBCheck1()
        $('#NomineeDobTxt').val("");
        return false
    }
}

var calculateAge = function(birthday)
{
	var dob=birthday;//"08/07/1988";
	var year=dob.substr(6,4);
	var today=new Date();
	var age=today.getFullYear()-year;
	return age;
}

function DoShare()
{
    if($("#ShareofEachNomineeChk").prop("checked") == true)
    {
        $("#NomineeSPTxt").val("");
        $("#NomineeSPTxt").attr("disabled",true);
        $("#NomineeSPTxt").attr("style","background-color:#EAEAEA;")
        $("#NomineeSPTxt").attr("placeholder","");
        if($("#NoofNomineeDdl").val() == "1")
        {
            $("#NomineeSPTxt").val("100");
        }
        else if($("#NoofNomineeDdl").val() == "2")
        {
            $("#NomineeSPTxt").val("50");
        }
        else if($("#NoofNomineeDdl").val() == "3")
        {
            $("#NomineeSPTxt").val("34");
        }
    }
    else if($("#ShareofEachNomineeChk").prop("checked") == false)
    {
        $("#NomineeSPTxt").attr("disabled",false);
        $("#NomineeSPTxt").attr("style","background-color:#FFFFFF;")
        $("#NomineeSPTxt").attr("placeholder","Enter Share Percentage");
        $("#NomineeSPTxt").val("");
    }
}

function AddressChange ()
{
    $("#NomineeAddressPrfTxt").focus();
    $("#NomineeAddressPrfTxt").val("");
    $("#NomineeAddressPrfTxt").removeAttr("onblur");
    AadhaarStatus = true;
    if($("#NomineeAddrProofDdl").val() == "1")
    {
        $("#NomineeAddressPrfTxt").attr("class","txtcls PannoJs");
        $("#NomineeAddressPrfTxt").attr("maxlength","10");
        $("#NomineeAddressPrfTxt").attr("placeholder","Enter PAN No");
        
    }
    else if($("#NomineeAddrProofDdl").val() == "2")
    {
        $("#AadhaarMsgDiv").show();
        $("#NomineeAddressPrfTxt").attr("class","txtcls AadhaaridJs");
        $("#NomineeAddressPrfTxt").attr("maxlength","12");
        $("#NomineeAddressPrfTxt").attr("placeholder","Enter Aadhaar No");
        $("#NomineeAddressPrfTxt").attr("onblur","AadhaarCheck()");
    }
    else
    {        
        $("#NomineeAddrPrflbl").hide();
        $("#NomineeAddrPrfTxtDiv").hide();
    }

    
}

function DoAddressPrfChangeDummy()
{
    $("#NomineeAddrPrflbl").show();
    $("#NomineeAddrPrfTxtDiv").show();
    $("#AadhaarMsgDiv").hide();
    $("#NomineeAddressPrfTxt").removeAttr("onblur");
    AadhaarStatus = true;
    if($("#NomineeAddrProofDdl").val() == "1")
    {
        $("#NomineeAddressPrfTxt").attr("class","input-text border-bottom PannoJs");
        $("#NomineeAddressPrfTxt").attr("placeholder","Enter PAN No");
    }
    else if($("#NomineeAddrProofDdl").val() == "2")
    {
        $("#AadhaarMsgDiv").show();
        $("#NomineeAddressPrfTxt").attr("class","input-text border-bottom AadhaaridJs");
        $("#NomineeAddressPrfTxt").attr("maxlength","12");
        $("#NomineeAddressPrfTxt").attr("placeholder","Enter Aadhaar No");
        $("#NomineeAddressPrfTxt").attr("onblur","AadhaarCheck()");
    }
    else if($("#NomineeAddrProofDdl").val() == "3")
    {
        $("#NomineeAddressPrfTxt").attr("class","input-text border-bottom AddrPrfJs");
        $("#NomineeAddressPrfTxt").attr("maxlength","10");
        $("#NomineeAddressPrfTxt").attr("placeholder","Enter Passport No");
    }
    else if($("#NomineeAddrProofDdl").val() == "4")
    {
        $("#NomineeAddressPrfTxt").attr("class","input-text border-bottom AddrPrfJs");
        $("#NomineeAddressPrfTxt").attr("maxlength","16");
        $("#NomineeAddressPrfTxt").attr("placeholder","Enter Driving Licence No");
    }
    else if($("#NomineeAddrProofDdl").val() == "5")
    {
        $("#NomineeAddressPrfTxt").attr("class","input-text border-bottom AddrPrfJs");
        $("#NomineeAddressPrfTxt").attr("maxlength","10");
        $("#NomineeAddressPrfTxt").attr("placeholder","Enter Voter Id No");
    }
    else
    {        
        $("#NomineeAddrPrflbl").hide();
        $("#NomineeAddrPrfTxtDiv").hide();
    }
}

function AadhaarCheck()
{
    $("#AadhaarMsg").html("");
    if($("#NomineeAddressPrfTxt").val() != "" && ($("#NomineeAddressPrfTxt").val().length < 12 || parseInt($("#NomineeAddressPrfTxt").val(),12) <= 0))
    {
        AadhaarStatus = false;
        DigiAlert("Invalid Aadhaar Number");
        return false;
        //$("#AadhaarMsg").html("Invalid Aadhaar Number");
    }
    else if($("#NomineeAddressPrfTxt").val() != "" && $("#NomineeAddressPrfTxt").val().verhoeffCheck() == false)
    {
        AadhaarStatus = false;
        DigiAlert("Invalid Aadhaar Number");
        return false;
        //$("#AadhaarMsg").html("Invalid Aadhaar Number");
    }
    else if($("#NomineeAddressPrfTxt").val() != "" && $("#NomineeAddressPrfTxt").val().verhoeffCheck() == true)
    {
        AadhaarStatus = true;
        //$("#AadhaarMsg").html("<font color='green'>Aadhaar Number Verified</font>");
    }
}

function SameAsFstHldrAddress()
{          
   if($("#SameasFirstHldrAddrChk").prop("checked") == true)
    {
        if($.trim($("#_FAddrHidden").val()) != "")
        {
            var SpltHldrAddr = $.trim($("#_FAddrHidden").val()).split('@'); 
            var SpltFstAddr = $.trim(SpltHldrAddr[0]).split('|');        
            $("#Address1Txt").val(SpltFstAddr[0]);
            $("#Address2Txt").val(SpltFstAddr[1]);
            $("#Address3Txt").val(SpltFstAddr[2]);
            $("#CityTxt").val(SpltFstAddr[3]);
            $("#Address5Txt").val(SpltFstAddr[4]); 
            $("#StateDdl").val(SpltFstAddr[5]);           
        }
    }
    else if($("#SameasFirstHldrAddrChk").prop("checked") == false)
    {
        $("#Address1Txt").val("");
        $("#Address2Txt").val("");
        $("#Address3Txt").val("");
        $("#CityTxt").val("");
        $("#Address5Txt").val("");
        $("#StateDdl").val("0");
    }
}

function NoofNomineeChange()
{
    $("#ShareofEachNomineeChk").prop("checked",false);
    if($("#NoofNomineeDdl").val() != "0" && $("#_NNomineeHidden").val() != "" && $("#_NNomineeHidden").val() != "1")
    {
        if(parseInt($("#NoofNomineeDdl").val()) < parseInt($("#_NNomineeHidden").val()))
        {
            $("#MaskData_Container").show();
            //$("#NoofNomineeDdl").val($("#_NNomineeHidden").val());
            return false;
        }
        else
        {
            $("#ShareofEachNomineeChk").attr("checked",false);
            $("#ShareofEachNomineeChk").prop("disabled",false);
            $("#NomineeSPTxt").val("");
            $("#NomineeSPTxt").attr("disabled",false);
            $("#NomineeSPTxt").attr("style","#FFFFFF");
            $("#NomineeSPTxt").val("");
        }
    }
    else
    {
        if($("#NoofNomineeDdl").val() == "1")
        {
            $("#ShareofEachNomineeChk").attr("checked",false);
            $("#ShareofEachNomineeChk").prop("disabled",true);
            $("#NomineeSPTxt").val("");
            $("#NomineeSPTxt").attr("disabled",true);
            $("#NomineeSPTxt").attr("style","#EAEAEA");
            $("#NomineeSPTxt").val("100");
        }
        else
        {
            $("#ShareofEachNomineeChk").attr("checked",false);
            $("#ShareofEachNomineeChk").prop("disabled",false);
            $("#NomineeSPTxt").val("");
            $("#NomineeSPTxt").attr("disabled",false);
            $("#NomineeSPTxt").attr("style","#FFFFFF");
            $("#NomineeSPTxt").val("");
            //DoShare();
        }
    }
}

function DoYes()
{
    $("#MaskData_Container").hide();
    $(".button-15").prop("disabled",false);
    $(".button-41").prop("disabled",true);
    $("#saveBtn,#closeFormBtn").prop("disabled",true);
    $("#NomineeNo").prop("checked",true);
    document.getElementById('nomineeForm').style.display = 'none';
    $("#dynamicContainer").html("");
    nominees.splice(0, 3);
    $("#NomineeFulldetails").val("");
}

function DoNo()
{
    $("#NomineeYes").prop("checked",true);
    $(".button-15").prop("disabled",false);
    $(".button-41").prop("disabled",false);
    $("#saveBtn,#closeFormBtn").prop("disabled",false);
    $("#MaskData_Container").hide();
}

function ShareofEachBlur()
{
    if($("#ShareofEachNomineeChk").prop("checked") == false && $("#NoofNomineeDdl").val() == "2" && $("#_N2ShareHidden").val() != "" && $("#_N2ShareHidden").val() != "0")
    {
        if((parseInt($("#_N2ShareHidden").val())+parseInt($("#NomineeSPTxt").val())) != 100)
        {
            DigiAlert("Please, Enter Valid Share Percentage");
            $("#NomineeSPTxt").val("");
            return false;
        }
    }
    else if($("#ShareofEachNomineeChk").prop("checked") == false && $("#NoofNomineeDdl").val() == "3" && $("#_N2ShareHidden").val() != "" && $("#_N2ShareHidden").val() != "0" && $("#_N3ShareHidden").val() != "" && $("#_N3ShareHidden").val() != "0")
    {
        if((parseInt($("#_N2ShareHidden").val())+parseInt($("#_N3ShareHidden").val())+parseInt($("#NomineeSPTxt").val())) != 100)
        {
            DigiAlert("Please, Enter Valid Share Percentage");
            $("#NomineeSPTxt").val("");
            return false;
        }
    }
}
// function Checkboxshareclick()
// {
//     var Indexvar="";
//     $(".Ac_Nominee_Det").each(function (index) 
//     {
//         Indexvar=index+1
//     });
//     $(".Ac_Nominee_Det").each(function (index) 
//     {
//         if($("#ShareYes").is(":checked")==true)
//         {
//             if(Indexvar=="1")
//             {
//                 $(this).find("input[id*=Ac_SharepercentageTxt_Id_").val("100");
//             }
//             if(Indexvar=="2")
//             {
//                 $(this).find("input[id*=Ac_SharepercentageTxt_Id_").val("50");
//             }
//             if(Indexvar=="3")
//             {
//                 if(index==0)
//                 {
//                     $(this).find("input[id*=Ac_SharepercentageTxt_Id_").val("34");
//                 }
//                 $(this).find("input[id*=Ac_SharepercentageTxt_Id_").val("33");
//             }
//         }
//         else
//         {
//             $(this).find("input[id*=Ac_SharepercentageTxt_Id_").val("");
//         }
//     });
    
// }
//Dob Check
var DateDoCheckStatus=true;
function DoDOBCheck()
{
    DateDoCheckStatus=true;
    $(".Guardian").hide();
	if($("#NomineeDobTxt").val() != "" && CompareTwoDate("NomineeDobTxt","NomineeDobTxt") == false)
	{
		DigiAlert("Please Enter Valid DOB");
		$("#NomineeDobTxt").val("");
		return false;
	}
	else  //if($("#NomineeDobTxt").val() != "" && CompareTwoDate("NomineeDobTxt","NomineeDobTxt") == true)
	{
		var DOBUrl="DobCheck.ashx";
        var _PostData = "DOB="+$("#NomineeDobTxt").val().split('/')[2]+$("#NomineeDobTxt").val().split('/')[1]+$("#NomineeDobTxt").val().split('/')[0];
		Init_Ajax("POST",DOBUrl,_PostData,DOBSuccessStatus,DOBFailureStatus);	
		function DOBSuccessStatus(data)
		{
			var DOBData = $.parseJSON(data);
            //alert(parseInt(DOBData.Status))
			if(parseInt(DOBData.Status) <= 0)
			{
				// DigiAlert("Minor Nominee cannot be registered as a nominee in this medium. Please submit the physical nomination form in our Branch after opening the account","NomineeDobTxt");
                // $("#NomineeDobTxt").val("");
                $(".Guardian").show();
                DateDoCheckStatus=false;
				return false;
			}
             
		}	
		function DOBFailureStatus(xhr, textStatus, error)
		{
			//$("#"+RContainer).html(xhr.statusText+"<br/>"+textStatus);
			//alert(xhr.statusText); alert(textStatus); alert(error);
		}
	}
}

function StateCode_Verification()
{
    if($("#Address5Txt").val() == "")
    {
        DigiAlert("Please Enter Pincode");
        $("#StateDdl").val("0");
        return false;
    }
    else if($("#StateDdl").val() != "0" && $("#Address5Txt").val() != "" && $("#Address5Txt").val().length == 6)
    {
        var PincodeUrl="CustidPincodecheck.ashx?Pincode="+$("#Address5Txt").val()+"&State="+$.trim($("#StateDdl option:selected").text());
        //alert(PincodeUrl)
        Init_Ajax("GET",PincodeUrl,"",PincodeSuccessStatus,PincodeFailureStatus);		
        function PincodeSuccessStatus(data)
        {			
            var PincodeData = $.parseJSON(data);
            //alert(PincodeData.Status.toUpperCase());
            if(PincodeData.Status.toUpperCase() == "YES")
            {
                //$("#AddrProofDdl").attr("disabled",false);
            }
            else if(PincodeData.Status.toUpperCase() == "STATE")
            {
                DigiAlert("Pincode and State Mismatch");
                $("#StateDdl").val("0");
            }
            else if(PincodeData.Status.toUpperCase() == "NO")
            {
                DigiAlert("Invalid Pincode");
                $("#StateDdl").val("0");
            }
            //else 						
        }	
        function PincodeFailureStatus(xhr, textStatus, error)
        {
            //$("#"+RContainer).html(xhr.statusText+"<br/>"+textStatus);
            //alert(xhr.statusText); alert(textStatus); alert(error);
        }
    }		
}
// let isAlertVisible = false; 
// var FocusId="";
// function DigiAlert(mess,Idname) {     
//     FocusId=Idname;
   
//     var alertBox = document.getElementById("bubbleAlert");
//     $("#"+FocusId).focus().css({"border":"1px solid red"}); 
//      $('#Message-pop-up').html(mess);
//     if (isAlertVisible) return;  

//     isAlertVisible = true;  

   
//     alertBox.style.display = "block"; 
//     //alertBox.style.opacity = "1"; 
//     //alertBox.style.right = "20px"; 
//     // alertBox.style.top = "40%"; 
    
//     setTimeout(function() {
//         closeAlert();
//     }, 6000); 
    
// }

// function closeAlert() {
//     var alertBox = document.getElementById("bubbleAlert");
       
//     //alertBox.style.opacity = "0"; 
//     //alertBox.style.right = "-300px";  
//     alertBox.style.display = "none"; 
//         $("#"+FocusId).focus().css({"border":"1px solid gainsboro"});
//         isAlertVisible = false;
//     // setTimeout(function() { 
//     //     alertBox.style.display = "none"; 
//     //     $("#"+FocusId).focus().css({"border":"1px solid gainsboro"});
//     //     isAlertVisible = false;  
//     // }, 500); 
// }
function DigilockerCltpincode()
{
    if($("#Address5Txt").val() == "")
    {
        DigiAlert("Please Enter Pincode");
        $("#StateDdl").val("0");
        return false;
    }
    else if($("#Address5Txt").val() != "" && $("#Address5Txt").val().length == 6)
    {
       
        var Path="Status=5&Cltpincode="+$("#Address5Txt").val()+"&Cltpinstate=";
        InitSmartAjax("POST","PDFbase64.aspx",Path,"application/x-www-form-urlencoded","text",success,failure)
        function success(datastate,status)
        {
            if(datastate!="NOTOK")
            {
                $("#StateDdl").val(datastate);
            }
            else
            {
                DigiAlert("Invalid Pincode");
                $("#StateDdl").val("0");
                return false;
            }
        }
        function failure(datastate,status)
        {
            DigiAlert("failure");
            return false;
        } 
    }
    else
    {
        DigiAlert("Please Enter Valid Pincode2");
        return false;
    }
}


function AcToggleClick() {
    $(".Acmobilehide").toggle();
}


function CountryChangeLoade()
{
    if($("#CountryDdl").val()=="91")
    {		 
        $("#Address5Txt").attr("maxlength","6");
        $("#Address5Txt").attr("class","txtcls PincodeJs");
        $("#Address5Txt").attr("onblur","PincodeCheck('Address5Txt'),DigilockerCltpincode('Address5Txt')");         
        $("#MobileNoTxt").attr("class","txtcls NumberJs");
        $("#MobileNoTxt").attr("maxlength","10");
        $(".StateDiv").show();
		$("#NomineeAddrProofDdl option[value='3']").remove();
    }
    else
    {         
        $("#Address5Txt").attr("maxlength","10");
        $("#Address5Txt").attr("class","txtcls AddressJs");
        $("#Address5Txt").removeAttr("onblur");
        $("#MobileNoTxt").attr("maxlength","12");
        $("#MobileNoTxt").attr("class","txtcls AddressJs");
        $(".StateDiv").hide();
		$("#NomineeAddrProofDdl option[value='3']").remove();
		$('#NomineeAddrProofDdl').append($('<option>', { 
		value: '3',
		text : 'VALID PASSPORT'
		}));
    }
}
function CountryChangeLoadeJson()
{
    if($("#CountryDdl").val()=="101")
    {
		//alert($("#ConutryDdl").val());
        $("#Address5Txt").attr("maxlength","6");
        $("#Address5Txt").attr("class","txtcls PincodeJs");
        $("#Address5Txt").attr("onblur","PincodeCheck('Address5Txt'),DigilockerCltpincode('Address5Txt')");         
        $("#MobileNoTxt").attr("class","txtcls NumberJs");
        $("#MobileNoTxt").attr("maxlength","10");
        $(".StateDiv").show();
		$("#NomineeAddrProofDdl option[value='3']").remove();
    }
    else
    {
        $("#Address5Txt").attr("maxlength","10");
        $("#Address5Txt").attr("class","txtcls AddressJs");
        $("#Address5Txt").removeAttr("onblur");
        $("#MobileNoTxt").attr("maxlength","12");
        $("#MobileNoTxt").attr("class","txtcls AddressJs");
        $(".StateDiv").hide();
		$("#NomineeAddrProofDdl option[value='3']").remove();
		$('#NomineeAddrProofDdl').append($('<option>', { 
		value: '3',
		text : 'VALID PASSPORT'
		}));
    }
}

 