function validation(){
    var name= document.getElementById('exampleInput1').value;
    var email= document.getElementById('exampleInputEmail1').value;
    var number= document.getElementById('exampleInputEmail2').value;
    var password= document.getElementById('exampleInputPassword1').value;
    var cpassword= document.getElementById('exampleInputPassword2').value;

    var namecheck= /^[A-Za-z ]{2,}$/;
    var emailcheck= /^[A-Za-z0-9._]{3,}@[A-Za-z0-9]{3,}[.]{1}[A-Za-z]{2,6}$/;
    var numbercheck= /^[6789][0-9]{9}$/;
    var passwordcheck= /^[A-Za-z0-9!@#$%^&*_]{8,16}$/;

    // use if when condition is true
    if(namecheck.test(name)){
        document.getElementById('error-name').innerHTML= "";
    }
    // use else when condition is false... then the program will not be submit and it will show error message
    else{
        document.getElementById('error-name').innerHTML= "Use alphabets only";
        return false;
    }
    if(emailcheck.test(email)){
        document.getElementById('error-email').innerHTML= "";
    }
    else{
        document.getElementById('error-email').innerHTML= "Invalid syntax. Example: abc@xyz.com";
        return false;
    }
    if(numbercheck.test(number)){
        document.getElementById('error-number').innerHTML= "";
    }
    else{
        document.getElementById('error-number').innerHTML= "Please enter valid 10 digit number";
        return false;
    }
    if(passwordcheck.test(password)){
        document.getElementById('error-password').innerHTML= "";
    }
    else{
        document.getElementById('error-password').innerHTML= "Minimum 8 characters should be there. Please use alphabets, numbers, special characters only";
        return false;
    }
    if(cpassword.match(password)){
        document.getElementById('error-c-password').innerHTML= "";
    }
    else{
        document.getElementById('error-c-password').innerHTML= "Password does not match";
        return false;
    }
}
function validation1(){
    var name= document.getElementById('exampleName1').value;
    var address= document.getElementById('exampleInputAddress1').value;
    var state= document.getElementById('exampleInputEmail2').value;
    var pincode= document.getElementById('exampleInputPassword1').value;
    var payment= document.getElementById('disabledTextInput').value;

    var namecheck= /^[A-Za-z ]{2,}$/;
    var address,check= /^[A-Za-z0-9]{3,}$/;
    var state,check= /^[A-Za-z]{2,}$/;
    var pincode,check= /^[0-9]{6,}$/;
    var payment,check= /^[ ]{0,}$/;

    // use if when condition is true
    if(namecheck.test(name)){
        document.getElementById('error-full-name').innerHTML= "";
    }
    // use else when condition is false... then the program will not be submit and it will show error message
    else{
        document.getElementById('error-full-name').innerHTML= "Use alphabets only";
        return false;
    }
    if(emailcheck.test(address)){
        document.getElementById('error-full-email').innerHTML= "";
    }
    else{
        document.getElementById('error-full-email').innerHTML= "Invalid addrress";
        return false;
    }
    if(numbercheck.test(state)){
        document.getElementById('error-state').innerHTML= "";
    }
    else{
        document.getElementById('error-state').innerHTML= "Please enter valid state name";
        return false;
    }
    if(passwordcheck.test(pincode)){
        document.getElementById('error-pincode').innerHTML= "";
    }
    else{
        document.getElementById('error-pincode').innerHTML= "Minimum 6 characters should be there. Please enter valid pincode";
        return false;
    }
    if(cpassword.match(payment)){
        document.getElementById('error-c-password').innerHTML= "";
    }
    else{
        document.getElementById('error-c-password').innerHTML= "Keep this box empty.";
        return false;
    }
}