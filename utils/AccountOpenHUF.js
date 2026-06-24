var AadhaarStatus=true; 
$(document).ready(function(){     
    $("#RowCheckHidden").val($(".Retrive-div").length);
    const closeModalBtn = document.getElementById('closeModal');
    const closeModal = () => {$(".modal-overlay").hide() };
    closeModalBtn.addEventListener('click', closeModal);
    cancelButton.addEventListener('click', closeModal);     
    $("#actemplate_14").css({
        "background-color": "rgb(24, 55, 92)",
        "pointer-events": "none",
        "color":"white"
    }); 
    $("#DOBKarta,#Hufdateofformation,.CPRDob").Zebra_DatePicker({format:'d/m/Y',readonly_element:false,show_icon:true}).blur(function(){always_visible=true;});
    $("#AcIncome_"+$("#IncomeHide").val()).prop("checked",true);
    $('input[type=text]').css("text-transform","uppercase");
    
    // $(".acTempimg").hide(); 
    if($(".Length-Row-div").length>5)
    {
        $(".table-container").addClass("overlow-cls");
    }

    $('#DOBKarta, #Hufdateofformation').keyup(function(e) {
        var dateln = $(this).val();
        var len = dateln.length;
        if (e.which !== 8) {
            if (len === 2 || len === 5) {
                $(this).val(dateln + "/");
            }
        }
    });

    // $(".acacopensubdiv").css("pointer-events","none");
    // $("#actemplate_10").css("pointer-events","visible");
    // $("#actemplate_13").css("pointer-events","visible");
    // $("#actemplate_1").css("pointer-events","visible");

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
    function DDLLoad(ID,CLASS)
    {
        var companyDataJson = $("#"+ID).val();
        if (companyDataJson) {
            var companyData = JSON.parse(companyDataJson);
            var dropdown = $("."+CLASS);
            
            $.each(companyData, function(index, item) {
                var option = $('<option></option>').val(item.Value).text(item.Text.toUpperCase());
                dropdown.append(option);
            });
        } 
    }
    DDLLoad("GenderJsonHidden","CoparcenerGender")
    DDLLoad("CPRDataJsonHidden","CoparcenerRelation")
    DDLLoad("CPRMemberLoadJsonHidden","CoparcenerMember")


    function DDLSelectLoad(HiddenVal,targetid)
    {
        var selectDDlLoadValue = $("#"+HiddenVal).val();
        var reasons = selectDDlLoadValue.split('|');          
           
        var rowCount = $(".Retrive-div").length;       
         
        for (let index = 1; index <= rowCount; index++) 
        {       
            var rejectDropdownId = targetid + index;       
            var $rejectDropdown = $("#" + rejectDropdownId);                 
            var reasonToSelect = $.trim(reasons[index-1]);
             
            $rejectDropdown.find("option").filter(function() {
             return $(this).text() === reasonToSelect;
            }).prop("selected", true);
           
          }
}
   
    DDLSelectLoad("GenderHidden","RetrieveCoparcenerGenderDDL_");
    DDLSelectLoad("CPRHidden","RetrieveCoparcenerRelationDDL_");
    DDLSelectLoad("CPRMemberHidden","RetrieveCoparcenerMemberDDL_");
    // actemplateshow(14);
    document.querySelectorAll('.update-btn').forEach(button => {         
        button.addEventListener('click', function() {
            const index = this.dataset.index;
            const refNo = this.dataset.refNo;             
            Updateclick(index, refNo);
        });
    });

    document.querySelectorAll('.delete-btn').forEach(button => {         
        button.addEventListener('click', function() {
            const index = this.dataset.index;
            const refNo = this.dataset.refNo;             
            deleteClick(index, refNo);
        });
    });


    // $('#PANKarta').on('blur', function() {         
    //     var pan = $(this).val().toUpperCase();      
    //     var hufPanRegex = /^[A-Z]{3}[H]{1}[A-Z]{1}[0-9]{4}[A-Z]{1}$/;    
    //     if (!hufPanRegex.test(pan)) 
    //     {         
    //         alert('Invalid Corporate/Company PAN (e.g., ABCDC1234F, 4th char must be C)');
    //         return false;
    //     }         
    // });

});
function actemplateshow(Tempval)
{    
    const TempHind = Tempval;  
     
    $("#actemplate_14").css({
        "background-color": "rgb(24, 55, 92)",
        "pointer-events": "none",
        "color":"white"
    });          
    if (TempHind == "13") {
        window.location.href = "AccountOpenLogin.aspx";
        return; 
    }
    // const currentPageSelect =$("#CurrentPageCount").val();          
    // accessiblePages = getAccessiblePages(currentPageSelect,TempHind);                           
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
//     const currentPageNumeric = parseInt(currentPageName);     
//     const accessiblePageFilenames = [];
     
//     if (currentPageNumeric == 9) 
//     {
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
        
// }
function dupliacateRow()
{     
    let noOfCoparcenerInput = $("#NoofCoparcener").val().trim();
    let cprRowCount = $(".Retrive-div").length;
    
    if (noOfCoparcenerInput == "") {
        InstaAlert("Enter No.Of.Coparcener/Members");
        $("#NoofCoparcener").focus();
        return false;
    }

    let noOfCoparcener = parseInt(noOfCoparcenerInput);
    
    if (isNaN(noOfCoparcener)) {
        InstaAlert("Please enter a valid number for Coparceners.","NoofCoparcener");
        $("#NoofCoparcener").focus();
        return false;
    }
    
    if (noOfCoparcener < 1) {
        InstaAlert("Enter Greater than Zero","NoofCoparcener");
        $("#NoofCoparcener").focus();
        return false;
    }
    
    if (noOfCoparcener > 10) {  
        InstaAlert("Row Limit is 10","NoofCoparcener");
        $("#NoofCoparcener").focus();  
        return false;
    }
    
    if (noOfCoparcener < cprRowCount) {
        InstaAlert("Mismatch of Coparcener Details: You cannot enter a number less than existing details.","NoofCoparcener");
        $(".Length-Row-div").remove();
        $("#NoofCoparcener").focus();
        return false;
    }
    
    if (noOfCoparcener === cprRowCount) { 
        InstaAlert("Already Same Number of Coparcener details Shown","NoofCoparcener");
        $(".Length-Row-div").remove();
        $("#NoofCoparcener").focus();
        return false;
    }
    
    let difference = cprRowCount - noOfCoparcener;
    let result = Math.abs(difference);
    $("#HiddenNoofCoparcener").val(result);             
} 

function HUFValidate()
{     
    var $LenCheck = $(".Length-Row-div"); 
    
     
    if($("#NameOfKarta").val().trim()=="")
    {
        InstaAlert("Enter Name Of Karta","NameOfKarta");
        $("#NameOfKarta").focus();
        return false;
    }
    else if($("#FathersNameKarta").val().trim()=="")
    {
        InstaAlert("Enter Father Name Of Karta","FathersNameKarta");
        $("#FathersNameKarta").focus();
        return false;
    }
    else if($("#PANKarta").val().trim() == "")
    {
        InstaAlert("Please, Enter Your Karta PAN No","PANKarta");
        $("#PANKarta").focus();
        return false;
    }     
    // else if ($("#PANKarta").val().trim().length >= 4 && $("#PANKarta").val().trim().substring(3, 4).toUpperCase() !== 'H')
    // {
    //     InstaAlert("Enter Valid Karta Pan Number.","PANKarta");
    //     $("#PANKarta").focus();
    //     return false;
    // }
    else if(isNormalPan($("#PANKarta").val()) == false  )
    {
        InstaAlert("Please, Enter Your Valid PAN No","PANKarta");
        $("#PANKarta").focus();
        return false;
    } 
    else if($.trim($("#AADHAARKarta").val()) == "")
    {
        InstaAlert("Please, Enter Your Aadhaar Number","AADHAARKarta");
        $("#AADHAARKarta").focus();
        return false;
    }
    else if(AadhaarStatus == false || $("#AADHAARKarta").val().length < 12 )
    {
        InstaAlert("Please, Enter valid Aadhaar Number","AADHAARKarta");
        $("#AADHAARKarta").focus();
        return false;
    }
    else if($.trim($("#AADHAARKarta").val()) == "")
    {
        InstaAlert("Please, Enter Your Aadhaar Name","AcAadhaarName");
        $("#AADHAARKarta").focus();
        return false;
    }
    else if($.trim($("#DOBKarta").val()) == "")
    {
        InstaAlert("Please, Enter Your DOB","DOBKarta");
        $("#DOBKarta").focus();
        return false;
    }
    else if($("#DOBKarta").val().length<10)
    {
        InstaAlert("Please, Enter Your Valid DOB","DOBKarta");
        $("#DOBKarta").focus();
        return false;
    }
    else if($.trim($("#Hufdateofformation").val()) == "")
    {
        InstaAlert("Please, Enter HUF Date","Hufdateofformation");
        $("#Hufdateofformation").focus();
        return false;
    }
    else if($("#Hufdateofformation").val().length<10)
    {
        InstaAlert("Please, Enter Valid HUF Date","Hufdateofformation");
        $("#Hufdateofformation").focus();
        return false;
    }
    else if($("#Hufdateofformation").val() != "" && CompareTwoDate("Hufdateofformation","Hufdateofformation") == false)
    {
        InstaAlert("Please Enter Valid DOB","Hufdateofformation");
		$("#Hufdateofformation").val("");
		return false;
    }
    else if ($("#Gendermale").prop("checked") == false && $("#Genderfemale").prop("checked") == false) 
    {
        InstaAlert("Please, Select Your Gender","Gendermale");
        return false;
    }
    else if ($("#YesAncestralFlag").prop("checked") == false && $("#NoAncestralFlag").prop("checked") == false) 
    {
        InstaAlert("Please, Select Ancestral Flag","Gendermale");
        return false;
    }    
    if($("#NoofCoparcener").val()<1)
    {
        InstaAlert("Enter Greater than Zero","NoofCoparcener");
        $("#NoofCoparcener").focus();
        return false;
    } 
    if($("#NoofCoparcener").val()!=$(".common-len").length)
    {
        InstaAlert("The 'No. of Coparcener' entered does not match the number of existing coparcener details. Please adjust the count or the details below.","NoofCoparcener");
        $(".Length-Row-div").remove();
        $("#NoofCoparcener").focus();
        return false;
    }
    if($(".Retrive-div").length>0 && $("#Appendiv").html()=="")
    {
        $("#DefaultRowCheckHidden").val("NotAvail");
        // return false;
        // window.location.href="AccountOpenReasonReject.aspx"   ;
        // return false;      
    }
    var numRows = $LenCheck.length;       
   
    // if(numRows==0)
    // {
    //     alert("Add COPARCENERS/MEMBERDETAILS");
    //     $("#NoofCoparcener").focus();
    //     return false;
    // }
    var JosonArray=[];     
    if(numRows>0)
    {
        for(var index=1;index<=numRows;index++)
        {                                 
            var NameField=$("#CoparcenerName_"+index);
            var Gender=$("#CoparcenerGenderDDL_"+index);
            var DOB=$("#CoparcenerDOB_"+index);
            var CPRRelationship=$("#CoparcenerRelationDDL_"+index);
            var CPRMember=$("#CoparcenerMemberDDL_"+index);
             
            if(NameField.val()=="")
            {
                alert("Enter Coparcener Name",NameField);
                NameField.focus();
                return false;
            }
            else if(Gender.val()=="0")
            {
                alert("Select Gender",Gender);
                Gender.focus();
                return false;
            }
           
            else if(DOB.val()=="")
            {
                alert("Enter Date Of Birth",DOB);
                DOB.focus();
                return false;
            }
            else if (isDate(DOB.val()) == false) 
            {
                alert("Invalid Date Of Birth", DOB);    
                DOB.focus();                
                return false;
            }
            var coparcenerDOBParts = DOB.val().split("/");         
            var coparcenerBirthDate = new Date(coparcenerDOBParts[2], parseInt(coparcenerDOBParts[1], 10) - 1, coparcenerDOBParts[0]);
            var coparcenerAge = getAge(coparcenerBirthDate);
    
            if (coparcenerAge < 18) {
                alert("Coparcener must be 18 years or older. Minor Date Of Birth for row " + index);
                DOB.focus();
                return false;
            }
    
            if(CPRRelationship.val()=="0")
            {
                alert("Select Coparcener Relationship",CPRRelationship);
                CPRRelationship.focus();
                return false;
            }
            if(CPRMember.val()=="0")
            {
                alert("Select Coparcener/Member",CPRMember);
                CPRMember.focus();
                return false;
            }
            else
            {           
                var recordData=
                {
                    CPRName:NameField.val(),
                    CPRGenderStatus:Gender.val(),
                    CPRDOB:DOB.val(),
                    CPRRelation:CPRRelationship.val(),
                    CPRMember:CPRMember.val()
                };
                JosonArray.push(recordData);
            }          
        } 
    }
            
    $("#CPRSaveDataHidden").val(JSON.stringify(JosonArray)); 
    JosonArray=[] ;      
    return true;   
}
$("#CPRAutoRefNoHidden").val("");
function deleteClick(index,AutoRefNo)
{
    if(AutoRefNo!="")
    {
        $("#CPRAutoRefNoHidden").val(AutoRefNo);
    }
    $("#deleteButton").show();
    $("#confirmButton").hide();
    $(".modal-overlay").show();
    $("#Flafstatus").html("Do You Want To Delete");        
}


function Updateclick(index,AutoRefNo)
{
    if(AutoRefNo!="")
    {
        $("#CPRAutoRefNoHidden").val(AutoRefNo);
    }
    var NameField=$("#RetrieveCoparcenerName_"+index);
    var Gender=$("#RetrieveCoparcenerGenderDDL_"+index);
    var DOB=$("#RetrieveCoparcenerDOB_"+index);
    var CPRRelationship=$("#RetrieveCoparcenerRelationDDL_"+index);
    var CPRMember=$("#RetrieveCoparcenerMemberDDL_"+index);
     
    if(NameField.val()=="")
    {
        InstaAlert("Enter Coparcener Name","RetrieveCoparcenerName_"+index);
        NameField.focus();
        return false;
    }
    else if(Gender.val()=="0")
    {
        InstaAlert("Select Gender","RetrieveCoparcenerGenderDDL_"+index);
        Gender.focus();
        return false;
    }
   
    else if(DOB.val()=="")
    {
        InstaAlert("Enter Date Of Birth","RetrieveCoparcenerDOB_"+index);
        DOB.focus();
        return false;
    }
    else if (isDate(DOB.val()) == false) 
    {
        InstaAlert("Invalid Date Of Birth", "RetrieveCoparcenerDOB_"+index);    
        DOB.focus();                
        return false;
    }
    var coparcenerDOBParts = DOB.val().split("/");         
    var coparcenerBirthDate = new Date(coparcenerDOBParts[2], parseInt(coparcenerDOBParts[1], 10) - 1, coparcenerDOBParts[0]);
    var coparcenerAge = getAge(coparcenerBirthDate);

    if (coparcenerAge < 18) {
        InstaAlert("Coparcener must be 18 years or older. Minor Date Of Birth for row " + index,"RetrieveCoparcenerDOB_"+index);
        DOB.focus();
        return false;
    }

    if(CPRRelationship.val()=="0")
    {
        InstaAlert("Select Coparcener Relationship","RetrieveCoparcenerRelationDDL_"+index);
        CPRRelationship.focus();
        return false;
    }
    if(CPRMember.val()=="0")
    {
        InstaAlert("Select Coparcener/Member","RetrieveCoparcenerMemberDDL_"+index);
        CPRMember.focus();
        return false;
    }
    else
    {         
        $(".modal-overlay").show();
        $("#deleteButton").hide();
        $("#confirmButton").show();
        $("#Flafstatus").html("Do You Want To Update");   
        return false;
    }
    
}

function DeleteButton()
{
    var Param="Status=3&AutoRefNo="+$("#CPRAutoRefNoHidden").val();
    // alert(Param)
    InitSmartAjax("POST","AccountOpenHUFAjax.aspx",Param,"application/x-www-form-urlencoded","text", Success,Failure);
    function Success(data)
    {
        if(data.trim()!="")
        {
            // alert(data);
            $(".modal-overlay").hide();
            window.location.href=window.location.href
        }
    }
    function Failure()
    {
        alert("failure");   
    }
}
function ToggleButton()
{
    var AutoRefNo=$("#CPRAutoRefNoHidden").val().trim();
    var Param="Status=1&CPRName="+$("#RetrieveCoparcenerName_1").val()+"&Gender="+$("#RetrieveCoparcenerGenderDDL_1").val()+"&CPRRelation="+$("#RetrieveCoparcenerRelationDDL_1").val()+"&CPRMember="+$("#RetrieveCoparcenerMemberDDL_1").val()+"&DOB="+$("#RetrieveCoparcenerDOB_1").val()+"&AutoRefNo="+AutoRefNo;
    // alert(Param)
    InitSmartAjax("POST","AccountOpenHUFAjax.aspx",Param,"application/x-www-form-urlencoded","text", Success,Failure);
    function Success(data)
    {
        if(data.trim()!="")
        {
            alert(data);
            $(".modal-overlay").hide();
        }
    }
    function Failure()
    {
        alert("failure");   
        $(".modal-overlay").hide();
    }
}
function isNumberKey(evt) {
    var charCode = (evt.which) ? evt.which : evt.keyCode;     
    if (charCode > 31 && (charCode < 48 || charCode > 57)) {
        return false; 
    }
    return true;  
} 

 function isDate(txtDate) {
    var currVal = txtDate;
    if (currVal === '') {
        return false; // Empty input is invalid
    }

    var rxDatePattern = /^(\d{1,2})(\/|-)(\d{1,2})(\/|-)(\d{4})$/; 
    var dtArray = currVal.match(rxDatePattern);
    if (dtArray === null) {
        return false; 
    }
    var dtDay = parseInt(dtArray[1], 10);
    var dtMonth = parseInt(dtArray[3], 10);
    var dtYear = parseInt(dtArray[5], 10);


    if (dtMonth < 1 || dtMonth > 12) {
        return false; // Invalid month
    } else if (dtDay < 1 || dtDay > 31) {
        return false; // Invalid day
    } else if ((dtMonth === 4 || dtMonth === 6 || dtMonth === 9 || dtMonth === 11) && dtDay === 31) {
        return false; 
    } else if (dtMonth === 2) {
        var isLeap = (dtYear % 4 === 0 && (dtYear % 100 !== 0 || dtYear % 400 === 0));
        if (dtDay > 29 || (dtDay === 29 && !isLeap)) {
            return false;
        }
    }
    var inputDate = new Date(dtYear, dtMonth - 1, dtDay); 

    var today = new Date();
    today.setHours(0, 0, 0, 0); 

    if (inputDate > today) {
        return false; 
    }

    return true;  
}
function getAge(birthDate) {
    var today = new Date();
    var age = today.getFullYear() - birthDate.getFullYear();
    var m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    return age;
}

function DoDOBCheck(Dobid)
{
    if($("#"+Dobid).val() == "")
    {
        return false;
    }
    else if($("#"+Dobid).val() != "" && $("#"+Dobid).val().length<10)
	{
		InstaAlert("Please Enter Valid DOB",Dobid);
		$("#"+Dobid).val("");
		return false;
    }
    else if($("#"+Dobid).val() != "" && CompareTwoDate(Dobid,Dobid) == false)
    {
        InstaAlert("Please Enter Valid DOB",Dobid);
		$("#"+Dobid).val("");
		return false;
    }
	else 
	{
        var Path="DOB="+$("#"+Dobid).val().split('/')[2]+$("#"+Dobid).val().split('/')[1]+$("#"+Dobid).val().split('/')[0];
        InitSmartAjax("POST","DobCheck.ashx",Path,"application/x-www-form-urlencoded","text",success18,failure18)
        function success18(data18,status18)
        {
            var DOBData = $.parseJSON(data18);
			if(parseInt(DOBData.Status) <= 0)
			{
				InstaAlert("Minor cannot be open the account in this medium. Please submit the physical form in our Branch.",Dobid);
				return false;
			}
        }
        function failure18(data18,status18)
        {
            InstaAlert("failure");
        } 
        return true;
	}
}
let isAlertVisible = false; 
var FocusId="";
function InstaAlert(mess,Idname) {     
    FocusId=Idname;
   
    var alertBox = document.getElementById("toast-container");
    $(".txtcls").css({ "border-bottom": "1px solid gainsboro" });
    $("#"+FocusId).focus().css({"border-bottom":"1px solid red"}); 
     $('.message').html(mess);
    if (isAlertVisible) return;  

    isAlertVisible = true;  
   $(".toast-container").show();
    // alertBox.style.display = "block"; 
    //alertBox.style.opacity = "1"; 
    //alertBox.style.right = "20px"; 
    // alertBox.style.top = "40%"; 
 
    setTimeout(function() {
        closeAlert();
    }, 6000); 
}

function closeAlert() {
    var alertBox = document.getElementById("bubbleAlert");
       
    //alertBox.style.opacity = "0"; 
    //alertBox.style.right = "-300px";  
    $(".toast-container").hide();
    $("#"+FocusId).focus().css({"border-bottom":"1px solid gainsboro"});
        isAlertVisible = false;
    // setTimeout(function() { 
    //     alertBox.style.display = "none"; 
    //     $("#"+FocusId).focus().css({"border":"1px solid gainsboro"});
    //     isAlertVisible = false;  
    // }, 500); 
}
// function HUFPan(panno)
// {     
//     return(/^[A-Z]{3}[H]{1}[A-Z]{1}[0-9]{4}[A-Z]{1}$/.test(panno));
// }
function isNormalPan(pan) {
    if (!pan) return false;
    const cleanPan = pan.toUpperCase();
    // Pattern: 3 Letters, P, 1 Letter, 4 Digits, 1 Letter
    const normalPanRegex = /^[A-Z]{3}P[A-Z][0-9]{4}[A-Z]$/;
    return normalPanRegex.test(cleanPan);
}