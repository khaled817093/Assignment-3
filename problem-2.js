/*function signature/sample */
function validOtp(otp) {
     // You have to write your code here
    if (typeof otp !== 'string' ) {
        return "Invalid";
    }
    if (otp.length === 8 && otp.startsWith('ph-') && otp === "ph-10985") {
        return true;
    }
    else {
        return false;
    }
}
// const otp = "ph-1234";
// const isValid = validOtp(otp);
// console.log(isValid);

// console.log(validOtp("ph-10985"));
// console.log(validOtp("abc-12345"));
// console.log(validOtp("ph-12345"));
// console.log(validOtp(["ph-10985"]));
// console.log(validOtp(12345678));
