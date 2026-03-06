function login(){

let user=document.getElementById("username").value;
let pass=document.getElementById("password").value;

if(user=="admin" && pass=="1234"){

window.location="dashboard.html";

}

else{

document.getElementById("msg").innerHTML="Wrong Login";

}

}

function addResident(){

let name=prompt("Resident Name");
let flat=prompt("Flat Number");

let residents=JSON.parse(localStorage.getItem("residents"))||[];

residents.push({name:name,flat:flat});

localStorage.setItem("residents",JSON.stringify(residents));

}

function addVisitor(){

let visitor=prompt("Visitor Name");
let flat=prompt("Visiting Flat");

let visitors=JSON.parse(localStorage.getItem("visitors"))||[];

visitors.push({visitor:visitor,flat:flat});

localStorage.setItem("visitors",JSON.stringify(visitors));

}

function addComplaint(){

let complaint=prompt("Enter Complaint");

let complaints=JSON.parse(localStorage.getItem("complaints"))||[];

complaints.push(complaint);

localStorage.setItem("complaints",JSON.stringify(complaints));

}

function addPayment(){

let flat=prompt("Flat Number");
let amount=prompt("Maintenance Amount Paid");

let payments=JSON.parse(localStorage.getItem("payments"))||[];

payments.push({flat:flat,amount:amount});

localStorage.setItem("payments",JSON.stringify(payments));

}

function showRecords(){

let residents=JSON.parse(localStorage.getItem("residents"))||[];
let visitors=JSON.parse(localStorage.getItem("visitors"))||[];
let complaints=JSON.parse(localStorage.getItem("complaints"))||[];
let payments=JSON.parse(localStorage.getItem("payments"))||[];

let text="<h2>Residents</h2>";

residents.forEach(r=>{
text+=r.name+" - Flat "+r.flat+"<br>";
});

text+="<h2>Visitors</h2>";

visitors.forEach(v=>{
text+=v.visitor+" visiting Flat "+v.flat+"<br>";
});

text+="<h2>Complaints</h2>";

complaints.forEach(c=>{
text+=c+"<br>";
});

text+="<h2>Payments</h2>";

payments.forEach(p=>{
text+="Flat "+p.flat+" paid ₹"+p.amount+"<br>";
});

document.getElementById("output").innerHTML=text;

}