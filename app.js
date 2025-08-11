// Default user data
const defaultUser = { username: 'Eliwa', password: '1234' };

// Utility: get users from localStorage or set default
function getUsers() {
    let users = localStorage.getItem('users');
    if (!users) {
        users = JSON.stringify([defaultUser]);
        localStorage.setItem('users', users);
    }
    return JSON.parse(localStorage.getItem('users'));
}

// Utility: save users
function saveUsers(users) {
    localStorage.setItem('users', JSON.stringify(users));
}

// Utility: log actions history
function logAction(action) {
    let history = JSON.parse(localStorage.getItem('history') || '[]');
    const timestamp = new Date().toLocaleString();
    history.unshift(`[${timestamp}] ${action}`);
    if (history.length > 50) history.pop();
    localStorage.setItem('history', JSON.stringify(history));
}

// --- Login page ---
if (document.getElementById('loginForm')) {
    const loginForm = document.getElementById('loginForm');

    getUsers(); // ensure default user exists

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = loginForm.username.value.trim();
        const password = loginForm.password.value.trim();

        const users = getUsers();
        const user = users.find(u => u.username === username && u.password === password);

        if (user) {
            sessionStorage.setItem('loggedUser', username);
            logAction(`User '${username}' logged in`);
            window.location.href = 'dashboard.html';
        } else {
            alert('Invalid username or password');
        }
    });
}

// --- Dashboard page ---
if (document.getElementById('sidebar')) {
    const sidebar = document.getElementById('sidebar');
    const openSidebarBtn = document.getElementById('openSidebar');
    const closeSidebarBtn = document.getElementById('closeSidebar');

    const addUserBtn = document.getElementById('addUserBtn');
    const historyBtn = document.getElementById('historyBtn');
    const logoutBtn = document.getElementById('logoutBtn');

    const addUserModal = document.getElementById('addUserModal');
    const closeAddUser = document.getElementById('closeAddUser');
    const addUserForm = document.getElementById('addUserForm');

    const historyModal = document.getElementById('historyModal');
    const closeHistory = document.getElementById('closeHistory');
    const historyList = document.getElementById('historyList');

    // استدعاء اسم المستخدم من sessionStorage
    const loggedUser = sessionStorage.getItem('loggedUser');

    // عرض رسالة ترحيب بدل كلمة Dashboard
    const dashboardTitle = document.getElementById('dashboardTitle');
    if (dashboardTitle) {
        dashboardTitle.textContent = `Welcome, ${loggedUser}!`;
    }

    // إظهار زر "Add User" فقط إذا كان المستخدم هو الأدمن (Eliwa)
    if (loggedUser === 'Eliwa') {
        addUserBtn.style.display = 'block';
    } else {
        addUserBtn.style.display = 'none';
    }

    // Sidebar toggle
    openSidebarBtn.addEventListener('click', () => {
        sidebar.classList.add('open');
        document.querySelector('main').classList.add('shifted');
    });

    closeSidebarBtn.addEventListener('click', () => {
        sidebar.classList.remove('open');
        document.querySelector('main').classList.remove('shifted');
    });

    // Add User modal toggle
    addUserBtn.addEventListener('click', () => {
        addUserModal.style.display = 'flex';
    });
    closeAddUser.addEventListener('click', () => {
        addUserModal.style.display = 'none';
    });

    // History modal toggle
    historyBtn.addEventListener('click', () => {
        historyModal.style.display = 'flex';
        loadHistory();
    });
    closeHistory.addEventListener('click', () => {
        historyModal.style.display = 'none';
    });

    // Logout
    logoutBtn.addEventListener('click', () => {
        sessionStorage.removeItem('loggedUser');
        logAction(`User logged out`);
        window.location.href = 'index.html';
    });

    // Add User form submit
    addUserForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const newUsername = addUserForm.newUsername.value.trim();
        const newPassword = addUserForm.newPassword.value.trim();

        if (!newUsername || !newPassword) {
            alert('Please enter username and password');
            return;
        }

        let users = getUsers();
        if (users.find(u => u.username === newUsername)) {
            alert('Username already exists');
            return;
        }

        users.push({ username: newUsername, password: newPassword });
        saveUsers(users);
        alert('User added successfully');
        addUserModal.style.display = 'none';
        addUserForm.reset();

        logAction(`Added user: ${newUsername}`);
    });

    // Load and display history
    function loadHistory() {
        let history = JSON.parse(localStorage.getItem('history') || '[]');
        historyList.innerHTML = '';
        if (history.length === 0) {
            historyList.innerHTML = '<li>No history available.</li>';
            return;
        }
        history.forEach(entry => {
            const li = document.createElement('li');
            li.textContent = entry;
            historyList.appendChild(li);
        });
    }
}

// ... بقية الكود الخاص بالباركود والـ Forms كما هو ...
