var isOn = false;
function Switch(){
    var bulb_off = document.getElementById("bulb-off");
    var switch_btn = document.getElementById("switch");
    if(isOn){
        bulb_off.src = "./Images/bulb_off.jpg";
        switch_btn.textContent = "Switch to On bulb";
        isOn = false;
    }
    else{
        bulb_off.src = "./Images/bulb_on.jpg";
        switch_btn.textContent = "Switch to Off bulb";
        isOn = true;
    }
    
}


