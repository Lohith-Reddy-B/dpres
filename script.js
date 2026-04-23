// ========================================
// DPRES - Disaster Preparedness Education System
// Main JavaScript File
// ========================================

// ========================================
// Navigation & Scroll Behavior
// ========================================

// Mobile Navigation Toggle
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = navToggle.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
}

// Close mobile menu when clicking on a link
if (navMenu) {
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                navMenu.classList.remove('active');
                const icon = navToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });
}

// Navbar scroll effect
const navbar = document.getElementById('navbar');
if (navbar) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ========================================
// Alert Banner
// ========================================

function closeAlert() {
    const alertBanner = document.getElementById('alertBanner');
    if (alertBanner) {
        alertBanner.style.display = 'none';
    }
}

// ========================================
// Modal Functions
// ========================================

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Close modal when clicking outside
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Close modal on ESC key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            if (modal.style.display === 'block') {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    }
});

// ========================================
// Learning Modules - Tabs
// ========================================

function openTab(evt, tabName) {
    // Hide all tab content
    const tabContents = document.getElementsByClassName('tab-content');
    for (let i = 0; i < tabContents.length; i++) {
        tabContents[i].classList.remove('active');
    }

    // Remove active class from all tab buttons
    const tabBtns = document.getElementsByClassName('tab-btn');
    for (let i = 0; i < tabBtns.length; i++) {
        tabBtns[i].classList.remove('active');
    }

    // Show the current tab and add active class to button
    document.getElementById(tabName).classList.add('active');
    evt.currentTarget.classList.add('active');

    // Scroll to content smoothly
    setTimeout(() => {
        document.getElementById(tabName).scrollIntoView({
            behavior: 'smooth',
            block: 'nearest'
        });
    }, 100);
}

// ========================================
// Accordion
// ========================================

function toggleAccordion(element) {
    const accordionItem = element.parentElement;
    const content = accordionItem.querySelector('.accordion-content');
    const isActive = element.classList.contains('active');

    // Optional: Close all other accordions (comment out for multiple open)
    // const allHeaders = document.querySelectorAll('.accordion-header');
    // allHeaders.forEach(header => {
    //     if (header !== element) {
    //         header.classList.remove('active');
    //         header.parentElement.querySelector('.accordion-content').classList.remove('active');
    //         header.parentElement.querySelector('.accordion-content').style.maxHeight = null;
    //     }
    // });

    // Toggle current accordion
    element.classList.toggle('active');
    content.classList.toggle('active');

    if (!isActive) {
        content.style.maxHeight = content.scrollHeight + 'px';
    } else {
        content.style.maxHeight = null;
    }
}

// ========================================
// Emergency Guidelines - Content Switcher
// ========================================

function showGuideline(guidelineId) {
    // Hide all guideline content
    const guidelines = document.querySelectorAll('.guideline-content');
    guidelines.forEach(guideline => {
        guideline.classList.remove('active');
    });

    // Remove active class from all selector buttons
    const selectorBtns = document.querySelectorAll('.selector-btn');
    selectorBtns.forEach(btn => {
        btn.classList.remove('active');
    });

    // Show selected guideline
    const selectedGuideline = document.getElementById(guidelineId);
    if (selectedGuideline) {
        selectedGuideline.classList.add('active');
    }

    // Add active class to clicked button
    event.currentTarget.classList.add('active');

    // Smooth scroll to content
    setTimeout(() => {
        selectedGuideline.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }, 100);
}

// ========================================
// Module Completion Tracking
// ========================================

const courseLevelTracks = {
    1: {
        title: 'Level 1 - Foundation',
        modules: ['Level 1 Reading Brief', 'Video Lesson: Emergency Planning Basics']
    },
    2: {
        title: 'Level 2 - Applied Safety',
        modules: ['Level 2 Reading Brief', 'Video Lesson: Evacuation Command Drill']
    },
    3: {
        title: 'Level 3 - Response Specialist',
        modules: ['Level 3 Reading Brief', 'Video Lesson: First Aid Rapid Actions']
    },
    4: {
        title: 'Level 4 - Crisis Communication Leader',
        modules: ['Crisis Communication Matrix', 'Video Lesson: Crisis Communication Protocols']
    },
    5: {
        title: 'Level 5 - Incident Command Operator',
        modules: ['Incident Command Playbook', 'Video Lesson: Incident Command Simulation']
    },
    6: {
        title: 'Level 6 - Multi-Hazard Response Lead',
        modules: ['Multi-Hazard Integration', 'Video Lesson: Multi-Hazard Strategy']
    }
};

const maxCourseLevel = Object.keys(courseLevelTracks).reduce((maxLevel, key) => {
    const parsed = parseInt(key, 10);
    return Number.isNaN(parsed) ? maxLevel : Math.max(maxLevel, parsed);
}, 1);

const moduleToLevelMap = Object.entries(courseLevelTracks).reduce((acc, [level, track]) => {
    track.modules.forEach((moduleName) => {
        acc[moduleName] = parseInt(level, 10);
    });
    return acc;
}, {});

function markModuleComplete(moduleName, buttonEl) {
    const user = getCurrentUser();
    
    // Check if user is authenticated and is a student
    if (!user.isAuthenticated || user.userRole !== 'student') {
        showNotification('Only students can complete modules and earn XP!', 'warning');
        return;
    }
    
    // Check if module already completed
    const progress = getStudentProgress(user.username);
    const requiredLevel = moduleToLevelMap[moduleName] || 1;
    if (progress && (progress.unlockedLevel || 1) < requiredLevel) {
        showNotification(`This module unlocks at Level ${requiredLevel}. Pass previous level quiz first.`, 'warning');
        return;
    }

    if (progress && progress.completedModules.includes(moduleName)) {
        showNotification('Module already completed!', 'info');
        return;
    }
    
    // Mark module as complete and award XP
    const updatedProgress = completeModule(user.username, moduleName);
    
    if (updatedProgress) {
        const requiredModules = (courseLevelTracks[requiredLevel] && courseLevelTracks[requiredLevel].modules) || [];
        const levelFullyCompleted = requiredModules.length > 0 && requiredModules.every((name) => updatedProgress.completedModules.includes(name));
        let leveledProgress = updatedProgress;
        let levelUnlocked = false;

        if (levelFullyCompleted && requiredLevel < maxCourseLevel && (updatedProgress.unlockedLevel || 1) <= requiredLevel) {
            const persisted = updateStudentProgress(user.username, {
                unlockedLevel: requiredLevel + 1
            });
            leveledProgress = persisted || updatedProgress;
            levelUnlocked = true;
        }

        // Find and update the button
        const button = buttonEl || null;
        if (!button) {
            return;
        }
        button.disabled = true;
        button.classList.add('completed');
        button.innerHTML = '<i class="fas fa-check-circle"></i> Completed!';
        
        // Show notification with rewards
        const levelBadge = getLevelBadgeInfo(leveledProgress.level);
        const unlockText = levelUnlocked ? ` Next module tier unlocked: Level ${requiredLevel + 1}.` : '';
        const message = `Module completed. +50 XP. Level ${leveledProgress.level} (${levelBadge.title}).${unlockText}`;
        
        showNotification(message, 'success');
        
        // Update navbar badge
        setTimeout(() => {
            addUserInfoToNavbar();
            renderLearningPathStatus();
            renderModuleUnlockState();
            renderLearningLevelSidebar();
        }, 300);
    }
}

function completeVideoLesson(buttonEl) {
    const card = buttonEl ? buttonEl.closest('.lesson-video-card') : null;
    const moduleName = buttonEl ? buttonEl.getAttribute('data-module-name') : null;

    if (!buttonEl || !card || !moduleName) {
        return;
    }

    const watchedPercent = parseFloat(card.getAttribute('data-watched-percent') || '0');
    if (Number.isNaN(watchedPercent) || watchedPercent < 85) {
        showNotification('Watch at least 85% of this lesson before marking it complete.', 'warning');
        return;
    }

    markModuleComplete(moduleName, buttonEl);
}

function bindVideoLessonExperience() {
    const lessonCards = document.querySelectorAll('.lesson-video-card');
    if (!lessonCards.length) {
        return;
    }

    lessonCards.forEach((card) => {
        const video = card.querySelector('.lesson-video');
        const status = card.querySelector('.lesson-watch-status');
        const fill = card.querySelector('.lesson-watch-fill');
        const completeBtn = card.querySelector('.video-complete-btn');

        if (!video || !status || !fill || !completeBtn) {
            return;
        }

        const updateWatchUi = (percent) => {
            const clampedPercent = Math.max(0, Math.min(100, Math.round(percent)));
            card.setAttribute('data-watched-percent', String(clampedPercent));
            status.textContent = `Watched: ${clampedPercent}%`;
            fill.style.width = `${clampedPercent}%`;

            if (clampedPercent >= 85) {
                completeBtn.classList.add('ready');
            } else {
                completeBtn.classList.remove('ready');
            }
        };

        const fallbackSources = (video.getAttribute('data-fallback-sources') || '')
            .split('|')
            .map((item) => item.trim())
            .filter(Boolean);
        let fallbackIndex = 0;

        const applyFallbackSource = () => {
            if (fallbackIndex >= fallbackSources.length) {
                status.textContent = 'Video unavailable right now. Try refreshing or switch to another lesson.';
                card.classList.add('video-unavailable');
                return;
            }

            const nextSource = fallbackSources[fallbackIndex];
            fallbackIndex += 1;
            video.src = nextSource;
            video.load();
        };

        video.addEventListener('timeupdate', () => {
            if (!video.duration || !Number.isFinite(video.duration)) {
                return;
            }
            const percent = (video.currentTime / video.duration) * 100;
            updateWatchUi(percent);
        });

        video.addEventListener('ended', () => {
            updateWatchUi(100);
        });

        video.addEventListener('error', applyFallbackSource);
    });
}

function selectLearningLevel(levelNumber) {
    const targetLevel = Math.max(1, Math.min(maxCourseLevel, parseInt(levelNumber, 10) || 1));
    const user = getCurrentUser();
    const progress = user.isAuthenticated && user.userRole === 'student' ? getStudentProgress(user.username) : null;
    const unlockedLevel = progress ? Math.min(progress.unlockedLevel || 1, maxCourseLevel) : 1;

    if (targetLevel > unlockedLevel) {
        showNotification(`Level ${targetLevel} is locked. Complete previous levels first.`, 'warning');
        return;
    }

    document.querySelectorAll('.level-nav-btn').forEach((button) => {
        const level = parseInt(button.getAttribute('data-level'), 10);
        button.classList.toggle('active', level === targetLevel);
    });

    document.querySelectorAll('.level-detail-panel').forEach((panel) => {
        const level = parseInt(panel.getAttribute('data-level-panel'), 10);
        panel.classList.toggle('active', level === targetLevel);
    });
}

function renderLearningLevelSidebar() {
    const navButtons = document.querySelectorAll('.level-nav-btn');
    if (!navButtons.length) {
        return;
    }

    const user = getCurrentUser();
    const progress = user.isAuthenticated && user.userRole === 'student' ? getStudentProgress(user.username) : null;
    const unlockedLevel = progress ? Math.min(progress.unlockedLevel || 1, maxCourseLevel) : 1;
    const currentLevel = unlockedLevel;
    const nextLevel = Math.min(currentLevel + 1, maxCourseLevel);
    const currentNextText = document.getElementById('pathCurrentNext');

    if (currentNextText) {
        currentNextText.textContent = `Current: Level ${currentLevel} | Next: Level ${nextLevel}`;
    }

    navButtons.forEach((button) => {
        const level = parseInt(button.getAttribute('data-level'), 10);
        const statusLabel = button.querySelector('small');
        const isLocked = level > unlockedLevel;

        button.disabled = isLocked;
        button.classList.toggle('locked', isLocked);
        button.classList.toggle('current', level === currentLevel);
        button.classList.toggle('next', level === nextLevel && !isLocked);

        if (!statusLabel) {
            return;
        }

        if (level === currentLevel) {
            statusLabel.textContent = 'Current';
        } else if (level === nextLevel && !isLocked) {
            statusLabel.textContent = 'Next';
        } else if (isLocked) {
            statusLabel.textContent = 'Locked';
        } else {
            statusLabel.textContent = 'Open';
        }
    });

    const activeButton = document.querySelector('.level-nav-btn.active');
    if (!activeButton || activeButton.disabled) {
        selectLearningLevel(currentLevel);
    }
}

function renderLevelWorkflowStatus() {
    const user = getCurrentUser();
    if (!user.isAuthenticated || user.userRole !== 'student') {
        return;
    }

    const progress = getStudentProgress(user.username);
    if (!progress) {
        return;
    }

    const clearedLevels = Array.isArray(progress.clearedLevels) ? progress.clearedLevels : [];
    document.querySelectorAll('.level-badge-status').forEach((badgeEl) => {
        const level = parseInt(badgeEl.getAttribute('data-level-badge'), 10);
        if (!Number.isInteger(level)) {
            return;
        }

        if (clearedLevels.includes(level)) {
            const badgeInfo = getCourseLevelBadge(level);
            badgeEl.innerHTML = `<i class="fas ${badgeInfo.icon}"></i> Badge earned: ${badgeInfo.title}`;
            badgeEl.classList.add('earned');
        } else {
            badgeEl.innerHTML = `Badge status: Complete Level ${level} quiz to earn your badge.`;
            badgeEl.classList.remove('earned');
        }
    });
}

function renderLearningPathStatus() {
    const statusEl = document.getElementById('pathStudentStatus');
    if (!statusEl) {
        return;
    }

    const user = getCurrentUser();
    if (!user.isAuthenticated || user.userRole !== 'student') {
        statusEl.textContent = 'Login as student to view live rank and next badge target.';
        return;
    }

    const progress = getStudentProgress(user.username);
    if (!progress) {
        statusEl.textContent = 'Start a module to generate your live learning progress.';
        return;
    }

    const badge = getLevelBadgeInfo(progress.level);
    const unlockedLevel = Math.min(progress.unlockedLevel || 1, maxCourseLevel);
    const earnedCount = Array.isArray(progress.earnedBadges) ? progress.earnedBadges.length : 0;
    statusEl.innerHTML = `<i class="fas ${badge.icon}"></i> Rank: <strong>Level ${progress.level}</strong> | XP: ${progress.xp}/${progress.xpToNextLevel} | Course Unlock: <strong>Level ${unlockedLevel}</strong> | Badges: <strong>${earnedCount}</strong>`;
}

function renderModuleUnlockState() {
    const user = getCurrentUser();
    if (!user.isAuthenticated || user.userRole !== 'student') {
        return;
    }

    const progress = getStudentProgress(user.username);
    if (!progress) {
        return;
    }

    const unlockedLevel = progress.unlockedLevel || 1;
    document.querySelectorAll('.module-complete-btn').forEach((button) => {
        const inlineHandler = button.getAttribute('onclick') || '';
        const inlineModuleMatch = inlineHandler.match(/markModuleComplete\('([^']+)'/);
        const dataModule = button.getAttribute('data-module-name');
        const moduleName = inlineModuleMatch ? inlineModuleMatch[1] : dataModule;
        if (!moduleName) {
            return;
        }

        const moduleLevel = moduleToLevelMap[moduleName] || 1;
        if (progress.completedModules.includes(moduleName)) {
            button.disabled = true;
            button.classList.add('completed');
            button.innerHTML = '<i class="fas fa-check-circle"></i> Completed!';
            return;
        }

        if (moduleLevel > unlockedLevel) {
            button.disabled = true;
            button.classList.remove('completed');
            button.classList.add('locked');
            button.innerHTML = `<i class="fas fa-lock"></i> Locked (Level ${moduleLevel})`;
        } else {
            button.disabled = false;
            button.classList.remove('locked');
            if (button.innerHTML.includes('Locked')) {
                const defaultLabel = button.getAttribute('data-default-label') || 'Mark as Complete';
                button.innerHTML = `<i class="fas fa-check-circle"></i> ${defaultLabel}`;
            }
        }
    });
}

function getMaxQuizLevel() {
    return Object.keys(levelQuizBanks).reduce((maxLevel, key) => {
        const parsed = parseInt(key, 10);
        return Number.isNaN(parsed) ? maxLevel : Math.max(maxLevel, parsed);
    }, 1);
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notification if any
    const existingNotif = document.querySelector('.notification');
    if (existingNotif) {
        existingNotif.remove();
    }
    
    // Create notification element
    const notif = document.createElement('div');
    notif.className = `notification notification-${type}`;
    notif.innerHTML = `
        <div class="notification-content">
            ${message}
        </div>
        <button class="notification-close" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    document.body.appendChild(notif);
    
    // Auto-remove after 4 seconds
    setTimeout(() => {
        if (notif.parentElement) {
            notif.remove();
        }
    }, 4000);
}

// ========================================
// Quiz Functionality
// ========================================

// Quiz Questions Database
const levelQuizBanks = {
    1: [
        {
            question: 'During an earthquake, what should you do first?',
            options: ['Run outside immediately', 'Drop, Cover, and Hold On', 'Stand in a doorway', 'Call emergency services'],
            correct: 1
        },
        {
            question: 'How many days worth of supplies should an emergency kit contain?',
            options: ['1 day', '3 days', '7 days', '14 days'],
            correct: 1
        },
        {
            question: 'What is the universal emergency number in most countries?',
            options: ['100', '101', '108', '112'],
            correct: 3
        },
        {
            question: 'Which action belongs in a preparedness plan?',
            options: ['Ignore warning systems', 'Practice evacuation drills', 'Wait for others to act', 'Keep no emergency contacts'],
            correct: 1
        },
        {
            question: 'When flood water rises, the safest action is to:',
            options: ['Walk through moving water', 'Move to higher ground', 'Drive fast through water', 'Stay in basement'],
            correct: 1
        }
    ],
    2: [
        {
            question: 'During a fire, why should you stay low to the ground?',
            options: ['To find exits easier', 'To avoid security cameras', 'Because smoke rises', 'To crawl faster'],
            correct: 2
        },
        {
            question: 'Which one is a DONT in emergencies?',
            options: ['Help vulnerable people', 'Spread unverified rumors', 'Follow evacuation signs', 'Carry emergency kit'],
            correct: 1
        },
        {
            question: 'What should you do before leaving a building during evacuation?',
            options: ['Lock every room', 'Close doors behind you', 'Take all heavy items', 'Use elevator'],
            correct: 1
        },
        {
            question: 'How should evacuation commands be communicated?',
            options: ['Long and complex', 'Short and repeatable', 'Only by text messages', 'Whispered individually'],
            correct: 1
        },
        {
            question: 'Who should be prioritized during evacuation assistance?',
            options: ['People near exits only', 'Vulnerable individuals first', 'Only staff members', 'No one specifically'],
            correct: 1
        }
    ],
    3: [
        {
            question: 'What is the first step in treating severe bleeding?',
            options: ['Apply ice', 'Apply direct pressure', 'Elevate the limb', 'Call for help'],
            correct: 1
        },
        {
            question: 'What does CPR stand for?',
            options: ['Cardiac Pressure Rescue', 'Cardiopulmonary Resuscitation', 'Central Pulse Recovery', 'Critical Patient Response'],
            correct: 1
        },
        {
            question: 'In suspected fracture cases, you should:',
            options: ['Realign bone immediately', 'Immobilize the injured area', 'Make the person walk', 'Massage the injury'],
            correct: 1
        },
        {
            question: 'If a person is in shock, what should you avoid?',
            options: ['Keeping them warm', 'Monitoring breathing', 'Giving food or water', 'Calling emergency help'],
            correct: 2
        },
        {
            question: 'Choking response starts by asking:',
            options: ['Can you run?', 'Are you choking?', 'Did you eat?', 'Should I leave?'],
            correct: 1
        }
    ],
    4: [
        {
            question: 'During crisis communication, the best first message is:',
            options: ['Long technical details', 'Clear status and immediate action', 'Rumor response first', 'No update until complete data'],
            correct: 1
        },
        {
            question: 'What improves command briefing quality most?',
            options: ['Using jargon', 'Skipping confirmation', 'Structured SITREP format', 'Multiple conflicting channels'],
            correct: 2
        },
        {
            question: 'In an incident update cycle, you should prioritize:',
            options: ['Speed only', 'Accuracy and clarity', 'Opinion-based data', 'Unofficial reports'],
            correct: 1
        },
        {
            question: 'Who should receive escalation notices first?',
            options: ['Public social groups', 'Relevant command chain', 'Vendors', 'Non-incident staff'],
            correct: 1
        },
        {
            question: 'Rumor control is most effective when you:',
            options: ['Ignore it', 'Publish verified facts quickly', 'Delay all responses', 'Use anonymous updates'],
            correct: 1
        }
    ],
    5: [
        {
            question: 'Incident command decisions should be based on:',
            options: ['Loudest opinion', 'Verified field intelligence', 'Historical guesses', 'Single source only'],
            correct: 1
        },
        {
            question: 'Resource allocation should prioritize:',
            options: ['Low-impact zones', 'Life safety and critical operations', 'Convenience', 'Random deployment'],
            correct: 1
        },
        {
            question: 'A good command structure has:',
            options: ['Unclear ownership', 'Defined roles and backups', 'No reporting path', 'No handoff plan'],
            correct: 1
        },
        {
            question: 'When objectives conflict, commanders should:',
            options: ['Stop communication', 'Use risk-based prioritization', 'Escalate panic', 'Ignore constraints'],
            correct: 1
        },
        {
            question: 'Operational tempo should be adjusted using:',
            options: ['Fixed timing only', 'Live situational feedback', 'External rumors', 'Personal preference'],
            correct: 1
        }
    ],
    6: [
        {
            question: 'A multi-hazard plan should include:',
            options: ['Single hazard assumptions', 'Cross-hazard dependencies', 'No recovery phase', 'No community role'],
            correct: 1
        },
        {
            question: 'During compound events, first priority is:',
            options: ['Public image', 'Life safety and continuity', 'Property branding', 'Minimal reporting'],
            correct: 1
        },
        {
            question: 'Mutual aid agreements are used to:',
            options: ['Delay response', 'Share resources and capabilities', 'Avoid coordination', 'Reduce communication'],
            correct: 1
        },
        {
            question: 'Recovery planning should begin:',
            options: ['After all events', 'During response operations', 'Only post-incident', 'Never during command'],
            correct: 1
        },
        {
            question: 'Community resilience is strongest with:',
            options: ['Centralized silence', 'Inclusive stakeholder coordination', 'Isolated response teams', 'No drills'],
            correct: 1
        }
    ]
};

let currentQuestion = 0;
let userAnswers = [];
let quizScore = 0;
let selectedQuizLevel = 1;
let activeQuizQuestions = [];

function getStudentUnlockedLevel() {
    const user = getCurrentUser();
    if (!user.isAuthenticated || user.userRole !== 'student') {
        return 1;
    }
    const progress = getStudentProgress(user.username);
    return progress ? Math.min(progress.unlockedLevel || 1, getMaxQuizLevel()) : 1;
}

function hasCompletedLevelModules(progress, levelNumber) {
    const track = courseLevelTracks[levelNumber];
    if (!track || !progress) {
        return false;
    }
    return track.modules.every((moduleName) => progress.completedModules.includes(moduleName));
}

function selectQuizLevel(levelNumber) {
    const maxQuizLevel = getMaxQuizLevel();
    selectedQuizLevel = Math.max(1, Math.min(maxQuizLevel, parseInt(levelNumber, 10) || 1));
    const selectedLabel = document.getElementById('selectedLevelSummary');
    if (selectedLabel) {
        selectedLabel.textContent = `Selected: Level ${selectedQuizLevel} Challenge`;
    }

    document.querySelectorAll('.level-quiz-btn').forEach((btn) => {
        const level = parseInt(btn.getAttribute('data-level'), 10);
        btn.classList.toggle('active', level === selectedQuizLevel);
    });
}

function renderQuizLevelSelector() {
    const grid = document.getElementById('levelChallengeGrid');
    if (!grid) {
        return;
    }

    const unlocked = getStudentUnlockedLevel();
    const user = getCurrentUser();
    const progress = user.isAuthenticated && user.userRole === 'student' ? getStudentProgress(user.username) : null;
    grid.querySelectorAll('.level-quiz-btn').forEach((btn) => {
        const level = parseInt(btn.getAttribute('data-level'), 10);
        const isLockedByLevel = level > unlocked;
        const missingModules = progress ? !hasCompletedLevelModules(progress, level) : false;
        const isDisabled = isLockedByLevel || missingModules;
        btn.disabled = isDisabled;
        btn.classList.toggle('locked', isDisabled);

        if (isLockedByLevel) {
            btn.innerHTML = `<i class="fas fa-lock"></i> Level ${level} Locked`;
        } else if (missingModules) {
            btn.innerHTML = `<i class="fas fa-list-check"></i> Finish Level ${level} Modules`;
        } else {
            btn.innerHTML = `<i class="fas fa-play-circle"></i> Level ${level} Quiz`;
        }
    });

    const urlLevel = parseInt(new URLSearchParams(window.location.search).get('level'), 10);
    const preferredLevel = Number.isInteger(urlLevel) ? Math.max(1, Math.min(getMaxQuizLevel(), urlLevel)) : unlocked;
    const startingLevel = preferredLevel <= unlocked ? preferredLevel : unlocked;
    selectQuizLevel(startingLevel);
}

function startQuiz(levelOverride) {
    const levelToStart = levelOverride || selectedQuizLevel;
    const unlocked = getStudentUnlockedLevel();
    if (levelToStart > unlocked) {
        showNotification(`Level ${levelToStart} is locked. Pass Level ${unlocked} first.`, 'warning');
        return;
    }

    const user = getCurrentUser();
    if (user.isAuthenticated && user.userRole === 'student') {
        const progress = getStudentProgress(user.username);
        if (!hasCompletedLevelModules(progress, levelToStart)) {
            showNotification(`Complete all Level ${levelToStart} modules before taking this quiz.`, 'warning');
            return;
        }
    }

    activeQuizQuestions = levelQuizBanks[levelToStart] || levelQuizBanks[1];
    selectedQuizLevel = levelToStart;
    currentQuestion = 0;
    userAnswers = [];
    quizScore = 0;
    
    document.getElementById('quizInstructions').style.display = 'none';
    document.getElementById('quizContainer').style.display = 'block';
    
    displayQuestion();
}

function displayQuestion() {
    const question = activeQuizQuestions[currentQuestion];
    const questionText = document.getElementById('questionText');
    const optionsContainer = document.getElementById('optionsContainer');
    const questionCounter = document.getElementById('questionCounter');
    const progressFill = document.getElementById('progressFill');
    const prevBtn = document.getElementById('prevBtn');
    
    // Update question text
    questionText.textContent = question.question;
    
    // Update question counter
    questionCounter.textContent = `Level ${selectedQuizLevel} | Question ${currentQuestion + 1} of ${activeQuizQuestions.length}`;
    
    // Update progress bar
    const progress = ((currentQuestion + 1) / activeQuizQuestions.length) * 100;
    progressFill.style.width = progress + '%';
    
    // Display options
    optionsContainer.innerHTML = '';
    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        optionDiv.textContent = option;
        
        // Pre-select if user has answered this question before
        if (userAnswers[currentQuestion] === index) {
            optionDiv.classList.add('selected');
        }
        
        optionDiv.addEventListener('click', () => {
            // Remove selected class from all options
            document.querySelectorAll('.option').forEach(opt => {
                opt.classList.remove('selected');
            });
            
            // Add selected class to clicked option
            optionDiv.classList.add('selected');
            
            // Store answer
            userAnswers[currentQuestion] = index;
        });
        
        optionsContainer.appendChild(optionDiv);
    });
    
    // Show/hide previous button
    if (currentQuestion === 0) {
        prevBtn.style.display = 'none';
    } else {
        prevBtn.style.display = 'block';
    }
    
    // Update next button text
    const nextBtn = document.getElementById('nextBtn');
    if (currentQuestion === activeQuizQuestions.length - 1) {
        nextBtn.textContent = 'Submit';
    } else {
        nextBtn.textContent = 'Next';
    }
}

function nextQuestion() {
    // Check if an option is selected
    if (userAnswers[currentQuestion] === undefined) {
        alert('Please select an answer before proceeding.');
        return;
    }
    
    if (currentQuestion < activeQuizQuestions.length - 1) {
        currentQuestion++;
        displayQuestion();
    } else {
        // Quiz completed, show results
        calculateScore();
        showResults();
    }
}

function previousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        displayQuestion();
    }
}

function calculateScore() {
    quizScore = 0;
    for (let i = 0; i < activeQuizQuestions.length; i++) {
        if (userAnswers[i] === activeQuizQuestions[i].correct) {
            quizScore++;
        }
    }
}

function showResults() {
    document.getElementById('quizContainer').style.display = 'none';
    document.getElementById('resultsContainer').style.display = 'block';
    
    const scorePercentage = (quizScore / activeQuizQuestions.length) * 100;
    const scoreText = document.getElementById('scoreText');
    const scorePercentageEl = document.getElementById('scorePercentage');
    const performanceMessage = document.getElementById('performanceMessage');
    const resultsIcon = document.getElementById('resultsIcon');
    
    scorePercentageEl.textContent = Math.round(scorePercentage) + '%';
    scoreText.textContent = `You scored ${quizScore} out of ${activeQuizQuestions.length}`;
    
    // Determine performance level and message
    let message = '';
    let iconClass = '';
    let messageClass = '';
    
    if (scorePercentage >= 90) {
        message = '🎉 Excellent! You have an outstanding understanding of disaster preparedness!';
        iconClass = 'excellent';
        messageClass = 'excellent';
        resultsIcon.innerHTML = '<i class="fas fa-trophy"></i>';
    } else if (scorePercentage >= 70) {
        message = '👏 Good job! You have a solid understanding of disaster preparedness. Keep learning!';
        iconClass = 'good';
        messageClass = 'good';
        resultsIcon.innerHTML = '<i class="fas fa-medal"></i>';
    } else if (scorePercentage >= 50) {
        message = '👍 Fair effort! Review the learning modules to improve your knowledge.';
        iconClass = 'fair';
        messageClass = 'fair';
        resultsIcon.innerHTML = '<i class="fas fa-award"></i>';
    } else {
        message = '📚 Keep learning! Please review the learning modules and try again.';
        iconClass = 'poor';
        messageClass = 'poor';
        resultsIcon.innerHTML = '<i class="fas fa-book-reader"></i>';
    }
    
    performanceMessage.textContent = message;
    performanceMessage.className = 'performance-message ' + messageClass;
    resultsIcon.className = 'results-icon ' + iconClass;

    const levelMeta = document.getElementById('levelResultMeta');
    if (levelMeta) {
        const user = getCurrentUser();
        const isStudent = user.isAuthenticated && user.userRole === 'student';
        if (!isStudent) {
            levelMeta.textContent = `Level ${selectedQuizLevel} quiz completed.`;
        } else {
            const passed = scorePercentage >= 70;
            const result = registerLevelQuizResult(user.username, selectedQuizLevel, scorePercentage, passed);
            if (result && passed) {
                const unlockedText = Math.min(result.unlockedLevel || selectedQuizLevel, getMaxQuizLevel());
                const badgeTitle = result.badge ? result.badge.title : 'Badge earned';
                levelMeta.textContent = `Passed Level ${selectedQuizLevel}. ${badgeTitle} unlocked. Next available level: ${unlockedText}.`;
                renderLevelWorkflowStatus();
                renderLearningLevelSidebar();
            } else if (passed) {
                levelMeta.textContent = `Passed Level ${selectedQuizLevel}. Continue your next level challenge.`;
            } else {
                levelMeta.textContent = `Score 70% or above to unlock the next level and badge.`;
            }
        }
    }
}

function restartQuiz() {
    document.getElementById('resultsContainer').style.display = 'none';
    document.getElementById('quizInstructions').style.display = 'block';
    
    currentQuestion = 0;
    userAnswers = [];
    quizScore = 0;
    renderQuizLevelSelector();
}

// ========================================
// Contact Form Validation and Submission
// ========================================

function handleContactSubmit(event) {
    event.preventDefault();
    
    // Reset all error messages
    const errorMessages = document.querySelectorAll('.error-message');
    errorMessages.forEach(msg => msg.style.display = 'none');
    
    let isValid = true;
    
    // Get form values
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const role = document.getElementById('role').value;
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();
    
    // Validate name (at least 2 characters)
    if (name.length < 2) {
        showError('nameError', 'Please enter a valid name (at least 2 characters)');
        isValid = false;
    }
    
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showError('emailError', 'Please enter a valid email address');
        isValid = false;
    }
    
    // Validate phone (optional, but if provided should be valid)
    if (phone && phone.length > 0) {
        const phoneRegex = /^[0-9+\-\s()]{10,}$/;
        if (!phoneRegex.test(phone)) {
            showError('phoneError', 'Please enter a valid phone number');
            isValid = false;
        }
    }
    
    // Validate role
    if (!role) {
        showError('roleError', 'Please select your role');
        isValid = false;
    }
    
    // Validate subject (at least 5 characters)
    if (subject.length < 5) {
        showError('subjectError', 'Subject must be at least 5 characters long');
        isValid = false;
    }
    
    // Validate message (at least 10 characters)
    if (message.length < 10) {
        showError('messageError', 'Message must be at least 10 characters long');
        isValid = false;
    }
    
    // If all validations pass
    if (isValid) {
        // Hide form and show success message
        document.getElementById('contactForm').style.display = 'none';
        document.getElementById('successMessage').style.display = 'flex';
        
        // Scroll to success message
        document.getElementById('successMessage').scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });
        
        // Reset form after showing success message
        setTimeout(() => {
            document.getElementById('contactForm').reset();
        }, 1000);
    }
}

function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    errorElement.textContent = message;
    errorElement.style.display = 'block';
    
    // Scroll to first error
    errorElement.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
    });
}

// ========================================
// Smooth Scroll for Anchor Links
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href.length > 1) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ========================================
// Scroll to Top Button (Optional Enhancement)
// ========================================

// Show button when user scrolls down
let scrollTopBtn;
window.addEventListener('scroll', () => {
    if (!scrollTopBtn) {
        scrollTopBtn = document.createElement('button');
        scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
        scrollTopBtn.className = 'scroll-top-btn';
        scrollTopBtn.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 50px;
            height: 50px;
            border-radius: 50%;
            background: linear-gradient(135deg, #2563eb, #60a5fa);
            color: white;
            border: none;
            cursor: pointer;
            opacity: 0;
            transition: all 0.3s ease;
            z-index: 1000;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            font-size: 1.2rem;
        `;
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
        document.body.appendChild(scrollTopBtn);
    }
    
    if (window.scrollY > 300) {
        scrollTopBtn.style.opacity = '1';
        scrollTopBtn.style.pointerEvents = 'auto';
    } else {
        scrollTopBtn.style.opacity = '0';
        scrollTopBtn.style.pointerEvents = 'none';
    }
});

// ========================================
// Intersection Observer for Animations
// ========================================

// Add fade-in animation to elements as they come into view
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeIn 0.8s ease forwards';
        }
    });
}, observerOptions);

// Observe elements with animation classes
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll(
        '.stat-card, .why-card, .link-card, .disaster-card, .feature-item, .importance-card'
    );
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });

    renderLearningPathStatus();
    renderModuleUnlockState();
    renderLearningLevelSidebar();
    renderLevelWorkflowStatus();
    bindVideoLessonExperience();
    renderQuizLevelSelector();
});

// ========================================
// Print Functionality (Optional)
// ========================================

function printPage() {
    window.print();
}

// ========================================
// Local Storage for User Progress (Optional Enhancement)
// ========================================

// Save quiz progress
function saveQuizProgress() {
    const progress = {
        currentQuestion,
        userAnswers,
        timestamp: new Date().getTime()
    };
    localStorage.setItem('quizProgress', JSON.stringify(progress));
}

// Load quiz progress
function loadQuizProgress() {
    const saved = localStorage.getItem('quizProgress');
    if (saved) {
        const progress = JSON.parse(saved);
        // Check if progress is less than 1 hour old
        const hourInMs = 60 * 60 * 1000;
        if (new Date().getTime() - progress.timestamp < hourInMs) {
            return progress;
        }
    }
    return null;
}

// Clear quiz progress
function clearQuizProgress() {
    localStorage.removeItem('quizProgress');
}

// ========================================
// Accessibility Enhancements
// ========================================

// Keyboard navigation for modals
document.addEventListener('keydown', (e) => {
    const openModals = document.querySelectorAll('.modal[style*="display: block"]');
    if (openModals.length > 0 && e.key === 'Tab') {
        // Trap focus within modal
        const focusableElements = openModals[0].querySelectorAll(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        
        if (e.shiftKey && document.activeElement === firstElement) {
            lastElement.focus();
            e.preventDefault();
        } else if (!e.shiftKey && document.activeElement === lastElement) {
            firstElement.focus();
            e.preventDefault();
        }
    }
});

// Skip to main content link (for screen readers)
const skipLink = document.createElement('a');
skipLink.href = '#main-content';
skipLink.className = 'skip-link';
skipLink.textContent = 'Skip to main content';
skipLink.style.cssText = `
    position: absolute;
    top: -40px;
    left: 0;
    background: #2563eb;
    color: white;
    padding: 8px;
    text-decoration: none;
    z-index: 100;
`;
skipLink.addEventListener('focus', () => {
    skipLink.style.top = '0';
});
skipLink.addEventListener('blur', () => {
    skipLink.style.top = '-40px';
});
document.body.insertBefore(skipLink, document.body.firstChild);

// ========================================
// Console Welcome Message
// ========================================

console.log('%c🛡️ DPRES - Disaster Preparedness Education System', 'font-size: 16px; font-weight: bold; color: #2563eb;');
console.log('%cStay Safe, Stay Prepared!', 'font-size: 14px; color: #059669;');
console.log('%cFor support, visit our Contact page.', 'font-size: 12px; color: #6b7280;');

// ========================================
// Performance Monitoring (Optional)
// ========================================

// Log page load time
window.addEventListener('load', () => {
    const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
    console.log(`Page loaded in ${loadTime}ms`);
});

// ========================================
// Service Worker Registration (Optional - for PWA)
// ========================================

// Uncomment to enable service worker for offline functionality
/*
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => console.log('SW registered:', registration))
            .catch(error => console.log('SW registration failed:', error));
    });
}
*/
