/* ==========================================================
                    LOGIN PAGE
========================================================== */

"use strict";

/* ==========================================================
                    ELEMENTS
========================================================== */

const lpForm = document.getElementById("lp-form");
const lpUsername = document.getElementById("lp-username");
const lpPassword = document.getElementById("lp-password");
const lpLoginBtn = document.getElementById("lp-login-btn");
const lpMessage = document.getElementById("lp-message");

/* ==========================================================
                    SHOW MESSAGE
========================================================== */

function lpShowMessage(message, type){

    lpMessage.textContent = message;

    lpMessage.className = "lp-message " + type;

    setTimeout(function(){

        lpMessage.className = "lp-message";

        lpMessage.textContent = "";

    },3000);

}

/* ==========================================================
                    LOGIN FORM
========================================================== */

lpForm.addEventListener("submit", function(event){

    event.preventDefault();

    const username = lpUsername.value.trim();

    const password = lpPassword.value.trim();

    if(username === ""){

        lpShowMessage("Please enter username.","error");

        lpUsername.focus();

        return;

    }

    if(password === ""){

        lpShowMessage("Please enter password.","error");

        lpPassword.focus();

        return;

    }

    if(username !== "admin" || password !== "admin123"){

        lpShowMessage("Invalid username or password.","error");

        lpPassword.value = "";

        lpPassword.focus();

        return;

    }

    lpShowMessage("Login Successful.","success");

    lpLoginBtn.disabled = true;

    lpLoginBtn.textContent = "Logging In...";

    setTimeout(function(){

        window.location.href = "ds.html";

    },1500);

});