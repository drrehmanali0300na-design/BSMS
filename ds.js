/* ==========================================================
        BANK SALARY MANAGEMENT SYSTEM
                 DASHBOARD JS
========================================================== */


/* ==========================================================
        DATE & LIVE TIME
========================================================== */


function updateDateTime(){

    const dateElement =
    document.getElementById("ds-date");


    const timeElement =
    document.getElementById("ds-time");



    const now = new Date();



    if(dateElement){


        dateElement.innerHTML =
        now.toLocaleDateString(
            "en-GB",
            {
                day:"2-digit",
                month:"long",
                year:"numeric"
            }
        );


    }




    if(timeElement){


        timeElement.innerHTML =
        now.toLocaleTimeString(
            "en-US",
            {
                hour:"2-digit",
                minute:"2-digit",
                second:"2-digit"
            }
        );


    }


}


setInterval(updateDateTime,1000);

updateDateTime();






/* ==========================================================
        DASHBOARD NUMBER ANIMATION
========================================================== */


function animateNumbers(){


    const numbers =
    document.querySelectorAll(
        ".ds-card h2, .ds-overview-card h2"
    );



    numbers.forEach(number=>{


        let value =
        number.innerText;



        // Dollar values handle

        let numericValue =
        parseInt(
            value.replace(/[^0-9]/g,"")
        );



        if(!numericValue) return;



        let current = 0;



        let speed =
        numericValue / 60;



        let counter =
        setInterval(()=>{


            current += speed;



            if(current >= numericValue){


                current = numericValue;


                clearInterval(counter);


            }



            if(value.includes("$")){


                number.innerText =
                "$" + Math.floor(current).toLocaleString();


            }

            else if(value.includes("%")){


                number.innerText =
                Math.floor(current)+"%";


            }

            else{


                number.innerText =
                Math.floor(current);


            }



        },20);



    });



}



window.addEventListener(
"load",
animateNumbers
);






/* ==========================================================
        TABLE ROW HOVER EFFECT
========================================================== */


const employeeRows =
document.querySelectorAll(
".ds-table tbody tr"
);



employeeRows.forEach(row=>{


    row.addEventListener(
    "mouseenter",
    ()=>{


        row.style.transform =
        "translateX(8px)";


    });



    row.addEventListener(
    "mouseleave",
    ()=>{


        row.style.transform =
        "translateX(0)";


    });



});






/* ==========================================================
        LATEST NOTIFICATION ANIMATION
========================================================== */


const notifications =
document.querySelectorAll(
".ds-notification-item"
);



notifications.forEach(item=>{


    item.addEventListener(
    "mouseenter",
    ()=>{


        const icon =
        item.querySelector("i");


        if(icon){


            icon.style.transform =
            "scale(1.15)";


        }


    });



    item.addEventListener(
    "mouseleave",
    ()=>{


        const icon =
        item.querySelector("i");


        if(icon){


            icon.style.transform =
            "scale(1)";


        }


    });


});







/* ==========================================================
        SEARCH EMPLOYEE
========================================================== */


const searchInput =
document.querySelector(
".ds-search-box input"
);



if(searchInput){


searchInput.addEventListener(
"keyup",
()=>{


    let search =
    searchInput.value.toLowerCase();



    const rows =
    document.querySelectorAll(
        ".ds-table tbody tr"
    );



    rows.forEach(row=>{


        let text =
        row.innerText.toLowerCase();



        if(text.includes(search)){


            row.style.display="table-row";


        }

        else{


            row.style.display="none";


        }


    });



});


}







/* ==========================================================
        DASHBOARD LOAD NOTIFICATION
========================================================== */


window.addEventListener(
"load",
()=>{


    if(typeof showNotification === "function"){


        showNotification(

            "success",

            "Dashboard Ready",

            "Welcome Administrator"

        );


    }


});






/* ==========================================================
        GLOBAL ERROR HANDLING
========================================================== */


window.addEventListener(
"error",
function(error){


    if(typeof showNotification === "function"){


        showNotification(

            "error",

            "Dashboard Error",

            "Something went wrong"

        );


    }


    console.error(error);


});
