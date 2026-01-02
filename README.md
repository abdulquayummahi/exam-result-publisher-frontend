# 🎓 Exam Result Publisher (Frontend Edition)

**Welcome, Explorer!** 👋

This project is a hands-on simulation of a student management dashboard, built entirely with the fundamental building blocks of the web: **HTML, CSS, and JavaScript**.

## 📖 About This Project

Ever wondered how schools manage thousands of student records and notify them about exam results? This application allows you to step into the shoes of a **University Administrator**.

**What makes this special?**
Usually, apps like this require complex "Backend" servers and databases. But this project is different. It runs **100% in your browser**.
* **No Database Required:** We use a clever browser feature called **LocalStorage** to save your data. This means you can add students, close the tab, come back later, and your data is still there!
* **Pure JavaScript Magic:** No external libraries or frameworks. Just raw, clean code so you can see exactly how the logic works.

It is the perfect starting point to understand how **Web Apps** function before diving into complex server-side coding.

## ✨ What You Can Do

* **👨‍🎓 Manage Students:** Register new students into your digital logbook.
* **📝 Schedule Exams:** Create upcoming exams (e.g., "Midterm Math", "Final Physics").
* **💯 Enter Scores:** Select a student and an exam, then input their score. The system **automatically calculates their Grade** (A, B, C...) in real-time!
* **🚀 Publish Results:** When you are ready, click "Publish". This simulates sending an email notification and visually updates the status from "Unpublished" to "Published".
* **📊 Live Dashboard:** Watch your total student and exam counts update instantly on the home screen.

## 📂 Project Map

The project is organized into modular files to keep the code clean and manageable:

* **The Web Pages (HTML)**
    * `index.html` - **The Dashboard.** Your command center showing quick stats.
    * `students.html` - **The Registry.** Where you add or edit student details.
    * `exams.html` - **The Schedule.** Where you plan new exams.
    * `results.html` - **The Gradebook.** Where you link students to exams and give scores.

* **The Styling (CSS)**
    * `css/main.css` - **Global Styles.** The master stylesheet for the sidebar, layout, and colors.
    * `css/index.css`, `css/students.css`... - **Page Styles.** Specific designs for individual pages.

* **The Logic (JavaScript)**
    * `js/main.js` - **The Core.** Handles data loading and saving to LocalStorage.
    * `js/index.js`, `js/students.js`... - **Page Logic.** Specific actions and event listeners for each page.

* **Documentation**
    * `README_DATA_EVENTS.md` - **The Developer Manual.** A technical breakdown of the data and events used in the code.

## 🛠️ How to Run It

Since this is a static web app, you don't need to install anything heavy!

**Option 1: The Quickest Way**
1.  Open the folder containing these files.
2.  Double-click `index.html`.
3.  The app will open in your browser.

**Option 2: The Professional Way (Recommended)**
If you have Python installed, running a mini-server makes the app run smoother:
1.  Open your terminal/command prompt in this folder.
2.  Run: `python -m http.server 8080`
3.  Go to `http://localhost:8080` in your browser.

## 🧪 Try This Experiment!
1.  Go to the **Students** page and add yourself as a student.
2.  Go to **Exams** and create a "Programming 101" exam.
3.  Go to **Results**, select your name, and give yourself a score of **95**.
4.  Notice how the Grade automatically becomes **"A"**.
5.  **Refresh the page.** Notice your data is still there! (Thanks to LocalStorage).

## 🛡️ Privacy Note
This application runs locally on your machine. The data you enter is stored only in your specific browser. No data is sent to the internet.

---
**Happy Coding!** 🚀
*Built for educational purposes.*