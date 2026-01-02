let editingExamId = null;

if(document.getElementById('e-total-count')) document.getElementById('e-total-count').innerText = exams.length;

const tbody = document.getElementById('exam-table-body');
tbody.innerHTML = exams.map(e => {
    const resultCount = results.filter(r => r.examId === e.id).length;
    let badgeClass = resultCount > 0 ? "badge-success" : "badge-neutral";
    let badgeText = resultCount > 0 ? `${resultCount} RESULT(S)` : "NO RESULTS";
    return `<tr><td style="font-weight:600">${e.course}</td><td>${e.title}</td><td>${e.date}</td><td><span class="badge ${badgeClass}">${badgeText}</span></td><td><button class="btn-sm" onclick="editExam(${e.id})">✏️ Edit</button><button class="btn-sm btn-delete" onclick="deleteExam(${e.id})">🗑️ Delete</button></td></tr>`;
}).join('');

document.getElementById('add-exam-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const course = document.getElementById('e-course').value;
    const title = document.getElementById('e-title').value;
    const date = document.getElementById('e-date').value;
    if (editingExamId) {
        const exam = exams.find(e => e.id === editingExamId);
        exam.course = course; exam.title = title; exam.date = date; editingExamId = null;
    } else {
        exams.push({ id: Date.now(), course, title, date });
    }
    saveData();
});

window.editExam = function(id) {
    const exam = exams.find(e => e.id === id);
    if(exam) {
        document.getElementById('e-course').value = exam.course; document.getElementById('e-title').value = exam.title; document.getElementById('e-date').value = exam.date;
        document.querySelector('#add-exam-form button').innerText = "Update Exam"; editingExamId = id;
    }
}
window.deleteExam = function(id) { if(confirm('Delete exam?')) { exams = exams.filter(e => e.id !== id); saveData(); } }