/* js/main.js */
// 1. Seed Data
const defaultStudents = [
    { id: 167890123, name: "Alice Rahman", email: "alice@example.com" },
    { id: 167890124, name: "Bob Chen", email: "bob@example.com" }
];
const defaultExams = [
    { id: 167890200, course: "CS50P", title: "Midterm Exam", date: "2025-05-10" },
    { id: 167890201, course: "Math 101", title: "Final Exam", date: "2025-06-15" }
];
const defaultResults = [
    { id: 167890300, studentId: 167890123, examId: 167890200, score: 85, grade: "A", published: true }
];

// 2. Load Data Globally (Using var to ensure global scope across scripts)
var students = JSON.parse(localStorage.getItem('students')) || defaultStudents;
var exams = JSON.parse(localStorage.getItem('exams')) || defaultExams;
var results = JSON.parse(localStorage.getItem('results')) || defaultResults;

// 3. Global Save Function
function saveData() {
    localStorage.setItem('students', JSON.stringify(students));
    localStorage.setItem('exams', JSON.stringify(exams));
    localStorage.setItem('results', JSON.stringify(results));
    location.reload();
}