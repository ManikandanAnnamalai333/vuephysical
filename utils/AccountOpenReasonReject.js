document.addEventListener("DOMContentLoaded",function()
{          
    const closeModalBtn = document.getElementById('closeModal');
    const closeModal = () => {$(".modal-overlay").hide() };
    closeModalBtn.addEventListener('click', closeModal);
    cancelButton.addEventListener('click', closeModal);
    
    $(".RejectReasoncls").on("click",function()
    {     
        let CurrentValue=$("#RejectReasonCheckboxval").val();
        if($(this).is(":checked"))
        {             
            $("#RejectReasonCheckboxval").val(CurrentValue+$(this).val()+",");
        }               
        else
        {             
            let NewValue=CurrentValue.replace($(this).val()+",","")
            $("#RejectReasonCheckboxval").val(NewValue);
        }
    })     
    const confirmBtn = document.getElementById('CONFIRMBtn');              
    confirmBtn.addEventListener('click', function() { 
        RejectReasonClick(1);               
        $("#CONFIRMBtn").show(); 
        $("#CANCELBtn").show(); 
    });     
    
    const remarks = document.getElementById("remarks");
    remarks.addEventListener("input", function() {         
        const invalidChars = this.value.match(/[^a-zA-Z0-9 ]/g);
        
        if (invalidChars) {
            InstaAlert("Only letters and numbers are allowed!","remarks");             
            this.value = this.value.replace(/[^a-zA-Z0-9 ]/g, '');
        }
    });
});
function RejectReasonClick(Type) 
{
    let message = "";
    let reasonFlag = "";
    let remarkId = "";

    switch (Type) {
        case 1: 
            remarkId = "#Remarkid";    
            
            if ($("#remarks").val().trim()=="") {
                InstaAlert("Enter Remarks","remarks");
                return false;
            }                      
            message = "Do you want to confirm?";
            reasonFlag = "C";
            break;                    
        default:
        return;
    }          
    $("#Flafstatus").html(message);
    $(".modal-overlay").show();  
    $("#ReasonFlag").val(reasonFlag);
}
function actemplateshow(Tempval)
{    
    const TempHind = Tempval;  
     
    $("#nritemplate_3").css({
        "background-color": "rgba(245, 245, 245, 0.486)",
        "pointer-events": "none"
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
    }           
}