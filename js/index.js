// Dashboard Logic
if(document.getElementById('total-students')) {
    document.getElementById('total-students').innerText = students.length;
    document.getElementById('total-exams').innerText = exams.length;
    document.getElementById('total-results').innerText = results.length;
    document.getElementById('published-results').innerText = results.filter(r => r.published).length;
}