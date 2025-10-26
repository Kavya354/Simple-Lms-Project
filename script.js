let users = [];
let courses = {};
let currentUser = null;
let enrolledCourses = [];
let completedLessons = {};
let quizScores = {};
let currentCourse = null;
let editingCourse = null;

function init() {
    loadData();
    if (Object.keys(courses).length === 0) {
        initDemoCourses();
    }
    

    if (currentUser) {
        if (currentUser.role === 'admin') {
            showAdminDashboard();
        } else {
            showLearnerDashboard();
        }
    } else {
        showLogin();
    }
}

function initDemoCourses() {
    courses = {
        'JavaScript Fundamentals': {
            description: 'Master JavaScript basics including variables, functions, DOM manipulation, and ES6 features.',
            lessons: ['Introduction to JavaScript', 'Variables & Data Types', 'Operators & Control Flow', 'Functions & Scope', 'DOM Manipulation', 'ES6 Features', 'Final Project'],
            icon: '⚡',
            level: 'Beginner',
            duration: '6 hours',
            quiz: [
                { question: 'What does JavaScript primarily run on?', options: ['Server only', 'Browser and Server', 'Desktop only', 'Mobile only'], correct: 1 },
                { question: 'Which keyword declares a constant?', options: ['var', 'let', 'const', 'constant'], correct: 2 },
                { question: 'Correct way to create a function?', options: ['function myFunc()', 'def myFunc()', 'func myFunc()', 'create myFunc()'], correct: 0 },
                { question: 'Method to select element by ID?', options: ['querySelector()', 'getElementById()', 'getElement()', 'selectById()'], correct: 1 },
                { question: 'What does DOM stand for?', options: ['Document Object Model', 'Data Object Model', 'Digital Object Manager', 'Document Oriented Model'], correct: 0 }
            ]
        },
        'HTML & CSS Mastery': {
            description: 'Learn HTML semantics, CSS styling, responsive design with flexbox and grid layouts.',
            lessons: ['HTML Basics', 'Semantic Elements', 'CSS Fundamentals', 'Box Model', 'Flexbox Layout', 'CSS Grid', 'Responsive Design'],
            icon: '🎨',
            level: 'Beginner',
            duration: '5 hours',
            quiz: [
                { question: 'HTML stands for?', options: ['HyperText Markup Language', 'Home Tool Markup Language', 'Hyperlinks Text Markup', 'HyperText Making Language'], correct: 0 },
                { question: 'CSS property for text color?', options: ['text-color', 'color', 'font-color', 'text-style'], correct: 1 },
                { question: 'Largest heading element?', options: ['<heading>', '<h6>', '<h1>', '<head>'], correct: 2 },
                { question: 'Background color property?', options: ['bg-color', 'background-color', 'color-background', 'bgcolor'], correct: 1 },
                { question: 'CSS stands for?', options: ['Computer Style Sheets', 'Creative Style Sheets', 'Cascading Style Sheets', 'Colorful Style Sheets'], correct: 2 }
            ]
        },
        'React Development': {
            description: 'Build modern web applications with React, hooks, components, and state management.',
            lessons: ['React Introduction', 'JSX & Components', 'Props & State', 'Hooks Overview', 'useEffect & Side Effects', 'Context API', 'Building Apps'],
            icon: '⚛️',
            level: 'Intermediate',
            duration: '10 hours',
            quiz: [
                { question: 'What is React?', options: ['A JavaScript library for UIs', 'A database', 'A CSS framework', 'A backend framework'], correct: 0 },
                { question: 'JSX stands for?', options: ['JavaScript XML', 'Java Syntax Extension', 'JavaScript Extension', 'Java XML'], correct: 0 },
                { question: 'Hook for side effects?', options: ['useState', 'useEffect', 'useContext', 'useReducer'], correct: 1 },
                { question: 'What is a component?', options: ['A style file', 'A reusable piece of UI', 'A database table', 'A routing method'], correct: 1 },
                { question: 'How to pass data to components?', options: ['Props', 'Functions', 'Classes', 'Modules'], correct: 0 }
            ]
        },
        'Python Programming': {
            description: 'Learn Python from scratch with hands-on exercises covering fundamentals to advanced concepts.',
            lessons: ['Python Intro', 'Variables & Types', 'Control Structures', 'Functions', 'Data Structures', 'OOP Basics', 'File Handling'],
            icon: '🐍',
            level: 'Beginner',
            duration: '7 hours',
            quiz: [
                { question: 'Python is used for?', options: ['Only web dev', 'General-purpose programming', 'Only data science', 'Only mobile apps'], correct: 1 },
                { question: 'Define a function keyword?', options: ['function', 'def', 'func', 'define'], correct: 1 },
                { question: 'Python file extension?', options: ['.pt', '.py', '.python', '.pyt'], correct: 1 },
                { question: 'Ordered and changeable structure?', options: ['Tuple', 'Set', 'List', 'Dictionary'], correct: 2 },
                { question: 'Create a comment?', options: ['// comment', '/* comment */', '# comment', '<!-- comment -->'], correct: 2 }
            ]
        }
    };
    saveData();
}

function saveData() {
    window.lms_users = JSON.stringify(users);
    window.lms_courses = JSON.stringify(courses);
    window.lms_current_user = JSON.stringify(currentUser);
    window.lms_enrolled = JSON.stringify(enrolledCourses);
    window.lms_completed_lessons = JSON.stringify(completedLessons);
    window.lms_quiz_scores = JSON.stringify(quizScores);
}

function loadData() {
    try {
        users = JSON.parse(window.lms_users || '[]');
        courses = JSON.parse(window.lms_courses || '{}');
        currentUser = JSON.parse(window.lms_current_user || 'null');
        enrolledCourses = JSON.parse(window.lms_enrolled || '[]');
        completedLessons = JSON.parse(window.lms_completed_lessons || '{}');
        quizScores = JSON.parse(window.lms_quiz_scores || '{}');
    } catch (e) {
        console.error('Error loading data:', e);
    }
}

function hideAllPages() {
    document.getElementById('loginPage').style.display = 'none';
    document.getElementById('signupPage').style.display = 'none';
    document.getElementById('learnerDashboard').style.display = 'none';
    document.getElementById('adminDashboard').style.display = 'none';
    document.getElementById('coursePage').style.display = 'none';
    document.getElementById('quizPage').style.display = 'none';
}

function showLogin() {
    hideAllPages();
    document.getElementById('loginPage').style.display = 'flex';
}

function showSignup() {
    hideAllPages();
    document.getElementById('signupPage').style.display = 'flex';
}

function showLearnerDashboard() {
    hideAllPages();
    document.getElementById('learnerDashboard').style.display = 'block';
    updateLearnerDashboard();
}

function showAdminDashboard() {
    hideAllPages();
    document.getElementById('adminDashboard').style.display = 'block';
    updateAdminDashboard();
}

function showCoursePage() {
    hideAllPages();
    document.getElementById('coursePage').style.display = 'block';
    updateCoursePage();
}

function showQuiz() {
    hideAllPages();
    document.getElementById('quizPage').style.display = 'block';
    loadQuizQuestions();
}

function backToDashboard() {
    if (currentUser.role === 'admin') {
        showAdminDashboard();
    } else {
        showLearnerDashboard();
    }
}

document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        currentUser = user;
        saveData();
        showToast(`Welcome back, ${user.name}!`, 'success');
        setTimeout(() => {
            if (user.role === 'admin') {
                showAdminDashboard();
            } else {
                showLearnerDashboard();
            }
        }, 1000);
    } else {
        showToast('Invalid email or password', 'error');
    }
});

document.getElementById('signupForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const password = document.getElementById('signupPassword').value;
    const role = document.getElementById('signupRole').value;
    
    if (users.find(u => u.email === email)) {
        showToast('Email already exists', 'error');
        return;
    }
    
    users.push({ name, email, password, role });
    saveData();
    showToast('Account created successfully!', 'success');
    setTimeout(() => showLogin(), 1500);
});

function logout() {
    currentUser = null;
    enrolledCourses = [];
    completedLessons = {};
    quizScores = {};
    saveData();
    showToast('Logged out successfully', 'info');
    setTimeout(() => showLogin(), 1000);
}

function updateLearnerDashboard() {
    if (!currentUser) return;
    
    const initials = currentUser.name.split(' ').map(n => n[0]).join('').toUpperCase();
    document.getElementById('learnerAvatar').textContent = initials;
    document.getElementById('learnerName').textContent = currentUser.name;
    document.getElementById('heroLearnerName').textContent = currentUser.name.split(' ')[0];
    
    const totalCompleted = Object.values(completedLessons).reduce((sum, arr) => sum + arr.length, 0);
    const scores = Object.values(quizScores);
    const avgScore = scores.length > 0 ? Math.round(scores.reduce((sum, s) => sum + s.percentage, 0) / scores.length) : 0;
    
    document.getElementById('enrolledCount').textContent = enrolledCourses.length;
    document.getElementById('completedCount').textContent = totalCompleted;
    document.getElementById('avgScore').textContent = avgScore + '%';
    document.getElementById('sidebarEnrolled').textContent = enrolledCourses.length;
    document.getElementById('sidebarCompleted').textContent = totalCompleted;
    
    renderEnrolledCourses();
    renderAllCourses();
    

    const searchInput = document.getElementById('learnerSearch');
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        renderAllCourses(query);
    });
}

function renderEnrolledCourses() {
    const container = document.getElementById('enrolledCourses');
    
    if (enrolledCourses.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📚</div>
                <h3>No courses enrolled yet</h3>
                <p>Start learning by enrolling in courses below</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = enrolledCourses.map(courseName => {
        const course = courses[courseName];
        if (!course) return '';
        
        const completed = completedLessons[courseName] || [];
        const progress = Math.round((completed.length / course.lessons.length) * 100);
        
        return `
            <div class="course-card" onclick="openCourse('${courseName}')">
                <div class="course-thumbnail">${course.icon}
                    <span class="course-badge">Enrolled</span>
                </div>
                <div class="course-content">
                    <h3 class="course-title">${courseName}</h3>
                    <p class="course-description">${course.description}</p>
                    <div class="course-meta">
                        <div class="course-meta-item">📊 ${course.level}</div>
                        <div class="course-meta-item">⏱️ ${course.duration}</div>
                        <div class="course-meta-item">📝 ${course.lessons.length} lessons</div>
                    </div>
                    <div class="progress-container">
                        <div class="progress-header">
                            <span>Progress</span>
                            <span>${progress}%</span>
                        </div>
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${progress}%;"></div>
                        </div>
                    </div>
                    <div class="course-actions">
                        <button class="btn btn-primary" onclick="event.stopPropagation(); openCourse('${courseName}')">Continue Learning</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function renderAllCourses(searchQuery = '') {
    const container = document.getElementById('allCourses');
    const filteredCourses = Object.keys(courses).filter(name => 
        !enrolledCourses.includes(name) && 
        name.toLowerCase().includes(searchQuery)
    );
    
    if (filteredCourses.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">🔍</div>
                <h3>No courses found</h3>
                <p>Try a different search term</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = filteredCourses.map(courseName => {
        const course = courses[courseName];
        
        return `
            <div class="course-card">
                <div class="course-thumbnail">${course.icon}
                    <span class="course-badge">New</span>
                </div>
                <div class="course-content">
                    <h3 class="course-title">${courseName}</h3>
                    <p class="course-description">${course.description}</p>
                    <div class="course-meta">
                        <div class="course-meta-item">📊 ${course.level}</div>
                        <div class="course-meta-item">⏱️ ${course.duration}</div>
                        <div class="course-meta-item">📝 ${course.lessons.length} lessons</div>
                    </div>
                    <div class="course-actions">
                        <button class="btn btn-primary" onclick="enrollInCourse('${courseName}')">Enroll Now</button>
                        <button class="btn btn-outline" onclick="openCourse('${courseName}')">Preview</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function enrollInCourse(courseName) {
    if (!enrolledCourses.includes(courseName)) {
        enrolledCourses.push(courseName);
        saveData();
        showToast('Successfully enrolled in ' + courseName, 'success');
        updateLearnerDashboard();
    }
}

function openCourse(courseName) {
    currentCourse = courseName;
    showCoursePage();
}

function updateCoursePage() {
    if (!currentCourse) return;
    
    const course = courses[currentCourse];
    if (!course) return;
    
    document.getElementById('courseDetailTitle').textContent = currentCourse;
    document.getElementById('courseDetailDesc').textContent = course.description;
    document.getElementById('courseIconLarge').textContent = course.icon;
    document.getElementById('courseMetaLarge').innerHTML = `
        <div class="course-meta-item">📊 ${course.level}</div>
        <div class="course-meta-item">⏱️ ${course.duration}</div>
        <div class="course-meta-item">📝 ${course.lessons.length} lessons</div>
    `;
    
    const completed = completedLessons[currentCourse] || [];
    const progress = Math.round((completed.length / course.lessons.length) * 100);
    
    document.getElementById('courseProgressPercent').textContent = progress + '%';
    document.getElementById('courseProgressBar').style.width = progress + '%';
    
    const lessonsList = document.getElementById('lessonsList');
    lessonsList.innerHTML = course.lessons.map((lesson, index) => {
        const isCompleted = completed.includes(index);
        return `
            <div class="lesson-item" onclick="toggleLesson(${index})">
                <div class="lesson-number" style="background: ${isCompleted ? 'var(--color-success)' : 'var(--color-border)'}; color: ${isCompleted ? 'white' : 'var(--color-text)'};">
                    ${isCompleted ? '✓' : index + 1}
                </div>
                <div class="lesson-info">
                    <div class="lesson-title" style="${isCompleted ? 'color: var(--color-text-secondary);' : ''}">${lesson}</div>
                    <div class="lesson-status">${isCompleted ? 'Completed' : 'Not started'}</div>
                </div>
                <div class="lesson-check">
                    ${isCompleted ? '<span style="color: var(--color-success);">✓</span>' : '<span style="color: var(--color-text-secondary);">→</span>'}
                </div>
            </div>
        `;
    }).join('');
}

function toggleLesson(index) {
    if (!completedLessons[currentCourse]) {
        completedLessons[currentCourse] = [];
    }
    
    const completed = completedLessons[currentCourse];
    const lessonIndex = completed.indexOf(index);
    
    if (lessonIndex > -1) {
        completed.splice(lessonIndex, 1);
        showToast('Lesson marked as incomplete', 'info');
    } else {
        completed.push(index);
        showToast('Lesson completed! 🎉', 'success');
    }
    
    saveData();
    updateCoursePage();
}


function loadQuizQuestions() {
    if (!currentCourse) return;
    
    const course = courses[currentCourse];
    if (!course || !course.quiz) return;
    
    const questionsContainer = document.getElementById('quizQuestions');
    questionsContainer.innerHTML = course.quiz.map((q, index) => `
        <div class="question">
            <p>${index + 1}. ${q.question}</p>
            ${q.options.map((option, optIndex) => `
                <label>
                    <input type="radio" name="q${index}" value="${optIndex}"> ${option}
                </label>
            `).join('')}
        </div>
    `).join('');
    
    document.getElementById('quizResult').style.display = 'none';
}

document.getElementById('quizForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    if (!currentCourse) return;
    const course = courses[currentCourse];
    if (!course || !course.quiz) return;
    
    let score = 0;
    const total = course.quiz.length;
    
    course.quiz.forEach((q, index) => {
        const selected = document.querySelector(`input[name="q${index}"]:checked`);
        if (selected && parseInt(selected.value) === q.correct) {
            score++;
        }
    });
    
    const percentage = Math.round((score / total) * 100);
    const resultDiv = document.getElementById('quizResult');
    
    quizScores[currentCourse] = { score, total, percentage };
    saveData();
    
    let message = '';
    let style = '';
    
    if (percentage >= 80) {
        message = `🎉 Excellent! You scored ${score}/${total} (${percentage}%)`;
        style = 'background: rgba(5, 150, 105, 0.1); color: var(--color-success);';
    } else if (percentage >= 60) {
        message = `👍 Good job! You scored ${score}/${total} (${percentage}%)`;
        style = 'background: rgba(217, 119, 6, 0.1); color: var(--color-warning);';
    } else {
        message = `📚 Keep learning! You scored ${score}/${total} (${percentage}%)`;
        style = 'background: rgba(220, 38, 38, 0.1); color: var(--color-error);';
    }
    
    resultDiv.innerHTML = `<div style="${style}">${message}</div>`;
    resultDiv.style.display = 'block';
    
    showToast('Quiz submitted successfully!', 'success');
});

function resetQuiz() {
    document.getElementById('quizForm').reset();
    document.getElementById('quizResult').style.display = 'none';
}

function updateAdminDashboard() {
    if (!currentUser) return;
    
    const initials = currentUser.name.split(' ').map(n => n[0]).join('').toUpperCase();
    document.getElementById('adminAvatar').textContent = initials;
    document.getElementById('adminName').textContent = currentUser.name;
    
    renderAdminCourses();
}

function renderAdminCourses() {
    const container = document.getElementById('adminCoursesList');
    
    if (Object.keys(courses).length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📚</div>
                <h3>No courses yet</h3>
                <p>Add your first course to get started</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = Object.keys(courses).map(courseName => {
        const course = courses[courseName];
        
        return `
            <div class="admin-course-card">
                <div class="admin-course-header">
                    <div class="admin-course-icon">${course.icon}</div>
                    <div class="admin-course-actions">
                        <button class="btn-icon" onclick="editCourse('${courseName}')" title="Edit">✏️</button>
                        <button class="btn-icon" onclick="deleteCourse('${courseName}')" title="Delete">🗑️</button>
                    </div>
                </div>
                <div class="admin-course-info">
                    <h3>${courseName}</h3>
                    <p>${course.description}</p>
                    <div class="course-meta">
                        <div class="course-meta-item">📊 ${course.level}</div>
                        <div class="course-meta-item">⏱️ ${course.duration}</div>
                        <div class="course-meta-item">📝 ${course.lessons.length} lessons</div>
                        <div class="course-meta-item">❓ ${course.quiz.length} questions</div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function showAddCourse() {
    editingCourse = null;
    document.getElementById('modalTitle').textContent = 'Add New Course';
    document.getElementById('courseForm').reset();
    document.getElementById('courseModal').style.display = 'block';
}

function editCourse(courseName) {
    editingCourse = courseName;
    const course = courses[courseName];
    
    document.getElementById('modalTitle').textContent = 'Edit Course';
    document.getElementById('courseTitle').value = courseName;
    document.getElementById('courseDescription').value = course.description;
    document.getElementById('courseIcon').value = course.icon;
    document.getElementById('courseLevel').value = course.level;
    document.getElementById('courseDuration').value = course.duration;
    document.getElementById('courseLessons').value = course.lessons.join('\n');
    document.getElementById('courseQuiz').value = JSON.stringify(course.quiz, null, 2);
    
    document.getElementById('courseModal').style.display = 'block';
}

function deleteCourse(courseName) {
    if (confirm(`Delete "${courseName}"? This cannot be undone.`)) {
        delete courses[courseName];
        saveData();
        showToast('Course deleted successfully', 'success');
        updateAdminDashboard();
    }
}

function closeModal() {
    document.getElementById('courseModal').style.display = 'none';
    editingCourse = null;
}

document.getElementById('courseForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const title = document.getElementById('courseTitle').value.trim();
    const description = document.getElementById('courseDescription').value.trim();
    const icon = document.getElementById('courseIcon').value.trim();
    const level = document.getElementById('courseLevel').value;
    const duration = document.getElementById('courseDuration').value.trim();
    const lessonsText = document.getElementById('courseLessons').value.trim();
    const quizText = document.getElementById('courseQuiz').value.trim();
    
    try {
        const lessons = lessonsText.split('\n').filter(l => l.trim()).map(l => l.trim());
        const quiz = JSON.parse(quizText);
        
        if (lessons.length === 0) {
            showToast('Add at least one lesson', 'error');
            return;
        }
        
        if (!Array.isArray(quiz) || quiz.length === 0) {
            showToast('Invalid quiz format', 'error');
            return;
        }
        
    
        if (editingCourse && editingCourse !== title) {
            delete courses[editingCourse];
        }
        
        courses[title] = { description, lessons, icon, level, duration, quiz };
        saveData();
        
        showToast(editingCourse ? 'Course updated successfully' : 'Course added successfully', 'success');
        closeModal();
        updateAdminDashboard();
    } catch (error) {
        showToast('Error: Invalid quiz JSON format', 'error');
    }
});

function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <span style="font-size: 1.5rem;">${type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ'}</span>
        <span>${message}</span>
    `;
    document.body.appendChild(toast);
    
    setTimeout(() => toast.remove(), 3000);
}


init();
