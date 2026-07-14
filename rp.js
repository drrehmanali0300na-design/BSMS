/* ==========================================================
        REPORT PAGE JAVASCRIPT
        PART 1 + PART 2

        TIME
        SUMMARY
        CHARTS
        SEARCH
        FILTER
========================================================== */


document.addEventListener("DOMContentLoaded", function(){



console.log("RP.JS Loaded Successfully");



/* ==========================================================
                LIVE DATE & TIME
========================================================== */


function updateDateTime(){


    let now = new Date();


    let date =
    now.toLocaleDateString(
        "en-US",
        {
            weekday:"long",
            year:"numeric",
            month:"long",
            day:"numeric"
        }
    );


    let time =
    now.toLocaleTimeString();



    let dateBox =
    document.getElementById("currentDate");


    let timeBox =
    document.getElementById("currentTime");



    if(dateBox){

        dateBox.innerHTML = date;

    }


    if(timeBox){

        timeBox.innerHTML = time;

    }



}



setInterval(updateDateTime,1000);

updateDateTime();





/* ==========================================================
                SUMMARY CARDS
========================================================== */


let employees = 20;

let salary = 850000;

let attendance = 95;

let pending = 3;



let employeeBox =
document.getElementById(
"totalEmployees"
);



let salaryBox =
document.getElementById(
"totalSalary"
);



let attendanceBox =
document.getElementById(
"attendanceRate"
);



let pendingBox =
document.getElementById(
"pendingReports"
);




if(employeeBox){

employeeBox.innerHTML =
employees;

}



if(salaryBox){

salaryBox.innerHTML =
"Rs. " + salary.toLocaleString();

}



if(attendanceBox){

attendanceBox.innerHTML =
attendance + "%";

}



if(pendingBox){

pendingBox.innerHTML =
pending.toString().padStart(2,"0");

}






/* ==========================================================
                ATTENDANCE CHART
========================================================== */


let attendanceCanvas =
document.getElementById(
"attendanceChart"
);



if(attendanceCanvas && typeof Chart !== "undefined"){



new Chart(
attendanceCanvas,
{


type:"bar",



data:{


labels:[

"Jan",
"Feb",
"Mar",
"Apr",
"May",
"Jun"

],



datasets:[{


label:"Attendance %",



data:[

92,
95,
89,
97,
94,
96

],



borderWidth:1


}]


},




options:{


responsive:true,

maintainAspectRatio:false



}


}

);



}









/* ==========================================================
                SALARY PIE CHART
========================================================== */


let salaryCanvas =
document.getElementById(
"salaryChart"
);



if(salaryCanvas && typeof Chart !== "undefined"){



new Chart(
salaryCanvas,
{


type:"pie",



data:{



labels:[

"Finance",
"IT",
"HR",
"Marketing",
"Sales"

],



datasets:[{


label:"Salary",



data:[

68000,
84000,
61500,
55000,
71500

],



borderWidth:1


}]



},



options:{


responsive:true,

maintainAspectRatio:false,


plugins:{


legend:{


position:"bottom"


}


}


}



}

);



}









/* ==========================================================
                SEARCH REPORT TABLE
========================================================== */


let search =
document.getElementById(
"reportSearch"
);



let rows =
document.querySelectorAll(
".report-table tbody tr"
);




if(search){



search.addEventListener(
"keyup",
function(){



let value =
search.value.toLowerCase();




rows.forEach(function(row){



let text =
row.innerText.toLowerCase();




if(text.includes(value)){


row.style.display="";


}

else{


row.style.display="none";


}



});



});



}









/* ==========================================================
                DEPARTMENT FILTER
========================================================== */


let department =
document.getElementById(
"reportDepartment"
);



if(department){



department.addEventListener(
"change",
function(){



let selected =
department.value.toLowerCase();




rows.forEach(function(row){



let rowText =
row.innerText.toLowerCase();




if(
selected==="all" ||
rowText.includes(selected)
){


row.style.display="";


}

else{


row.style.display="none";


}



});



});



}







});
/* ==========================================================
        PART 3

        GENERATE REPORT
        NOTIFICATION SYSTEM
========================================================== */



/* ==========================================================
                GENERATE REPORT BUTTON
========================================================== */


let generateBtn =
document.getElementById(
"generateReport"
);



if(generateBtn){



generateBtn.addEventListener(
"click",
function(){



let department =
document.getElementById(
"reportDepartment"
).value;



let type =
document.getElementById(
"reportType"
).value;



console.log(
"Generated Report:",
department,
type
);



if(typeof showNotification === "function"){


showNotification(
"Report Generated Successfully!"
);


}

else{


alert(
"Report Generated Successfully!"
);


}



});



}






/* ==========================================================
                EXPORT PDF BUTTON
========================================================== */


let pdfBtn =
document.getElementById(
"exportPDF"
);



if(pdfBtn){



pdfBtn.addEventListener(
"click",
function(){



if(typeof showNotification === "function"){


showNotification(
"PDF Export Started"
);


}



if(window.jspdf){



const {jsPDF} =
window.jspdf;



let pdf =
new jsPDF();



pdf.setFontSize(18);



pdf.text(
"Bank Salary Management System",
20,
20
);



pdf.setFontSize(14);



pdf.text(
"Reports Management",
20,
35
);



pdf.text(
"Generated Successfully",
20,
50
);



pdf.save(
"BSMS_Report.pdf"
);



}



});



}







/* ==========================================================
                EXPORT EXCEL BUTTON
========================================================== */


let excelBtn =
document.getElementById(
"exportExcel"
);



if(excelBtn){



excelBtn.addEventListener(
"click",
function(){



let table =
document.querySelector(
".report-table"
);




if(
table &&
typeof XLSX !== "undefined"
){



let workbook =
XLSX.utils.table_to_book(
table,
{
sheet:"Report"
}
);



XLSX.writeFile(
workbook,
"BSMS_Report.xlsx"
);



}





if(typeof showNotification === "function"){



showNotification(
"Excel File Created Successfully"
);



}



});



}






/* ==========================================================
                PRINT REPORT
========================================================== */


let printBtn =
document.getElementById(
"printReport"
);



if(printBtn){



printBtn.addEventListener(
"click",
function(){



window.print();



});



}






// /* ==========================================================
//                 PART 4

//                 DATE FILTER
// ========================================================== */



// let fromDate =
// document.getElementById(
// "fromDate"
// );



// let toDate =
// document.getElementById(
// "toDate"
// );





// if(generateBtn){



// generateBtn.addEventListener(
// "click",
// function(){



// let from =
// fromDate.value;



// let to =
// toDate.value;




// if(from && to){



// console.log(
// "Date Range:",
// from,
// to
// );



// if(typeof showNotification === "function"){



// showNotification(
// "Report Generated For Selected Dates"
// );



// }



// }



// });



// }







/* ==========================================================
                TABLE ANIMATION
========================================================== */


let tableRows =
document.querySelectorAll(
".report-table tbody tr"
);



tableRows.forEach(
function(row,index){



row.style.opacity="0";



setTimeout(
function(){



row.style.opacity="1";

row.style.transition="0.5s";



},
index * 80
);



});
/* ==========================================================
        REPORT PAGE JAVASCRIPT
        PART 5 FINAL

        POLISH + NOTIFICATION + UI EFFECTS
========================================================== */



/* ==========================================================
                CUSTOM NOTIFICATION FALLBACK
========================================================== */


// function showReportNotification(message){



// let box =
// document.createElement("div");



// box.className =
// "report-toast";



// box.innerHTML = `

// <i class="fa-solid fa-circle-check"></i>

// <span>${message}</span>

// `;



// document.body.appendChild(box);




// setTimeout(function(){


// box.classList.add("show");


// },100);




// setTimeout(function(){


// box.classList.remove("show");


// setTimeout(function(){


// box.remove();


// },500);



// },3000);



// }






/* ==========================================================
                SAFE NOTIFICATION CONNECT
========================================================== */


window.showNotification = function(message){

let toast = document.createElement("div");


toast.className = "report-toast";


toast.innerHTML = `

<i class="fa-solid fa-circle-check"></i>

<span>${message}</span>

`;

document.body.appendChild(toast);



setTimeout(()=>{

toast.classList.add("show");

},100);



setTimeout(()=>{

toast.classList.remove("show");


setTimeout(()=>{

toast.remove();

},500);


},3000);



};




// /* ==========================================================
//                 BUTTON LOADING EFFECT
// ========================================================== */


// let actionButtons =
// document.querySelectorAll(
// ".filter-actions button"
// );



// actionButtons.forEach(
// function(button){



// button.addEventListener(
// "click",
// function(){



// let oldText =
// button.innerHTML;



// button.innerHTML = `

// <i class="fa-solid fa-spinner fa-spin"></i>

// Processing...

// `;



// setTimeout(
// function(){



// button.innerHTML =
// oldText;



// },
// 1500
// );



// });



// });








/* ==========================================================
                CARD HOVER EFFECT
========================================================== */


let cards =
document.querySelectorAll(
".report-card"
);



cards.forEach(
function(card){



card.addEventListener(
"mouseenter",
function(){


card.style.transform =
"translateY(-5px)";


});





card.addEventListener(
"mouseleave",
function(){


card.style.transform =
"translateY(0)";


});



});








/* ==========================================================
                SCROLL REVEAL ANIMATION
========================================================== */


let sections =
document.querySelectorAll(
".report-card, .analytics-box, .performance-card, .report-table-card"
);




sections.forEach(
function(section){



section.style.opacity="0";

section.style.transform =
"translateY(20px)";



});






function revealSections(){



sections.forEach(
function(section){



let position =
section.getBoundingClientRect().top;



let screen =
window.innerHeight - 80;




if(position < screen){



section.style.opacity="1";

section.style.transform =
"translateY(0)";

section.style.transition =
"0.6s";



}



});



}




window.addEventListener(
"scroll",
revealSections
);



revealSections();







/* ==========================================================
                FINAL CHECK
========================================================== */


console.log(
"Reports Module Fully Loaded Successfully 🚀"
);
/* ==========================================================
                EXPORT SYSTEM
========================================================== */


document.addEventListener("DOMContentLoaded",function(){



// ================= PDF EXPORT =================


const pdfButton =
document.getElementById("exportPDF");



if(pdfButton){


pdfButton.addEventListener("click",function(){



if(window.jspdf){



const { jsPDF } =
window.jspdf;



let pdf =
new jsPDF();



pdf.setFontSize(18);


pdf.text(
"Bank Salary Management System",
20,
20
);



pdf.setFontSize(14);


pdf.text(
"Reports Management",
20,
35
);



let y = 50;



let rows =
document.querySelectorAll(
".report-table tbody tr"
);



rows.forEach(function(row){


let data=[];


row.querySelectorAll("td")
.forEach(function(cell){

data.push(cell.innerText);

});



pdf.text(
data.join(" | "),
20,
y
);



y += 10;



});



let date =
new Date()
.toISOString()
.split("T")[0];



pdf.save(
"BSMS_Report_"+date+".pdf"
);



}



if(typeof showNotification==="function"){


showNotification(
"PDF Export Completed"
);


}



});


}







// ================= EXCEL EXPORT =================



const excelButton =
document.getElementById("exportExcel");



if(excelButton){



excelButton.addEventListener("click",function(){



let table =
document.querySelector(
".report-table"
);



if(table && typeof XLSX !== "undefined"){



let workbook =
XLSX.utils.table_to_book(
table,
{
sheet:"Report"
}
);



let date =
new Date()
.toISOString()
.split("T")[0];



XLSX.writeFile(
workbook,
"BSMS_Report_"+date+".xlsx"
);



}



if(typeof showNotification==="function"){


showNotification(
"Excel Export Completed"
);


}



});



}





});
/* ==========================================================
                PRINT REPORT
========================================================== */


document.addEventListener("DOMContentLoaded",function(){


const printBtn =
document.getElementById(
"printReport"
);



if(printBtn){


printBtn.addEventListener(
"click",
function(){


window.print();



if(typeof showNotification==="function"){


showNotification(
"Print Window Opened"
);


}



});


}


});
/* ==========================================================
        REPORT COUNTING ANIMATION
========================================================== */

function animateReportNumbers() {

    const counters = document.querySelectorAll(
        ".report-card h2"
    );

    counters.forEach(counter => {

        const originalText = counter.textContent.trim();

        const target = parseInt(
            originalText.replace(/[^\d]/g, "")
        );

        if (isNaN(target)) return;

        let current = 0;

        const increment = Math.max(
            1,
            Math.ceil(target / 60)
        );

        counter.textContent = "0";

        const timer = setInterval(function () {

            current += increment;

            if (current >= target) {

                current = target;
                clearInterval(timer);

            }

            if (originalText.includes("Rs")) {

                counter.textContent =
                "Rs. " + current.toLocaleString();

            }

            else if (originalText.includes("%")) {

                counter.textContent =
                current + "%";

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
    animateReportNumbers
);