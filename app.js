/**
 * Student Task Reminder System
 * Uses localStorage as the "Tasks" database/collection
 */

// ===== Database Layer (localStorage) =====
const TaskDB = {
    COLLECTION: 'Tasks',

    /** Get all tasks from the "Tasks" collection */
    getAll() {
        const data = localStorage.getItem(this.COLLECTION);
        return data ? JSON.parse(data) : [];
    },

    /** Save all tasks to the collection */
    saveAll(tasks) {
        localStorage.setItem(this.COLLECTION, JSON.stringify(tasks));
    },

    /** Add a new task */
    add(task) {
        const tasks = this.getAll();
        task.id = crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2);
        task.created_at = new Date().toISOString();
        tasks.push(task);
        this.saveAll(tasks);
        return task;
    },

    /** Delete a task by ID */
    delete(id) {
        const tasks = this.getAll().filter(t => t.id !== id);
        this.saveAll(tasks);
    },

    /** Check if collection is empty */
    isEmpty() {
        return this.getAll().length === 0;
    }
};

// ===== Status Logic =====
function getTaskStatus(deadline) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const deadlineDate = new Date(deadline + 'T00:00:00');
    deadlineDate.setHours(0, 0, 0, 0);

    const diff = deadlineDate.getTime() - today.getTime();

    if (diff < 0) return 'Overdue';
    if (diff === 0) return 'Due Today';
    return 'Upcoming';
}

// ===== Formatting Helpers =====
function formatDate(dateStr) {
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    });
}

function formatCreatedAt(isoStr) {
    const date = new Date(isoStr);
    return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function getPriorityBadge(priority) {
    const cls = `badge badge-${priority.toLowerCase()}`;
    const icons = { High: '🔴', Medium: '🟡', Low: '🟢' };
    return `<span class="${cls}">${icons[priority] || ''} ${priority}</span>`;
}

function getStatusBadge(status) {
    const clsMap = {
        'Overdue': 'badge-overdue',
        'Due Today': 'badge-due-today',
        'Upcoming': 'badge-upcoming'
    };
    const icons = {
        'Overdue': '⚠️',
        'Due Today': '📌',
        'Upcoming': '📅'
    };
    return `<span class="badge ${clsMap[status]}">${icons[status]} ${status}</span>`;
}

// ===== DOM Elements =====
const taskForm = document.getElementById('taskForm');
const taskNameInput = document.getElementById('taskName');
const taskDeadlineInput = document.getElementById('taskDeadline');
const taskPriorityInput = document.getElementById('taskPriority');
const taskTableBody = document.getElementById('taskTableBody');
const emptyState = document.getElementById('emptyState');
const tableWrapper = document.querySelector('.table-wrapper');
const filterPriority = document.getElementById('filterPriority');
const filterStatus = document.getElementById('filterStatus');
const collapseBtn = document.getElementById('collapseBtn');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');

// Stats elements
const statTotal = document.getElementById('statTotal');
const statOverdue = document.getElementById('statOverdue');
const statDueToday = document.getElementById('statDueToday');
const statUpcoming = document.getElementById('statUpcoming');

// ===== Render Tasks =====
function renderTasks() {
    const tasks = TaskDB.getAll();
    const priorityFilter = filterPriority.value;
    const statusFilter = filterStatus.value;

    // Apply filters
    const filtered = tasks.filter(task => {
        const status = getTaskStatus(task.deadline);
        const matchesPriority = priorityFilter === 'All' || task.priority === priorityFilter;
        const matchesStatus = statusFilter === 'All' || status === statusFilter;
        return matchesPriority && matchesStatus;
    });

    // Sort: Overdue first, then Due Today, then Upcoming; within same status, by deadline ascending
    const statusOrder = { 'Overdue': 0, 'Due Today': 1, 'Upcoming': 2 };
    filtered.sort((a, b) => {
        const sa = getTaskStatus(a.deadline);
        const sb = getTaskStatus(b.deadline);
        if (statusOrder[sa] !== statusOrder[sb]) return statusOrder[sa] - statusOrder[sb];
        return new Date(a.deadline) - new Date(b.deadline);
    });

    // Show/hide empty state
    if (filtered.length === 0) {
        emptyState.style.display = 'block';
        tableWrapper.style.display = 'none';
    } else {
        emptyState.style.display = 'none';
        tableWrapper.style.display = 'block';
    }

    // Build rows
    taskTableBody.innerHTML = filtered.map(task => {
        const status = getTaskStatus(task.deadline);
        const rowClass = status === 'Overdue' ? 'row-overdue' : '';
        return `
            <tr class="${rowClass}" data-id="${task.id}">
                <td><span class="task-name" title="${escapeHtml(task.task_name)}">${escapeHtml(task.task_name)}</span></td>
                <td><span class="task-deadline">${formatDate(task.deadline)}</span></td>
                <td>${getPriorityBadge(task.priority)}</td>
                <td>${getStatusBadge(status)}</td>
                <td><span class="task-created">${formatCreatedAt(task.created_at)}</span></td>
                <td>
                    <button class="btn-delete" onclick="deleteTask('${task.id}')" title="Delete task" aria-label="Delete task">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <polyline points="3 6 5 6 21 6"/>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                            <line x1="10" y1="11" x2="10" y2="17"/>
                            <line x1="14" y1="11" x2="14" y2="17"/>
                        </svg>
                    </button>
                </td>
            </tr>
        `;
    }).join('');

    // Update stats
    updateStats(tasks);
}

function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

// ===== Update Stats =====
function updateStats(tasks) {
    let overdue = 0, dueToday = 0, upcoming = 0;
    tasks.forEach(task => {
        const status = getTaskStatus(task.deadline);
        if (status === 'Overdue') overdue++;
        else if (status === 'Due Today') dueToday++;
        else upcoming++;
    });

    statTotal.textContent = tasks.length;
    statOverdue.textContent = overdue;
    statDueToday.textContent = dueToday;
    statUpcoming.textContent = upcoming;
}

// ===== Toast =====
let toastTimeout;
function showToast(message, isDelete = false) {
    clearTimeout(toastTimeout);
    toastMessage.textContent = message;
    toast.classList.toggle('toast-delete', isDelete);
    toast.classList.add('show');
    toastTimeout = setTimeout(() => toast.classList.remove('show'), 3000);
}

// ===== Delete Task =====
function deleteTask(id) {
    const tasks = TaskDB.getAll();
    const task = tasks.find(t => t.id === id);
    const name = task ? task.task_name : 'Task';

    // Animate row out
    const row = document.querySelector(`tr[data-id="${id}"]`);
    if (row) {
        row.style.transition = 'opacity 0.3s, transform 0.3s';
        row.style.opacity = '0';
        row.style.transform = 'translateX(20px)';
        setTimeout(() => {
            TaskDB.delete(id);
            renderTasks();
            showToast(`"${name}" deleted`, true);
        }, 300);
    } else {
        TaskDB.delete(id);
        renderTasks();
        showToast(`"${name}" deleted`, true);
    }
}

// ===== Seed Sample Tasks =====
function seedSampleTasks() {
    if (!TaskDB.isEmpty()) return; // Only seed if empty

    const today = new Date();
    const fmt = (d) => d.toISOString().split('T')[0];

    const samples = [
        {
            task_name: 'Data Structures Assignment #4',
            deadline: fmt(new Date(today.getTime() - 3 * 86400000)), // 3 days ago (Overdue)
            priority: 'High'
        },
        {
            task_name: 'Physics Lab Report',
            deadline: fmt(new Date(today.getTime() - 1 * 86400000)), // Yesterday (Overdue)
            priority: 'Medium'
        },
        {
            task_name: 'Mathematics Quiz Chapter 7',
            deadline: fmt(today), // Today (Due Today)
            priority: 'High'
        },
        {
            task_name: 'English Essay Submission',
            deadline: fmt(today), // Today (Due Today)
            priority: 'Medium'
        },
        {
            task_name: 'Database Project Phase 2',
            deadline: fmt(new Date(today.getTime() + 3 * 86400000)), // 3 days later (Upcoming)
            priority: 'High'
        },
        {
            task_name: 'Operating Systems Midterm Exam',
            deadline: fmt(new Date(today.getTime() + 7 * 86400000)), // 1 week later
            priority: 'High'
        },
        {
            task_name: 'Web Development Portfolio',
            deadline: fmt(new Date(today.getTime() + 10 * 86400000)), // 10 days later
            priority: 'Medium'
        },
        {
            task_name: 'Library Book Return',
            deadline: fmt(new Date(today.getTime() + 14 * 86400000)), // 2 weeks later
            priority: 'Low'
        }
    ];

    samples.forEach(s => TaskDB.add(s));
}

// ===== Collapse Toggle =====
collapseBtn.addEventListener('click', () => {
    const form = taskForm;
    form.classList.toggle('collapsed');
    collapseBtn.classList.toggle('collapsed');
});

// ===== Form Submit =====
taskForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const taskName = taskNameInput.value.trim();
    const deadline = taskDeadlineInput.value;
    const priority = taskPriorityInput.value;

    if (!taskName || !deadline || !priority) return;

    TaskDB.add({
        task_name: taskName,
        deadline: deadline,
        priority: priority
    });

    // Reset form
    taskForm.reset();

    // Re-render
    renderTasks();

    // Show toast
    showToast(`"${taskName}" added successfully!`);

    // Focus back on task name for quick entry
    taskNameInput.focus();
});

// ===== Filters =====
filterPriority.addEventListener('change', renderTasks);
filterStatus.addEventListener('change', renderTasks);

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
    // Set default date to today
    const today = new Date().toISOString().split('T')[0];
    taskDeadlineInput.setAttribute('min', '2024-01-01');
    taskDeadlineInput.value = '';

    // Seed sample data
    seedSampleTasks();

    // Initial render
    renderTasks();
});
