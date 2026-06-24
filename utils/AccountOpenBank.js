var startTimeout = "";
var nexthit = "5000";
$(document).ready(function(){
    $("#Ac_VerifyBtn_Id").show();
    // if($("#BankVerifyStatus_Hidden").val()=="Y")
    // {
    //     $("#Ac_ContinueBtn_Id").hide();
    //     $("#Ac_VerifyBtn_Id").show();
    //     $("#Ac_APIVerifyBtn_Id").hide();
    //     // $("#Ac_IFSCTxt_Id").prop("disabled",true);
    //     // $("#Ac_AccnoTxt_Id").prop("disabled",true);
    //     // $("#Ac_BanknameDDL").prop("disabled",true);
    //     // $(".blurcls").css("background-color","lightgray");
    //     // $(".Checkblur").css("pointer-events","none");
    // }
    // else
    // {
    //     $("#Ac_ContinueBtn_Id").hide();
    //     $("#Ac_VerifyBtn_Id").hide();
    //     $("#Ac_APIVerifyBtn_Id").show();
    //     $("#Ac_IFSCTxt_Id").prop("disabled",false);
    //     $("#Ac_AccnoTxt_Id").prop("disabled",false);
    //     $("#Ac_BanknameDDL").prop("disabled",false);
    //     $(".blurcls").css("background-color","white");
    //     $(".Checkblur").css("pointer-events","unset");
    // }
   
    // $("#PaymentStatusBtn").click(function()
    // {
    //     GetStatusAjax();
    // })
    $("#actemplate_6").css({
        "background-color": "#18375c",
        "pointer-events":"none",
        "color":" white",
        "font-weight": "bold;"
    });        
    $("#actemplate_6").css("pointer-events","none"); 
    var output="";
    output+="<div class='ReversedivNote'>";
    output += "<img src='Images/Notifyicon.png' class='ReversedivNoteimg'> We will debit <font color='red'>₹1</font> from your bank account, which will be refunded after verification within 48 hours";
    output += "</div>";
    output += "<iframe id='Iqrfram' src="+$("#QrCodeUrlHid").val()+"></iframe>";

    $("#QrCodeDiv").html(output);
    
    var id = '#Iqrfram';
    var maskHeight = "100%";
    var maskWidth = "100%" ;
    $(id).css({ 'width': maskWidth, 'height': maskHeight , 'border': 'none','background-color':'white' });
    
    //var expirytime = 10 * 60 * 1000;
    //startTimeout = setInterval(ajaxCall, nexthit);
    //setTimeout(function () { clearInterval(startTimeout)}, expirytime);
    // actemplateshow("6");

    $('#Ac_IFSCTxt_Id').on('input blur', function() 
    { 
        if($("#Ac_IFSCTxt_Id").val()=="")
        {
            showError("Ac_IFSCTxt_Id", "IFSCError","Please,Enter IFSC Code..!");
            return false;
        }
        else
        {
            hideError("Ac_IFSCTxt_Id", "IFSCError");
            return true;
        }
    });
    $('#Ac_AccnoTxt_Id').on('input blur', function() 
    { 
        if($("#Ac_AccnoTxt_Id").val()=="")
        {
            showError("Ac_AccnoTxt_Id", "AcnoError","Please,Enter Account Number..!");
            return false;
        }
        else
        {
            hideError("Ac_AccnoTxt_Id", "AcnoError");
            return true;
        }
    });
    $('#Ac_BanknameDDL').on('input blur', function() 
    { 
        if($("#Ac_BanknameDDL").val()=="0")
        {
            showError("Ac_BanknameDDL", "AcBankError","Please,Select Bank Name..!");
            return false;
        }
        else
        {
            hideError("Ac_BanknameDDL", "AcBankError");
            return true;
        }
    });
    $('#Ac_MicrcodeTxt_Id').on('input blur', function() 
    { 
        if($("#Ac_MicrcodeTxt_Id").val()=="")
        {
            showError("Ac_MicrcodeTxt_Id", "MicrError","Please,Enter Micr Code..!");
            return false;
        }
        else
        {
            hideError("Ac_MicrcodeTxt_Id", "MicrError");
            return true;
        }
    });
    $('#Ac_Address1Txt_Id').on('input blur', function() 
    { 
        if($("#Ac_Address1Txt_Id").val()=="")
        {
            showError("Ac_Address1Txt_Id", "AddressError-1","Please,Enter Address Line-1..!");
            return false;
        }
        else
        {
            hideError("Ac_Address1Txt_Id", "AddressError-1");
            return true;
        }
    });
    $('#Ac_Address2Txt_Id').on('input blur', function() 
    { 
        if($("#Ac_Address2Txt_Id").val()=="" && $("#Ac_Address2Txt_Id").val().length<3)
        {
            showError("Ac_Address2Txt_Id", "AddressError-2","Please,Enter Address Line-2..!");
            return false;
        }
        else
        {
            hideError("Ac_Address2Txt_Id", "AddressError-2");
            return true;
        }
    });
    $('#Ac_Address3Txt_Id').on('input blur', function() 
    { 
        if($("#Ac_Address3Txt_Id").val()=="" && $("#Ac_Address3Txt_Id").val().length<3)
        {
            showError("Ac_Address3Txt_Id", "AddressError-3","Please,Enter Address Line-3..!");
            return false;
        }
        else
        {
            hideError("Ac_Address3Txt_Id", "AddressError-3");
            return true;
        }
    });
    $('#Ac_CityTxt_Id').on('input blur', function() 
    { 
        if($("#Ac_CityTxt_Id").val()=="")
        {
            showError("Ac_CityTxt_Id", "AddressError-4","Please,Enter Address City..!");
            return false;
        }
        else
        {
            hideError("Ac_CityTxt_Id", "AddressError-4");
            return true;
        }
    });
    $('#Ac_PincodeTxt_Id').on('input blur', function() 
    { 
        if($("#Ac_PincodeTxt_Id").val()=="")
        {
            showError("Ac_PincodeTxt_Id", "PincodeError","Please,Enter Pincode..!");
            return false;
        }
        else
        {
            hideError("Ac_PincodeTxt_Id", "PincodeError");
            return true;
        }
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
    const bankdetails=document.getElementById("bankFullDetails").ariaValueMax;
    if(bankdetails)
    {
        
    }

});
function DDPI_Checked_click()
{
    if($("#AcDDPI_Check").is(":checked")==false)
    {
        // InstaAlert("kindly contact our nearest branch and submit the physical application form to open an account with out opting DDPI...!","Ac_IFSCTxt_Id");
        return false;
    }
}
function GetStatusAjax()
{
    var postdata="RefNo="+$("#CREFNOHid").val()+"&RequestId="+$("#RequestIdHid").val();
    InitSmartAjax("POST","UpiResponse.aspx",postdata,"application/x-www-form-urlencoded", "text", Success, Failure)
    function Success(data)
    {
        var Obj = $.parseJSON(data);
        var BankObj = Obj.BankDetails
        var IfscObj = Obj.IFSC
        if(Obj.RPDStatus=="SUCCESS")
        {
            $("#BankVerifyStatus_Hidden").val("Y");
            $("#Ac_IFSCTxt_Id").val(IfscObj.Code);
            RPD_SUCCESS_IFSCFill();
            $("#Ac_AccnoTxt_Id").val(BankObj.AccountNumber);
            // $("#Ac_MicrcodeTxt_Id").val(IfscObj.Micr);
            // $("#Ac_Address1Txt_Id").val(IfscObj.Address);
            $("#BankCustomername_Hidden").val(BankObj.AccountHolderName);
            // $("#Ac_Address2Txt_Id").val(IfscObj.Address);
            // $("#Ac_CityTxt_Id").val(IfscObj.City);
        }
        else
        {
            $(".lmask").hide();
            $("#BankVerifyStatus_Hidden").val("F");
        }
    }
    function Failure()
    {
        InstaAlert("Error");
    }
}
function actemplateshow(Tempval)
{    
    if (Tempval == "13") {
        window.location.href = "AccountOpenLogin.aspx";
        return; 
    }
   if($("#Ac_Address1Txt_Id").val()=="")
   {
        InstaAlert("Bank & Trading Details are required");
        return false;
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
    } 
    // const TempHind = Tempval;  
     
     
    // $("#actemplate_6").css({
    //     "background-color": "#18375c",
    //     "pointer-events":"none",
    //     "color":" white",
    //     "font-weight": "bold;"
    // });       
    // if (TempHind == "13") {
    //     window.location.href = "AccountOpenLogin.aspx";
    //     return; 
    // }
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
function ajaxCall()
{
    var postdata="RefNo="+$("#CREFNOHid").val()+"&RequestId=0";
    InitSmartAjax("POST","UpiResponse.aspx",postdata,"application/x-www-form-urlencoded", "text", Success, Failure)
    function Success(data)
    {
        var Obj = $.parseJSON(data);
        if(Obj.RPDStatus=="SUCCESS")
        {
            clearInterval(startTimeout);
            RPDSuccessCreation();
            GetStatusAjax();
        }
    }
    function Failure()
    {
        InstaAlert("Error");
    }
}
const delay = ms => new Promise(res => setTimeout(res, ms));
const SuccessCreation = async () => {
    $("#QrCodeDiv").hide();
    $("#Paystsbtndiv").hide();
    $("#Ac_container_Flex_id").css("display","flex");
    $("#Ac_ContinueBtn_Id").hide();
    $("#Ac_VerifyBtn_Id").hide();
    $("#Ac_APIVerifyBtn_Id").show();
    $("body").css("background-color","white");
    $("#Footerbtndiv").css("background-color","white");
    $(".progress_Container").css("background-color","white");
    $("progress").css("background-color","#f7f5f5");
    // $(".LogoDiv").html("<center><img src='Images/HEADERLOGO.png' class='Bankcomlogo'><span class='Ac_Content_title'><font color='#143980'>Bank </font><font color='#00ae42'>Details</font></span></center>");
    $(".LogoDiv").css("background-color","white");
   
};

const RPDSuccessCreation= async () => {
    $("#QrCodeDiv").hide();
    $("#Paystsbtndiv").hide();
    $("#Ac_container_Flex_id").css("display","flex");
    $("#Ac_ContinueBtn_Id").hide();
    $("#Ac_VerifyBtn_Id").show();
    $("#Ac_APIVerifyBtn_Id").HIDE();
    $("body").css("background-color","white");
    $("#Footerbtndiv").css("background-color","white");
    $(".LogoDiv").html("<center><img src='Images/HEADERLOGO.png' class='Bankcomlogo'><span class='Ac_Content_title'><font color='#143980'>Bank </font><font color='#00ae42'>Details</font></span></center>");
    $(".LogoDiv").css("background-color","white");
};

function LetStartBankAPICheck()
{
    $(".lmask").show();
    var postdata="RefNo="+$("#CREFNOHid").val()+"&RequestId=0";
    InitSmartAjax("POST","UpiResponse.aspx",postdata,"application/x-www-form-urlencoded", "text", Success, Failure)
    function Success(data)
    {
        var Obj = $.parseJSON(data);
        if(Obj.RPDStatus=="SUCCESS")
        {
            clearInterval(startTimeout);
            RPDSuccessCreation();
            GetStatusAjax();
        }
        else
        {
            $(".lmask").hide();
            SuccessCreation();
        }
    }
    function Failure()
    {
        InstaAlert("Error");
    }
}

function LetStartBankAPIVerify()
{
    if($("#Ac_IFSCTxt_Id").val()=="")
    {
        InstaAlert("Please,Enter IFSC Code..!","Ac_IFSCTxt_Id");
        return false;
    }
    else if($("#Ac_AccnoTxt_Id").val()=="")
    {
        InstaAlert("Please,Enter Your Account Number...!","Ac_AccnoTxt_Id");
        return false;
    }
    else if($.trim($("#Ac_AccnoTxt_Id").val()).length < 5 || Number($.trim($("#Ac_AccnoTxt_Id").val())) == false || parseInt($("#Ac_AccnoTxt_Id").val(),15) <= 0)
    {
        InstaAlert("Please, Enter Valid Bank Account Number","Ac_AccnoTxt_Id");
        return false;
    }
    else if($("#Ac_BanknameDDL").val()=="0")
    {
        InstaAlert("Please, Select Your Bank Name","Ac_BanknameDDL");
        return false;
    }
   
    // else if($("#Current").prop("checked")==false && $("#Savings").prop("checked")==false)
    // {
    //     InstaAlert("Please, Select Your Account Type","Savings");
    //     return false;
    // }
    else if($("#AcDDPI_Check").prop("checked") == false)
    {
        InstaAlert("Please, Select DDPI Declaration","AcDDPI_Check");
        return false;
    }
    else
    {
        $(".lmask").show();
        var Url= "PennyDropBankVerify.aspx";
        var PostData= "PD_Account_No="+$("#Ac_AccnoTxt_Id").val()+"&PD_Bank_Ifsc="+$("#Ac_IFSCTxt_Id").val()+"&PD_Bank_Holder_Name="+$("#FirstHolder_Name_Hidden").val()+"&PD_Ack_No="+$("#_AckNoHidden").val()+"&PD_Cust_id="+$("#FirstHolder_Custid_Hidden").val()+"";
        InitSmartAjax("POST",Url , PostData, "application/x-www-form-urlencoded", "text", EKYCSuccess, EKYCFailure);
        function EKYCSuccess(data, status)
        {
            $(".lmask").hide();
            Ifscstatus=true;
            var bankVerifysplit=data.split("|||||");
            $("#BankVerifyStatus_test").val(data);
            if(bankVerifysplit[0].toUpperCase()=="OK")
            {
                $("#BankverifyCon_Hidden").val(bankVerifysplit[1]);
                $("#BankVerifyStatus_Hidden").val("Y");
                $("#Ac_VerifyBtn_Id").show();
                $("#Ac_APIVerifyBtn_Id").hide();
                $("#Ac_IFSCTxt_Id").prop("disabled",true);
                $("#Ac_AccnoTxt_Id").prop("disabled",true);
                $("#Savings").prop("disabled",true);
                $("#Current").prop("disabled",true);
                $("#Ac_BanknameDDL").prop("disabled",true);
                // $("#Ac_AccnoTxt_Id,#Ac_IFSCTxt_Id,#Savings,#Ac_BanknameDDL").css("background-color","gainsboro");
                BENY_SUCCESS_IFSCFill(); 
            }
            else
            {
                InstaAlert("Bank Details Please Check Your Account Number And IFSC Code","IfscCodeTxt");
                $("#BankverifyCon_Hidden").val("");
                $("#BankVerifyStatus_Hidden").val("F");
                $("#Ac_IFSCTxt_Id").prop("disabled",false);
                $("#Ac_AccnoTxt_Id").prop("disabled",false);
                $("#Savings").prop("disabled",false);
                $("#Current").prop("disabled",false);
                $("#Ac_BanknameDDL").prop("disabled",false);
                $("#Ac_AccnoTxt_Id,#Ac_IFSCTxt_Id,#Savings,#Ac_BanknameDDL").css("background-color","white");
                $("#Ac_VerifyBtn_Id").show();
                $("#Ac_APIVerifyBtn_Id").hide(); 
                $(".BankAddCon").show();
            }
        }
        function EKYCFailure(xhr, textStatus, error)
        {
            InstaAlert(textStatus+"/"+error);
            $(".lmask").hide();
        }
    }
}
function BENY_SUCCESS_IFSCFill()
{ 
    if($("#Ac_IFSCTxt_Id").val() != "" && Ifsc($("#Ac_IFSCTxt_Id").val()) == false)
    {
        InstaAlert("Please Enter Valid IFSC Code","Ac_IFSCTxt_Id");
        $("#Ac_IFSCTxt_Id").val("");
        return false;
    }
    else if($("#Ac_IFSCTxt_Id").val() != "" )
    { 	
        var PostData = "IFSC="+$("#Ac_IFSCTxt_Id").val().toUpperCase()+"&TCode=N";
        InitSmartAjax("POST","IfscDetail.ashx",PostData,"application/x-www-form-urlencoded","text",IFSCSuccessStatus,IFSCFailureStatus)
        function IFSCSuccessStatus(data,status)
        {
            var IfscData = $.parseJSON(data);	
            if($.trim(IfscData.Status).toUpperCase() =="VALID")
            {
                $("#Ac_BanknameDDL").val(IfscData.BankCode);	
                if($("#Ac_BanknameDDL").val()==null)
                {
                    $("#Ac_BanknameDDL").val("0");
                }						
                $("#Ac_MicrcodeTxt_Id").val(IfscData.MicrCode);
                $("#Ac_Address1Txt_Id").val($.trim(IfscData.BrnAddr1));
                $("#Ac_Address2Txt_Id").val($.trim(IfscData.BrnAddr2));
                $("#Ac_Address3Txt_Id").val($.trim(IfscData.BrnAddr3));
                $("#Ac_CityTxt_Id").val($.trim(IfscData.BrnCity));
                $("#Ac_PincodeTxt_Id").val($.trim(IfscData.Pin));
                 
                if($.trim(IfscData.Pin)=="" || $.trim(IfscData.MicrCode)=="")
                {
                    $(".BankAddCon,#Ac_VerifyBtn_Id").show();
                    $("#Ac_APIVerifyBtn_Id").hide();
                }
                else
                {
                    $("#Ac_VerifyBtn_Id").prop("disabled",false);
                    $("#Ac_VerifyBtn_Id").click();
                }
            }
            else
            {
                //---alert("Invalid IFSC Code.\nVerify IFSC with client and click 'OK' else click 'CANCEL'.")
                $("#Ac_MicrcodeTxt_Id").focus();
                $("#Ac_MicrcodeTxt_Id").val("");
                $("#Ac_Address1Txt_Id").val("");
                $("#Ac_Address2Txt_Id").val("");
                $("#Ac_Address3Txt_Id").val("");
                $("#Ac_CityTxt_Id").val("");
                $("#Ac_PincodeTxt_Id").val("");
                $(".BankAddCon,#Ac_VerifyBtn_Id").show();
                $("#Ac_APIVerifyBtn_Id").hide();
            }
        }
        function IFSCFailureStatus(data,status)
        {
            //$("#"+RContainer).html(xhr.statusText+"<br/>"+textStatus);
            //alert(xhr.statusText); alert(textStatus); alert(error);
        }
    }
    
}
function RPD_SUCCESS_IFSCFill()
{ 
    if($("#Ac_IFSCTxt_Id").val() != "" && Ifsc($("#Ac_IFSCTxt_Id").val()) == false)
    {
        InstaAlert("Please Enter Valid IFSC Code","Ac_IFSCTxt_Id");
        $("#Ac_IFSCTxt_Id").val("");
        return false;
    }
    else if($("#Ac_IFSCTxt_Id").val() != "" )
    { 	
        var PostData = "IFSC="+$("#Ac_IFSCTxt_Id").val().toUpperCase()+"&TCode=N";
        InitSmartAjax("POST","IfscDetail.ashx",PostData,"application/x-www-form-urlencoded","text",IFSCSuccessStatus,IFSCFailureStatus)
        function IFSCSuccessStatus(data,status)
        {
            var IfscData = $.parseJSON(data);	
            if($.trim(IfscData.Status).toUpperCase() =="VALID")
            {
                $("#Ac_BanknameDDL").val(IfscData.BankCode);	
                if($("#Ac_BanknameDDL").val()==null)
                {
                    $("#Ac_BanknameDDL").val("0");
                }						
                $("#Ac_MicrcodeTxt_Id").val(IfscData.MicrCode);
                $("#Ac_Address1Txt_Id").val($.trim(IfscData.BrnAddr1));
                $("#Ac_Address2Txt_Id").val($.trim(IfscData.BrnAddr2));
                $("#Ac_Address3Txt_Id").val($.trim(IfscData.BrnAddr3));
                $("#Ac_CityTxt_Id").val($.trim(IfscData.BrnCity));
                $("#Ac_PincodeTxt_Id").val($.trim(IfscData.Pin));

                if($.trim(IfscData.Pin)=="")
                {
                    $("#Ac_PincodeTxt_Id").val("111111");
                }
                $("#Ac_VerifyBtn_Id").prop("disabled",false);
                $("#Ac_VerifyBtn_Id").click();
                
            }
            else
            {
                //---alert("Invalid IFSC Code.\nVerify IFSC with client and click 'OK' else click 'CANCEL'.")
                $("#Ac_MicrcodeTxt_Id").focus();
                $("#Ac_MicrcodeTxt_Id").val("");
                $("#Ac_Address1Txt_Id").val("");
                $("#Ac_Address2Txt_Id").val("");
                $("#Ac_Address3Txt_Id").val("");
                $("#Ac_CityTxt_Id").val("");
                $("#Ac_PincodeTxt_Id").val("");
                $(".BankAddCon,#Ac_VerifyBtn_Id").show();
                $("#Ac_APIVerifyBtn_Id").hide();
            }
        }
        function IFSCFailureStatus(data,status)
        {
            //$("#"+RContainer).html(xhr.statusText+"<br/>"+textStatus);
            //alert(xhr.statusText); alert(textStatus); alert(error);
        }
    }
    
}
function IFSCFill()
{ 
    if($("#Ac_IFSCTxt_Id").val() != "" && Ifsc($("#Ac_IFSCTxt_Id").val()) == false)
    {
        InstaAlert("Please Enter Valid IFSC Code","Ac_IFSCTxt_Id");
        $("#Ac_IFSCTxt_Id").val("");
        return false;
    }
    else if($("#Ac_IFSCTxt_Id").val() != "" )
    { 	
        var PostData = "IFSC="+$("#Ac_IFSCTxt_Id").val().toUpperCase()+"&TCode=N";
        InitSmartAjax("POST","IfscDetail.ashx",PostData,"application/x-www-form-urlencoded","text",IFSCSuccessStatus,IFSCFailureStatus)
        function IFSCSuccessStatus(data,status)
        {
            var IfscData = $.parseJSON(data);	
            if($.trim(IfscData.Status).toUpperCase() =="VALID")
            {
                //--- $("#BankAccNoTxt").focus();
                $("#Ac_BanknameDDL").val(IfscData.BankCode);	
                if($("#Ac_BanknameDDL").val()==null)
                {
                    $("#Ac_BanknameDDL").val("0");
                }						
                $("#Ac_MicrcodeTxt_Id").val(IfscData.MicrCode);
                $("#Ac_Address1Txt_Id").val($.trim(IfscData.BrnAddr1));
                $("#Ac_Address2Txt_Id").val($.trim(IfscData.BrnAddr2));
                $("#Ac_Address3Txt_Id").val($.trim(IfscData.BrnAddr3));
                $("#Ac_CityTxt_Id").val($.trim(IfscData.BrnCity));
                $("#Ac_PincodeTxt_Id").val($.trim(IfscData.Pin));	
            }
            else
            {
                if(!window.confirm("Invalid IFSC Code.\nVerify IFSC with client and click 'OK' else click 'CANCEL'."))
                {
                    $("#Ac_MicrcodeTxt_Id").val("");
                    $("#Ac_Address1Txt_Id").val("");
                    $("#Ac_Address2Txt_Id").val("");
                    $("#Ac_Address3Txt_Id").val("");
                    $("#Ac_CityTxt_Id").val("");
                    $("#Ac_PincodeTxt_Id").val("");
                    $("#Ac_BanknameDDL").val("0");
                }
                return false;
            }
        }
        function IFSCFailureStatus(data,status)
        {
            //$("#"+RContainer).html(xhr.statusText+"<br/>"+textStatus);
            //alert(xhr.statusText); alert(textStatus); alert(error);
        }
    }
    
}
var Flag = true;
function LetStartBankCheck()
{
    if($("#Ac_IFSCTxt_Id").val()=="")
    {
        InstaAlert("Please,Enter IFSC Code..!","Ac_IFSCTxt_Id");
        return false;
    }
    else if($("#Ac_AccnoTxt_Id").val()=="")
    {
        InstaAlert("Please,Enter Your Account Number...!","Ac_AccnoTxt_Id");
        return false;
    }
    else if($.trim($("#Ac_AccnoTxt_Id").val()).length < 5 || Number($.trim($("#Ac_AccnoTxt_Id").val())) == false || parseInt($("#Ac_AccnoTxt_Id").val(),15) <= 0)
    {
        InstaAlert("Please, Enter Valid Bank Account Number","Ac_AccnoTxt_Id");
        return false;
    }
    else if($("#Ac_BanknameDDL").val()=="0")
    {
        InstaAlert("Please, Select Your Bank Name","Ac_BanknameDDL");
        return false;
    }
    else if($("#Current").prop("checked")==false && $("#Savings").prop("checked")==false)
    {
        InstaAlert("Please, Select Your Account Type","Savings");
        return false;
    }
    
    // else if($("#Ac_MicrcodeTxt_Id").val()=="")
    // {
    //     InstaAlert("Please,Enter Your Micr Code...!","Ac_MicrcodeTxt_Id");
    //     return false;
    // }
    else if($("#Ac_Address1Txt_Id").val()=="")
    {
        InstaAlert("Please, Enter Your Address Line-1","Ac_Address1Txt_Id");
        return false;
    }
    else if($("#Ac_Address2Txt_Id").val()!="" && $("#Ac_Address2Txt_Id").val().length<3)
    {
        InstaAlert("Please, Enter Your Address Line-2","Ac_Address2Txt_Id");
        return false;
    }
    else if($("#Ac_Address3Txt_Id").val()!="" && $("#Ac_Address3Txt_Id").val().length<3)
    {
        InstaAlert("Please, Enter Your Address Line-3","Ac_Address3Txt_Id");
        return false;
    }
    else if($("#Ac_CityTxt_Id").val()=="")
    {
        InstaAlert("Please, Enter Your City","Ac_CityTxt_Id");
        return false;
    }
    else if($("#Ac_PincodeTxt_Id").val()=="")
    {
        InstaAlert("Please, Enter Your Pincode","Ac_PincodeTxt_Id");
        return false;
    }
    else if($("#BankAccType").val()=="0")
    {
        InstaAlert("Please, Select Your Bank Type","BankAccType");
        return false;
    }
    //else if($("#AcDDPI_Check").prop("checked") == false)
    //{
     //   InstaAlert("Please, Select DDPI Declaration");
       // return false;
    //}
    
    else
    {
        Flag = false;
        $(".lmask").show();
        $("#BanknameHide").val($("#Ac_BanknameDDL option:selected").text());
        $("#Ac_IFSCTxt_Id").prop("disabled",false);
        $("#Ac_AccnoTxt_Id").prop("disabled",false);
        $("#Savings").prop("disabled",false);
        $("#Current").prop("disabled",false);
        $("#Ac_BanknameDDL").prop("disabled",false);
        return true;
    }

}
function AcToggleClick()
{
    $(".Acmobilehide").toggle();
}
// var FocuseID="";
// function InstaAlert(Msg,Id)
// {
//     $(".Ac_Alert_Container_Mask").show();
//     $(".Ac_Alert_Container_Msg_Div").html(Msg);
//     FocuseID=Id;
// }
// function AlertCloseClick() 
// {
//     $(".Ac_Alert_Container_Mask").hide();
//     $("#"+FocuseID).focus()
// }
// function OtpCloseClick()
// {
//     $(".Ac_Otp_Container_Mask").hide();
// }

// let isAlertVisible = false; 
// var FocusId="";
// function InstaAlert(mess,Idname) {     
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
function SchemeDetailsMask(Det)
{
    $(".lmask").show();
    var Path="Status=1&StatusDet="+Det+"&StatuSeheme=DEMAT-TRADING";
    if($("#TradeInternetCheck").prop("checked")==true)
    {Path+="&StatuTrading=I"}
    // else if($("#TradeBranchCheck").prop("checked")==true)
    // {Path+="&StatuTrading=C"}
    InitSmartAjax("POST","PDFbase64.aspx",Path,"application/x-www-form-urlencoded","text",success8,failure8)
    function success8(data8,status8)
    {
        $(".lmask").hide();
        if(data8!="")
        {
            if(data8!="" && data8!="OK" )
            {
                $(".PdfViewermask").show();
                $(".loadingDiv").hide();
                $(".PdfViewerCon").show();
                showContinousPDFData(data8);
            }
            else
            {
                InstaAlert("Record Not Found...!");  
            }
        }
        
    }
    function failure8(data8,status8)
    {
        $(".lmask").hide();
        InstaAlert("failure");
    } 
}
function PDFmaskCloseClick()
{
    $(".PdfViewermask").hide();
    $("#PDFViewer").html("");  
}
var __PDF_DOC,
  __CURRENT_PAGE,
  __TOTAL_PAGES,
  __PAGE_RENDERING_IN_PROGRESS = 0,
  __CANVAS = $('#pdf-canvas').get(0),
 //---- __CANVAS_CTX = __CANVAS.getContext('2d'),
  _SCALEDCTX = 1.75;

function showPDF(pdf_url) {
    $("#pdf-loader").show();
    PDFJS.getDocument({ url: pdf_url }).then(function (pdf_doc) {
        __PDF_DOC = pdf_doc;
        __TOTAL_PAGES = __PDF_DOC.numPages;
        $("#pdf-loader").hide();
        $("#pdf-contents").show();
        $("#pdf-total-pages").text(__TOTAL_PAGES);
        showPage(1);
    }).catch(function (error) {
        $("#pdf-loader").hide();
        $("#upload-button").show();

        InstaAlert(error.message);
    });;
}

//For one by one method without continous pages
function showPDFData(pdf_data) {
    $("#pdf-loader").show();
    PDFJS.getDocument({ data: atob(pdf_data) }).then(function (pdf_doc) {
        __PDF_DOC = pdf_doc;
        __PDF_DOC.getMetadata().then(function (stuff) {
            var Properties = "";
            Properties += "<div style=\"float:left;width:90%; margin-left:5%; border-bottom:1px solid #EEEEEE\"><div style=\"float:left;width:20%; padding:1%;\">Title</div><div style=\"float:left;width:70%;padding:1%;\">" + stuff.info.Title + "</div></div>";
            Properties += "<div style=\"float:left;width:90%; margin-left:5%;border-bottom:1px solid #EEEEEE\"><div style=\"float:left;width:20%; padding:1%;\">Subject</div><div style=\"float:left;width:70%;padding:1%;\">" + stuff.info.Subject + "</div></div>";
            Properties += "<div style=\"float:left;width:90%; margin-left:5%;border-bottom:1px solid #EEEEEE\"><div style=\"float:left;width:20%; padding:1%;\">Producer</div><div style=\"float:left;width:70%;padding:1%;\">" + stuff.info.Producer + "</div></div>";
            Properties += "<div style=\"float:left;width:90%; margin-left:5%;border-bottom:1px solid #EEEEEE\"><div style=\"float:left;width:20%; padding:1%;\">PDFFormatVersion</div><div style=\"float:left;width:70%;padding:1%;\">" + stuff.info.PDFFormatVersion + "</div></div>";
            Properties += "<div style=\"float:left;width:90%; margin-left:5%;border-bottom:1px solid #EEEEEE\"><div style=\"float:left;width:20%; padding:1%;\">Author</div><div style=\"float:left;width:70%;padding:1%;\">" + stuff.info.Title + "</div></div>";
            Properties += "<div style=\"float:left;width:90%; margin-left:5%;border-bottom:1px solid #EEEEEE\"><div style=\"float:left;width:20%; padding:1%;\">Creation Date</div><div style=\"float:left;width:70%;padding:1%;\">" + stuff.info.CreationDate + "</div></div>";
            Properties += "<div style=\"float:left;width:90%; margin-left:5%;border-bottom:1px solid #EEEEEE\"><div style=\"float:left;width:20%; padding:1%;\">Creator</div><div style=\"float:left;width:70%;padding:1%;\">" + stuff.info.Keywords + "</div></div>";
            Properties += "<div style=\"float:left;width:90%; margin-left:5%;border-bottom:1px solid #EEEEEE\"><div style=\"float:left;width:20%; padding:1%;\">Keywords</div><div style=\"float:left;width:70%;padding:1%;\">" + stuff.info.Title + "</div></div>";
            Properties += "<div style=\"float:left;width:90%; margin-left:5%;border-bottom:1px solid #EEEEEE\"><div style=\"float:left;width:20%; padding:1%;\">Modified Date</div><div style=\"float:left;width:70%;padding:1%;\">" + stuff.info.ModDate + "</div></div>";
            Properties += "<div style=\"float:left;width:90%; margin-left:5%;border-bottom:0px solid #EEEEEE; text-align:center;\"><input type='button' value='Close' id='PropClose' class='npbut'/></div>";
            $("#PDFDOCPROP").html(Properties);
            $("#PropClose").bind('click', function () { $("#PDFDOCPROP").slideUp(); });
        }).catch(function (err) { console.log('Error getting meta data'); console.log(err); });
        __TOTAL_PAGES = __PDF_DOC.numPages;
        $("#pdf-loader").hide();
        $("#pdf-contents").show();
        $("#pdf-total-pages").text(__TOTAL_PAGES);
        showPage(1);
    }).catch(function (error) {
        $("#pdf-loader").hide();
        $("#upload-button").show();
        alert(error.message);
    });
}


function showContinousPDFData(pdf_data) {
    //--alert(pdf_data);
    $("#pdf-loader").show();
    var PDFJS = pdfjsLib.getDocument({ data: atob(pdf_data) });
    PDFJS.promise.then(function (pdf_doc) {
        __PDF_DOC = pdf_doc;
        __PDF_DOC.getMetadata().then(function (stuff) {
            var Properties = "";
            Properties += "<div style=\"float:left;width:90%; margin-left:5%; border-bottom:1px solid #EEEEEE\"><div style=\"float:left;width:20%; padding:1%;\">Title</div><div style=\"float:left;width:70%;padding:1%;\">" + stuff.info.Title + "</div></div>";
            Properties += "<div style=\"float:left;width:90%; margin-left:5%;border-bottom:1px solid #EEEEEE\"><div style=\"float:left;width:20%; padding:1%;\">Subject</div><div style=\"float:left;width:70%;padding:1%;\">" + stuff.info.Subject + "</div></div>";
            Properties += "<div style=\"float:left;width:90%; margin-left:5%;border-bottom:1px solid #EEEEEE\"><div style=\"float:left;width:20%; padding:1%;\">Producer</div><div style=\"float:left;width:70%;padding:1%;\">" + stuff.info.Producer + "</div></div>";
            Properties += "<div style=\"float:left;width:90%; margin-left:5%;border-bottom:1px solid #EEEEEE\"><div style=\"float:left;width:20%; padding:1%;\">PDFFormatVersion</div><div style=\"float:left;width:70%;padding:1%;\">" + stuff.info.PDFFormatVersion + "</div></div>";
            Properties += "<div style=\"float:left;width:90%; margin-left:5%;border-bottom:1px solid #EEEEEE\"><div style=\"float:left;width:20%; padding:1%;\">Author</div><div style=\"float:left;width:70%;padding:1%;\">" + stuff.info.Title + "</div></div>";
            Properties += "<div style=\"float:left;width:90%; margin-left:5%;border-bottom:1px solid #EEEEEE\"><div style=\"float:left;width:20%; padding:1%;\">Creation Date</div><div style=\"float:left;width:70%;padding:1%;\">" + stuff.info.CreationDate + "</div></div>";
            Properties += "<div style=\"float:left;width:90%; margin-left:5%;border-bottom:1px solid #EEEEEE\"><div style=\"float:left;width:20%; padding:1%;\">Creator</div><div style=\"float:left;width:70%;padding:1%;\">" + stuff.info.Keywords + "</div></div>";
            Properties += "<div style=\"float:left;width:90%; margin-left:5%;border-bottom:1px solid #EEEEEE\"><div style=\"float:left;width:20%; padding:1%;\">Keywords</div><div style=\"float:left;width:70%;padding:1%;\">" + stuff.info.Title + "</div></div>";
            Properties += "<div style=\"float:left;width:90%; margin-left:5%;border-bottom:1px solid #EEEEEE\"><div style=\"float:left;width:20%; padding:1%;\">Modified Date</div><div style=\"float:left;width:70%;padding:1%;\">" + stuff.info.ModDate + "</div></div>";
            Properties += "<div style=\"float:left;width:90%; margin-left:5%;border-bottom:0px solid #EEEEEE; text-align:center;\"><input type='button' value='Close' id='PropClose' class='npbut'/></div>";
            $("#PDFDOCPROP").html(Properties);
            $("#PropClose").bind('click', function () { $("#PDFDOCPROP").slideUp(); });
        }).catch(function (err) { console.log('Error getting meta data'); console.log(err); });
        viewer = document.getElementById('PDFViewer');
        for (page = 1; page <= __PDF_DOC.numPages; page++) {
            canvas = document.createElement("canvas");
            //canvas.setAttribute("id","PDFPage_"+page.toString());
            canvas.className = 'pdf-page-canvas';
            viewer.appendChild(canvas);
            $(".pdf-page-canvas").css("width", "100%");
            showContinuousPages(page, canvas);
        }

        __TOTAL_PAGES = __PDF_DOC.numPages;
        $("#pdf-loader").hide();
        $("#pdf-contents").show();
        $("#pdf-total-pages").text(__TOTAL_PAGES);
        $("#pdf-current-page").html(1);
        __CURRENT_PAGE = 1;
    }).catch(function (error) {
        $("#pdf-loader").hide();
        $("#upload-button").show();
        alert(error.message);
    });;

}


$("#PDFINViewer").scroll(function () { });
function showContinuousPages(page_no, canvas) {

    __PAGE_RENDERING_IN_PROGRESS = 1;
    __CURRENT_PAGE = page_no;

    __PDF_DOC.getPage(page_no).then(function (page) {

        var scale_required = _SCALEDCTX;
        var viewport = page.getViewport({ scale: scale_required });
        canvas.height = viewport.height;
        canvas.width = viewport.width;
        //$("#PDFINViewer").css({"width":canvas.width,"padding-right":"20px"});
        var renderContext = { canvasContext: canvas.getContext('2d'), viewport: viewport };
        var PDFJSRender = page.render(renderContext)
        PDFJSRender.promise.then(function () {
            __PAGE_RENDERING_IN_PROGRESS = 0;
        });
    });
}


function showPage(page_no) {
    __PAGE_RENDERING_IN_PROGRESS = 1;
    __CURRENT_PAGE = page_no;
    $("#pdf-next, #pdf-prev").attr('disabled', 'disabled');
    $("#pdf-canvas").hide();
    $("#page-loader").show();
    $("#pdf-current-page").text(page_no);
    __PDF_DOC.getPage(page_no).then(function (page) {
        //var scale_required = __CANVAS.width / page.getViewport(1).width;
        var scale_required = _SCALEDCTX;
        var viewport = page.getViewport(scale_required);
        __CANVAS.height = viewport.height;
        __CANVAS.width = viewport.width;
        //---$("#PDFINViewer").css({"width":__CANVAS.width,"padding-right":"0px"});
        var renderContext = {
            canvasContext: __CANVAS_CTX,
            viewport: viewport
        };
        page.render(renderContext).then(function () {
            __PAGE_RENDERING_IN_PROGRESS = 0;
            $("#pdf-next, #pdf-prev").removeAttr('disabled');
            $("#pdf-canvas").show();
            $("#page-loader").hide();
        });
    });
}

$("#upload-button").on('click', function () { $("#file-to-upload").trigger('click'); });


$("#file-to-upload").on('change', function () {
    if (['application/pdf'].indexOf($("#file-to-upload").get(0).files[0].type) == -1) {
        alert('Error : Not a PDF');
        return;
    }
    $("#upload-button").hide();
    showPDF(URL.createObjectURL($("#file-to-upload").get(0).files[0]));
});

$("#pdf-prev").on('click', function () {
    //if(__CURRENT_PAGE != 1) showPage(--__CURRENT_PAGE);

    if (__CURRENT_PAGE != 1) {
        var PNO = --__CURRENT_PAGE;
        $("#PDFViewer").scrollTop($("#PDFPage_" + PNO).offset().top);
        $("#pdf-current-page").html(PNO);
    }

});
$("#pdf-close").on('click', function () {
    self.close();
});

$("#pdf-next").on('click', function () {
    //if(__CURRENT_PAGE != __TOTAL_PAGES) showPage(++__CURRENT_PAGE);

    if (__CURRENT_PAGE != __TOTAL_PAGES) {
        var PNO = ++__CURRENT_PAGE;
        $("#PDFViewer").scrollTop($("#PDFPage_" + PNO).offset().top);
        $("#pdf-current-page").html(PNO);
    }

});



$("#pdf-zoomin").on('click', function () {
    _SCALEDCTX += 0.1;
    showPage(__CURRENT_PAGE);
    if (parseFloat(_SCALEDCTX) >= 1.0) {
        $("#PDFViewer").css("overflow-x", "scroll");
        //$("#PDFINViewer").css("width",parseInt($("#PDFINViewer").outerWidth())+10);
    }
    else {
        $("#PDFViewer").css("overflow-x", "hidden");
    }
});
$("#pdf-zoomout").on('click', function () {
    _SCALEDCTX -= 0.1;
    if (_SCALEDCTX <= 1.0) { _SCALEDCTX = 1; }
    showPage(__CURRENT_PAGE);
    if (parseFloat(_SCALEDCTX) <= 1.0) {
        //$("#PDFINViewer").css("width",parseInt($("#PDFINViewer").outerWidth())-10);
        $("#PDFViewer").css("overflow-x", "hidden");
    }
    else {
        $("#PDFViewer").css("overflow-x", "scroll");
    }
});


$("#pdf-thumbnail").click(function () {
    $("#ThumbnailHolder").slideToggle();
});


$("#pdf-docprop").click(function () {
    $("#PDFDOCPROP").slideDown();
});

function getOutputScale(ctx) {
    var devicePixelRatio = window.devicePixelRatio || 1;
    var backingStoreRatio = ctx.webkitBackingStorePixelRatio || ctx.mozBackingStorePixelRatio || ctx.msBackingStorePixelRatio || ctx.oBackingStorePixelRatio || ctx.backingStorePixelRatio || 1;
    var pixelRatio = devicePixelRatio / backingStoreRatio;
    return pixelRatio;
}

function makeThumb(page) {
    var canvas = document.createElement("canvas");
    canvas.width = 120;
    canvas.height = 140;
    var vp = page.getViewport({ scale: 1 });
    var scale = Math.min(canvas.width / vp.width, canvas.height / vp.height);
    var PDFJSRender = page.render({ canvasContext: canvas.getContext("2d"), viewport: page.getViewport({ scale: scale }) });

    return PDFJSRender.promise.then(function () {
        console.log('Page rendered');
        return canvas;
    });
}
