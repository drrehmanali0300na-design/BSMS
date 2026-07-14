/* ==========================================================
                ATTENDANCE PAGE
                PART 1
                BASIC SETUP
========================================================== */

"use strict";

/* ==========================================================
                SELECTORS
========================================================== */

const currentTime = document.getElementById("currentTime");
const currentDate = document.getElementById("currentDate");

const attendanceDate = document.getElementById("attendanceDate");

const searchEmployee = document.getElementById("searchEmployee");

const departmentFilter = document.getElementById("departmentFilter");

const markAllPresent = document.getElementById("markAllPresent");

const attendanceTable = document.querySelector(".attendance-table tbody");

const attendanceModal = document.getElementById("attendanceModal");

const closeAttendanceModal =
document.getElementById("closeAttendanceModal");

const viewButtons =
document.querySelectorAll(".viewAttendance");


/* ==========================================================
                LIVE DATE & TIME
========================================================== */

function updateDateTime(){

    const now = new Date();

    currentTime.innerHTML =
    now.toLocaleTimeString([],{

        hour:"2-digit",
        minute:"2-digit"

    });

    currentDate.innerHTML =
    now.toLocaleDateString("en-GB",{

        day:"2-digit",
        month:"long",
        year:"numeric"

    });

}

updateDateTime();

setInterval(updateDateTime,1000);


/* ==========================================================
                DEFAULT DATE
========================================================== */

attendanceDate.value =
new Date().toISOString().split("T")[0];


/* ==========================================================
                MODAL OPEN
========================================================== */

viewButtons.forEach(button=>{

    button.addEventListener("click",()=>{

        attendanceModal.classList.add("active");

    });

});


/* ==========================================================
                MODAL CLOSE
========================================================== */

closeAttendanceModal.addEventListener("click",()=>{

    attendanceModal.classList.remove("active");

});


attendanceModal.addEventListener("click",(e)=>{

    if(e.target===attendanceModal){

        attendanceModal.classList.remove("active");

    }

});
/* ==========================================================
                ATTENDANCE PAGE
                PART 2
        SEARCH + FILTER + VIEW DETAILS
========================================================== */

/* ==========================================================
                SEARCH EMPLOYEE
========================================================== */

searchEmployee.addEventListener("keyup", () => {

    const value = searchEmployee.value.toLowerCase();

    const rows = attendanceTable.querySelectorAll("tr");

    rows.forEach(row => {

        const employee =
        row.children[1].textContent.toLowerCase();

        const id =
        row.children[0].textContent.toLowerCase();

        if(employee.includes(value) || id.includes(value)){

            row.style.display = "";

        }else{

            row.style.display = "none";

        }

    });

});


/* ==========================================================
                FILTER DEPARTMENT
========================================================== */

departmentFilter.addEventListener("change", () => {

    const department = departmentFilter.value;

    const rows = attendanceTable.querySelectorAll("tr");

    rows.forEach(row => {

        const rowDepartment =
        row.children[2].textContent.trim();

        if(

            department === "all" ||

            rowDepartment === department

        ){

            row.style.display = "";

        }

        else{

            row.style.display = "none";

        }

    });

});


/* ==========================================================
                SHOW EMPLOYEE DETAILS
========================================================== */

const employeeName =
document.getElementById("employeeName");

const employeeID =
document.getElementById("employeeID");

const employeeDepartment =
document.getElementById("employeeDepartment");

const attendanceDay =
document.getElementById("attendanceDay");

const checkInTime =
document.getElementById("checkInTime");

const checkOutTime =
document.getElementById("checkOutTime");

const attendanceStatus =
document.getElementById("attendanceStatus");


viewButtons.forEach(button=>{

    button.addEventListener("click",()=>{

        const row = button.closest("tr");

        employeeID.textContent =
        row.children[0].textContent;

        employeeName.textContent =
        row.children[1].textContent;

        employeeDepartment.textContent =
        row.children[2].textContent;

        checkInTime.textContent =
        row.children[3].textContent;

        checkOutTime.textContent =
        row.children[4].textContent;

        attendanceStatus.textContent =
        row.children[5].textContent.trim();

        attendanceDay.textContent =
        currentDate.textContent;

        attendanceModal.classList.add("active");

    });

});

/* ===========================================
        CLOSE MODAL BUTTON
=========================================== */

closeAttendanceModal.addEventListener("click", () => {

    attendanceModal.classList.remove("active");

});

/* ===========================================
        CLICK OUTSIDE MODAL
=========================================== */

attendanceModal.addEventListener("click", function (e) {

    if (e.target === attendanceModal) {

        attendanceModal.classList.remove("active");

    }

});
/* ==========================================================
                ATTENDANCE MANAGEMENT
                PART 4
        STATUS UPDATE + SUMMARY
========================================================== */


/* ===============================
        SUMMARY CARDS
================================ */

const presentCount =
document.getElementById("presentEmployees");

const absentCount =
document.getElementById("absentEmployees");

const leaveCount =
document.getElementById("leaveEmployees");



/* ===============================
        STATUS BUTTONS
================================ */

const btnPresent =
document.getElementById("btnPresent");

const btnLate =
document.getElementById("btnLate");

const btnLeave =
document.getElementById("btnLeave");

const btnAbsent =
document.getElementById("btnAbsent");


let selectedRow = null;



/* ===============================
        GET SELECTED EMPLOYEE
================================ */

viewButtons.forEach(button=>{

    button.addEventListener("click",()=>{

        selectedRow =
        button.closest("tr");

    });

});



/* ===============================
        CHANGE STATUS FUNCTION
================================ */


function changeStatus(status){


    if(!selectedRow){

        return;

    }


    const statusBox =
    selectedRow.querySelector(".status");


    statusBox.textContent = status;



    statusBox.className =
    "status " + status.toLowerCase();



    updateSummary();


    attendanceStatus.textContent =
    status;


}



/* ===============================
        BUTTON EVENTS
================================ */


btnPresent.addEventListener("click",()=>{

    changeStatus("Present");

});


btnLate.addEventListener("click",()=>{

    changeStatus("Late");

});


btnLeave.addEventListener("click",()=>{

    changeStatus("Leave");

});


btnAbsent.addEventListener("click",()=>{

    changeStatus("Absent");

});



/* ===============================
        UPDATE SUMMARY
================================ */


function updateSummary(){


    let present = 0;

    let absent = 0;

    let leave = 0;



    const rows =
    attendanceTable.querySelectorAll("tr");



    rows.forEach(row=>{


        const status =
        row.querySelector(".status")
        .textContent
        .trim()
        .toLowerCase();



        if(status === "present"){

            present++;

        }


        if(status === "absent"){

            absent++;

        }


        if(status === "leave"){

            leave++;

        }


    });



    presentCount.textContent = present;

    absentCount.textContent = absent;

    leaveCount.textContent = leave;


}



/* ===============================
        FIRST LOAD
================================ */

updateSummary();
/* ===========================================
        ESC KEY CLOSE
=========================================== */

document.addEventListener("keydown", function (e) {

    if (e.key === "Escape") {

        attendanceModal.classList.remove("active");

    }

});
/* ==========================================================
            MARK ALL PRESENT
========================================================== */


markAllPresent.addEventListener("click",()=>{


    const rows =
    attendanceTable.querySelectorAll("tr");


    rows.forEach(row=>{


        const status =
        row.querySelector(".status");


        status.textContent = "Present";


        status.className =
        "status present";


    });



    updateSummary();



    showNotification(
        "All Employees Marked Present"
    );


});
/* ==========================================================
        ATTENDANCE COUNTING ANIMATION
========================================================== */

function animateAttendanceNumbers() {

    const counters = document.querySelectorAll(
        ".summary-card h2, .overview-card h2"
    );

    counters.forEach(counter => {

        const originalText = counter.textContent.trim();

        const number = parseInt(
            originalText.replace(/[^\d]/g, "")
        );

        if (isNaN(number)) return;

        let current = 0;

        const increment = Math.max(
            1,
            Math.ceil(number / 60)
        );

        counter.textContent = "0";

        const timer = setInterval(function () {

            current += increment;

            if (current >= number) {

                current = number;

                clearInterval(timer);

            }

            if (originalText.includes("%")) {

                counter.textContent = current + "%";

            }

            else if (originalText.includes("Rs")) {

                counter.textContent =
                "Rs. " + current.toLocaleString();

            }

            else {

                counter.textContent =
                current.toString().padStart(
                    originalText.length,
                    "0"
                );

            }

        }, 20);

    });

}

window.addEventListener(
    "load",
    animateAttendanceNumbers
);