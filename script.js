let students = [];

function addStudent(name, registrationNumber, course) {
    let student = {
        name: name,
        registrationNumber: registrationNumber,
        course: course
    };

    students.push(student);

    console.log("Student added successfully!");
}

addStudent("Ibrahim", "BCS-001", "Computer Science");

console.log(students);
