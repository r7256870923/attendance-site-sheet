
let students = [];
let subjects = [];
let timetables = {};
let attendanceRecords = [];

// Add student to the list
function addStudent() {
    let studentName = document.getElementById("student-name").value;
    if (studentName) {
        students.push(studentName);
        document.getElementById("student-name").value = '';
        displayStudentList();
    }
}


function addSubject() {
    let subjectName = document.getElementById("subject-name").value;
    if (subjectName) {
        subjects.push(subjectName);
        document.getElementById("subject-name").value = '';
        displaySubjects();
    }
}


function setTimetable() {
    let timetableName = document.getElementById("timetable-name").value;
    if (timetableName) {
        timetables[timetableName] = [];
        document.getElementById("timetable-name").value = '';
        displayTimetables();
    }
}


function displayStudentList() {
    let studentListDiv = document.getElementById("student-list");
    studentListDiv.innerHTML = '';
    students.forEach((student, index) => {
        studentListDiv.innerHTML += `
    <div>
        <input type="checkbox" id="student-${index}" data-name="${student}">
        <label for="student-${index}">${student}</label>
    </div>
`;
    });
}


function displaySubjects() {
    let subjectSelect = document.getElementById("select-subject");
    subjectSelect.innerHTML = `<option value="">Select Subject</option>`;
    subjects.forEach((subject) => {
        subjectSelect.innerHTML += `<option value="${subject}">${subject}</option>`;
    });
}

// Display available timetables in the timetable dropdown
function displayTimetables() {
    let timetableSelect = document.getElementById("select-timetable");
    timetableSelect.innerHTML = `<option value="">Select Timetable</option>`;
    for (let timetable in timetables) {
        timetableSelect.innerHTML += `<option value="${timetable}">${timetable}</option>`;
    }
}

// Mark attendance for students
function markAttendance() {
    let timetable = document.getElementById("select-timetable").value;
    let subject = document.getElementById("select-subject").value;
    if (!timetable || !subject) {
        alert("Please select both a timetable and a subject.");
        return;
    }

    let selectedStudents = [];
    students.forEach((student, index) => {
        let studentCheckbox = document.getElementById(`student-${index}`);
        if (studentCheckbox.checked) {
            selectedStudents.push({ name: student, status: 'Present' });
        } else {
            selectedStudents.push({ name: student, status: 'Absent' });
        }
    });

    let record = {
        date: new Date().toLocaleDateString(),
        timetable,
        subject,
        attendance: selectedStudents
    };

    attendanceRecords.push(record);
    displayAttendanceRecords();
}

function displayAttendanceRecords() {
    let recordsList = document.getElementById("records-list");
    recordsList.innerHTML = '';
    attendanceRecords.forEach(record => {
        let recordText = `<li><strong>${record.date} <hr> ${record.timetable} <hr> ${record.subject}</strong><ul>`;
        record.attendance.forEach(entry => {
            recordText += `<li>${entry.name}: ${entry.status}</li>`;
        });
        recordText += `</ul></li>`;
        recordsList.innerHTML += recordText;
    });
}