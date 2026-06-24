$(document).ready(function()
{               
     
    if($("#student-table tbody tr").length>=9)        
    {
        const overFlow=document.getElementsByClassName("table-responsive-container")[0];
        overFlow.style.overflow="scroll";
        overFlow.style.height="450px";
    }
    if ($("#Message_Container").html() != "") { InstaAlert($("#Message_Container").html(), "AcPantxt"); }
    var JsonData=jQuery.parseJSON($("#RegBranchHidden").val());
    var reg=JsonData.Region
    var brn=JsonData.Branch
    var Attachlist=""; 
    Attachlist +="<option value='0'>----Select Region----</option>";
    Attachlist +="<option value='100000000'>ALL</option>";
    $.each(reg,function(index,Reportobj)
    {
        var count=index+0;
        Attachlist +="<option value='"+Reportobj.Value+"'>"+Reportobj.Text+"</option>";
    });    
    $("#RegionDDl").append(Attachlist);
    $("#BranchDDl").append('<option value="00">----Select Branch----</option>');
    $("#RegionDDl").change(function()
    {
        $("#BranchDDl").html("");
        if($("#RegionDDl").val()!="0")
        {
            var CBranch=brn.filter(function (element) {return element.Region.trim() == $("#RegionDDl option:selected").text().trim()});
            $("#BranchDDl").html("");       
            $("#BranchDDl").append('<option value="00">----Select Branch----</option>'); 
            $("#BranchDDl").append('<option value="100000000" selected>ALL</option>');             
            $.each(CBranch,function(index,obj)
            {
                $("#BranchDDl").append('<option value=' + obj.ActualValue +'>' +obj.Text +'</option>');      
            });
        }
        else
        {
            $("#BranchDDl").append('<option data-value="00" value="00">----Select Branch---</option>');
        }
    });
    $("#BranchDDl").change(function(){
        $("#BranchHidden").val($("#BranchDDl").val());
    });   
    $("#RegionDDl").change(function(){
        $("#Reghidden").val($("#RegionDDl").val());
    });
    if($("#RegionHidden").val()!=""){
        $("#RegionDDl").val($("#RegionHidden").val()).change();
    }
    if($("#BranchHidden").val()!=""){
        $("#BranchDDl").val($("#BranchHidden").val());
    } 
        
    TypeDDL();    
                
    if ($("#radioOnlineData").is(":checked")) 
    {
        $(".New-container").show();
        $(".NewDataContainer").show();
        $("#ExistingdataDiv").hide();   
    }  
    const $regionDDL = $("#RegionDDl");
    const $branchDDL = $("#BranchDDl");
     
    $regionDDL.on("change", function() {
        if ($regionDDL.val() === "100000000") {
            $branchDDL.val("100000000");
        }
    });     
    // $regionDDL.trigger("change");
});
function TypeDDL() 
{     
    var selectedType = $('#selectType').val();     
    $('#RegionDDl').closest('.form-group').hide();
    $('#BranchDDl').closest('.form-group').hide();
    $('#AcOnlinebranchRefNo').closest('.form-group').hide();
    if (selectedType === "1") 
    {                
        $('#RegionDDl').closest('.form-group').show();
        $('#BranchDDl').closest('.form-group').show();
        // $("#RegionDDl").val("100000000")
		// $("#BranchDDl").val("100000000");
    } else if (selectedType === "2") {         
        $('#AcOnlinebranchRefNo').closest('.form-group').show();
    }     
}
function InstrContinousClick()
{
    if($("#InstaRegionddl").val()=="0")
    {
        InstaAlert("please Select Region...!","InstaRegionddl");
        return false;
    }
    else if($("#InstaBranchddl").val()=="0")
    {
        InstaAlert("please Select Branch...!","InstaBranchddl");
        return false;
    }
    else
    {
        return true;
    }
}
let isAlertVisible = false; 
var FocusId="";
function InstaAlert(mess,Idname) {     
    FocusId=Idname;
   
    var alertBox = document.getElementById("bubbleAlert");
    $("#"+FocusId).focus().css({"border":"1px solid red"}); 
     $('#Message-pop-up').html(mess);
    if (isAlertVisible) return;  

    isAlertVisible = true;  

   
    alertBox.style.display = "block"; 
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
    
    setTimeout(function() { 
        alertBox.style.display = "none"; 
        $("#"+FocusId).focus().css({"border":"1px solid gainsboro"});
        isAlertVisible = false;  
    }, 500); 
}
 
function OnlineDataViewClick()
{
     
    $("#Message_Container,#MsgContainer,#NewAcMsgContainer").html("");
    $(".New-container,.records-container").show();
    $(".Exist-container").hide();
       
}
function LinKClick()
{
    $(".lmask").show();
}
function CloseXclick()
{
    $(".AcOnlinediv").hide();
    $("#AppendRowid").html("");
}  
function AcOnlineClick()
{
    var Region=($("#RegionDDl").val());
	$("#RegionHidden").val(Region);
	var Branch=($("#BranchDDl").val());
	$("#BranchHidden").val(Branch);

    if($("#selectType").val()=="0") 
    {
        alert("Select Type...!","selectType");
        $('#selectType').focus();
        return false; 
    }
    if($("#selectType").val()=="1")
    {
        if($("#RegionDDl").val()=="0")                                                                    
        {
            alert("Select Region...!","RegionDDl");
            $('#RegionDDl').focus();
            return false;
        } 
        if($("#BranchDDl").val()=="00")                                                                    
        {
            alert("Select Branch...!","BranchDDl");
            $('#BranchDDl').focus();
            return false;
        } 
    }
    if($("#selectType").val()=="2")
    {
        if($("#AcOnlinebranchRefNo").val()=="")                                                                    
        {
            alert("Enter BranchRefNumber...!","AcOnlinebranchRefNo");
            $('#AcOnlinebranchRefNo').focus();
            return false;
        } 
    }
      
    var Flag = "";
    var MasterRefNo = "";
    var Branch = "";
    var Region = "";
    
    MasterRefNo = "";
    Branch = "";
    Region = "";
    
    var selectTypeValue = $("#selectType").val();
    var regionDDLValue = $("#RegionHidden").val();
    var branchDDLValue = $("#BranchHidden").val();


    if (selectTypeValue === "1") {
        
        if (regionDDLValue === "100000000" && branchDDLValue === "100000000") 
        {
            Flag = "2";         
        } 
        else if (regionDDLValue !== "" && branchDDLValue === "100000000") 
        {
            Flag = "3";  
            Region = regionDDLValue;
            Branch = branchDDLValue;       
        } 
        else
        {         
            Flag = "1";
            Region = regionDDLValue;
            Branch = branchDDLValue;
        }
    }
    else if (selectTypeValue === "2") {     
        Flag = "4";
        MasterRefNo = $("#AcOnlinebranchRefNo").val().trim();     
    }
    $("#FlagOption").val(Flag);     
    // return false;
         
    //     var param="Status=1&OptFlag="+Flag+"&Region="+Region+"&branch="+Branch+"&MasterRefNo="+MasterRefNo;     
    //     InitSmartAjax("POST","AccountOpenLoginAjax.aspx",param,"application/x-www-form-urlencoded","text",success8,failure8)
    //     function success8(data)
    //     {             
    //         if (data.trim() !== "") 
    //         {                        
    //             $("#AppendRowid").html(data);  
    //             $(".loader-container").hide();   
    //             $(".Loader-div").hide()                                            
    //         }
    //         else
    //         {
    //             alert("No Record Found");
    //             $("#AppendRowid").html("");
    //             $(".loader-container").hide();
    //         }      
    //     }
    //     function failure8(data)
    //     {
    //         alert("failure");         
    //         $(".Loader-div").hide()
    //         $(".loader-container").hide();
    //     }   
         
    // $(".Loader-div").show()             ;
}

function OnlineDataAjaxClick(
    ac_region, ac_branch, Ac_First_Hol_PAN_No, Ac_Entry_Usr, Ac_First_Holder_Name,
    Ac_Mobile_No, Ac_Email_ID, Ac_type, Ac_Address1, Ac_Address2, Ac_Address3,
    Ac_Address4, Ac_Pin, Ac_Mstr_RefNo, Ac_Second_Holder_Name, Ac_Third_Holder_Name
)
{       
    $(".Loader-div").show();
    var param = "Status=2";     
    param += "&Region=" + ac_region;
    param += "&Branch=" + ac_branch;
    param += "&PAN_No=" + Ac_First_Hol_PAN_No;
    param += "&EntryUser=" + Ac_Entry_Usr;
    param += "&FirstHolderName=" + Ac_First_Holder_Name;
    param += "&MobileNo=" + Ac_Mobile_No;
    param += "&EmailID=" + Ac_Email_ID;
    param += "&AccountType=" + Ac_type;
    param += "&Address1=" + Ac_Address1;
    param += "&Address2=" + Ac_Address2;
    param += "&Address3=" + Ac_Address3;
    param += "&Address4=" + Ac_Address4;
    param += "&Pin=" + Ac_Pin;
    param += "&MasterRefNo=" + Ac_Mstr_RefNo;
    param += "&SecondHolderName=" + Ac_Second_Holder_Name;
    param += "&ThirdHolderName=" + Ac_Third_Holder_Name;
    InitSmartAjax("POST","AccountOpenLoginAjax.aspx",param,"application/x-www-form-urlencoded","text",success,failure);
    function success(data)
    {     
        // alert(data)        
        if(data!="")
        {  
            $(".Loader-div").hide();   
            var data=data.split("|");
            if(data[0]=="OK")
            {
                window.location.href="AccountOpenHolder_1.aspx";                
            }
            else if(data[0]=="NOTOK")
            {
                alert(data[1]);
                return false;
            }
            else if(data[0]=="Invalid")
            {
                alert("Invalid Data");
                return false;
            }
        }   
    }
    function failure(data)
    {
        $(".Loader-div").hide();
    } 
}
function EditClick()
{    
    $(".lmask").show();    
    $(".NewDataContainer").show();
    $("#ExistingdataDiv").hide();
    if ($("#radioEdit").is(":checked")) 
    {         
        $("#Message_Container").html("");
        $("#ExistingBtnId").click();
    }               
}
function EditCloseXclick()
{
    $(".Track-Ack").hide();
    $("#acMobiletxt").val("");
}



function MobileCheck()
{
    $("#Message_Container").val("");
    if($.trim($("#acMobiletxt").val()) == "")
    {
        InstaAlert("Please,Enter Your Mobile Number","acMobiletxt");
        return false;
    }
    // else if(Number($("#acMobiletxt").val()) == false)
    // {
    //     InstaAlert("Please,Enter valid Mobile Number","acMobiletxt");
    //     return false;
    // }
    // else if($("#acMobiletxt").val().length < 10 || ($("#acMobiletxt").val().substr(0,1)!=6 && $("#acMobiletxt").val().substr(0,1)!=7 && $("#acMobiletxt").val().substr(0,1)!=8 && $("#acMobiletxt").val().substr(0,1)!=9))
    // {
    //     InstaAlert("Please, Enter valid Mobile Number","acMobiletxt");
    //     return false;
    // }
    // else if($("#acMobiletxt").val().length == 10 && ($("#acMobiletxt").val() == "9999999999" || $("#acMobiletxt").val() == "8888888888" || $("#acMobiletxt").val() == "7777777777" || $("#acMobiletxt").val() == "6666666666"))
    // {
    //     InstaAlert("Please, Enter valid Mobile Number","acMobiletxt");
    //     return false;
    // }
    else
    {
        $(".lmask").show();
    }
} 
var FocusId="";
function InstaAlert(mess,Idname) {     
    FocusId=Idname;
   
    var alertBox = document.getElementById("bubbleAlert");
    $("#"+FocusId).focus().css({"border":"1px solid red"}); 
     $('#Message-pop-up').html(mess);
    if (isAlertVisible) return;  

    isAlertVisible = true;  

   
    alertBox.style.display = "block"; 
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
    alertBox.style.display = "none"; 
        $("#"+FocusId).focus().css({"border":"1px solid gainsboro"});
        isAlertVisible = false;  
    // setTimeout(function() { 
        
    // }, 500); 
}

function AcBackclick()
{
    $(".lmask").show();
    window.location.href="AccountOpenHome.aspx";
}