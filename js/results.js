let editingResultId = null;

if(document.getElementById('r-total-count')) {
    document.getElementById('r-total-count').innerText = results.length;
    document.getElementById('r-published-count').innerText = results.filter(r => r.published).length;
}

const tbody = document.getElementById('result-table-body');
const sSelect = document.getElementById('r-student');
const eSelect = document.getElementById('r-exam');

// Populate Dropdowns
if(sSelect.options.length === 1) {
    sSelect.innerHTML += students.map(s => `<option value="${s.id}">${s.name}</option>`).join('');
    eSelect.innerHTML += exams.map(e => `<option value="${e.id}">${e.course} - ${e.title}</option>`).join('');
}

tbody.innerHTML = results.map(r => {
    const student = students.find(s => s.id == r.studentId) || { name: 'Unknown' };
    const exam = exams.find(e => e.id == r.examId) || { course: 'Unknown', title: '' };
    const statusBadge = r.published ? `<span class="badge badge-success">PUBLISHED</span>` : `<span class="badge badge-warning">UNPUBLISHED</span>`;
    const publishBtn = !r.published ? `<button class="btn-sm" style="background:#065f46; color:white; border:none;" onclick="publishResult(${r.id})">✅ Publish</button>` : `<span style="font-size:0.8rem; color:#aaa; margin-right:5px;">Sent</span>`;
    return `<tr><td style="font-weight:600">${student.name}</td><td>${exam.course} - ${exam.title}</td><td style="font-weight:bold; color:var(--primary);">${r.score}%</td><td><span style="background:#1e293b; color:white; padding:2px 8px; border-radius:4px; font-size:0.8rem;">${r.grade}</span></td><td>${statusBadge}</td><td><button class="btn-sm" onclick="editResult(${r.id})">✏️ Edit</button> ${publishBtn} <button class="btn-sm btn-delete" onclick="deleteResult(${r.id})">🗑️</button></td></tr>`;
}).join('');

document.getElementById('r-score').addEventListener('input', function() {
    const score = parseInt(this.value);
    let grade = 'F';
    if (score >= 80) grade = 'A'; else if (score >= 60) grade = 'B'; else if (score >= 40) grade = 'C';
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
        res.studentId = studentId; res.examId = examId; res.score = score; res.grade = grade; editingResultId = null;
    } else {
        results.push({ id: Date.now(), studentId, examId, score, grade, published: false });
    }
    saveData();
});

window.editResult = function(id) {
    const res = results.find(r => r.id === id);
    if(res) {
        document.getElementById('r-student').value = res.studentId; document.getElementById('r-exam').value = res.examId; document.getElementById('r-score').value = res.score; document.getElementById('r-grade-display').innerText = res.grade;
        document.querySelector('#add-result-form button').innerText = "Update Result"; editingResultId = id;
    }
}
window.deleteResult = function(id) { if(confirm('Delete?')) { results = results.filter(r => r.id !== id); saveData(); } }
window.publishResult = function(id) { const res = results.find(r => r.id === id); if(res) { res.published = true; saveData(); } }