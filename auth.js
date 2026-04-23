// ========================================
// Authentication & Access Control
// ========================================

const firebaseConfig = {
    apiKey: "AIzaSyAkcmIXs3aUgP8suG5IR5aAuiTDxf62ljs",
    authDomain: "shreyas-e3e44.firebaseapp.com",
    projectId: "shreyas-e3e44",
    storageBucket: "shreyas-e3e44.firebasestorage.app",
    messagingSenderId: "392135660022",
    appId: "1:392135660022:web:3dc750748160287d6477d7",
    measurementId: "G-XQ2JV04EF4"
};

let auth = null;
let firebaseReady = false;

const REGISTERED_USERS_KEY = 'dpres_registered_users';
const LAST_LOGIN_EMAIL_KEY = 'dpres_last_login_email';
const ADMIN_CREDENTIALS = {
    email: 'mshreyas649@gmail.com',
    password: 'Shreyas@12345',
    name: 'Shreyas Admin',
    role: 'admin'
};

function getRegisteredUsers() {
    try {
        const raw = localStorage.getItem(REGISTERED_USERS_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        return [];
    }
}

function saveRegisteredUsers(users) {
    localStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify(users));
}

function seedDefaultAdmin() {
    const users = getRegisteredUsers();
    const hasAdmin = users.some((user) => user.email.toLowerCase() === ADMIN_CREDENTIALS.email.toLowerCase());
    if (!hasAdmin) {
        users.push({
            name: ADMIN_CREDENTIALS.name,
            email: ADMIN_CREDENTIALS.email,
            password: ADMIN_CREDENTIALS.password,
            role: ADMIN_CREDENTIALS.role,
            createdAt: new Date().toISOString()
        });
        saveRegisteredUsers(users);
    }
}

function authenticateLocalUser(email, password) {
    const users = getRegisteredUsers();
    const normalizedEmail = email.trim().toLowerCase();
    return users.find((user) => user.email.toLowerCase() === normalizedEmail && user.password === password) || null;
}

function registerUserByAdmin(payload) {
    const { name, email, password, role = 'student' } = payload;
    const currentUser = getCurrentUser();

    if (!currentUser.isAuthenticated || currentUser.userRole !== 'admin') {
        return { ok: false, message: 'Only admin can register users.' };
    }

    const normalizedEmail = (email || '').trim().toLowerCase();
    const normalizedRole = role === 'admin' ? 'admin' : 'student';
    if (!normalizedEmail || !password || password.length < 6) {
        return { ok: false, message: 'Email and a 6+ character password are required.' };
    }

    const users = getRegisteredUsers();
    const exists = users.some((user) => user.email.toLowerCase() === normalizedEmail);
    if (exists) {
        return { ok: false, message: 'User already exists with this email.' };
    }

    users.push({
        name: (name || normalizedEmail.split('@')[0]).trim(),
        email: normalizedEmail,
        password,
        role: normalizedRole,
        createdAt: new Date().toISOString()
    });
    saveRegisteredUsers(users);

    if (normalizedRole === 'student') {
        initializeStudentProgress(normalizedEmail);
    }

    return { ok: true, message: 'User registered successfully.' };
}

function initFirebaseAuth() {
    seedDefaultAdmin();

    if (typeof firebase === 'undefined') {
        return;
    }

    const isConfigured = Object.values(firebaseConfig).every((value) => value && !value.startsWith('YOUR_'));
    if (!isConfigured) {
        return;
    }

    if (!firebase.apps.length) {
        firebase.initializeApp(firebaseConfig);
    }

    auth = firebase.auth();
    firebaseReady = true;
}

function showMessage(elementId, message, isSuccess) {
    const messageBox = document.getElementById(elementId);
    if (!messageBox) {
        return;
    }

    messageBox.innerHTML = `${isSuccess ? '<i class="fas fa-check-circle"></i>' : '<i class="fas fa-exclamation-circle"></i>'} ${message}`;
    messageBox.style.display = 'block';
    messageBox.style.color = isSuccess ? '#27ae60' : '#dc3545';
    messageBox.style.backgroundColor = isSuccess ? '#d4edda' : '#f8d7da';
    messageBox.style.borderColor = isSuccess ? '#c3e6cb' : '#f5c6cb';
}

function clearMessage(elementId) {
    const messageBox = document.getElementById(elementId);
    if (messageBox) {
        messageBox.textContent = '';
        messageBox.style.display = 'none';
    }
}

function showLoginForm() {
    const loginForm = document.getElementById('loginForm');
    const signUpForm = document.getElementById('signUpForm');
    if (loginForm && signUpForm) {
        signUpForm.style.display = 'none';
        loginForm.style.display = 'block';
        clearMessage('signUpMessage');
    }
}

function showSignUpForm() {
    const loginForm = document.getElementById('loginForm');
    const signUpForm = document.getElementById('signUpForm');
    const selectedRole = document.querySelector('input[name="userRole"]:checked');

    if (selectedRole && selectedRole.value === 'admin') {
        showMessage('errorMessage', 'Admin registration is restricted. Use the provided admin credentials to login.', false);
        return;
    }

    if (loginForm && signUpForm) {
        loginForm.style.display = 'none';
        signUpForm.style.display = 'block';
        clearMessage('errorMessage');
    }
}

// Toggle password visibility
function togglePassword() {
    const passwordInput = document.getElementById('password');
    const toggleIcon = document.getElementById('toggleIcon');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleIcon.classList.remove('fa-eye');
        toggleIcon.classList.add('fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        toggleIcon.classList.remove('fa-eye-slash');
        toggleIcon.classList.add('fa-eye');
    }
}

function updateRoleBasedSignupState() {
    const selectedRole = document.querySelector('input[name="userRole"]:checked');
    const signupLink = document.getElementById('createStudentAccountLink');
    const signupFooter = document.getElementById('studentSignupFooter');
    const roleHint = document.getElementById('roleHintText');
    if (!selectedRole) {
        return;
    }

    const isAdmin = selectedRole.value === 'admin';

    if (signupLink) {
        signupLink.classList.toggle('disabled-link', isAdmin);
        signupLink.setAttribute('aria-disabled', isAdmin ? 'true' : 'false');
        signupLink.tabIndex = isAdmin ? -1 : 0;
    }

    if (signupFooter) {
        signupFooter.classList.toggle('hidden', isAdmin);
    }

    if (roleHint) {
        roleHint.textContent = isAdmin
            ? 'Admin mode: login only with authorized admin credentials. Registration is locked.'
            : 'Student mode: you can login or create a new student account.';
    }
}

function validateEmailFormat(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((value || '').trim());
}

function setFieldValidation(inputId, indicatorId, isValid) {
    const inputEl = document.getElementById(inputId);
    const indicatorEl = document.getElementById(indicatorId);
    if (!inputEl || !indicatorEl) {
        return;
    }

    inputEl.classList.remove('input-valid', 'input-invalid');
    indicatorEl.classList.remove('valid', 'invalid');

    if (isValid === true) {
        inputEl.classList.add('input-valid');
        indicatorEl.classList.add('valid');
    } else if (isValid === false) {
        inputEl.classList.add('input-invalid');
        indicatorEl.classList.add('invalid');
    }
}

function updatePasswordStrengthUI() {
    const passwordEl = document.getElementById('signupPassword');
    const barEl = document.getElementById('passwordStrengthBar');
    const textEl = document.getElementById('passwordStrengthText');
    if (!passwordEl || !barEl || !textEl) {
        return;
    }

    const value = passwordEl.value || '';
    let score = 0;
    if (value.length >= 8) score += 1;
    if (/[A-Z]/.test(value)) score += 1;
    if (/[a-z]/.test(value)) score += 1;
    if (/\d/.test(value)) score += 1;
    if (/[^A-Za-z0-9]/.test(value)) score += 1;

    const widths = ['0%', '20%', '40%', '60%', '80%', '100%'];
    const labels = ['-', 'Very weak', 'Weak', 'Moderate', 'Strong', 'Excellent'];
    const classes = ['', 's1', 's2', 's3', 's4', 's5'];

    barEl.style.width = widths[score];
    barEl.className = 'password-strength-bar ' + classes[score];
    textEl.textContent = `Strength: ${labels[score]}`;
    setFieldValidation('signupPassword', 'signupPasswordValidationIndicator', value.length === 0 ? null : score >= 3);
}

function renderRememberedAccountChip() {
    const card = document.getElementById('rememberedAccountCard');
    const text = document.getElementById('rememberedEmailText');
    if (!card || !text) {
        return;
    }

    const lastEmail = localStorage.getItem(LAST_LOGIN_EMAIL_KEY);
    if (!lastEmail) {
        card.classList.add('hidden');
        return;
    }

    text.textContent = lastEmail;
    card.classList.remove('hidden');
}

function useRememberedEmail() {
    const lastEmail = localStorage.getItem(LAST_LOGIN_EMAIL_KEY);
    const emailInput = document.getElementById('email');
    const studentRole = document.querySelector('input[name="userRole"][value="student"]');
    if (lastEmail && emailInput) {
        emailInput.value = lastEmail;
        setFieldValidation('email', 'emailValidationIndicator', validateEmailFormat(lastEmail));
        if (studentRole) {
            studentRole.checked = true;
            updateRoleBasedSignupState();
        }
        const passwordInput = document.getElementById('password');
        if (passwordInput) {
            passwordInput.focus();
        }
    }
}

function clearRememberedEmail() {
    localStorage.removeItem(LAST_LOGIN_EMAIL_KEY);
    renderRememberedAccountChip();
}

function initLiveValidation() {
    const emailInput = document.getElementById('email');
    if (emailInput) {
        emailInput.addEventListener('input', () => {
            const value = emailInput.value.trim();
            setFieldValidation('email', 'emailValidationIndicator', value.length === 0 ? null : validateEmailFormat(value));
        });
    }

    const passwordInput = document.getElementById('password');
    if (passwordInput) {
        passwordInput.addEventListener('input', () => {
            const value = passwordInput.value;
            setFieldValidation('password', 'passwordValidationIndicator', value.length === 0 ? null : value.length >= 6);
        });
    }

    const signupEmailInput = document.getElementById('signupEmail');
    if (signupEmailInput) {
        signupEmailInput.addEventListener('input', () => {
            const value = signupEmailInput.value.trim();
            setFieldValidation('signupEmail', 'signupEmailValidationIndicator', value.length === 0 ? null : validateEmailFormat(value));
        });
    }

    const signupPasswordInput = document.getElementById('signupPassword');
    if (signupPasswordInput) {
        signupPasswordInput.addEventListener('input', () => {
            updatePasswordStrengthUI();
            const confirmInput = document.getElementById('confirmPassword');
            if (confirmInput && confirmInput.value.length > 0) {
                setFieldValidation(
                    'confirmPassword',
                    'confirmPasswordValidationIndicator',
                    confirmInput.value === signupPasswordInput.value
                );
            }
        });
    }

    const confirmPasswordInput = document.getElementById('confirmPassword');
    if (confirmPasswordInput) {
        confirmPasswordInput.addEventListener('input', () => {
            const signupPwd = document.getElementById('signupPassword');
            const isMatch = signupPwd ? confirmPasswordInput.value === signupPwd.value : false;
            setFieldValidation('confirmPassword', 'confirmPasswordValidationIndicator', confirmPasswordInput.value.length === 0 ? null : isMatch);
        });
    }
}

function initLoginExperience() {
    const statusBadge = document.getElementById('systemStatus');
    if (statusBadge) {
        const setStatus = () => {
            const online = navigator.onLine;
            statusBadge.textContent = online ? 'Online' : 'Offline';
            statusBadge.className = online ? 'status-badge online' : 'status-badge offline';
        };
        setStatus();
        window.addEventListener('online', setStatus);
        window.addEventListener('offline', setStatus);
    }

    const passwordInput = document.getElementById('password');
    const capsIndicator = document.getElementById('capsLockHint');
    if (passwordInput && capsIndicator) {
        passwordInput.addEventListener('keyup', (e) => {
            capsIndicator.style.display = e.getModifierState('CapsLock') ? 'block' : 'none';
        });
    }

    const roleInputs = document.querySelectorAll('input[name="userRole"]');
    roleInputs.forEach((input) => {
        input.addEventListener('change', updateRoleBasedSignupState);
    });

    updateRoleBasedSignupState();
    initLiveValidation();
    renderRememberedAccountChip();
}

function setAuthLoading(isLoading, mode) {
    const loginForm = document.getElementById('loginForm');
    const signUpForm = document.getElementById('signUpForm');
    const loginButton = document.getElementById('loginSubmitBtn');
    const signUpButton = document.getElementById('signUpSubmitBtn');

    if (mode === 'login' && loginForm) {
        loginForm.classList.toggle('is-loading', isLoading);
    }
    if (mode === 'signup' && signUpForm) {
        signUpForm.classList.toggle('is-loading', isLoading);
    }

    if (loginButton && mode === 'login') {
        loginButton.disabled = isLoading;
        loginButton.classList.toggle('loading', isLoading);
    }

    if (signUpButton && mode === 'signup') {
        signUpButton.disabled = isLoading;
        signUpButton.classList.toggle('loading', isLoading);
    }
}

// Handle login form submission
function handleLogin(event) {
    event.preventDefault();
    setAuthLoading(true, 'login');

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const rememberMe = document.getElementById('rememberMe').checked;
    const userRole = document.querySelector('input[name="userRole"]:checked').value;

    const persistSession = (resolvedRole, resolvedEmail) => {
        sessionStorage.setItem('isAuthenticated', 'true');
        sessionStorage.setItem('username', resolvedEmail);
        sessionStorage.setItem('userRole', resolvedRole);
        sessionStorage.setItem('accessType', 'normal');

        if (rememberMe) {
            localStorage.setItem('isAuthenticated', 'true');
            localStorage.setItem('username', resolvedEmail);
            localStorage.setItem('userRole', resolvedRole);
            localStorage.setItem('accessType', 'normal');
        } else {
            localStorage.removeItem('isAuthenticated');
            localStorage.removeItem('username');
            localStorage.removeItem('userRole');
            localStorage.removeItem('accessType');
        }

        if (resolvedRole === 'student') {
            initializeStudentProgress(resolvedEmail);
        }

        if (resolvedRole === 'student') {
            localStorage.setItem(LAST_LOGIN_EMAIL_KEY, resolvedEmail);
        }

        showSuccessAndRedirect(resolvedRole);
    };

    seedDefaultAdmin();

    // Strict admin login: only allowed via selected admin role with provided credentials.
    if (userRole === 'admin') {
        if (email.toLowerCase() === ADMIN_CREDENTIALS.email.toLowerCase() && password === ADMIN_CREDENTIALS.password) {
            persistSession('admin', ADMIN_CREDENTIALS.email);
            return;
        }

        showMessage('errorMessage', 'Invalid admin credentials. Use the provided admin email/password only.', false);
        setAuthLoading(false, 'login');
        return;
    }

    // Prevent accidental student login using admin credentials.
    if (email.toLowerCase() === ADMIN_CREDENTIALS.email.toLowerCase()) {
        showMessage('errorMessage', 'This is an admin account. Select Admin role to continue.', false);
        setAuthLoading(false, 'login');
        return;
    }

    // Local managed users (created by admin in dashboard).
    const localUser = authenticateLocalUser(email, password);
    if (localUser) {
        if (userRole !== localUser.role) {
            showMessage('errorMessage', `This account is registered as ${localUser.role}. Select the correct role.`, false);
            setAuthLoading(false, 'login');
            return;
        }
        persistSession(localUser.role, localUser.email);
        return;
    }

    // Optional Firebase fallback for existing accounts.
    if (!firebaseReady || !auth) {
        showMessage('errorMessage', 'Invalid credentials or user not created by admin yet.', false);
        setAuthLoading(false, 'login');
        return;
    }

    auth.setPersistence(rememberMe ? firebase.auth.Auth.Persistence.LOCAL : firebase.auth.Auth.Persistence.SESSION)
        .then(() => auth.signInWithEmailAndPassword(email, password))
        .then((userCredential) => {
            const userEmail = userCredential.user.email || email;
            persistSession(userRole, userEmail);
        })
        .catch((error) => {
            showMessage('errorMessage', mapFirebaseError(error.code), false);
            setAuthLoading(false, 'login');
            const form = document.getElementById('loginForm');
            form.classList.add('shake');
            setTimeout(() => {
                form.classList.remove('shake');
            }, 500);
        });
}

function handleSignUp(event) {
    event.preventDefault();
    setAuthLoading(true, 'signup');

    const name = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim().toLowerCase();
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    if (!firebaseReady || !auth) {
        showMessage('signUpMessage', 'Firebase is not configured. Add your Firebase config in auth.js.', false);
        setAuthLoading(false, 'signup');
        return;
    }

    if (email === ADMIN_CREDENTIALS.email.toLowerCase()) {
        showMessage('signUpMessage', 'Admin account cannot be registered from student sign-up.', false);
        setAuthLoading(false, 'signup');
        return;
    }

    if (password !== confirmPassword) {
        showMessage('signUpMessage', 'Passwords do not match.', false);
        setAuthLoading(false, 'signup');
        return;
    }

    auth.createUserWithEmailAndPassword(email, password)
        .then((userCredential) => {
            if (name) {
                return userCredential.user.updateProfile({ displayName: name });
            }
            return Promise.resolve();
        })
        .then(() => {
            // Mirror student user in local registry so admin dashboard can show names consistently.
            const users = getRegisteredUsers();
            const exists = users.some((user) => user.email.toLowerCase() === email);
            if (!exists) {
                users.push({
                    name: name || email.split('@')[0],
                    email,
                    password,
                    role: 'student',
                    createdAt: new Date().toISOString()
                });
                saveRegisteredUsers(users);
            }

            initializeStudentProgress(email);
            localStorage.setItem(LAST_LOGIN_EMAIL_KEY, email);
            showMessage('signUpMessage', 'Student account created successfully. You can now login.', true);
            setAuthLoading(false, 'signup');
            setTimeout(() => {
                showLoginForm();
                document.getElementById('email').value = email;
                document.getElementById('password').value = '';
                const studentRoleInput = document.querySelector('input[name="userRole"][value="student"]');
                if (studentRoleInput) {
                    studentRoleInput.checked = true;
                }
                clearMessage('errorMessage');
            }, 900);
        })
        .catch((error) => {
            showMessage('signUpMessage', mapFirebaseError(error.code), false);
            setAuthLoading(false, 'signup');
        });
}

function handleForgotPassword() {
    if (!firebaseReady || !auth) {
        showMessage('errorMessage', 'Firebase is not configured. Add your Firebase config in auth.js.', false);
        return;
    }

    const emailField = document.getElementById('email');
    const emailFromForm = emailField ? emailField.value.trim() : '';
    const email = emailFromForm || prompt('Enter your registered email to reset password:');

    if (!email || !email.trim()) {
        showMessage('errorMessage', 'Please enter your registered email address first.', false);
        return;
    }

    auth.sendPasswordResetEmail(email.trim())
        .then(() => {
            showMessage('errorMessage', 'Password reset email sent. Check your inbox.', true);
        })
        .catch((error) => {
            showMessage('errorMessage', mapFirebaseError(error.code), false);
        });
}

function mapFirebaseError(code) {
    const errorMap = {
        'auth/invalid-email': 'Please enter a valid email address.',
        'auth/missing-email': 'Email is required.',
        'auth/user-not-found': 'No account found for this email. Please sign up first.',
        'auth/wrong-password': 'Incorrect password. Please try again.',
        'auth/invalid-credential': 'Invalid email or password.',
        'auth/email-already-in-use': 'This email is already registered. Please log in.',
        'auth/weak-password': 'Password must be at least 6 characters long.',
        'auth/too-many-requests': 'Too many attempts. Please wait a moment and try again.',
        'auth/network-request-failed': 'Network error. Check your internet connection and try again.'
    };

    return errorMap[code] || 'Authentication failed. Please try again.';
}

// Show success message and redirect
function showSuccessAndRedirect(role) {
    showMessage('errorMessage', 'Login successful! Redirecting...', true);
    
    setTimeout(() => {
        if (role === 'admin') {
            window.location.href = 'admin-dashboard.html';
        } else {
            window.location.href = 'index.html';
        }
    }, 1000);
}

// Emergency access
function emergencyAccess() {
    // Reset auth state first so previous role/session data cannot interfere.
    sessionStorage.clear();
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('username');
    localStorage.removeItem('userRole');
    localStorage.removeItem('accessType');

    // Set emergency access flag for this session.
    sessionStorage.setItem('isAuthenticated', 'true');
    sessionStorage.setItem('accessType', 'emergency');
    sessionStorage.setItem('username', 'Emergency User');
    sessionStorage.setItem('userRole', 'emergency');

    // Mirror in local storage as fallback for environments where session storage may reset on navigation.
    localStorage.setItem('isAuthenticated', 'true');
    localStorage.setItem('accessType', 'emergency');
    localStorage.setItem('username', 'Emergency User');
    localStorage.setItem('userRole', 'emergency');
    
    // Show confirmation and redirect
    const emergencyBanner = document.querySelector('.emergency-banner');
    emergencyBanner.innerHTML = `
        <i class="fas fa-check-circle" style="color: #27ae60;"></i>
        <div class="emergency-text">
            <strong>Emergency Access Granted</strong>
            <p>Redirecting to emergency guidelines...</p>
        </div>
    `;
    emergencyBanner.style.backgroundColor = '#d4edda';
    emergencyBanner.style.borderColor = '#c3e6cb';
    
    setTimeout(() => {
        window.location.href = 'emergency-guidelines.html?emergency=1';
    }, 1500);
}

// Check authentication on protected pages
function checkAuth() {
    const user = getCurrentUser();
    const currentPage = window.location.pathname.split('/').pop();
    const emergencyParam = new URLSearchParams(window.location.search).get('emergency');

    // URL bootstrap for emergency mode to prevent redirect loops when storage state is inconsistent.
    if (currentPage === 'emergency-guidelines.html' && emergencyParam === '1') {
        sessionStorage.setItem('isAuthenticated', 'true');
        sessionStorage.setItem('accessType', 'emergency');
        sessionStorage.setItem('username', 'Emergency User');
        sessionStorage.setItem('userRole', 'emergency');
        localStorage.setItem('isAuthenticated', 'true');
        localStorage.setItem('accessType', 'emergency');
        localStorage.setItem('username', 'Emergency User');
        localStorage.setItem('userRole', 'emergency');
        return;
    }

    if (currentPage !== 'login.html' && !user.isAuthenticated) {
        window.location.href = 'login.html';
        return;
    }

    // Emergency access has highest priority and bypasses all role-based guards.
    if (user.isAuthenticated && user.accessType === 'emergency') {
        if (currentPage !== 'emergency-guidelines.html') {
            window.location.href = 'emergency-guidelines.html';
        }
        return;
    }

    // Admins are restricted to admin pages only.
    const adminAllowedPages = ['admin-dashboard.html', 'user-settings.html', 'certificate-verification.html'];
    if (user.isAuthenticated && user.userRole === 'admin' && !adminAllowedPages.includes(currentPage)) {
        window.location.href = 'admin-dashboard.html';
        return;
    }

    if (user.isAuthenticated && user.userRole !== 'admin' && currentPage === 'admin-dashboard.html') {
        window.location.href = 'index.html';
        return;
    }

    if (user.isAuthenticated && user.userRole !== 'student' && currentPage === 'student-dashboard.html') {
        window.location.href = 'index.html';
    }
}

// Logout function
function logout() {
    sessionStorage.clear();
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('username');
    localStorage.removeItem('userRole');
    localStorage.removeItem('accessType');

    if (firebaseReady && auth && auth.currentUser) {
        auth.signOut().finally(() => {
            window.location.href = 'login.html';
        });
        return;
    }

    window.location.href = 'login.html';
}

// Get current user info
function getCurrentUser() {
    return {
        username: sessionStorage.getItem('username') || localStorage.getItem('username') || 'Guest',
        userRole: sessionStorage.getItem('userRole') || localStorage.getItem('userRole') || 'student',
        accessType: sessionStorage.getItem('accessType') || 'normal',
        isAuthenticated: sessionStorage.getItem('isAuthenticated') === 'true' || localStorage.getItem('isAuthenticated') === 'true'
    };
}

// Student Progress Tracking Functions
function normalizeStudentProgress(progress) {
    const source = progress || {};
    return {
        level: source.level || 1,
        xp: source.xp || 0,
        xpToNextLevel: source.xpToNextLevel || 100,
        completedModules: Array.isArray(source.completedModules) ? source.completedModules : [],
        currentStreak: source.currentStreak || 0,
        totalQuizzesAttempted: source.totalQuizzesAttempted || 0,
        averageScore: source.averageScore || 0,
        unlockedLevel: source.unlockedLevel || 1,
        clearedLevels: Array.isArray(source.clearedLevels) ? source.clearedLevels : [],
        earnedBadges: Array.isArray(source.earnedBadges) ? source.earnedBadges : [],
        levelQuizScores: source.levelQuizScores && typeof source.levelQuizScores === 'object' ? source.levelQuizScores : {},
        certificateId: source.certificateId || '',
        certificateCode: source.certificateCode || '',
        certificateIssuedAt: source.certificateIssuedAt || ''
    };
}

function initializeStudentProgress(email) {
    const progressKey = `student_progress_${email}`;
    const existingProgress = localStorage.getItem(progressKey);

    if (!existingProgress) {
        localStorage.setItem(progressKey, JSON.stringify(normalizeStudentProgress(null)));
        return;
    }

    // Backfill new fields for existing student profiles.
    try {
        localStorage.setItem(progressKey, JSON.stringify(normalizeStudentProgress(JSON.parse(existingProgress))));
    } catch (error) {
        localStorage.setItem(progressKey, JSON.stringify(normalizeStudentProgress(null)));
    }
}

function getStudentProgress(email) {
    const progressKey = `student_progress_${email}`;
    const progress = localStorage.getItem(progressKey);
    if (!progress) {
        return null;
    }

    try {
        return normalizeStudentProgress(JSON.parse(progress));
    } catch (error) {
        return null;
    }
}

function updateStudentProgress(email, updates) {
    const progressKey = `student_progress_${email}`;
    const currentProgress = getStudentProgress(email);
    if (currentProgress) {
        const updatedProgress = normalizeStudentProgress({ ...currentProgress, ...updates });
        localStorage.setItem(progressKey, JSON.stringify(updatedProgress));
        return updatedProgress;
    }
}

function hasClearedAllLevels(progress, totalLevels = 6) {
    const requiredLevels = Array.from({ length: totalLevels }, (_, idx) => idx + 1);
    const clearedLevels = Array.isArray(progress && progress.clearedLevels) ? progress.clearedLevels : [];
    return requiredLevels.every((level) => clearedLevels.includes(level));
}

function createCertificateHash(input) {
    let hash = 0;
    const text = String(input || 'dpres-certificate');
    for (let i = 0; i < text.length; i += 1) {
        hash = ((hash << 5) - hash) + text.charCodeAt(i);
        hash |= 0;
    }
    return Math.abs(hash).toString(36).toUpperCase();
}

function buildCertificateMetadata(email, issuedAtIso) {
    const date = new Date(issuedAtIso);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const dateTag = `${year}${month}${day}`;
    const hashChunk = createCertificateHash(`${email}-${issuedAtIso}`).slice(0, 8) || 'DPRES001';

    return {
        certificateId: `DPRES-${dateTag}-${hashChunk}`,
        certificateCode: `VERIFY-${hashChunk.slice(0, 4)}-${hashChunk.slice(4, 8)}`
    };
}

function ensureCompletionCertificate(email, totalLevels = 6) {
    const normalizedEmail = String(email || '').trim().toLowerCase();
    if (!normalizedEmail || !normalizedEmail.includes('@')) {
        return { eligible: false, issuedNew: false, progress: null };
    }

    const progress = getStudentProgress(normalizedEmail);
    if (!progress) {
        return { eligible: false, issuedNew: false, progress: null };
    }

    const eligible = hasClearedAllLevels(progress, totalLevels);
    if (!eligible) {
        return { eligible: false, issuedNew: false, progress };
    }

    if (progress.certificateId && progress.certificateCode && progress.certificateIssuedAt) {
        return { eligible: true, issuedNew: false, progress };
    }

    const issuedAtIso = new Date().toISOString();
    const certificateMeta = buildCertificateMetadata(normalizedEmail, issuedAtIso);
    const updated = updateStudentProgress(normalizedEmail, {
        ...progress,
        ...certificateMeta,
        certificateIssuedAt: issuedAtIso
    });

    return { eligible: true, issuedNew: true, progress: updated || progress };
}

function completeModule(email, moduleName) {
    const progress = getStudentProgress(email);
    if (progress && !progress.completedModules.includes(moduleName)) {
        progress.completedModules.push(moduleName);
        progress.xp += 50;
        
        // Check if leveled up
        if (progress.xp >= progress.xpToNextLevel) {
            progress.xp -= progress.xpToNextLevel;
            progress.level += 1;
            progress.xpToNextLevel = Math.ceil(progress.xpToNextLevel * 1.2);
        }
        
        updateStudentProgress(email, progress);
        return progress;
    }
}

function adminAdjustStudentProgress(email, updatePayload) {
    const currentUser = getCurrentUser();
    if (!currentUser.isAuthenticated || currentUser.userRole !== 'admin') {
        return { ok: false, message: 'Only admin can edit student progress.' };
    }

    const progress = getStudentProgress(email);
    if (!progress) {
        return { ok: false, message: 'Student progress not found.' };
    }

    const safeLevel = Math.max(1, parseInt(updatePayload.level, 10) || progress.level);
    const safeXp = Math.max(0, parseInt(updatePayload.xp, 10) || progress.xp);
    const safeStreak = Math.max(0, parseInt(updatePayload.currentStreak, 10) || progress.currentStreak);

    const updated = updateStudentProgress(email, {
        level: safeLevel,
        xp: safeXp,
        currentStreak: safeStreak
    });

    return { ok: true, message: 'Student progress updated.', data: updated };
}

function getLevelBadgeInfo(level) {
    if (level >= 8) {
        return { title: 'Commander Badge', icon: 'fa-crown' };
    }
    if (level >= 6) {
        return { title: 'Response Leader Badge', icon: 'fa-shield-heart' };
    }
    if (level >= 4) {
        return { title: 'Safety Specialist Badge', icon: 'fa-award' };
    }
    if (level >= 2) {
        return { title: 'Preparedness Explorer Badge', icon: 'fa-compass' };
    }
    return { title: 'Starter Badge', icon: 'fa-seedling' };
}

function getCourseLevelBadge(levelNumber) {
    const badgeMap = {
        1: { title: 'Foundation Ready', icon: 'fa-seedling' },
        2: { title: 'Responder Bronze', icon: 'fa-shield' },
        3: { title: 'Responder Silver', icon: 'fa-medal' },
        4: { title: 'Crisis Communicator', icon: 'fa-bullhorn' },
        5: { title: 'Command Operator', icon: 'fa-chess-king' },
        6: { title: 'Multi-Hazard Lead', icon: 'fa-crown' }
    };
    return badgeMap[levelNumber] || { title: 'Responder Elite', icon: 'fa-crown' };
}

function registerLevelQuizResult(email, levelNumber, scorePercent, passed) {
    const progress = getStudentProgress(email);
    if (!progress) {
        return null;
    }

    const normalizedLevel = Math.max(1, parseInt(levelNumber, 10) || 1);
    const normalizedScore = Math.max(0, Math.min(100, Math.round(scorePercent)));

    const scores = { ...progress.levelQuizScores };
    scores[normalizedLevel] = normalizedScore;

    const nextQuizCount = (progress.totalQuizzesAttempted || 0) + 1;
    const newAverage = (((progress.averageScore || 0) * (nextQuizCount - 1)) + normalizedScore) / nextQuizCount;

    const nextProgress = {
        ...progress,
        totalQuizzesAttempted: nextQuizCount,
        averageScore: Math.round(newAverage * 10) / 10,
        levelQuizScores: scores
    };

    if (passed && !nextProgress.clearedLevels.includes(normalizedLevel)) {
        nextProgress.clearedLevels = [...nextProgress.clearedLevels, normalizedLevel].sort((a, b) => a - b);

        const badge = getCourseLevelBadge(normalizedLevel);
        const alreadyHasBadge = nextProgress.earnedBadges.some((item) => item.level === normalizedLevel);
        if (!alreadyHasBadge) {
            nextProgress.earnedBadges.push({
                level: normalizedLevel,
                title: badge.title,
                icon: badge.icon,
                awardedAt: new Date().toISOString()
            });
        }

        nextProgress.unlockedLevel = Math.max(nextProgress.unlockedLevel || 1, normalizedLevel + 1);
    }

    const updatedProgress = updateStudentProgress(email, nextProgress);
    if (!updatedProgress) {
        return null;
    }

    const certificateResult = ensureCompletionCertificate(email, 6);
    const finalProgress = (certificateResult && certificateResult.progress) || updatedProgress;

    const newBadge = finalProgress.earnedBadges.find((item) => item.level === normalizedLevel) || null;
    return {
        progress: finalProgress,
        passed,
        unlockedLevel: finalProgress.unlockedLevel,
        badge: passed ? newBadge : null
    };
}

// Get all students progress data (for admin dashboard)
function getAllStudentsProgress() {
    const users = getRegisteredUsers();
    const students = users
        .filter((user) => user.role === 'student')
        .map((studentUser) => {
            const email = (studentUser.email || '').toLowerCase();
            initializeStudentProgress(email);
            const certState = ensureCompletionCertificate(email, 6);
            const progress = (certState && certState.progress) || getStudentProgress(email) || normalizeStudentProgress(null);

            return {
                email: email,
                username: studentUser.name || email.split('@')[0],
                profilePhoto: studentUser.profilePhoto || '',
                ...progress
            };
        });

    return students.sort((a, b) => b.level - a.level);
}

function getCertifiedStudents(totalLevels = 6) {
    return getAllStudentsProgress().filter((student) => {
        return hasClearedAllLevels(student, totalLevels) && !!student.certificateId;
    });
}

function verifyCertificateRecord(certificateId, verificationCode) {
    const normalizedId = String(certificateId || '').trim().toUpperCase();
    const normalizedCode = String(verificationCode || '').trim().toUpperCase();

    if (!normalizedId) {
        return { ok: false, message: 'Certificate ID is required.' };
    }

    const certifiedStudents = getCertifiedStudents(6);
    const matched = certifiedStudents.find((student) => {
        const idMatch = String(student.certificateId || '').toUpperCase() === normalizedId;
        if (!idMatch) {
            return false;
        }
        if (!normalizedCode) {
            return true;
        }
        return String(student.certificateCode || '').toUpperCase() === normalizedCode;
    });

    if (!matched) {
        return { ok: false, message: 'Certificate not found or verification code mismatch.' };
    }

    return {
        ok: true,
        data: {
            studentName: matched.username,
            email: matched.email,
            certificateId: matched.certificateId,
            certificateCode: matched.certificateCode,
            issuedAt: matched.certificateIssuedAt,
            level: matched.level,
            clearedLevels: matched.clearedLevels
        }
    };
}

function getUserRecordByEmail(email) {
    if (!email || !email.includes('@')) {
        return null;
    }
    const users = getRegisteredUsers();
    const normalizedEmail = email.trim().toLowerCase();
    return users.find((entry) => entry.email.toLowerCase() === normalizedEmail) || null;
}

function upsertUserProfileByEmail(email, updates) {
    const users = getRegisteredUsers();
    const normalizedEmail = String(email || '').trim().toLowerCase();
    if (!normalizedEmail || !normalizedEmail.includes('@')) {
        return null;
    }

    const index = users.findIndex((entry) => entry.email.toLowerCase() === normalizedEmail);
    if (index === -1) {
        users.push({
            name: updates.name || normalizedEmail.split('@')[0],
            email: normalizedEmail,
            password: updates.password || 'profile-only-account',
            role: updates.role || 'student',
            profilePhoto: updates.profilePhoto || '',
            createdAt: new Date().toISOString()
        });
    } else {
        users[index] = {
            ...users[index],
            ...updates,
            email: normalizedEmail
        };
    }

    saveRegisteredUsers(users);
    return users.find((entry) => entry.email.toLowerCase() === normalizedEmail) || null;
}

function getUserProfileForNavbar() {
    const current = getCurrentUser();
    const fallbackName = (current.username || 'User').split('@')[0] || 'User';
    const record = getUserRecordByEmail(current.username);
    return {
        displayName: (record && record.name) || fallbackName,
        profilePhoto: (record && record.profilePhoto) || ''
    };
}

function escapeHtml(value) {
    return String(value || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function getInitials(value) {
    const words = String(value || '')
        .trim()
        .split(/\s+/)
        .filter(Boolean);
    if (!words.length) {
        return 'U';
    }
    if (words.length === 1) {
        return words[0].slice(0, 1).toUpperCase();
    }
    return (words[0][0] + words[1][0]).toUpperCase();
}

function ensureUserSettingsModal() {
    if (document.getElementById('userSettingsModal')) {
        return;
    }

    const modal = document.createElement('div');
    modal.id = 'userSettingsModal';
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content user-settings-modal-content">
            <span class="close" onclick="closeUserSettingsModal()">&times;</span>
            <h2><i class="fas fa-user-cog"></i> Profile Settings</h2>
            <form id="userSettingsForm" class="user-settings-form" onsubmit="saveUserSettings(event)">
                <div class="settings-avatar-preview-wrap">
                    <img id="settingsAvatarPreview" class="settings-avatar-preview" alt="Profile preview" src="">
                    <span id="settingsAvatarInitials" class="settings-avatar-initials">U</span>
                </div>

                <div class="form-group">
                    <label for="settingsDisplayName"><i class="fas fa-id-card"></i> Display Name</label>
                    <input type="text" id="settingsDisplayName" required minlength="2" placeholder="Enter your display name">
                </div>

                <div class="form-group">
                    <label for="settingsPhotoUpload"><i class="fas fa-image"></i> Profile Photo Upload</label>
                    <input type="file" id="settingsPhotoUpload" accept="image/*" onchange="handleProfilePhotoUpload(event)">
                    <small class="settings-help">Optional. Upload a photo from your device (jpg, png, webp).</small>
                </div>

                <div class="form-group">
                    <label for="settingsEmail"><i class="fas fa-envelope"></i> Email</label>
                    <input type="email" id="settingsEmail" disabled>
                </div>

                <div class="settings-actions">
                    <button type="button" class="btn btn-secondary" onclick="closeUserSettingsModal()">Cancel</button>
                    <button type="submit" class="btn btn-primary"><i class="fas fa-save"></i> Save Changes</button>
                </div>
            </form>
        </div>
    `;

    document.body.appendChild(modal);
}

let pendingProfilePhotoData = '';

function updateSettingsAvatarPreview() {
    const nameInput = document.getElementById('settingsDisplayName');
    const preview = document.getElementById('settingsAvatarPreview');
    const initials = document.getElementById('settingsAvatarInitials');

    if (!nameInput || !preview || !initials) {
        return;
    }

    const displayName = nameInput.value.trim() || 'User';
    const photoUrl = pendingProfilePhotoData;
    initials.textContent = getInitials(displayName);

    if (photoUrl) {
        preview.src = photoUrl;
        preview.style.display = 'block';
        initials.style.display = 'none';
    } else {
        preview.removeAttribute('src');
        preview.style.display = 'none';
        initials.style.display = 'inline-flex';
    }
}

function handleProfilePhotoUpload(event) {
    const file = event && event.target && event.target.files ? event.target.files[0] : null;
    if (!file) {
        return;
    }

    if (!file.type.startsWith('image/')) {
        alert('Please upload an image file.');
        return;
    }

    const reader = new FileReader();
    reader.onload = () => {
        pendingProfilePhotoData = String(reader.result || '');
        updateSettingsAvatarPreview();
    };
    reader.readAsDataURL(file);
}

function openUserSettingsModal() {
    const user = getCurrentUser();
    if (!user.isAuthenticated || user.accessType === 'emergency') {
        return;
    }

    ensureUserSettingsModal();

    const record = getUserRecordByEmail(user.username);
    const displayName = (record && record.name) || (user.username.split('@')[0] || 'User');
    const profilePhoto = (record && record.profilePhoto) || '';

    const modal = document.getElementById('userSettingsModal');
    const nameInput = document.getElementById('settingsDisplayName');
    const photoUploadInput = document.getElementById('settingsPhotoUpload');
    const emailInput = document.getElementById('settingsEmail');

    if (nameInput) {
        nameInput.value = displayName;
        nameInput.addEventListener('input', updateSettingsAvatarPreview);
    }
    if (photoUploadInput) {
        photoUploadInput.value = '';
    }
    if (emailInput) {
        emailInput.value = user.username;
    }

    pendingProfilePhotoData = profilePhoto;

    updateSettingsAvatarPreview();

    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function closeUserSettingsModal() {
    const modal = document.getElementById('userSettingsModal');
    if (modal) {
        modal.style.display = 'none';
    }
    document.body.style.overflow = 'auto';
}

function saveUserSettings(event) {
    event.preventDefault();

    const user = getCurrentUser();
    if (!user.isAuthenticated) {
        return;
    }

    const nameInput = document.getElementById('settingsDisplayName');
    if (!nameInput) {
        return;
    }

    const nextName = nameInput.value.trim();
    const nextPhoto = pendingProfilePhotoData;

    if (nextName.length < 2) {
        alert('Display name must be at least 2 characters.');
        return;
    }

    const updatedRecord = upsertUserProfileByEmail(user.username, {
        name: nextName,
        profilePhoto: nextPhoto,
        role: user.userRole
    });

    if (!updatedRecord) {
        alert('Unable to update profile for this account.');
        return;
    }

    closeUserSettingsModal();
    addUserInfoToNavbar();

    if (typeof showNotification === 'function') {
        showNotification('Profile settings updated successfully.', 'success');
    }
}

function initializeUserSettingsPage() {
    const currentPage = window.location.pathname.split('/').pop();
    if (currentPage !== 'user-settings.html') {
        return;
    }

    const current = getCurrentUser();
    if (!current.isAuthenticated || current.accessType === 'emergency') {
        window.location.href = 'login.html';
        return;
    }

    const nameInput = document.getElementById('settingsDisplayName');
    const photoUploadInput = document.getElementById('settingsPhotoUpload');
    const emailInput = document.getElementById('settingsEmail');
    const form = document.getElementById('settingsPageForm');

    if (!nameInput || !emailInput || !form) {
        return;
    }

    const record = getUserRecordByEmail(current.username);
    const displayName = (record && record.name) || (current.username.split('@')[0] || 'User');
    const profilePhoto = (record && record.profilePhoto) || '';

    nameInput.value = displayName;
    emailInput.value = current.username;
    pendingProfilePhotoData = profilePhoto;
    if (photoUploadInput) {
        photoUploadInput.value = '';
    }

    nameInput.addEventListener('input', updateSettingsAvatarPreview);
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        saveUserSettingsPage();
    });

    updateSettingsAvatarPreview();
}

function saveUserSettingsPage() {
    const current = getCurrentUser();
    if (!current.isAuthenticated) {
        return;
    }

    const nameInput = document.getElementById('settingsDisplayName');
    const status = document.getElementById('settingsStatusMessage');
    if (!nameInput) {
        return;
    }

    const nextName = nameInput.value.trim();
    if (nextName.length < 2) {
        if (status) {
            status.textContent = 'Display name must be at least 2 characters.';
            status.className = 'settings-status error';
        }
        return;
    }

    const updatedRecord = upsertUserProfileByEmail(current.username, {
        name: nextName,
        profilePhoto: pendingProfilePhotoData,
        role: current.userRole
    });

    if (!updatedRecord) {
        if (status) {
            status.textContent = 'Unable to update profile. Try again.';
            status.className = 'settings-status error';
        }
        return;
    }

    addUserInfoToNavbar();
    if (status) {
        status.textContent = 'Profile saved successfully.';
        status.className = 'settings-status success';
    }
}

// Add user info and logout button to navbar
function addUserInfoToNavbar() {
    const user = getCurrentUser();

    if (user.isAuthenticated) {
        const navMenu = document.querySelector('.nav-menu');
        if (navMenu) {
            // Remove existing user info if present
            const existingUserInfo = document.querySelector('.user-info');
            if (existingUserInfo) {
                existingUserInfo.remove();
            }

            // Remove existing dashboard link if present
            const existingDashboardLink = document.querySelector('li.dashboard-link');
            if (existingDashboardLink) {
                existingDashboardLink.remove();
            }

            if (user.accessType === 'emergency') {
                // Keep navigation limited to emergency page when in emergency mode.
                const navLinks = navMenu.querySelectorAll('a[href]');
                navLinks.forEach((link) => {
                    const href = link.getAttribute('href') || '';
                    if (href !== 'emergency-guidelines.html' && href !== '#') {
                        const parent = link.closest('li');
                        if (parent) {
                            parent.style.display = 'none';
                        }
                    }
                });
            } else if (user.userRole === 'admin') {
                const adminHiddenPages = ['index.html', 'about.html', 'disaster-types.html', 'learning-modules.html', 'emergency-guidelines.html', 'quizzes.html', 'contact.html', 'student-dashboard.html'];
                const navLinks = navMenu.querySelectorAll('a[href]');
                navLinks.forEach((link) => {
                    const href = link.getAttribute('href') || '';
                    if (adminHiddenPages.includes(href) && href !== 'admin-dashboard.html') {
                        const parent = link.closest('li');
                        if (parent) {
                            parent.style.display = 'none';
                        }
                    }
                });
            } else {
                // Add dashboard link for students and admins
                if (user.userRole === 'student') {
                    const dashboardLink = document.createElement('li');
                    dashboardLink.className = 'dashboard-link';
                    dashboardLink.innerHTML = '<a href="student-dashboard.html"><i class="fas fa-chart-line"></i> My Progress</a>';
                    navMenu.appendChild(dashboardLink);
                } else if (user.userRole === 'admin') {
                    const dashboardLink = document.createElement('li');
                    dashboardLink.className = 'dashboard-link';
                    dashboardLink.innerHTML = '<a href="admin-dashboard.html"><i class="fas fa-chart-bar"></i> Analytics</a>';
                    navMenu.appendChild(dashboardLink);
                }
            }

            // Add user info and logout button
            const userInfo = document.createElement('li');
            userInfo.className = 'user-info';
            const profile = getUserProfileForNavbar();
            const avatarHtml = profile.profilePhoto
                ? `<img src="${escapeHtml(profile.profilePhoto)}" alt="Profile" class="user-avatar-img">`
                : `<span class="user-avatar-fallback">${escapeHtml(getInitials(profile.displayName))}</span>`;
            
            let userContent = `
                <span class="user-avatar">${avatarHtml}</span>
                <span class="username">
                    ${escapeHtml(profile.displayName)}
                    ${user.accessType === 'emergency' ? '<span class="emergency-badge">Emergency</span>' : ''}
            `;
            
            userContent += `
                </span>
                ${user.accessType === 'emergency' ? '' : '<a href="user-settings.html" class="settings-btn"><i class="fas fa-cog"></i> Settings</a>'}
                <a href="#" onclick="logout(); return false;" class="logout-btn">
                    <i class="fas fa-sign-out-alt"></i> Logout
                </a>
            `;
            
            userInfo.innerHTML = userContent;
            navMenu.appendChild(userInfo);
        }
    }
}

// Initialize auth on page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        initFirebaseAuth();
        if (window.location.pathname.split('/').pop() !== 'login.html') {
            checkAuth();
            addUserInfoToNavbar();
            initializeUserSettingsPage();
        } else {
            initLoginExperience();
        }
    });
} else {
    initFirebaseAuth();
    if (window.location.pathname.split('/').pop() !== 'login.html') {
        checkAuth();
        addUserInfoToNavbar();
        initializeUserSettingsPage();
    } else {
        initLoginExperience();
    }
}
