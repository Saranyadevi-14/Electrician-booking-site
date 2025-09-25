let generatedOtp = "";  
let countdown;
let timeLeft = 60;

// Function to open OTP popup
function openOtp() {
    document.getElementById("otpBox").style.display = "block";
    startTimer();
}

// Close OTP popup
function closeOtp() {
    document.getElementById("otpBox").style.display = "none";
    clearInterval(countdown);
    timeLeft = 60;
    document.getElementById("resend").textContent = "Resend (60s)";
    document.getElementById("resend").classList.add("disabled");
}

// Generate OTP
function generateOtp() {
    generatedOtp = Math.floor(1000 + Math.random() * 9000).toString();
    console.log("OTP (for testing): " + generatedOtp);
    document.getElementById("otpMessage").textContent = "📩 OTP sent to your mobile number";
}

// Timer for resend
function startTimer() {
    clearInterval(countdown);
    timeLeft = 60;
    document.getElementById("resend").textContent = "Resend ("+timeLeft+"s)";
    document.getElementById("resend").classList.add("disabled");

    countdown = setInterval(() => {
        timeLeft--;
        document.getElementById("resend").textContent = "Resend ("+timeLeft+"s)";
        if (timeLeft <= 0) {
            clearInterval(countdown);
            document.getElementById("resend").textContent = "Resend";
            document.getElementById("resend").classList.remove("disabled");
            document.getElementById("resend").onclick = function() {
                generateOtp();
                startTimer();
            };
        }
    }, 1000);
}

// Login Validation with OTP
function login() {
    let phone = document.getElementById("loginPhone").value;
    if (phone.length === 10 && !isNaN(phone)) {
        generateOtp();
        openOtp();
    } else {
        alert("❌ Please enter a valid 10-digit phone number.");
    }
}

// Phone Number Verification with OTP
function verify() {
    let phone = document.getElementById("verifyPhone").value;
    if (phone.length === 10 && !isNaN(phone)) {
        generateOtp();
        openOtp();
    } else {
        alert("❌ Enter a valid 10-digit phone number.");
    }
}

// Submit OTP check
function submitOtp() {
    let enteredOtp = 
        document.getElementById("otp1").value +
        document.getElementById("otp2").value +
        document.getElementById("otp3").value +
        document.getElementById("otp4").value;

    if (enteredOtp === generatedOtp) {
        alert("✅ OTP Verified Successfully!");
        closeOtp();
    } else {
        alert("❌ Invalid OTP, try again.");
    }
}

// Sign in Validation
function signin() {
    let email = document.getElementById("email").value;
    let pass = document.getElementById("password").value;

    if (email === "" || pass === "") {
        alert("❌ Please enter all fields.");
    } else {
        alert("✅ Signed in Successfully!");
    }
}

// Password Strength Checker
function checkStrength() {
    let pass = document.getElementById("password").value;
    let strengthMessage = document.getElementById("strengthMessage");

    if (pass.length === 0) {
        strengthMessage.textContent = "";
        return;
    }

    let strength = 0;
    if (pass.length >= 6) strength++;
    if (/[A-Z]/.test(pass)) strength++;
    if (/[0-9]/.test(pass)) strength++;
    if (/[@$!%*?&]/.test(pass)) strength++;

    if (strength <= 1) {
        strengthMessage.textContent = "Weak Password";
        strengthMessage.className = "strength weak";
    } else if (strength == 2 || strength == 3) {
        strengthMessage.textContent = "Medium Password";
        strengthMessage.className = "strength medium";
    } else {
        strengthMessage.textContent = "Strong Password";
        strengthMessage.className = "strength strong";
    }
}