const form = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const regNumber = document.getElementById("regNumber").value;
    const course = document.getElementById("course").value;

    const student = document.createElement("li");

    student.textContent = name + " - " + regNumber + " - " + course;

    studentList.appendChild(student);

    form.reset();
});
