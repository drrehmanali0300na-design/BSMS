/* ==========================================================
        STUDENT REPORT CARD MANAGEMENT SYSTEM
                    REPORT JS
========================================================== */


// GEt Element


const searchBtn = document.getElementById("searchBtn");

const searchRoll = document.getElementById("searchRoll");

const printBtn = document.getElementById("printBtn");



// GEt Saved Result

let results = JSON.parse(localStorage.getItem("results")) || [];



// Search Button

searchBtn.addEventListener("click", function(){

    searchReport();

});



// Search Report Function

function searchReport(){


    let roll = searchRoll.value.trim();


    let student = results.find(function(item){

        return item.roll === roll;

    });



    if(student){


        document.getElementById("rName").innerHTML =
        student.name;


        document.getElementById("rRoll").innerHTML =
        student.roll;


        document.getElementById("rCourse").innerHTML =
        student.course;



        document.getElementById("rEnglish").innerHTML =
        student.english;


        document.getElementById("rMath").innerHTML =
        student.math;


        document.getElementById("rComputer").innerHTML =
        student.computer;


        document.getElementById("rPhysics").innerHTML =
        student.physics;


        document.getElementById("rChemistry").innerHTML =
        student.chemistry;



        document.getElementById("rTotal").innerHTML =
        student.total + " / 500";



        document.getElementById("rPercentage").innerHTML =
        student.percentage + "%";



        document.getElementById("rGrade").innerHTML =
        student.grade;



    }


    else{


        alert("Student record not found.");

    }


}



// Print Report Button


printBtn.addEventListener("click", function(){


    window.print();


});
