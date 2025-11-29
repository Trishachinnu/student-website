// LOGIN
function login() {
    var u = document.getElementById("user").value;
    var p = document.getElementById("pass").value;

    if (u === "admin" && p === "1234") {
        window.location.href = "register.html";
    } else {
        document.getElementById("msg").innerHTML = "Invalid Login";
    }
}

// SAVE MULTIPLE STUDENTS + GRADE
function saveStudent() {
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var phone = document.getElementById("phone").value;
    var dept = document.getElementById("dept").value;
    var sem = document.getElementById("sem").value;
    var marks = document.getElementById("marks").value;

    var grade = marks >= 90 ? "A" : marks >= 75 ? "B" : marks >= 60 ? "C" : "Fail";

    var student = { name, email, phone, dept, sem, marks, grade };

    var data = JSON.parse(localStorage.getItem("students")) || [];
    data.push(student);
    localStorage.setItem("students", JSON.stringify(data));

    document.getElementById("msg").innerHTML = "Student Registered!";
}

// ADMIN VIEW + EXCEL EXPORT
var all = JSON.parse(localStorage.getItem("students")) || [];
var output = "<ul>";

all.forEach(s => {
    output += `<li>${s.name} | ${s.dept} | ${s.sem} | ${s.marks} | Grade: ${s.grade}</li>`;
});

output += "</ul>";
document.getElementById("data") && (document.getElementById("data").innerHTML = output);

function downloadCSV() {
    var csv = "Name,Email,Phone,Dept,Sem,Marks,Grade\n";

    all.forEach(s => {
        csv += `${s.name},${s.email},${s.phone},${s.dept},${s.sem},${s.marks},${s.grade}\n`;
    });

    var blob = new Blob([csv], { type: "text/csv" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "Students_Data.csv";
    a.click();
}
