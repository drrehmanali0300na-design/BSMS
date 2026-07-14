"use strict";

/* ==========================================================
        BANK SALARY MANAGEMENT SYSTEM
                SETTINGS JS
                PART 1
========================================================== */


/* ==========================================================
                DATE & TIME
========================================================== */

function updateDateTime() {

    const time =
    document.getElementById("currentTime");

    const date =
    document.getElementById("currentDate");

    const now =
    new Date();

    if(time){

        time.innerHTML =
        now.toLocaleTimeString(
            "en-US",
            {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit"
            }
        );

    }

    if(date){

        date.innerHTML =
        now.toLocaleDateString(
            "en-GB",
            {
                day: "2-digit",
                month: "long",
                year: "numeric"
            }
        );

    }

}

updateDateTime();

setInterval(updateDateTime,1000);



/* ==========================================================
                ELEMENTS
========================================================== */

const saveButton =
document.getElementById("saveSettings");

const resetButton =
document.getElementById("resetSettings");

const darkMode =
document.getElementById("darkMode");

const language =
document.getElementById("language");

const currency =
document.getElementById("currency");

const timezone =
document.getElementById("timezone");

const dateFormat =
document.getElementById("dateFormat");

const allInputs =
document.querySelectorAll("input, select");



/* ==========================================================
                STORAGE KEY
========================================================== */

const SETTINGS_KEY =
"bsms_settings";



/* ==========================================================
                SAVE SETTINGS
========================================================== */

function saveSettings(){

    const settings = {

        darkMode:
        darkMode ?
        darkMode.checked :
        false,

        language:
        language ?
        language.value :
        "",

        currency:
        currency ?
        currency.value :
        "",

        timezone:
        timezone ?
        timezone.value :
        "",

        dateFormat:
        dateFormat ?
        dateFormat.value :
        ""

    };

    localStorage.setItem(

        SETTINGS_KEY,

        JSON.stringify(settings)

    );

}



/* ==========================================================
                LOAD SETTINGS
========================================================== */

function loadSettings(){

    const saved =
    localStorage.getItem(SETTINGS_KEY);

    if(!saved){

        return;

    }

    const settings =
    JSON.parse(saved);

    if(darkMode){

        darkMode.checked =
        settings.darkMode;

    }

    if(language){

        language.value =
        settings.language;

    }

    if(currency){

        currency.value =
        settings.currency;

    }

    if(timezone){

        timezone.value =
        settings.timezone;

    }

    if(dateFormat){

        dateFormat.value =
        settings.dateFormat;

    }

}



/* ==========================================================
                AUTO LOAD
========================================================== */

window.addEventListener(

    "load",

    function(){

        loadSettings();

    }

);



/* ==========================================================
                AUTO SAVE
========================================================== */

allInputs.forEach(function(input){

    input.addEventListener(

        "change",

        saveSettings

    );

});



console.log("Settings JS Part 1 Loaded");
/* ==========================================================
                SETTINGS JS
                PART 2
========================================================== */


/* ==========================================================
                SAVE BUTTON
========================================================== */

if(saveButton){

    saveButton.addEventListener("click",function(){

        saveSettings();

        if(typeof showNotification==="function"){

            showNotification(

                "success",

                "Settings Saved",

                "All settings have been saved successfully."

            );

        }

    });

}



/* ==========================================================
                RESET BUTTON
========================================================== */

if(resetButton){

    resetButton.addEventListener("click",function(){

        const confirmReset = confirm(

            "Are you sure you want to reset all settings?"

        );

        if(!confirmReset){

            return;

        }

        localStorage.removeItem(SETTINGS_KEY);

        location.reload();

    });

}



/* ==========================================================
                PASSWORD VALIDATION
========================================================== */

const passwordInputs =
document.querySelectorAll('input[type="password"]');


if(passwordInputs.length >= 3){

    const currentPassword =
    passwordInputs[0];

    const newPassword =
    passwordInputs[1];

    const confirmPassword =
    passwordInputs[2];



    confirmPassword.addEventListener("keyup",function(){

        if(confirmPassword.value===""){

            confirmPassword.style.borderColor="";

            return;

        }

        if(newPassword.value===confirmPassword.value){

            confirmPassword.style.borderColor="#22c55e";

        }

        else{

            confirmPassword.style.borderColor="#ef4444";

        }

    });

}



/* ==========================================================
                SAVE PASSWORD
========================================================== */

if(saveButton && passwordInputs.length>=3){

    saveButton.addEventListener("click",function(){

        const current =
        passwordInputs[0];

        const newPass =
        passwordInputs[1];

        const confirmPass =
        passwordInputs[2];



        if(

            current.value==="" &&

            newPass.value==="" &&

            confirmPass.value===""

        ){

            return;

        }



        if(current.value===""){

            if(typeof showNotification==="function"){

                showNotification(

                    "error",

                    "Current Password",

                    "Please enter your current password."

                );

            }

            return;

        }



        if(newPass.value.length < 6){

            if(typeof showNotification==="function"){

                showNotification(

                    "warning",

                    "Weak Password",

                    "Password must be at least 6 characters."

                );

            }

            return;

        }



        if(newPass.value!==confirmPass.value){

            if(typeof showNotification==="function"){

                showNotification(

                    "error",

                    "Password Error",

                    "Passwords do not match."

                );

            }

            return;

        }



        current.value="";
        newPass.value="";
        confirmPass.value="";



        if(typeof showNotification==="function"){

            showNotification(

                "success",

                "Password Updated",

                "Password changed successfully."

            );

        }

    });

}



/* ==========================================================
                SEARCH SETTINGS
========================================================== */

const searchInput =
document.querySelector(".search-box input");


if(searchInput){

    searchInput.addEventListener("keyup",function(){

        const keyword =
        this.value.toLowerCase();

        const cards =
        document.querySelectorAll(".settings-card");

        cards.forEach(function(card){

            const section =
            card.closest(".settings-section");

            if(card.innerText.toLowerCase().includes(keyword)){

                section.style.display="block";

            }

            else{

                section.style.display="none";

            }

        });

    });

}



console.log("Settings JS Part 2 Loaded");
/* ==========================================================
                SETTINGS JS
                PART 3
========================================================== */


/* ==========================================================
                APPLY THEME
========================================================== */

function applyTheme(){

    if(!darkMode) return;

    if(darkMode.checked){

        document.body.classList.add("dark-mode");

    }

    else{

        document.body.classList.remove("dark-mode");

    }

}

applyTheme();



/* ==========================================================
                DARK MODE
========================================================== */

if(darkMode){

    darkMode.addEventListener("change",function(){

        applyTheme();

        saveSettings();

        if(typeof showNotification==="function"){

            showNotification(

                "success",

                "Theme Updated",

                darkMode.checked ?

                "Dark Mode Enabled Successfully."

                :

                "Light Mode Enabled Successfully."

            );

        }

    });

}



/* ==========================================================
                ALL SWITCHES
========================================================== */

const switches =

document.querySelectorAll(

'.switch input[type="checkbox"]'

);

switches.forEach(function(toggle){

    toggle.addEventListener("change",function(){

        saveSettings();

        let title = "Setting";

        const item =

        this.closest(".setting-item");

        if(item){

            const span = item.querySelector("span");

            if(span){

                title = span.innerText;

            }

        }

        if(typeof showNotification==="function"){

            showNotification(

                this.checked ?

                "success"

                :

                "warning",

                title,

                this.checked ?

                "Enabled Successfully."

                :

                "Disabled Successfully."

            );

        }

    });

});



/* ==========================================================
                DROPDOWN SAVE
========================================================== */

[language,currency,timezone,dateFormat]

.forEach(function(select){

    if(!select) return;

    select.addEventListener("change",function(){

        saveSettings();

        if(typeof showNotification==="function"){

            showNotification(

                "success",

                "Preference Updated",

                this.previousElementSibling.innerText +

                " changed successfully."

            );

        }

    });

});



/* ==========================================================
                PROFILE VALIDATION
========================================================== */

const profileInputs =

document.querySelectorAll(

".settings-section:first-of-type input"

);

if(saveButton){

    saveButton.addEventListener("click",function(){

        let valid = true;

        profileInputs.forEach(function(input){

            if(input.value.trim()===""){

                valid = false;

            }

        });

        if(!valid){

            if(typeof showNotification==="function"){

                showNotification(

                    "error",

                    "Profile Incomplete",

                    "Please complete your profile."

                );

            }

            return;

        }

    });

}



console.log("Settings JS Part 3 Loaded");
/* ==========================================================
                SETTINGS JS
                PART 4 (FINAL)
========================================================== */


/* ==========================================================
                UNSAVED CHANGES
========================================================== */

let settingsChanged = false;

allInputs.forEach(function(input){

    input.addEventListener("input",function(){

        settingsChanged = true;

    });

});


/* ==========================================================
                SAVE COMPLETE
========================================================== */

if(saveButton){

    saveButton.addEventListener("click",function(){

        settingsChanged = false;

    });

}



/* ==========================================================
                BEFORE LEAVE WARNING
========================================================== */

window.addEventListener("beforeunload",function(event){

    if(!settingsChanged){

        return;

    }

    event.preventDefault();

    event.returnValue = "";

});



/* ==========================================================
                CTRL + S
========================================================== */

document.addEventListener("keydown",function(event){

    if(event.ctrlKey && event.key.toLowerCase()==="s"){

        event.preventDefault();

        saveSettings();

        settingsChanged = false;

        if(typeof showNotification==="function"){

            showNotification(

                "success",

                "Settings Saved",

                "Shortcut (Ctrl + S) Used Successfully."

            );

        }

    }

});



/* ==========================================================
                CARD ANIMATION
========================================================== */

const cards =

document.querySelectorAll(".settings-card");

cards.forEach(function(card,index){

    card.style.opacity="0";

    card.style.transform="translateY(25px)";

    setTimeout(function(){

        card.style.transition="0.45s ease";

        card.style.opacity="1";

        card.style.transform="translateY(0)";

    },index*120);

});



/* ==========================================================
                INPUT FOCUS EFFECT
========================================================== */

document.querySelectorAll(

"input, select"

).forEach(function(input){

    input.addEventListener("focus",function(){

        this.style.transition=".25s";

        this.style.transform="scale(1.02)";

    });

    input.addEventListener("blur",function(){

        this.style.transform="scale(1)";

    });

});



/* ==========================================================
                BUTTON HOVER EFFECT
========================================================== */

document.querySelectorAll("button")

.forEach(function(button){

    button.addEventListener("mouseenter",function(){

        this.style.transition=".25s";

        this.style.transform="translateY(-2px)";

    });

    button.addEventListener("mouseleave",function(){

        this.style.transform="translateY(0)";

    });

});



/* ==========================================================
                WELCOME NOTIFICATION
========================================================== */

window.addEventListener("load",function(){

    setTimeout(function(){

        if(typeof showNotification==="function"){

            showNotification(

                "info",

                "Welcome",

                "Welcome to BSMS Settings Module."

            );

        }

    },700);

});



/* ==========================================================
                AUTO SAVE EVERY 30 SECONDS
========================================================== */

setInterval(function(){

    if(settingsChanged){

        saveSettings();

        settingsChanged = false;

        console.log("Auto Saved");

    }

},30000);



/* ==========================================================
                MODULE READY
========================================================== */

console.log("================================");

console.log(" BSMS SETTINGS MODULE READY ");

console.log("================================");