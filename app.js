// Current course being viewed
let currentCourseId = null;

// Initialize the app
function init() {
    renderCourseGrid();
}

// Render course grid on home page
function renderCourseGrid() {
    const courseGrid = document.getElementById('courseGrid');
    courseGrid.innerHTML = '';

    courses.forEach(course => {
        const completedLessons = course.lessons.filter(l => l.completed).length;
        const totalLessons = course.lessons.length;
        const progress = (completedLessons / totalLessons) * 100;

        const courseCard = document.createElement('div');
        courseCard.className = `course-card ${course.completed ? 'completed' : ''}`;
        courseCard.onclick = () => showCourseDetail(course.id);

        courseCard.innerHTML = `
            ${course.completed ? '<div class="course-badge">✓ Completed</div>' : ''}
            <h3>${course.title}</h3>
            <p>${course.description}</p>
            <div class="course-meta">
                <span>👤 ${course.instructor}</span>
                <span>⏱️ ${course.duration}</span>
            </div>
            <div class="course-meta">
                <span>📚 ${totalLessons} lessons</span>
                <span>📊 ${course.level}</span>
            </div>
            <div class="progress-bar">
                <div class="progress-fill" style="width: ${progress}%"></div>
            </div>
            <div style="margin-top: 10px; font-size: 0.9em; color: #666;">
                Progress: ${completedLessons}/${totalLessons} lessons
            </div>
        `;

        courseGrid.appendChild(courseCard);
    });
}

// Show course detail page
function showCourseDetail(courseId) {
    currentCourseId = courseId;
    const course = courses.find(c => c.id === courseId);

    document.getElementById('homePage').classList.add('hidden');
    document.getElementById('courseDetailPage').classList.remove('hidden');

    renderCourseDetail(course);
}

// Render course detail
function renderCourseDetail(course) {
    const completedLessons = course.lessons.filter(l => l.completed).length;
    const totalLessons = course.lessons.length;
    const progress = Math.round((completedLessons / totalLessons) * 100);
    const totalDuration = course.lessons.reduce((sum, lesson) => {
        const mins = parseInt(lesson.duration);
        return sum + mins;
    }, 0);

    const detailPage = document.getElementById('courseDetailPage');
    detailPage.innerHTML = `
        <div class="course-detail">
            <div class="nav-buttons" style="justify-content: flex-start; margin-bottom: 20px;">
                <button class="btn btn-secondary" onclick="goBackHome()">← Back to Courses</button>
            </div>

            <div class="course-header">
                <h2>${course.title}</h2>
                <p>${course.description}</p>
            </div>

            <div class="course-stats">
                <div class="stat-card">
                    <h4>Instructor</h4>
                    <p style="font-size: 1.3em;">👤 ${course.instructor}</p>
                </div>
                <div class="stat-card">
                    <h4>Duration</h4>
                    <p style="font-size: 1.3em;">⏱️ ${course.duration}</p>
                </div>
                <div class="stat-card">
                    <h4>Level</h4>
                    <p style="font-size: 1.3em;">📊 ${course.level}</p>
                </div>
                <div class="stat-card">
                    <h4>Progress</h4>
                    <p style="font-size: 1.3em;">${progress}%</p>
                </div>
            </div>

            <div class="lessons-container">
                <h3>📚 Course Lessons (${completedLessons}/${totalLessons} completed)</h3>
                <div id="lessonsList">
                    ${course.lessons.map((lesson, index) => `
                        <div class="lesson-item ${lesson.completed ? 'completed' : ''}" id="lesson-${lesson.id}">
                            <div class="lesson-info">
                                <h4>Lesson ${index + 1}: ${lesson.title}</h4>
                                <p>Duration: ${lesson.duration}</p>
                            </div>
                            <div class="lesson-status">
                                ${lesson.completed ? '<div class="checkmark">✓</div>' : ''}
                                <button 
                                    class="btn ${lesson.completed ? 'btn-completed' : 'btn-success'}"
                                    onclick="toggleLesson(${course.id}, ${lesson.id})"
                                    ${lesson.completed ? 'disabled' : ''}
                                >
                                    ${lesson.completed ? 'Completed' : 'Mark Complete'}
                                </button>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div class="complete-course-section">
                <h3>${course.completed ? '🎉 Course Completed!' : 'Ready to Complete?'}</h3>
                <p>${course.completed 
                    ? 'Congratulations! You have completed all lessons in this course.' 
                    : `Complete all ${totalLessons} lessons to finish this course. (${completedLessons}/${totalLessons} done)`}
                </p>
                <button 
                    class="btn ${course.completed ? 'btn-completed' : 'btn-primary'}"
                    onclick="completeCourse(${course.id})"
                    ${course.completed || completedLessons < totalLessons ? 'disabled' : ''}
                    style="padding: 15px 40px; font-size: 1.1em;"
                >
                    ${course.completed ? '✓ Course Completed' : 'Complete Course'}
                </button>
            </div>
        </div>
    `;
}

// Toggle lesson completion
function toggleLesson(courseId, lessonId) {
    const course = courses.find(c => c.id === courseId);
    const lesson = course.lessons.find(l => l.id === lessonId);
    
    lesson.completed = true;

    // Re-render the course detail
    renderCourseDetail(course);
}

// Complete entire course
function completeCourse(courseId) {
    const course = courses.find(c => c.id === courseId);
    const allLessonsCompleted = course.lessons.every(l => l.completed);

    if (allLessonsCompleted && !course.completed) {
        course.completed = true;
        alert(`🎉 Congratulations! You've completed "${course.title}"! Keep up the great work!`);
        renderCourseDetail(course);
    }
}

// Go back to home page
function goBackHome() {
    document.getElementById('courseDetailPage').classList.add('hidden');
    document.getElementById('homePage').classList.remove('hidden');
    renderCourseGrid();
}

// Initialize app on load
init();