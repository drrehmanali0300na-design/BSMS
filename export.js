/* ==========================================================
                EXPORT PAGE
                PART 1
                INITIAL SETUP
========================================================== */

"use strict";

/* ==========================================================
                    TIME & DATE
========================================================== */

const currentTime =
document.getElementById("currentTime");

const currentDate =
document.getElementById("currentDate");

function updateDateTime(){

    const now = new Date();

    if(currentTime){

        currentTime.textContent =
        now.toLocaleTimeString([],{

            hour:"2-digit",
            minute:"2-digit"

        });

    }

    if(currentDate){

        currentDate.textContent =
        now.toLocaleDateString("en-GB",{

            day:"2-digit",
            month:"long",
            year:"numeric"

        });

    }

}

updateDateTime();

setInterval(updateDateTime,1000);


/* ==========================================================
                    NOTIFICATION
========================================================== */

function showExportMessage(message){

    if(typeof showNotification==="function"){

        showNotification(
            "success",
            "Export Center",
            message
        );

    }else{

        alert(message);

    }

}

/* ==========================================================
                    ELEMENTS
========================================================== */

const generateReport =
document.getElementById("generateReport");

const exportPDF =
document.getElementById("exportPDF");

const exportExcel =
document.getElementById("exportExcel");

const exportCSV =
document.getElementById("exportCSV");

const printReport =
document.getElementById("printReport");

const reportType =
document.getElementById("reportType");

const exportDate =
document.getElementById("exportDate");


/* ==========================================================
                    GENERATE REPORT
========================================================== */

if(generateReport){

generateReport.addEventListener("click",()=>{

    const type = reportType.value;

    const date = exportDate.value || "Today";

    showExportMessage(

        `${type.toUpperCase()} Report Generated (${date})`

    );

});

}


/* ==========================================================
                    PDF
========================================================== */

if(exportPDF){

exportPDF.addEventListener("click",()=>{

    showExportMessage(

        "PDF Download Started..."

    );

});

}


/* ==========================================================
                    EXCEL
========================================================== */

if(exportExcel){

exportExcel.addEventListener("click",()=>{

    showExportMessage(

        "Excel Download Started..."

    );

});

}


/* ==========================================================
                    CSV
========================================================== */

if(exportCSV){

exportCSV.addEventListener("click",()=>{

    showExportMessage(

        "CSV Download Started..."

    );

});

}


/* ==========================================================
                    PRINT
========================================================== */

if(printReport){

printReport.addEventListener("click",()=>{

    window.print();

});

}
/* ==========================================================
                EXPORT PAGE
                PART 2
                DOWNLOAD HISTORY
========================================================== */


/* ==========================================================
                    DOWNLOAD COUNT
========================================================== */

const downloadCount =
document.getElementById("downloadCount");

let totalDownloads = Number(
downloadCount ?
downloadCount.textContent : 0
);


/* ==========================================================
                    UPDATE COUNTER
========================================================== */

function increaseDownload(){

    totalDownloads++;

    if(downloadCount){

        downloadCount.textContent =
        totalDownloads;

    }

}


/* ==========================================================
                    DOWNLOAD BUTTONS
========================================================== */

const downloadButtons =
document.querySelectorAll(".downloadBtn");

downloadButtons.forEach(button=>{

    button.addEventListener("click",()=>{

        increaseDownload();

        showExportMessage(
            "Report Downloaded Successfully."
        );

    });

});


/* ==========================================================
                    EXPORT CARD BUTTONS
========================================================== */

document
.querySelectorAll(".export-card button")
.forEach(button=>{

    button.addEventListener("click",()=>{

        increaseDownload();

    });

});


/* ==========================================================
                    CLEAR HISTORY
========================================================== */

const clearHistory =
document.getElementById("clearHistory");

const historyBody =
document.querySelector(".history-table tbody");

if(clearHistory){

clearHistory.addEventListener("click",()=>{

    if(!historyBody) return;

    const ok = confirm(
        "Clear complete export history?"
    );

    if(!ok) return;

    historyBody.innerHTML = `

        <tr>

            <td colspan="6"
            style="
            text-align:center;
            padding:35px;
            color:#64748b;">

                No Export History Found

            </td>

        </tr>

    `;

    showExportMessage(
        "Export History Cleared."
    );

});

}


/* ==========================================================
                    DOUBLE CLICK
========================================================== */

downloadButtons.forEach(button=>{

    button.addEventListener("dblclick",()=>{

        showExportMessage(
            "Opening Download..."
        );

    });

});


/* ==========================================================
                    ROW HOVER
========================================================== */

document
.querySelectorAll(".history-table tbody tr")
.forEach(row=>{

    row.addEventListener("mouseenter",()=>{

        row.style.cursor="pointer";

    });

});


/* ==========================================================
                    PAGE LOAD
========================================================== */

window.addEventListener("load",()=>{

    console.log(
        "Export Module Loaded Successfully."
    );

});
/* ==========================================================
                EXPORT PAGE
                PART 3
                ANALYTICS + STORAGE + LOCAL STORAGE
========================================================== */


/* ==========================================================
                    ACTION BUTTONS
========================================================== */

const refreshExports =
document.getElementById("refreshExports");

const downloadAll =
document.getElementById("downloadAll");


/* ==========================================================
                    REFRESH
========================================================== */

if(refreshExports){

refreshExports.addEventListener("click",()=>{

    location.reload();

});

}


/* ==========================================================
                    DOWNLOAD ALL
========================================================== */

if(downloadAll){

downloadAll.addEventListener("click",()=>{

    increaseDownload();

    increaseDownload();

    increaseDownload();

    increaseDownload();

    showExportMessage(

        "All Reports Download Started."

    );

});

}


/* ==========================================================
                    STORAGE ANIMATION
========================================================== */

const progressBars =
document.querySelectorAll(".progress-fill");

window.addEventListener("load",()=>{

progressBars.forEach(bar=>{

    const width =
    bar.style.width;

    bar.style.width="0%";

    setTimeout(()=>{

        bar.style.transition=
        "1.2s ease";

        bar.style.width=width;

    },300);

});

});


/* ==========================================================
                    SAVE DOWNLOAD COUNT
========================================================== */

function saveExportData(){

localStorage.setItem(

"exportDownloads",

totalDownloads

);

}


/* ==========================================================
                    LOAD DOWNLOAD COUNT
========================================================== */

function loadExportData(){

const saved =

localStorage.getItem(

"exportDownloads"

);

if(saved){

totalDownloads =
Number(saved);

if(downloadCount){

downloadCount.textContent =
totalDownloads;

}

}

}

loadExportData();


/* ==========================================================
                    AUTO SAVE
========================================================== */

setInterval(()=>{

saveExportData();

},1000);


/* ==========================================================
                    ANALYTICS COUNTERS
========================================================== */

const pdfCount =
document.getElementById("pdfCount");

const excelCount =
document.getElementById("excelCount");

const csvCount =
document.getElementById("csvCount");


function animateCounter(element){

if(!element) return;

const target =
parseInt(element.textContent);

let count=0;

const timer=setInterval(()=>{

count++;

element.textContent=count;

if(count>=target){

clearInterval(timer);

}

},15);

}

window.addEventListener("load",()=>{

animateCounter(pdfCount);

animateCounter(excelCount);

animateCounter(csvCount);

});


/* ==========================================================
                    POPULAR REPORT CLICK
========================================================== */

document
.querySelectorAll(".popular-item")
.forEach(item=>{

item.addEventListener("click",()=>{

showExportMessage(

item.querySelector("span").textContent+

" Selected."

);

});

});


/* ==========================================================
                    STORAGE CLICK
========================================================== */

document
.querySelectorAll(".progress-box")
.forEach(box=>{

box.addEventListener("click",()=>{

showExportMessage(

"Storage Details Loaded."

);

});

});
/* ==========================================================
                EXPORT PAGE
                PART 4
                FINAL FEATURES
========================================================== */


/* ==========================================================
                    SEARCH REPORTS
========================================================== */

const searchInput =
document.querySelector(".search-box input");

const historyRows =
document.querySelectorAll(".history-table tbody tr");

if(searchInput){

searchInput.addEventListener("keyup",()=>{

const value =
searchInput.value.toLowerCase();

historyRows.forEach(row=>{

const text =
row.innerText.toLowerCase();

row.style.display =
text.includes(value)
? ""
: "none";

});

});

}


/* ==========================================================
                    DARK MODE
========================================================== */

const darkKey =
"exportDarkMode";

if(localStorage.getItem(darkKey)==="true"){

document.body.classList.add("dark-mode");

}

document.addEventListener("keydown",(e)=>{

if(e.key==="d" && e.altKey){

document.body.classList.toggle("dark-mode");

localStorage.setItem(

darkKey,

document.body.classList.contains("dark-mode")

);

showExportMessage(

"Dark Mode Changed"

);

}

});


/* ==========================================================
                    KEYBOARD SHORTCUTS
========================================================== */

document.addEventListener("keydown",(e)=>{

if(e.ctrlKey && e.key==="r"){

e.preventDefault();

location.reload();

}

if(e.ctrlKey && e.key==="p"){

e.preventDefault();

window.print();

}

});


/* ==========================================================
                    AUTO ACTIVITY
========================================================== */

const activityList =
document.querySelector(".activity-list");

function addActivity(text){

if(!activityList) return;

const div =
document.createElement("div");

div.className="activity-item";

div.innerHTML=`

<i class="fa-solid fa-circle-check"></i>

<div>

<h4>${text}</h4>

<span>

${new Date().toLocaleTimeString()}

</span>

</div>

`;

activityList.prepend(div);

const items =
activityList.querySelectorAll(".activity-item");

if(items.length>6){

items[items.length-1].remove();

}

}


/* ==========================================================
                    BUTTON EVENTS
========================================================== */

document
.querySelectorAll("button")
.forEach(btn=>{

btn.addEventListener("click",()=>{

if(btn.id){

addActivity(

btn.id+" executed"

);

}

});

});


/* ==========================================================
                    PAGE LOAD
========================================================== */

window.addEventListener("load",()=>{

console.log(
"=================================="
);

console.log(
" BSMS EXPORT MODULE LOADED "
);

console.log(
"=================================="
);

showExportMessage(

"Export Center Ready"

);

});


/* ==========================================================
                    PAGE UNLOAD
========================================================== */

window.addEventListener("beforeunload",()=>{

saveExportData();

});


/* ==========================================================
                    ERROR HANDLER
========================================================== */

window.addEventListener("error",(e)=>{

console.error(

"Export Error :",

e.message

);

});


/* ==========================================================
                    FINAL INIT
========================================================== */

(function(){

console.log(

"Export.js Initialized Successfully"

);

})();