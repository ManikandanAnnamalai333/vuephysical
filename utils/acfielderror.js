$(document).ready(function() {
    $('#nriacopenAddressddl').on('input blur', function () {
        
        if ($("#nriacopenAddressddl").val() == "0") {
            showError("nriacopenAddressddl", "HaddressddlError", "Please, Select Your Address Proof...!");
            return false;
        }
        hideError("nriacopenAddressddl", "HaddressddlError");
        return true;
    });

	
    $('#nriaddresstxt1').on('input blur', function () {
        
        if ($("#nriaddresstxt1").val() == "") {
            showError("nriaddresstxt1", "Haddress1Error", "Please, Enter Building name/ Appt name/ Block/ Door No details in Address line 1");
            return false;
        }
		//else if(trim($("#nriaddresstxt1").val()) == false || trim($("#nriaddresstxt1").val()).length < 3)
		//{
        //    showError("nriaddresstxt1", "Haddress1Error", "Please, Enter Building name/ Appt name/ Block/ Door No details in Address line 1");
        //    return false;
        //}
        hideError("nriaddresstxt1", "Haddress1Error");
        return true;
    });

	$('#nriaddresstxt2').on('input blur', function () {
        
        if($("#nriaddresstxt2").val() != "" && trim($("#nriaddresstxt2").val()).length < 3)
		{
            showError("nriaddresstxt2", "Haddress2Error", "Please, Enter Building name/ Appt name/ Block/ Door No details in Address line 2");
            return false;
        }
        hideError("nriaddresstxt2", "Haddress2Error");
        return true;
    });

	$('#nriaddresstxt3').on('input blur', function () {
        
        if($("#nriaddresstxt3").val() != "" && trim($("#nriaddresstxt3").val()).length < 3)
		{
            showError("nriaddresstxt3", "Haddress3Error", "Please, Enter Building name/ Appt name/ Block/ Door No details in Address line 3");
            return false;
        }
        hideError("nriaddresstxt3", "Haddress3Error");
        return true;
    });

	$('#nriaddressCitytxt').on('input blur', function () {
        
       if($.trim($("#nriaddressCitytxt").val()) == "")
	    {
            showError("nriaddressCitytxt", "HCityError", "Please, Enter City...!");
            return false;
        }
		//else if(trim($("#nriaddressCitytxt").val()) == false || trim($("#nriaddressCitytxt").val()).length < 3)
		//{
        //    showError("nriaddressCitytxt", "HCityError", "Please, Enter Valid City...!");
        //    return false;
        //}
        hideError("nriaddressCitytxt", "HCityError");
        return true;
    });

	$('#nriacopenCountryddl').on('input blur', function () {
        
        if ($("#nriacopenCountryddl").val() == "0") {
            showError("nriacopenCountryddl", "HCountryError", "Please, Select Your Country...!");
            return false;
        }
        hideError("nriacopenCountryddl", "HCountryError");
        return true;
    });

	$('#nriaddressPincodetxt').on('input blur', function () {
        
        if ($("#nriaddressPincodetxt").val() == "") {
            showError("nriaddressPincodetxt", "HpincodeError", "Please, Enter pincode...!");
            return false;
        }
		//else if( $("#nriacopenCountryddl").val()=="101" && (Number($("#nriaddressPincodetxt").val()) == false || $("#nriaddressPincodetxt").val().length < 6))
		// {
        //    showError("nriaddressPincodetxt", "HpincodeError", "Please, Enter Your valid Pincode");
        //    return false;
        //}
        hideError("nriaddressPincodetxt", "HpincodeError");
        return true;
	});

	$('#nriacopenStateddl').on('input blur', function () {

				if($("#nriacopenCountryddl").val() =="101" && $("#nriacopenStateddl").val() == "0")
        	    {
				showError("nriacopenStateddl", "HstateError", "Please, Select State");
				return false;
				}
			hideError("nriacopenStateddl", "HstateError");
			return true;
    });

				$('#nriacopenoverseasAddressddl').on('input blur', function() {

				if($("#nriacopenoverseasAddressddl").val() == "0")
				{
				showError("nriacopenoverseasAddressddl", "HOaddprfError", "Please, Select Address proof");
				return false;
			}
			hideError("nriacopenoverseasAddressddl", "HOaddprfError");
			return true;
			});
	$('#nrioverseasaddresstxt1').on('input blur', function () {
        
        if ($("#nrioverseasaddresstxt1").val() == "") {
            showError("nrioverseasaddresstxt1", "Oaddress1Error", "Please, Enter Building name/ Appt name/ Block/ Door No details in Address line 1");
            return false;
        }
		//else if(trim($("#nrioverseasaddresstxt1").val()) == false || trim($("#nrioverseasaddresstxt1").val()).length < 3)
		//{
        //    showError("nrioverseasaddresstxt1", "Oaddress1Error", "Please, Enter Building name/ Appt name/ Block/ Door No details in Address line 1");
        //    return false;
        //}
        hideError("nrioverseasaddresstxt1", "Oaddress1Error");
        return true;
    });

	$('#nrioverseasaddresstxt2').on('input blur', function () {
        
        if($("#nrioverseasaddresstxt2").val() != "" &&  trim($("#nrioverseasaddresstxt2").val()).length < 3)
		{
            showError("nrioverseasaddresstxt2", "Oaddress2Error", "Please, Enter Building name/ Appt name/ Block/ Door No details in Address line 2");
            return false;
        }
        hideError("nrioverseasaddresstxt2", "Oaddress2Error");
        return true;
    });

	$('#nrioverseasaddresstxt3').on('input blur', function () {
        
        if($("#nrioverseasaddresstxt3").val() != "" &&  trim($("#nrioverseasaddresstxt3").val()).length < 3)
		{
            showError("nrioverseasaddresstxt3", "Oaddress3Error", "Please, Enter Building name/ Appt name/ Block/ Door No details in Address line 3");
            return false;
        }
        hideError("nrioverseasaddresstxt3", "Oaddress3Error");
        return true;
    });

	$('#nrioverseasaddressCitytxt').on('input blur', function () {
        
       if($.trim($("#nrioverseasaddressCitytxt").val()) == "")
	    {
            showError("nrioverseasaddressCitytxt", "OCityError", "Please, Enter City...!");
            return false;
        }
       //else if (trim($("#nrioverseasaddressCitytxt").val()) == false || trim($("#nrioverseasaddressCitytxt").val()).length < 3)
	   // {
       //     showError("nrioverseasaddressCitytxt", "OCityError", "Please, Enter Valid City...!");
       //     return false;
       // }
        hideError("nrioverseasaddressCitytxt", "OCityError");
        return true;
    });

	$('#nrioverseasacopenStateddl').on('input blur', function () {
        
        if ($("#nrioverseasacopenStateddl").val() == "0") {
            showError("nrioverseasacopenStateddl", "OCountryError", "Please, Select Your Country...!");
            return false;
        }
        hideError("nrioverseasacopenStateddl", "OCountryError");
        return true;
    });

	$('#nrioverseasaddressPincodetxt').on('input blur', function () {
        
        if ($("#nrioverseasaddressPincodetxt").val() == "") {
            showError("nrioverseasaddressPincodetxt", "OpincodeError", "Please, Enter pincode...!");
            return false;
        }
		
        hideError("nrioverseasaddressPincodetxt", "OpincodeError");
        return true;
    });
	$('#nriacopenOccupationddl').on('input blur', function () {
        
        if( $("#nriacopenOccupationddl").val()=="0") {
            showError("nriacopenOccupationddl", "HoccError", "Please, Select Your Occupation...!");
            return false;
        }
        hideError("nriacopenOccupationddl", "HoccError");
        return true;
    });

	$('#nriacopenAnnuIncomeddl').on('input blur', function () {
        
        if( $("#nriacopenAnnuIncomeddl").val()=="0") {
            showError("nriacopenAnnuIncomeddl", "HincomeError", "Please, Select Your Annual Income...!");
            return false;
        }
        hideError("nriacopenAnnuIncomeddl", "HincomeError");
        return true;
    });

	$('#nriacopenCitizenshipddl').on('input blur', function () {
        
        if( $("#nriacopenCitizenshipddl").val()=="0") {
            showError("nriacopenCitizenshipddl", "HcityzError", "Please, Select Your Citizenship...!");
            return false;
        }
        hideError("nriacopenCitizenshipddl", "HcityzError");
        return true;
    });

	$('#nriacopenAccountperddl').on('input blur', function () {
        
        if( $("#nriacopenAccountperddl").val()=="0") {
            showError("nriacopenAccountperddl", "HacctypeError", "Please, Select Your Account...!");
            return false;
        }
        hideError("nriacopenAccountperddl", "HacctypeError");
        return true;
    });

	$('#nriFatherNametxt').on('input blur', function () {
        
        if( $("#nriFatherNametxt").val()=="") {
            showError("nriFatherNametxt", "HfatherError", "Please, Enter Your Father Name...!");
            return false;
        }
        hideError("nriFatherNametxt", "HfatherError");
        return true;
	});

	$('#nriMotherNametxt').on('input blur', function () {

        if($("#nriMotherNametxt").val() =="") {
            showError("nriMotherNametxt", "HmotherError", "Please, Enter Your Mother Name...!");
            return false;
            }
        hideError("nriMotherNametxt", "HmotherError");
        return true;
	});
	$('#nriSpouseNametxt').on('input blur', function () {

        if($("#nriSpouseNametxt").val() =="" && $("#acmarried").prop("checked") == true) {
            showError("nriSpouseNametxt", "HspouseError", "Please, Enter Your Spouse Name...!");
            return false;
            }
        hideError("nriSpouseNametxt", "HspouseError");
        return true;
	});

	$('#nribankifsccode ').on('input blur', function () {
        
        if($("#nribankifsccode").val() =="") {
            showError("nribankifsccode", "ifscError", "Please, Enter Your Bank IFSC Code");
            return false;
            }
			//else if($("#nribankifsccode").val().length != 11 || Ifsc($("#nribankifsccode").val()) == false || parseInt($("#nribankifsccode").val(),11) <= 0)
			//{
			//showError("nribankifsccode", "ifscError", "Please, Enter valid Bank IFSC Code");
            //return false;
            //}
        hideError("nribankifsccode", "ifscError");
        return true;
	});

	
	$('#nriacopenBanknameddl').on('input blur', function () {

        if($("#nriacopenBanknameddl").val() =="0") {
            showError("nriacopenBanknameddl", "AccbanknameError", "Please, Select Your Bank name");
            return false;
            }
        hideError("nriacopenBanknameddl", "AccbanknameError");
        	return true;
        	});
	$('#Accountnotxt').on('input blur', function () {

        if($("#Accountnotxt").val() =="") {
            showError("Accountnotxt", "AccnoError", "Please, Enter Your Bank Account Number");
            return false;
            }
        hideError("Accountnotxt", "AccnoError");
        return true;
	});
	$('#AccountMicrcodetxt').on('input blur', function () {

        if ($("#AccountMicrcodetxt").val() == "" ) {
            showError("AccountMicrcodetxt", "MicrError","Please, Enter Your Bank micr code...!");
            return false;
        }
		//else if(Number($("#AccountMicrcodetxt").val()) == false || parseInt($("#AccountMicrcodetxt").val(), 10) <= 0 || $("#AccountMicrcodetxt").val().length < 9) {
        //    showError("AccountMicrcodetxt", "MicrError", "Please, Enter Your Bank valid micr code");
        //    return false;
        //    }
        hideError("AccountMicrcodetxt", "MicrError");
        return true;
	});
	$('#BankAddress1').on('input blur', function () {
        
        if ($("#BankAddress1").val() == "") {
        	showError("BankAddress1", "Baddress1Error", "Please, Enter Building name/ Appt name/ Block/ Door No details in Address line 1");
            return false;
        }
		//else if(trim($("#BankAddress1").val()) == false || trim($("#BankAddress1").val()).length < 3)
		//{
        //    showError("BankAddress1", "Baddress1Error", "Please, Enter Building name/ Appt name/ Block/ Door No details in Address line 1");
        //    return false;
        //}
        hideError("BankAddress1", "Baddress1Error");
        return true;
    });

	$('#BankAddress2').on('input blur', function () {
        
        if($("#BankAddress2").val() != "" && trim($("#BankAddress2").val()).length < 3)
		{
            showError("BankAddress2", "Baddress2Error", "Please, Enter Building name/ Appt name/ Block/ Door No details in Address line 2");
            return false;
        }
        hideError("BankAddress2", "Baddress2Error");
        return true;
    });

	$('#BankAddress3').on('input blur', function () {
        
        if($("#BankAddress3").val() != "" && trim($("#BankAddress3").val()).length < 3)
		{
            showError("BankAddress3", "Baddress3Error", "Please, Enter Building name/ Appt name/ Block/ Door No details in Address line 3");
            return false;
        }
        hideError("BankAddress3", "Baddress3Error");
        return true;
    });

	$('#BankAddress4').on('input blur', function () {
        
       if($.trim($("#BankAddress4").val()) == "")
	    {
            showError("BankAddress4", "BCityError", "Please, Enter City...!");
            return false;
        }
		//else if(trim($("#BankAddress4").val()) == false || trim($("#BankAddress4").val()).length < 3)
		//{
        //    showError("BankAddress4", "BCityError", "Please, Enter Valid City...!");
        //    return false;
        //}
        hideError("BankAddress4", "BCityError");
        return true;
    });

	$('#BankAddressPincode').on('input blur', function () {
        
        if($("#BankAddressPincode").val() == "") {
            showError("BankAddressPincode", "BpincodeError", "Please, Enter pincode...!");
            return false;
        }
		
        hideError("BankAddressPincode", "BpincodeError");
        return true;
	});
//	$('#RbiRefno').on('input blur', function () {

//        if($("#RbiRefno").val() == "") {
//            showError("RbiRefno", "RpirefnoError", "Please, Enter RBI Reference number");
//            return false;
//            }

//        hideError("RbiRefno", "RpirefnoError");
//        return true;
//});
//$('#RbiApprovalDate').on('input blur', function () {
        
//        if($("#RbiApprovalDate").val() == "") {
//            showError("RbiApprovalDate", "RbidateError", "Please, Enter  RBI Approval Date...!");
//            return false;
//        }
//		//else if($("#RbiApprovalDate").val().length<10)
//		//{
//        //    showError("RbiApprovalDate", "RbidateError", "Please, Enter valid  RBI Approval Date...!");
//        //    return false;
//        //}
		
//        hideError("RbiApprovalDate", "RbidateError");
//        return true;
//	});
	$('#nriCountryResidenceddl1').on('input blur', function () {
        
        if($("#nriCountryResidenceddl1").val() == "0") {
            showError("nriCountryResidenceddl1", "FatcaCunresError", "Please, Select Your Country Residence");
            return false;
        }
		
        hideError("nriCountryResidenceddl1", "FatcaCunresError");
        return true;
	});
	$('#nriCountryBirthddl1').on('input blur', function () {
        
        if($("#nriCountryBirthddl1").val() == "0") {
            showError("nriCountryBirthddl1", "FatcaCunbirthError", "Please, Select Your Country Birth");
            return false;
        }
		
        hideError("nriCountryBirthddl1", "FatcaCunbirthError");
        return true;
	});

	$('#FatcaTaxtxtid1').on('input blur', function () {
        
       if(($("#UsResidentBoxY1").prop("checked") ==true || $("#UsCitizenBoxY1").prop("checked") ==true || $("#UsGreenCardBoxY1").prop("checked") ==true) && $("#FatcaTaxtxtid1").val() =="")
       	{
            showError("FatcaTaxtxtid1", "FatcaTaxError", "Please, Enter Your Tax Identification Number");
            return false;
        }
		
        hideError("FatcaTaxtxtid1", "FatcaTaxError");
        return true;
	});

	$('#OtherCountry1').on('input blur', function () {
        
        if($("#UsOtherBoxY1").prop("checked")==true && $("#OtherCountry1").val()=="0") {
            showError("OtherCountry1", "FatcaCunOthError", "Please, Select Your any other Country");
            return false;
        }
		
        hideError("OtherCountry1", "FatcaCunOthError");
        return true;
	});

	
	function showError(input, error, message) {
	    $(".txtcls").removeClass('error').addClass('success');
	    $("#" + input).removeClass('success').addClass('error');
	    $(".error-message").text("").hide();
        $("#" + error).text(message).show();
        
    }

    function hideError(input, error) {
        $("#"+input).removeClass('error').addClass('success');
        $("#"+error).hide();
    }
	});

	






	






