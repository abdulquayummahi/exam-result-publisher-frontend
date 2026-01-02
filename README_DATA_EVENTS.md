# 📘 Page Data & Event Documentation

## 1. Dashboard (`index.html`)
**Files:** `js/index.js`, `css/index.css`
* **Data:** Counts `students.length`, `exams.length`, `results.length`.
* **Events:** `On Load` updates the counter elements.

## 2. Students Page (`students.html`)
**Files:** `js/students.js`, `css/students.css`
* **Data:** Iterates `students` array to render rows. Checks `results` for cross-reference.
* **Events:**
    * `Form Submit`: Creates/Updates student.
    * `Edit Click`: Pre-fills form.
    * `Delete Click`: Removes from array.

## 3. Exams Page (`exams.html`)
**Files:** `js/exams.js`, `css/exams.css`
* **Data:** Iterates `exams` array.
* **Events:** Standard CRUD (Create, Read, Update, Delete) for exams.

## 4. Results Page (`results.html`)
**Files:** `js/results.js`, `css/results.css`
* **Data:** Joins `students` and `exams` arrays to populate Dropdowns and Table.
* **Events:**
    * `Input Change`: Auto-calculates Grade (A/B/C) in real-time.
    * `Publish Click`: Updates status to Published (Green Badge).