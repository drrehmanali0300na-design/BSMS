/* ==========================================================
        EMPLOYEE MANAGEMENT SYSTEM JS
        PART 1 (CORE SYSTEM)
========================================================== */


/* ==========================================================
        GLOBAL VARIABLES
========================================================== */


let employees = JSON.parse(
    localStorage.getItem("employees")
) || [

    {
    id:"EMP-001",
    name:"Ali Khan",
    email:"ali.khan@gmail.com",
    phone:"03001234501",
    department:"Finance",
    position:"Finance Manager",
    salary:"4500",
    joining:"09 July 2026",
    status:"Active"
},

{
    id:"EMP-002",
    name:"Ahmed Raza",
    email:"ahmed.raza@gmail.com",
    phone:"03001234502",
    department:"IT Department",
    position:"Frontend Developer",
    salary:"3800",
    joining:"05 July 2026",
    status:"Active"
},

{
    id:"EMP-003",
    name:"Usman Malik",
    email:"usman.malik@gmail.com",
    phone:"03001234503",
    department:"Human Resource",
    position:"HR Officer",
    salary:"3200",
    joining:"02 July 2026",
    status:"Leave"
},

{
    id:"EMP-004",
    name:"Hamza Ali",
    email:"hamza.ali@gmail.com",
    phone:"03001234504",
    department:"Accounts",
    position:"Accountant",
    salary:"3000",
    joining:"28 June 2026",
    status:"Active"
},

{
    id:"EMP-005",
    name:"Bilal Ahmed",
    email:"bilal.ahmed@gmail.com",
    phone:"03001234505",
    department:"IT Department",
    position:"Backend Developer",
    salary:"4200",
    joining:"25 June 2026",
    status:"Active"
},

{
    id:"EMP-006",
    name:"Hassan Ali",
    email:"hassan.ali@gmail.com",
    phone:"03001234506",
    department:"Operations",
    position:"Operations Manager",
    salary:"4000",
    joining:"20 June 2026",
    status:"Active"
},

{
    id:"EMP-007",
    name:"Saad Ahmed",
    email:"saad.ahmed@gmail.com",
    phone:"03001234507",
    department:"Marketing",
    position:"Marketing Executive",
    salary:"2800",
    joining:"18 June 2026",
    status:"Inactive"
},

{
    id:"EMP-008",
    name:"Zain Abbas",
    email:"zain.abbas@gmail.com",
    phone:"03001234508",
    department:"Finance",
    position:"Financial Analyst",
    salary:"3600",
    joining:"15 June 2026",
    status:"Active"
},

{
    id:"EMP-009",
    name:"Adeel Hussain",
    email:"adeel.hussain@gmail.com",
    phone:"03001234509",
    department:"Accounts",
    position:"Senior Accountant",
    salary:"3900",
    joining:"12 June 2026",
    status:"Active"
},

{
    id:"EMP-010",
    name:"Fahad Khan",
    email:"fahad.khan@gmail.com",
    phone:"03001234510",
    department:"IT Department",
    position:"Software Engineer",
    salary:"5000",
    joining:"10 June 2026",
    status:"Active"
},

{
    id:"EMP-011",
    name:"Talha Sheikh",
    email:"talha.sheikh@gmail.com",
    phone:"03001234511",
    department:"Human Resource",
    position:"Recruitment Officer",
    salary:"3100",
    joining:"08 June 2026",
    status:"Leave"
},

{
    id:"EMP-012",
    name:"Ali Hassan",
    email:"ali.hassan@gmail.com",
    phone:"03001234512",
    department:"Operations",
    position:"Branch Supervisor",
    salary:"3700",
    joining:"05 June 2026",
    status:"Active"
},

{
    id:"EMP-013",
    name:"Muhammad Usman",
    email:"m.usman@gmail.com",
    phone:"03001234513",
    department:"Finance",
    position:"Cash Officer",
    salary:"2600",
    joining:"01 June 2026",
    status:"Active"
},

{
    id:"EMP-014",
    name:"Rizwan Ahmad",
    email:"rizwan.ahmad@gmail.com",
    phone:"03001234514",
    department:"Marketing",
    position:"Marketing Manager",
    salary:"4300",
    joining:"28 May 2026",
    status:"Active"
},

{
    id:"EMP-015",
    name:"Waqas Ali",
    email:"waqas.ali@gmail.com",
    phone:"03001234515",
    department:"IT Department",
    position:"UI/UX Designer",
    salary:"3500",
    joining:"25 May 2026",
    status:"Inactive"
},
{
    id:"EMP-016",
    name:"Shahzaib Khan",
    email:"shahzaib.khan@gmail.com",
    phone:"03001234516",
    department:"Finance",
    position:"Senior Manager",
    salary:"5500",
    joining:"22 May 2026",
    status:"Active"
},

{
    id:"EMP-017",
    name:"Danish Ali",
    email:"danish.ali@gmail.com",
    phone:"03001234517",
    department:"IT Department",
    position:"Full Stack Developer",
    salary:"5200",
    joining:"20 May 2026",
    status:"Active"
},

{
    id:"EMP-018",
    name:"Haris Ahmed",
    email:"haris.ahmed@gmail.com",
    phone:"03001234518",
    department:"Accounts",
    position:"Accounts Officer",
    salary:"3300",
    joining:"18 May 2026",
    status:"Leave"
},

{
    id:"EMP-019",
    name:"Saif Ullah",
    email:"saif.ullah@gmail.com",
    phone:"03001234519",
    department:"Operations",
    position:"Operations Officer",
    salary:"3400",
    joining:"15 May 2026",
    status:"Active"
},

{
    id:"EMP-020",
    name:"Arslan Javed",
    email:"arslan.javed@gmail.com",
    phone:"03001234520",
    department:"Human Resource",
    position:"HR Manager",
    salary:"4800",
    joining:"12 May 2026",
    status:"Active"
},

{
    id:"EMP-021",
    name:"Kamran Shah",
    email:"kamran.shah@gmail.com",
    phone:"03001234521",
    department:"Marketing",
    position:"Sales Executive",
    salary:"2900",
    joining:"10 May 2026",
    status:"Active"
},

{
    id:"EMP-022",
    name:"Adnan Tariq",
    email:"adnan.tariq@gmail.com",
    phone:"03001234522",
    department:"IT Department",
    position:"Database Administrator",
    salary:"4700",
    joining:"08 May 2026",
    status:"Inactive"
},

{
    id:"EMP-023",
    name:"Yasir Mehmood",
    email:"yasir.mehmood@gmail.com",
    phone:"03001234523",
    department:"Finance",
    position:"Finance Officer",
    salary:"3100",
    joining:"05 May 2026",
    status:"Active"
},

{
    id:"EMP-024",
    name:"Imran Ashraf",
    email:"imran.ashraf@gmail.com",
    phone:"03001234524",
    department:"Accounts",
    position:"Account Manager",
    salary:"4500",
    joining:"02 May 2026",
    status:"Active"
},

{
    id:"EMP-025",
    name:"Noman Ali",
    email:"noman.ali@gmail.com",
    phone:"03001234525",
    department:"Operations",
    position:"Branch Officer",
    salary:"3600",
    joining:"28 April 2026",
    status:"Leave"
},

{
    id:"EMP-026",
    name:"Asad Hussain",
    email:"asad.hussain@gmail.com",
    phone:"03001234526",
    department:"IT Department",
    position:"Cyber Security Analyst",
    salary:"6000",
    joining:"25 April 2026",
    status:"Active"
},

{
    id:"EMP-027",
    name:"Muneeb Raza",
    email:"muneeb.raza@gmail.com",
    phone:"03001234527",
    department:"Human Resource",
    position:"Training Officer",
    salary:"3000",
    joining:"22 April 2026",
    status:"Active"
},

{
    id:"EMP-028",
    name:"Zubair Ahmed",
    email:"zubair.ahmed@gmail.com",
    phone:"03001234528",
    department:"Marketing",
    position:"Brand Executive",
    salary:"3400",
    joining:"18 April 2026",
    status:"Inactive"
},

{
    id:"EMP-029",
    name:"Faisal Khan",
    email:"faisal.khan@gmail.com",
    phone:"03001234529",
    department:"Finance",
    position:"Account Analyst",
    salary:"3800",
    joining:"15 April 2026",
    status:"Active"
},

{
    id:"EMP-030",
    name:"Rehan Ahmed",
    email:"rehan.ahmed@gmail.com",
    phone:"03001234530",
    department:"IT Department",
    position:"Mobile App Developer",
    salary:"5200",
    joining:"10 April 2026",
    status:"Active"
},
{
    id:"EMP-031",
    name:"Ahsan Raza",
    email:"ahsan.raza@gmail.com",
    phone:"03001234531",
    department:"Finance",
    position:"Investment Officer",
    salary:"4100",
    joining:"05 April 2026",
    status:"Active"
},

{
    id:"EMP-032",
    name:"Junaid Khan",
    email:"junaid.khan@gmail.com",
    phone:"03001234532",
    department:"IT Department",
    position:"Web Developer",
    salary:"4500",
    joining:"01 April 2026",
    status:"Active"
},

{
    id:"EMP-033",
    name:"Shahbaz Ahmed",
    email:"shahbaz.ahmed@gmail.com",
    phone:"03001234533",
    department:"Accounts",
    position:"Audit Officer",
    salary:"3900",
    joining:"28 March 2026",
    status:"Leave"
},

{
    id:"EMP-034",
    name:"Owais Malik",
    email:"owais.malik@gmail.com",
    phone:"03001234534",
    department:"Operations",
    position:"Operations Executive",
    salary:"3200",
    joining:"25 March 2026",
    status:"Active"
},

{
    id:"EMP-035",
    name:"Sami Ullah",
    email:"sami.ullah@gmail.com",
    phone:"03001234535",
    department:"Human Resource",
    position:"HR Assistant",
    salary:"2700",
    joining:"22 March 2026",
    status:"Active"
},

{
    id:"EMP-036",
    name:"Abdullah Khan",
    email:"abdullah.khan@gmail.com",
    phone:"03001234536",
    department:"Marketing",
    position:"Digital Marketing Officer",
    salary:"3500",
    joining:"18 March 2026",
    status:"Active"
},

{
    id:"EMP-037",
    name:"Rashid Ali",
    email:"rashid.ali@gmail.com",
    phone:"03001234537",
    department:"IT Department",
    position:"System Administrator",
    salary:"4800",
    joining:"15 March 2026",
    status:"Inactive"
},

{
    id:"EMP-038",
    name:"Naveed Ahmad",
    email:"naveed.ahmad@gmail.com",
    phone:"03001234538",
    department:"Finance",
    position:"Loan Officer",
    salary:"3700",
    joining:"10 March 2026",
    status:"Active"
},

{

    id:"EMP-039",
    name:"Taha Saeed",
    email:"taha.saeed@gmail.com",
    phone:"03001234539",
    department:"Accounts",
    position:"Payroll Officer",
    salary:"3600",
    joining:"08 March 2026",
    status:"Active"
},

{
    id:"EMP-040",
    name:"Yousuf Ali",
    email:"yousuf.ali@gmail.com",
    phone:"03001234540",
    department:"Operations",
    position:"Operations Manager",
    salary:"5000",
    joining:"05 March 2026",
    status:"Active"
},

{
    id:"EMP-041",
    name:"Rameez Khan",
    email:"rameez.khan@gmail.com",
    phone:"03001234541",
    department:"Human Resource",
    position:"HR Coordinator",
    salary:"3300",
    joining:"01 March 2026",
    status:"Leave"
},

{
    id:"EMP-042",
    name:"Farhan Ahmed",
    email:"farhan.ahmed@gmail.com",
    phone:"03001234542",
    department:"IT Department",
    position:"Software Engineer",
    salary:"5600",
    joining:"25 February 2026",
    status:"Active"
},

{
    id:"EMP-043",
    name:"Saqlain Haider",
    email:"saqlain.haider@gmail.com",
    phone:"03001234543",
    department:"Marketing",
    position:"Marketing Analyst",
    salary:"3800",
    joining:"20 February 2026",
    status:"Inactive"
},

{
    id:"EMP-044",
    name:"Murtaza Ali",
    email:"murtaza.ali@gmail.com",
    phone:"03001234544",
    department:"Finance",
    position:"Senior Accountant",
    salary:"4300",
    joining:"15 February 2026",
    status:"Active"
},

{
    id:"EMP-045",
    name:"Hammad Raza",
    email:"hammad.raza@gmail.com",
    phone:"03001234545",
    department:"IT Department",
    position:"AI Developer",
    salary:"6500",
    joining:"10 February 2026",
    status:"Active"
},
{
    id:"EMP-046",
    name:"Zeeshan Ahmed",
    email:"zeeshan.ahmed@gmail.com",
    phone:"03001234546",
    department:"Finance",
    position:"Finance Executive",
    salary:"3500",
    joining:"05 February 2026",
    status:"Active"
},

{
    id:"EMP-047",
    name:"Moiz Khan",
    email:"moiz.khan@gmail.com",
    phone:"03001234547",
    department:"IT Department",
    position:"Cloud Engineer",
    salary:"6200",
    joining:"01 February 2026",
    status:"Active"
},

{
    id:"EMP-048",
    name:"Ammar Hussain",
    email:"ammar.hussain@gmail.com",
    phone:"03001234548",
    department:"Accounts",
    position:"Account Assistant",
    salary:"2600",
    joining:"28 January 2026",
    status:"Leave"
},

{
    id:"EMP-049",
    name:"Kashif Ali",
    email:"kashif.ali@gmail.com",
    phone:"03001234549",
    department:"Operations",
    position:"Branch Manager",
    salary:"5800",
    joining:"25 January 2026",
    status:"Active"
},

{
    id:"EMP-050",
    name:"Shayan Raza",
    email:"shayan.raza@gmail.com",
    phone:"03001234550",
    department:"Human Resource",
    position:"HR Manager",
    salary:"5200",
    joining:"20 January 2026",
    status:"Active"
},

{
    id:"EMP-051",
    name:"Ehtisham Ahmed",
    email:"ehtisham.ahmed@gmail.com",
    phone:"03001234551",
    department:"Marketing",
    position:"Sales Manager",
    salary:"4700",
    joining:"15 January 2026",
    status:"Active"
},

{
    id:"EMP-052",
    name:"Azan Malik",
    email:"azan.malik@gmail.com",
    phone:"03001234552",
    department:"IT Department",
    position:"Frontend Engineer",
    salary:"5000",
    joining:"10 January 2026",
    status:"Inactive"
},

{
    id:"EMP-053",
    name:"Ibrahim Khan",
    email:"ibrahim.khan@gmail.com",
    phone:"03001234553",
    department:"Finance",
    position:"Banking Officer",
    salary:"3900",
    joining:"05 January 2026",
    status:"Active"
},

{
    id:"EMP-054",
    name:"Shoaib Ahmed",
    email:"shoaib.ahmed@gmail.com",
    phone:"03001234554",
    department:"Accounts",
    position:"Tax Officer",
    salary:"4200",
    joining:"01 January 2026",
    status:"Active"
},

{
    id:"EMP-055",
    name:"Waleed Khan",
    email:"waleed.khan@gmail.com",
    phone:"03001234555",
    department:"Operations",
    position:"Customer Service Officer",
    salary:"3000",
    joining:"25 December 2025",
    status:"Leave"
},

{
    id:"EMP-056",
    name:"Haseeb Ali",
    email:"haseeb.ali@gmail.com",
    phone:"03001234556",
    department:"IT Department",
    position:"Software Architect",
    salary:"7000",
    joining:"20 December 2025",
    status:"Active"
},

{
    id:"EMP-057",
    name:"Abbas Raza",
    email:"abbas.raza@gmail.com",
    phone:"03001234557",
    department:"Human Resource",
    position:"Recruitment Manager",
    salary:"4500",
    joining:"15 December 2025",
    status:"Active"
},

{
    id:"EMP-058",
    name:"Noman Shah",
    email:"noman.shah@gmail.com",
    phone:"03001234558",
    department:"Marketing",
    position:"SEO Specialist",
    salary:"3600",
    joining:"10 December 2025",
    status:"Inactive"
},

{
    id:"EMP-059",
    name:"Rauf Ahmed",
    email:"rauf.ahmed@gmail.com",
    phone:"03001234559",
    department:"Finance",
    position:"Risk Analyst",
    salary:"5400",
    joining:"05 December 2025",
    status:"Active"
},

{
    id:"EMP-060",
    name:"Hamid Ali",
    email:"hamid.ali@gmail.com",
    phone:"03001234560",
    department:"IT Department",
    position:"Project Manager",
    salary:"7500",
    joining:"01 December 2025",
    status:"Active"
},
];


let editIndex = null;

let deleteIndex = null;

let currentPage = 1;

let rowsPerPage = 5;



/* ==========================================================
        SAVE EMPLOYEE DATA
========================================================== */


function saveEmployees(){

    localStorage.setItem(
        "employees",
        JSON.stringify(employees)
    );

}



/* ==========================================================
        NOTIFICATION SYSTEM
========================================================== */


function showNotification(type,message){


    if(typeof createNotification === "function"){

        createNotification(
            type,
            message
        );

    }
    else{

        console.log(
            type,
            message
        );

    }

}





/* ==========================================================
        LIVE DATE TIME
========================================================== */


function updateDateTime(){


    let date =
    document.getElementById(
        "ep-date"
    );


    let time =
    document.getElementById(
        "ep-time"
    );



    let now = new Date();



    if(date){

        date.innerText =
        now.toLocaleDateString();

    }



    if(time){

        time.innerText =
        now.toLocaleTimeString();

    }


}



setInterval(
    updateDateTime,
    1000
);


updateDateTime();





/* ==========================================================
        COUNTER ANIMATION
========================================================== */


function animateCounter(element,target){


    let count = 0;


    let speed =
    target / 60;



    let timer =
    setInterval(()=>{


        count += speed;



        if(count >= target){

            count = target;

            clearInterval(timer);

        }



        element.innerText =
        Math.floor(count);



    },20);



}





function loadCounters(){


    let total =
    document.getElementById(
        "totalEmployees"
    );



    let active =
    document.getElementById(
        "activeEmployees"
    );



    let leave =
    document.getElementById(
        "leaveEmployees"
    );



    let departments =
    document.getElementById(
        "totalDepartments"
    );



    let tableTotal =
    document.getElementById(
        "tableTotal"
    );



    let summaryTotal =
    document.getElementById(
        "summaryTotal"
    );



    let summaryActive =
    document.getElementById(
        "summaryActive"
    );



    let summaryDepartment =
    document.getElementById(
        "summaryDepartment"
    );





    let activeCount =
    employees.filter(
        e=>e.status==="Active"
    ).length;



    let leaveCount =
    employees.filter(
        e=>e.status==="Leave"
    ).length;




    let departmentCount =
    new Set(
        employees.map(
            e=>e.department
        )
    ).size;





    if(total)
    animateCounter(
        total,
        employees.length
    );



    if(active)
    animateCounter(
        active,
        activeCount
    );



    if(leave)
    animateCounter(
        leave,
        leaveCount
    );



    if(departments)
    animateCounter(
        departments,
        departmentCount
    );



    if(tableTotal)
    tableTotal.innerText =
    employees.length;



    if(summaryTotal)
    summaryTotal.innerText =
    employees.length+" Employees";



    if(summaryActive)
    summaryActive.innerText =
    activeCount+" Employees";



    if(summaryDepartment)
    summaryDepartment.innerText =
    departmentCount+" Departments";


}






/* ==========================================================
        MODAL SYSTEM
========================================================== */


const employeeModal =
document.getElementById(
    "employeeModal"
);



const addEmployeeBtn =
document.getElementById(
    "addEmployeeBtn"
);



const closeEmployeeModalBtn =
document.getElementById(
    "closeEmployeeModal"
);



const cancelEmployeeBtn =
document.getElementById(
    "cancelEmployee"
);





function openEmployeeModal(){

    if(employeeModal){

        employeeModal.classList.add(
            "active"
        );

    }

}




function closeEmployeeModal(){

    if(employeeModal){

        employeeModal.classList.remove(
            "active"
        );

    }


}





if(addEmployeeBtn){

    addEmployeeBtn.onclick =
    openEmployeeModal;

}



if(closeEmployeeModalBtn){

    closeEmployeeModalBtn.onclick =
    closeEmployeeModal;

}



if(cancelEmployeeBtn){

    cancelEmployeeBtn.onclick =
    closeEmployeeModal;

}





/* ==========================================================
        LOADING SYSTEM
========================================================== */


function showLoading(){


    let loader =
    document.getElementById(
        "loadingOverlay"
    );


    if(loader){

        loader.style.display="flex";

    }


}



function hideLoading(){


    let loader =
    document.getElementById(
        "loadingOverlay"
    );


    if(loader){

        loader.style.display="none";

    }


}







/* ==========================================================
        ADD EMPLOYEE SYSTEM
========================================================== */


const saveEmployeeBtn =
document.getElementById(
    "saveEmployee"
);



if(saveEmployeeBtn){


saveEmployeeBtn.onclick = ()=>{


    let name =
    document.getElementById(
        "empName"
    ).value.trim();



    let email =
    document.getElementById(
        "empEmail"
    ).value.trim();



    let phone =
    document.getElementById(
        "empPhone"
    ).value.trim();



    let department =
    document.getElementById(
        "empDepartment"
    ).value;



    let position =
    document.getElementById(
        "empPosition"
    ).value.trim();



    let salary =
    document.getElementById(
        "empSalary"
    ).value;



    let joining =
    document.getElementById(
        "empJoining"
    ).value;



    let status =
    document.getElementById(
        "empStatus"
    ).value;





    if(
        name==="" ||
        email==="" ||
        phone==="" ||
        salary===""
    ){

        showNotification(
            "error",
            "Please fill required fields"
        );

        return;

    }





    showLoading();



    setTimeout(()=>{


        let newEmployee = {


            id:
            "EMP-"+
            String(
                employees.length+1
            )
            .padStart(3,"0"),


            name,
            email,
            phone,
            department,
            position,
            salary,
            joining,
            status


        };



        employees.push(
            newEmployee
        );



        saveEmployees();



        hideLoading();



        closeEmployeeModal();



        showNotification(
            "success",
            "Employee added successfully"
        );



        renderEmployees();

        loadCounters();



    },700);



};



}
/* ==========================================================
        EMPLOYEE MANAGEMENT SYSTEM JS
        PART 2 (TABLE + SEARCH + PAGINATION)
========================================================== */



/* ==========================================================
        TABLE RENDER SYSTEM
========================================================== */


const tableBody =
document.getElementById(
    "employeeTableBody"
);




function renderEmployees(){


    if(!tableBody)
    return;



    tableBody.innerHTML="";



    let start =
    (currentPage-1)
    *
    rowsPerPage;



    let end =
    start + rowsPerPage;



    let data =
    employees.slice(
        start,
        end
    );





    if(data.length===0){


        let empty =
        document.getElementById(
            "emptyState"
        );


        if(empty)
        empty.style.display="block";


        return;


    }






    data.forEach((emp,index)=>{



        let realIndex =
        employees.indexOf(emp);



        let row =
        document.createElement("tr");




        row.innerHTML = `


<td>

<div class="emp-avatar">

<i class="fa-solid fa-user"></i>

</div>

</td>



<td>
${emp.id}
</td>




<td>

<div class="employee-name">

<h4>
${emp.name}
</h4>

<p>
${emp.email}
</p>


</div>


</td>




<td>
${emp.department}
</td>



<td>
${emp.position}
</td>



<td>
$${emp.salary}
</td>




<td>
${emp.joining}
</td>




<td>

<span class="status ${emp.status.toLowerCase()}">

${emp.status}

</span>

</td>




<td>

<div class="table-actions">


<button class="view-btn"
data-index="${realIndex}">

<i class="fa-solid fa-eye"></i>

</button>



<button class="edit-btn"
data-index="${realIndex}">

<i class="fa-solid fa-pen"></i>

</button>



<button class="delete-btn"
data-index="${realIndex}">

<i class="fa-solid fa-trash"></i>

</button>



</div>

</td>


`;



        tableBody.appendChild(row);



    });



    renderPagination();



}








/* ==========================================================
        VIEW EMPLOYEE
========================================================== */


const viewModal =
document.getElementById(
    "viewEmployeeModal"
);



function viewEmployee(index){



    let emp =
    employees[index];



    if(!emp || !viewModal)
    return;



    viewModal.classList.add(
        "active"
    );



    let profile =
    viewModal.querySelector(
        ".employee-profile-view"
    );



    if(profile){


        profile.innerHTML = `


<div class="big-avatar">

<i class="fa-solid fa-user"></i>

</div>


<h2>
${emp.name}
</h2>


<p>
${emp.position}
</p>


`;



    }





    let details =
    viewModal.querySelector(
        ".employee-details"
    );



    if(details){


        details.innerHTML = `


<div>
<strong>ID</strong>
<p>${emp.id}</p>
</div>



<div>
<strong>Email</strong>
<p>${emp.email}</p>
</div>




<div>
<strong>Phone</strong>
<p>${emp.phone}</p>
</div>




<div>
<strong>Department</strong>
<p>${emp.department}</p>
</div>




<div>
<strong>Salary</strong>
<p>$${emp.salary}</p>
</div>



`;



    }



}









/* ==========================================================
        EDIT EMPLOYEE
========================================================== */


function editEmployee(index){


    let emp =
    employees[index];



    if(!emp)
    return;



    openEmployeeModal();



    document.getElementById("empName").value =
    emp.name;


    document.getElementById("empEmail").value =
    emp.email;


    document.getElementById("empPhone").value =
    emp.phone;


    document.getElementById("empDepartment").value =
    emp.department;


    document.getElementById("empPosition").value =
    emp.position;


    document.getElementById("empSalary").value =
    emp.salary;


    document.getElementById("empJoining").value =
    emp.joining;


    document.getElementById("empStatus").value =
    emp.status;



    editIndex=index;


}









/* ==========================================================
        DELETE EMPLOYEE
========================================================== */


const deleteModal =
document.getElementById(
    "deleteModal"
);




function deleteEmployee(index){


    deleteIndex=index;



    if(deleteModal){

        deleteModal.classList.add(
            "active"
        );

    }


}





const deleteConfirm =
document.querySelector(
".delete-confirm-btn"
);




if(deleteConfirm){


deleteConfirm.onclick=()=>{


    if(deleteIndex!==null){


        employees.splice(
            deleteIndex,
            1
        );



        saveEmployees();



        showNotification(
            "success",
            "Employee deleted"
        );



        deleteModal.classList.remove(
            "active"
        );



        renderEmployees();

        loadCounters();



    }


};


}









/* ==========================================================
        BUTTON EVENTS
========================================================== */


document.addEventListener(
"click",
(e)=>{


    let view =
    e.target.closest(
        ".view-btn"
    );


    let edit =
    e.target.closest(
        ".edit-btn"
    );


    let del =
    e.target.closest(
        ".delete-btn"
    );




    if(view){

        viewEmployee(
            view.dataset.index
        );

    }



    if(edit){

        editEmployee(
            edit.dataset.index
        );

    }



    if(del){

        deleteEmployee(
            del.dataset.index
        );

    }



});









/* ==========================================================
        SEARCH SYSTEM
========================================================== */


const searchInput =
document.getElementById(
    "employeeSearch"
);





if(searchInput){


searchInput.addEventListener(
"input",
()=>{


    let value =
    searchInput.value.toLowerCase();



    let result =
    employees.filter(emp=>{


        return (

        emp.name.toLowerCase()
        .includes(value)

        ||

        emp.email.toLowerCase()
        .includes(value)

        ||

        emp.id.toLowerCase()
        .includes(value)

        );


    });



    displaySearchResult(result);



});



}





function displaySearchResult(data){



    if(!tableBody)
    return;



    tableBody.innerHTML="";



    data.forEach((emp)=>{


        let index =
        employees.indexOf(emp);



        let row =
        document.createElement("tr");



        row.innerHTML=`


<td>${emp.id}</td>

<td>${emp.name}</td>

<td>${emp.department}</td>

<td>${emp.position}</td>

<td>$${emp.salary}</td>

<td>

<button class="delete-btn"
data-index="${index}">

Delete

</button>


</td>


`;



        tableBody.appendChild(row);



    });


}









/* ==========================================================
        DYNAMIC PAGINATION
========================================================== */



function renderPagination(){


    let box =
    document.getElementById(
        "pagination"
    );


    if(!box)
    return;



    box.innerHTML="";



    let totalPages =
    Math.ceil(
        employees.length / rowsPerPage
    );



    if(totalPages <= 1)
    return;



    // Previous Button

    let prev =
    document.createElement("button");


    prev.className="page-btn";


    prev.innerHTML =
    `<i class="fa-solid fa-angle-left"></i>`;


    prev.onclick=()=>{


        if(currentPage > 1){

            currentPage--;

            renderEmployees();

        }

    };


    box.appendChild(prev);





    // Page Buttons

    for(let i=1; i<=totalPages; i++){


        let btn =
        document.createElement("button");


        btn.innerText=i;


        btn.className="page-btn";



        if(i===currentPage){

            btn.classList.add("active");

        }



        btn.onclick=()=>{


            currentPage=i;


            renderEmployees();


        };



        box.appendChild(btn);


    }





    // Next Button


    let next =
    document.createElement("button");


    next.className="page-btn";


    next.innerHTML =
    `<i class="fa-solid fa-angle-right"></i>`;


    next.onclick=()=>{


        if(currentPage < totalPages){

            currentPage++;

            renderEmployees();

        }


    };



    box.appendChild(next);



}









/* ==========================================================
        EXPORT CSV
========================================================== */


const exportBtn =
document.querySelector(
".ep-action-btn"
);



if(exportBtn){


exportBtn.onclick=()=>{


let csv =
"ID,Name,Email,Department,Position,Salary,Status\n";



employees.forEach(emp=>{


csv +=
`${emp.id},${emp.name},${emp.email},${emp.department},${emp.position},${emp.salary},${emp.status}\n`;


});



let blob =
new Blob(
[csv],
{
type:"text/csv"
}
);



let link =
document.createElement("a");



link.href =
URL.createObjectURL(blob);



link.download =
"employees.csv";



link.click();



showNotification(
"success",
"Export completed"
);



};


}









/* ==========================================================
        GLOBAL ERROR HANDLER
========================================================== */


window.onerror =
function(message,source,line){



showNotification(
"error",
"Something went wrong"
);



console.error(
message,
source,
line
);



return true;


};









/* ==========================================================
        FINAL LOAD
========================================================== */


window.addEventListener(
"DOMContentLoaded",
()=>{


    renderEmployees();


    loadCounters();


});
/* ==========================================================
        REFRESH SYSTEM
========================================================== */


const refreshBtn =
document.getElementById(
    "refreshBtn"
);



if(refreshBtn){


refreshBtn.onclick = ()=>{


    showLoading();


    setTimeout(()=>{


        currentPage = 1;


        renderEmployees();


        loadCounters();


        hideLoading();



        showNotification(
            "success",
            "Employee data refreshed"
        );


    },700);


};


}
