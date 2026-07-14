/* ==========================================================
                BANK SYSTEM NOTIFICATION
                PART 3
========================================================== */

"use strict";

/* ==========================================================
                CONTAINER
========================================================== */

let notificationContainer =
document.querySelector(".notification-container");

if(!notificationContainer){

    notificationContainer =
    document.createElement("div");

    notificationContainer.className =
    "notification-container";

    document.body.appendChild(
        notificationContainer
    );

}

/* ==========================================================
                SHOW NOTIFICATION
========================================================== */

function showNotification(

    type="info",

    title="Notification",

    message="No Message"

){

    const notification =
    document.createElement("div");

    notification.className =
    "notification " + type;

    let icon = "";

    switch(type){

        case "success":

            icon =
            "fa-solid fa-circle-check";

            break;

        case "error":

            icon =
            "fa-solid fa-circle-xmark";

            break;

        case "warning":

            icon =
            "fa-solid fa-triangle-exclamation";

            break;

        default:

            icon =
            "fa-solid fa-circle-info";

    }

    notification.innerHTML = `

        <i class="${icon}"></i>

        <div class="notification-content">

            <h4>${title}</h4>

            <p>${message}</p>

        </div>

        <button class="notification-close">

            <i class="fa-solid fa-xmark"></i>

        </button>

        <div class="notification-progress">

            <span></span>

        </div>

    `;

    notificationContainer.appendChild(
        notification
    );

    setTimeout(function(){

        notification.style.animation =
        "notificationHide .35s ease forwards";

    },3600);

    setTimeout(function(){

        notification.remove();

    },4000);

}

/* ==========================================================
                SUCCESS
========================================================== */

function showSuccess(message){

    showNotification(

        "success",

        "Success",

        message

    );

}

/* ==========================================================
                ERROR
========================================================== */

function showError(message){

    showNotification(

        "error",

        "Error",

        message

    );

}

/* ==========================================================
                WARNING
========================================================== */

function showWarning(message){

    showNotification(

        "warning",

        "Warning",

        message

    );

}

/* ==========================================================
                INFO
========================================================== */

function showInfo(message){

    showNotification(

        "info",

        "Information",

        message

    );

}

/* ==========================================================
                BANK SYSTEM NOTIFICATION
                PART 4
========================================================== */

/* ==========================================================
                CLOSE BUTTON
========================================================== */

notificationContainer.addEventListener("click",function(event){

    const closeButton =
    event.target.closest(".notification-close");

    if(!closeButton){

        return;

    }

    const notification =
    closeButton.closest(".notification");

    notification.style.animation =
    "notificationHide .35s ease forwards";

    setTimeout(function(){

        notification.remove();

    },350);

});

/* ==========================================================
                PREVENT DUPLICATE
========================================================== */

function notificationExists(message){

    const notifications =
    document.querySelectorAll(".notification p");

    for(const item of notifications){

        if(item.textContent===message){

            return true;

        }

    }

    return false;

}

/* ==========================================================
                SAFE NOTIFICATION
========================================================== */

function notify(type,title,message){

    if(notificationExists(message)){

        return;

    }

    showNotification(type,title,message);

}

/* ==========================================================
                GLOBAL ERROR HANDLER
========================================================== */

window.addEventListener("error",function(){

    notify(

        "error",

        "System Error",

        "Something went wrong."

    );

});

/* ==========================================================
                PROMISE ERROR HANDLER
========================================================== */

window.addEventListener(

    "unhandledrejection",

    function(){

        notify(

            "error",

            "Request Failed",

            "Unable to complete request."

        );

    }

);

/* ==========================================================
                READY MESSAGE
========================================================== */

console.log(
    "Notification System Ready"
);