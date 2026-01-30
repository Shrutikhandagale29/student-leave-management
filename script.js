function login() {
var roll = document.getElementById("roll").value;
var pass = document.getElementById("pass").value;


if (roll === "" || pass === "") {
alert("Please fill all fields");
} else {
window.location.href = "leave.html";
}
}
function submitLeave() {
var name = document.getElementById("name").value;
var from = document.getElementById("from").value;
var to = document.getElementById("to").value;
var reason = document.getElementById("reason").value;


var leaveData = `Name: ${name}<br>From: ${from}<br>To: ${to}<br>Reason: ${reason}`;
localStorage.setItem("leave", leaveData);


alert("Leave Submitted Successfully");
}

window.onload = function () {
var data = localStorage.getItem("leave");
if (data) {
document.getElementById("leaveData").innerHTML = data;
}
}