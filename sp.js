/* ==========================================================
                    SALARY MODULE
========================================================== */

"use strict";

/* ==========================================================
                    ELEMENTS
========================================================== */

const spSearch = document.getElementById("sp-search");

const spDate = document.getElementById("sp-date");

const spTime = document.getElementById("sp-time");

const spCards = document.querySelectorAll(".sp-card");

const spPanels = document.querySelectorAll(".sp-panel");

const spFooter = document.querySelector(".sp-footer");

/* ==========================================================
                SHOW PAGE ANIMATION
========================================================== */

function spShowPage(){

    spCards.forEach(function(card){

        card.classList.add("sp-show");

    });

    spPanels.forEach(function(panel){

        panel.classList.add("sp-show");

    });

    if(spFooter){

        spFooter.classList.add("sp-show");

    }

}

spShowPage();

/* ==========================================================
                LIVE DATE & TIME
========================================================== */

function spUpdateDateTime(){

    const now = new Date();

    spDate.textContent = now.toLocaleDateString("en-GB",{

        day:"2-digit",

        month:"long",

        year:"numeric"

    });

    spTime.textContent = now.toLocaleTimeString([],{

        hour:"2-digit",

        minute:"2-digit"

    });

}

spUpdateDateTime();

setInterval(spUpdateDateTime,1000);

/* ==========================================================
                EMPLOYEE SEARCH
========================================================== */

if(spSearch){

    spSearch.addEventListener("keyup",function(){

        const value = spSearch.value.toLowerCase();

        const rows = document.querySelectorAll(".sp-table tbody tr");

        rows.forEach(function(row){

            const text = row.textContent.toLowerCase();

            if(text.includes(value)){

                row.style.display = "";

            }

            else{

                row.style.display = "none";

            }

        });

    });

}

/* ==========================================================
                PAY SALARY BUTTON
========================================================== */

const spPayButtons = document.querySelectorAll(".sp-btn-pay");

spPayButtons.forEach(function(button){

    button.addEventListener("click",function(){

        const row = button.closest("tr");

        const status = row.querySelector(".sp-status");

        status.textContent = "Paid";

        status.classList.remove("sp-pending");

        status.classList.add("sp-paid");

        button.textContent = "Paid";

        button.disabled = true;

        button.style.opacity = "0.7";

        if(typeof showSuccess === "function"){

            showSuccess("Salary paid successfully.");

        }

    });

});

/* ==========================================================
                NOTIFICATION BUTTON
========================================================== */

const spNotificationBtn = document.querySelector(".sp-notification");

if(spNotificationBtn){

    spNotificationBtn.addEventListener("click",function(){

        spShowNotification("No new notifications.","info");

    });

}

/* ==========================================================
                KEYBOARD SHORTCUTS
========================================================== */

document.addEventListener("keydown",function(event){

    if(event.ctrlKey && event.key==="f"){

        event.preventDefault();

        if(spSearch){

            spSearch.focus();

        }

    }

});

/* ==========================================================
                ERROR HANDLING
========================================================== */

window.addEventListener("error",function(event){

    console.error(event.error);

    if(typeof showError==="function"){

        showError("Something went wrong.");

    }

});

/* ==========================================================
                SAFE FUNCTION
========================================================== */

function spSafeExecute(callback){

    try{

        callback();

    }

    catch(error){

        console.error(error);

        if(typeof showError==="function"){

            showError("Unexpected error.");

        }

    }

}

/* ==========================================================
                TABLE INFORMATION
========================================================== */

spSafeExecute(function(){

    const totalEmployees=document.querySelectorAll(".sp-table tbody tr").length;

    console.log("Total Employees : "+totalEmployees);

});

/* ==========================================================
                PAGE LOADED
========================================================== */

document.addEventListener("DOMContentLoaded",function(){

    if(typeof showSuccess==="function"){

        showSuccess("Salary Module Loaded Successfully.");

    }

});
/* ==========================================================
                SALARY TABLE HIGHLIGHT
========================================================== */

const spRows = document.querySelectorAll(".sp-table tbody tr");

spRows.forEach(function(row){

    row.addEventListener("click",function(){

        spRows.forEach(function(item){

            item.classList.remove("sp-row-active");

        });

        row.classList.add("sp-row-active");

    });

});

/* ==========================================================
                REFRESH BUTTON (F5 BLOCK)
========================================================== */

window.addEventListener("beforeunload",function(){

    console.log("Refreshing Salary Module...");

});

/* ==========================================================
                WELCOME MESSAGE
========================================================== */

window.addEventListener("load",function(){

    if(typeof showInfo==="function"){

        setTimeout(function(){

            showInfo("Welcome to Salary Management.");

        },800);

    }

});

/* ==========================================================
                TOTAL PAID EMPLOYEES
========================================================== */

function spTotalPaid(){

    const totalPaid=document.querySelectorAll(".sp-paid").length;

    console.log("Paid Employees : "+totalPaid);

}

spTotalPaid();

/* ==========================================================
                TOTAL PENDING EMPLOYEES
========================================================== */

function spTotalPending(){

    const totalPending=document.querySelectorAll(".sp-pending").length;

    console.log("Pending Employees : "+totalPending);

}

spTotalPending();

/* ==========================================================
                MODULE READY
========================================================== */

console.log("Bank Salary Management System");

console.log("Salary Module Ready");
/* ==========================================================
                SALARY DETAILS MODAL
========================================================== */

const spSalaryModal = document.getElementById("spSalaryModal");

const spCloseModal = document.getElementById("spCloseModal");

const spModalCloseBtn = document.getElementById("spModalCloseBtn");

/* ==========================================================
                VIEW BUTTON
========================================================== */

const spViewButtons = document.querySelectorAll(".sp-btn-view");

spViewButtons.forEach(function(button){

    button.addEventListener("click",function(){

        const row = button.closest("tr");

        document.getElementById("modalEmpId").textContent =
        row.cells[0].textContent;

        document.getElementById("modalEmpName").textContent =
        row.cells[1].textContent;

        document.getElementById("modalDepartment").textContent =
        row.cells[2].textContent;

        document.getElementById("modalBasic").textContent =
        row.cells[3].textContent;

        document.getElementById("modalBonus").textContent =
        row.cells[4].textContent;

        document.getElementById("modalDeduction").textContent =
        row.cells[5].textContent;

        document.getElementById("modalNet").textContent =
        row.cells[6].textContent;

        document.getElementById("modalStatus").textContent =
        row.cells[7].textContent;

        spSalaryModal.classList.add("sp-open");

    });

});

/* ==========================================================
                CLOSE MODAL
========================================================== */

spCloseModal.addEventListener("click",function(){

    spSalaryModal.classList.remove("sp-open");

});

spModalCloseBtn.addEventListener("click",function(){

    spSalaryModal.classList.remove("sp-open");

});

/* ==========================================================
                CLOSE ON OUTSIDE CLICK
========================================================== */

spSalaryModal.addEventListener("click",function(event){

    if(event.target===spSalaryModal){

        spSalaryModal.classList.remove("sp-open");

    }

});
/* ==========================================================
        UNIVERSAL COUNTING ANIMATION
========================================================== */

function startCountingAnimation() {

    const counters = document.querySelectorAll("h2");

    counters.forEach(counter => {

        const original = counter.textContent.trim();

        const number = parseInt(original.replace(/[^0-9]/g, ""));

        if (isNaN(number)) return;

        let current = 0;

        const step = Math.max(1, Math.ceil(number / 80));

        const timer = setInterval(() => {

            current += step;

            if (current >= number) {
                current = number;
                clearInterval(timer);
            }

            if (original.includes("Rs")) {

                counter.textContent =
                "Rs. " + current.toLocaleString();

            }

            else if (original.includes("$")) {

                counter.textContent =
                "$" + current.toLocaleString();

            }

            else if (original.includes("%")) {

                counter.textContent =
                current + "%";

            }

            else {

                counter.textContent =
                current.toLocaleString();

            }

        },20);

    });

}

window.addEventListener("load", startCountingAnimation);