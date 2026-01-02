let editingStudentId = null;

if(document.getElementById('s-total-count')) document.getElementById('s-total-count').innerText = students.length;

const tbody = document.getElementById('student-table-body');
tbody.innerHTML = students.map(s => {
    const resultCount = results.filter(r => r.studentId === s.id).length;
    const statusBadge = resultCount > 0 ? `<span class="badge badge-success">HAS RESULTS</span>` : `<span class="badge badge-neutral">NO RESULTS</span>`;
    return `<tr><td><div style="font-weight: 600;">${s.name}</div></td><td>${s.email}</td><td>${statusBadge}</td><td><button class="btn-sm" onclick="editStudent(${s.id})">✏️ Edit</button><button class="btn-sm btn-delete" onclick="deleteStudent(${s.id})">🗑️ Delete</button></td></tr>`;
}).join('');

document.getElementById('add-student-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('s-name').value;
    const email = document.getElementById('s-email').value;
    if (editingStudentId) {
        const student = students.find(s => s.id === editingStudentId);
        student.name = name; student.email = email; editingStudentId = null;
    } else {
        students.push({ id: Date.now(), name, email });
    }
    saveData();
});

window.editStudent = function(id) {
    const student = students.find(s => s.id === id);
    if(student) {
        document.getElementById('s-name').value = student.name;
        document.getElementById('s-email').value = student.email;
        document.querySelector('#add-student-form button').innerText = "Update Student";
        editingStudentId = id;
    }
}
window.deleteStudent = function(id) { if(confirm('Delete student?')) { students = students.filter(s => s.id !== id); saveData(); } }