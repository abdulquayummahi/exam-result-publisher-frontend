/* js/app.js */

// --- 1. INITIALIZATION & DATA SEEDING ---
const defaultStudents = [
    { id: 167890123, name: "Alice Rahman", email: "alice@example.com" },
    { id: 167890124, name: "Bob Chen", email: "bob@example.com" },
    { id: 167890125, name: "Carol Martinez", email: "carol@example.com" }
];

const defaultExams = [
    { id: 167890200, course: "Computer Science", title: "Midterm Exam", date: "2025-05-10" },
    { id: 167890201, course: "Mathematics", title: "Final Exam", date: "2025-06-15" },
    { id: 167890202, course: "Physics", title: "Lab Practical", date: "2025-05-20" }
];

const defaultResults = [
    { id: 167890300, studentId: 167890123, examId: 167890200, score: 85, grade: "A", published: true },
    { id: 167890301, studentId: 167890124, examId: 167890200, score: 72, grade: "B", published: false },
    { id: 167890302, studentId: 167890125, examId: 167890201, score: 45, grade: "C", published: false }
];

// Load data
let students = JSON.parse(localStorage.getItem('students')) || defaultStudents;
let exams = JSON.parse(localStorage.getItem('exams')) || defaultExams;
let results = JSON.parse(localStorage.getItem('results')) || defaultResults;

let editingStudentId = null;
let editingExamId = null;
let editingResultId = null;

function saveData() {
    localStorage.setItem('students', JSON.stringify(students));
    localStorage.setItem('exams', JSON.stringify(exams));
    localStorage.setItem('results', JSON.stringify(results));
    location.reload();
}

// --- DASHBOARD ---
if (document.getElementById('total-students')) {
    document.getElementById('total-students').innerText = students.length;
    document.getElementById('total-exams').innerText = exams.length;
    document.getElementById('total-results').innerText = results.length;
    document.getElementById('published-results').innerText = results.filter(r => r.published).length;
}

// --- STUDENTS PAGE ---
if (document.getElementById('student-table-body')) {
    if(document.getElementById('s-total-count')) document.getElementById('s-total-count').innerText = students.length;

    const tbody = document.getElementById('student-table-body');
    tbody.innerHTML = students.map(s => {
        // Dynamic Status Logic
        const resultCount = results.filter(r => r.studentId === s.id).length;
        const statusBadge = resultCount > 0
            ? `<span class="badge badge-success">HAS RESULTS</span>`
            : `<span class="badge badge-neutral">NO RESULTS</span>`;

        return `
        <tr>
            <td><div style="font-weight: 600;">${s.name}</div></td>
            <td>${s.email}</td>
            <td>${statusBadge}</td>
            <td>
                <button class="btn-sm" onclick="editStudent(${s.id})">✏️ Edit</button>
                <button class="btn-sm btn-delete" onclick="deleteStudent(${s.id})">🗑️ Delete</button>
            </td>
        </tr>
    `}).join('');

    document.getElementById('add-student-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('s-name').value;
        const email = document.getElementById('s-email').value;

        if (editingStudentId) {
            const student = students.find(s => s.id === editingStudentId);
            student.name = name;
            student.email = email;
            editingStudentId = null;
        } else {
            students.push({ id: Date.now(), name, email });
        }
        saveData();
    });
}

// --- EXAMS PAGE ---
if (document.getElementById('exam-table-body')) {
    if(document.getElementById('e-total-count')) document.getElementById('e-total-count').innerText = exams.length;

    const tbody = document.getElementById('exam-table-body');
    tbody.innerHTML = exams.map(e => {
        // Dynamic Status Logic
        const resultCount = results.filter(r => r.examId === e.id).length;
        let badgeClass = "badge-neutral";
        let badgeText = "NO RESULTS";

        if(resultCount > 0) {
            badgeClass = "badge-success";
            badgeText = `${resultCount} RESULT${resultCount > 1 ? 'S' : ''}`;
        }

        return `
        <tr>
            <td style="font-weight:600">${e.course}</td>
            <td>${e.title}</td>
            <td>${e.date}</td>
            <td><span class="badge ${badgeClass}">${badgeText}</span></td>
            <td>
                <button class="btn-sm" onclick="editExam(${e.id})">✏️ Edit</button>
                <button class="btn-sm btn-delete" onclick="deleteExam(${e.id})">🗑️ Delete</button>
            </td>
        </tr>
    `}).join('');

    document.getElementById('add-exam-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const course = document.getElementById('e-course').value;
        const title = document.getElementById('e-title').value;
        const date = document.getElementById('e-date').value;

        if (editingExamId) {
            const exam = exams.find(e => e.id === editingExamId);
            exam.course = course;
            exam.title = title;
            exam.date = date;
            editingExamId = null;
        } else {
            exams.push({ id: Date.now(), course, title, date });
        }
        saveData();
    });
}

// --- RESULTS PAGE ---
if (document.getElementById('result-table-body')) {
    if(document.getElementById('r-total-count')) {
        document.getElementById('r-total-count').innerText = results.length;
        document.getElementById('r-published-count').innerText = results.filter(r => r.published).length;
    }

    const tbody = document.getElementById('result-table-body');
    const sSelect = document.getElementById('r-student');
    const eSelect = document.getElementById('r-exam');

    if(sSelect.options.length === 1) {
        sSelect.innerHTML += students.map(s => `<option value="${s.id}">${s.name}</option>`).join('');
        eSelect.innerHTML += exams.map(e => `<option value="${e.id}">${e.course} - ${e.title}</option>`).join('');
    }

    tbody.innerHTML = results.map(r => {
        const student = students.find(s => s.id == r.studentId) || { name: 'Unknown' };
        const exam = exams.find(e => e.id == r.examId) || { course: 'Unknown', title: '' };

        // Status Badge Logic
        const statusBadge = r.published
            ? `<span class="badge badge-success">PUBLISHED</span>`
            : `<span class="badge badge-warning">UNPUBLISHED</span>`;

        const publishBtn = !r.published
            ? `<button class="btn-sm" style="background:#065f46; color:white; border:none;" onclick="publishResult(${r.id})">✅ Publish</button>`
            : `<span style="font-size:0.8rem; color:#aaa; margin-right:5px;">Sent</span>`;

        return `
        <tr>
            <td style="font-weight:600">${student.name}</td>
            <td>${exam.course} - ${exam.title}</td>
            <td style="font-weight:bold; color:var(--primary);">${r.score}%</td>
            <td><span style="background:#1e293b; color:white; padding:2px 8px; border-radius:4px; font-size:0.8rem;">${r.grade}</span></td>
            <td>${statusBadge}</td>
            <td>
                <button class="btn-sm" onclick="editResult(${r.id})">✏️ Edit</button>
                ${publishBtn}
                <button class="btn-sm btn-delete" onclick="deleteResult(${r.id})">🗑️</button>
            </td>
        </tr>
    `}).join('');

    // Auto-Calculate Grade
    document.getElementById('r-score').addEventListener('input', function() {
        const score = parseInt(this.value);
        let grade = 'F';
        if (score >= 80) grade = 'A';
        else if (score >= 60) grade = 'B';
        else if (score >= 40) grade = 'C';
        document.getElementById('r-grade-display').innerText = grade;
    });

    document.getElementById('add-result-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const studentId = parseInt(document.getElementById('r-student').value);
        const examId = parseInt(document.getElementById('r-exam').value);
        const score = document.getElementById('r-score').value;
        const grade = document.getElementById('r-grade-display').innerText;

        if (editingResultId) {
            const res = results.find(r => r.id === editingResultId);
            res.studentId = studentId;
            res.examId = examId;
            res.score = score;
            res.grade = grade;
            editingResultId = null;
        } else {
            results.push({ id: Date.now(), studentId, examId, score, grade, published: false });
        }
        saveData();
    });
}

// --- GLOBAL EDIT/DELETE FUNCTIONS ---
window.editStudent = function(id) {
    const student = students.find(s => s.id === id);
    if(student) {
        document.getElementById('s-name').value = student.name;
        document.getElementById('s-email').value = student.email;
        const btn = document.querySelector('#add-student-form button');
        btn.innerText = "Update Student";
        editingStudentId = id;
    }
}
window.deleteStudent = function(id) {
    if(confirm('Delete student?')) {
        students = students.filter(s => s.id !== id);
        saveData();
    }
}
window.editExam = function(id) {
    const exam = exams.find(e => e.id === id);
    if(exam) {
        document.getElementById('e-course').value = exam.course;
        document.getElementById('e-title').value = exam.title;
        document.getElementById('e-date').value = exam.date;
        const btn = document.querySelector('#add-exam-form button');
        btn.innerText = "Update Exam";
        editingExamId = id;
    }
}
window.deleteExam = function(id) {
    if(confirm('Delete exam?')) {
        exams = exams.filter(e => e.id !== id);
        saveData();
    }
}
window.editResult = function(id) {
    const res = results.find(r => r.id === id);
    if(res) {
        document.getElementById('r-student').value = res.studentId;
        document.getElementById('r-exam').value = res.examId;
        document.getElementById('r-score').value = res.score;
        document.getElementById('r-grade-display').innerText = res.grade;
        const btn = document.querySelector('#add-result-form button');
        btn.innerText = "Update Result";
        editingResultId = id;
    }
}
window.deleteResult = function(id) {
    if(confirm('Delete result?')) {
        results = results.filter(r => r.id !== id);
        saveData();
    }
}
window.publishResult = function(id) {
    const res = results.find(r => r.id === id);
    if(res) {
        res.published = true;
        saveData();
    }
}