//Trim Regex
function trim(value)  
{
    return value.replace(/^\s+|\s+$/g,"");
}

//Number Regex
// function Number(no)
// {
// 	var patt=/^\d+$/;
// 	return(patt.test(no));
// }

//Email Regex
function email(mail)
{
	var patt=/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
	return(patt.test(mail));
}

//IFSC Regex
function Ifsc(code)
{
	//var patt =/^[A-Z|a-z]{4}[0][\d]{6}$/;
	return true;//(patt.test(code));
}

//PAN no
function Pan(panno)
{
    return(/[a-zA-Z]{5}[0-9]{4}[a-zA-Z]{1}$/.test(panno));
}

//PAN no
function UPI(upiid)
{
	var patt=/^[a-zA-Z0-9\.\-]{2,256}\@[a-zA-Z][a-zA-Z]{2,64}/;
	return(patt.test(upiid));
}

//Mask Container Hide
function MaskModelClose(){$("#MaskData_Container").hide();}
function ImageMaskModelClose(){$("#ImageMaskData_Container").hide();}
function PopupMaskModelClose(){$("#PopupMaskData_Container").hide();$("#NameTxt").focus();}