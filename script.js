function switchPage(from,to){
    document.getElementById(from).classList.remove("active");
    document.getElementById(from).classList.add("page");
    document.getElementById(to).classList.remove("page");
    document.getElementById(to).classList.add("active");
}

function goOTP(){
    switchPage("login","otp");
}

function openDashboard(){
    switchPage("otp","dashboard");
}

function openElectricity(){
    switchPage("dashboard","electricityHome");
}

function openGas(){
    switchPage("dashboard","gasPage");
}

function openTax(){
    switchPage("dashboard","taxPage");
}

function backDashboard(){
    switchPage("electricityHome","dashboard");
    switchPage("gasPage","dashboard");
    switchPage("taxPage","dashboard");
}

function billSummary(){
    switchPage("electricityHome","billSummary");
}

function billDetails(){
    switchPage("billSummary","billDetails");
}

function paymentPage(){
    switchPage("billDetails","paymentPage");
}

function processPayment(){
    switchPage("paymentPage","processing");
    setTimeout(()=>{
        switchPage("processing","receipt");
    },3000);
}

function complaintStep1(){
    switchPage("electricityHome","complaint1");
}

function complaintStep2(){
    switchPage("complaint1","complaint2");
}

function gasPayment(){
    switchPage("gasPage","processing");
    setTimeout(()=>{
        switchPage("processing","receipt");
    },3000);
}

function taxPayment(){
    switchPage("taxPage","processing");
    setTimeout(()=>{
        switchPage("processing","receipt");
    },3000);
}