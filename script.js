/**
 * Neon Quiz Pro - Enhanced Core Logic v2.0
 */

// ─────────────────────────────────────────────
//  QUESTION BANK (difficulty-aware)
// ─────────────────────────────────────────────
const questions = {
    general: {
        easy: [
            { q: "Which planet is known as the Red Planet?", options: ["Venus", "Mars", "Jupiter", "Saturn"], correct: 1 },
            { q: "What is the capital of France?", options: ["London", "Berlin", "Paris", "Madrid"], correct: 2 },
            { q: "Who painted the Mona Lisa?", options: ["Picasso", "Da Vinci", "Van Gogh", "Michelangelo"], correct: 1 },
            { q: "What is the largest ocean on Earth?", options: ["Atlantic", "Indian", "Arctic", "Pacific"], correct: 3 },
            { q: "Which element has the chemical symbol 'O'?", options: ["Gold", "Silver", "Oxygen", "Iron"], correct: 2 },
        ],
        medium: [
            { q: "Which country has the largest population?", options: ["USA", "India", "China", "Russia"], correct: 1 },
            { q: "What year did World War II end?", options: ["1943", "1944", "1945", "1946"], correct: 2 },
            { q: "Who wrote 'Romeo and Juliet'?", options: ["Charles Dickens", "Shakespeare", "Mark Twain", "Homer"], correct: 1 },
            { q: "What is the smallest continent?", options: ["Europe", "Antarctica", "Australia", "South America"], correct: 2 },
            { q: "Which language is most spoken worldwide?", options: ["English", "Spanish", "Mandarin Chinese", "Hindi"], correct: 2 },
        ],
        hard: [
            { q: "What is the currency of Norway?", options: ["Krone", "Euro", "Kroon", "Franc"], correct: 0 },
            { q: "In which year was the Eiffel Tower built?", options: ["1879", "1887", "1889", "1895"], correct: 2 },
            { q: "What is the capital of Kazakhstan?", options: ["Almaty", "Nur-Sultan", "Bishkek", "Tashkent"], correct: 1 },
            { q: "Who was the first female Nobel Prize laureate?", options: ["Mother Teresa", "Marie Curie", "Dorothy Hodgkin", "Aung San Suu Kyi"], correct: 1 },
            { q: "What is the official language of Brazil?", options: ["Spanish", "English", "Portuguese", "French"], correct: 2 },
        ]
    },
    tech: {
        easy: [
            { q: "What does 'HTTP' stand for?", options: ["HyperText Transfer Protocol", "High Transfer Tech Protocol", "Hyper Transfer Text Page", "Hyperlink Text Test"], correct: 0 },
            { q: "Who founded Microsoft?", options: ["Steve Jobs", "Elon Musk", "Bill Gates", "Jeff Bezos"], correct: 2 },
            { q: "Which language is used for web styling?", options: ["Python", "HTML", "CSS", "SQL"], correct: 2 },
            { q: "What is the brains of a computer?", options: ["RAM", "SSD", "CPU", "GPU"], correct: 2 },
            { q: "What year was the first iPhone released?", options: ["2005", "2007", "2008", "2010"], correct: 1 },
        ],
        medium: [
            { q: "What does 'RAM' stand for?", options: ["Random Access Memory", "Read Access Module", "Run Application Mode", "Remote Array Machine"], correct: 0 },
            { q: "Which company created the Java programming language?", options: ["Microsoft", "Apple", "Sun Microsystems", "IBM"], correct: 2 },
            { q: "What does 'URL' stand for?", options: ["Universal Resource Locator", "Uniform Resource Locator", "Unique Record Link", "Universal Register Link"], correct: 1 },
            { q: "Which protocol is used to send emails?", options: ["HTTP", "FTP", "SMTP", "TCP"], correct: 2 },
            { q: "What is the shortcut to 'Undo' on Windows?", options: ["Ctrl+Z", "Ctrl+Y", "Ctrl+U", "Ctrl+X"], correct: 0 },
        ],
        hard: [
            { q: "What does 'SQL' stand for?", options: ["Structured Query Language", "Simple Query Logic", "System Query List", "Standard Query Layer"], correct: 0 },
            { q: "Which sorting algorithm has average O(n log n) complexity?", options: ["Bubble Sort", "Insertion Sort", "Merge Sort", "Selection Sort"], correct: 2 },
            { q: "What is 'Big O Notation' used for?", options: ["Database queries", "UI Design", "Algorithm complexity", "Network speed"], correct: 2 },
            { q: "Who invented the World Wide Web?", options: ["Bill Gates", "Tim Berners-Lee", "Vint Cerf", "Linus Torvalds"], correct: 1 },
            { q: "What does TCP/IP stand for?", options: ["Transfer Control Protocol/Internet Protocol", "Transmission Control Protocol/Internet Protocol", "Terminal Connection Protocol/IP", "Text Control Program/IP"], correct: 1 },
        ]
    },
    science: {
        easy: [
            { q: "What is the boiling point of water?", options: ["90°C", "100°C", "120°C", "80°C"], correct: 1 },
            { q: "Which gas do plants absorb?", options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"], correct: 2 },
            { q: "What is the hardest natural substance?", options: ["Gold", "Iron", "Diamond", "Quartz"], correct: 2 },
            { q: "How many bones are in the adult human body?", options: ["186", "206", "226", "256"], correct: 1 },
            { q: "What is the closest star to Earth?", options: ["Sirius", "Proxima Centauri", "The Sun", "Betelgeuse"], correct: 2 },
        ],
        medium: [
            { q: "What is the atomic number of Carbon?", options: ["4", "6", "8", "12"], correct: 1 },
            { q: "What is the speed of light?", options: ["300,000 km/s", "150,000 km/s", "450,000 km/s", "200,000 km/s"], correct: 0 },
            { q: "Which organ produces insulin?", options: ["Liver", "Kidney", "Pancreas", "Heart"], correct: 2 },
            { q: "What type of bond shares electrons?", options: ["Ionic", "Covalent", "Metallic", "Hydrogen"], correct: 1 },
            { q: "What is the powerhouse of the cell?", options: ["Nucleus", "Ribosome", "Mitochondria", "Golgi body"], correct: 2 },
        ],
        hard: [
            { q: "What is the half-life of Carbon-14?", options: ["2,730 years", "5,730 years", "10,000 years", "1,200 years"], correct: 1 },
            { q: "Which particle has no charge?", options: ["Proton", "Electron", "Neutron", "Positron"], correct: 2 },
            { q: "What law states F = ma?", options: ["Hooke's Law", "Newton's First Law", "Newton's Second Law", "Ohm's Law"], correct: 2 },
            { q: "What is the chemical formula of Sulfuric Acid?", options: ["HCl", "H2SO4", "H2O2", "NaOH"], correct: 1 },
            { q: "In which field is the Heisenberg Uncertainty Principle used?", options: ["Chemistry", "Biology", "Quantum Mechanics", "Relativity"], correct: 2 },
        ]
    },
    sports: {
        easy: [
            { q: "How many players are in a soccer team?", options: ["9", "10", "11", "12"], correct: 2 },
            { q: "Which country won the 2022 FIFA World Cup?", options: ["Brazil", "France", "Argentina", "Germany"], correct: 2 },
            { q: "In which sport would you use a 'shuttlecock'?", options: ["Tennis", "Badminton", "Squash", "Golf"], correct: 1 },
            { q: "How long is a marathon?", options: ["21km", "32km", "42.195km", "50km"], correct: 2 },
            { q: "Which city hosted the 2020 Olympics?", options: ["London", "Rio", "Tokyo", "Paris"], correct: 2 },
        ],
        medium: [
            { q: "How many rings are on the Olympic flag?", options: ["4", "5", "6", "7"], correct: 1 },
            { q: "What sport is known as 'the sweet science'?", options: ["Wrestling", "Judo", "Boxing", "Fencing"], correct: 2 },
            { q: "How many points is a touchdown worth in American Football?", options: ["3", "5", "6", "7"], correct: 2 },
            { q: "Which player has won the most Grand Slam titles in tennis (men's)?", options: ["Federer", "Nadal", "Djokovic", "Murray"], correct: 2 },
            { q: "How many periods are in an ice hockey game?", options: ["2", "3", "4", "5"], correct: 1 },
        ],
        hard: [
            { q: "In cricket, how many balls are in an over?", options: ["4", "5", "6", "8"], correct: 2 },
            { q: "Which country has won the most Olympic gold medals overall?", options: ["China", "Russia", "Great Britain", "USA"], correct: 3 },
            { q: "What is the diameter of a basketball hoop in inches?", options: ["15", "18", "20", "22"], correct: 1 },
            { q: "In gymnastics, what is the maximum score possible?", options: ["9.0", "9.5", "10.0", "10.5"], correct: 2 },
            { q: "How many players are on a volleyball team on the court?", options: ["4", "5", "6", "7"], correct: 2 },
        ]
    }
};

// History category
questions.history = {
    easy: [
        { q: "Who was the first President of the United States?", options: ["Abraham Lincoln", "George Washington", "Thomas Jefferson", "John Adams"], correct: 1 },
        { q: "In which year did World War I begin?", options: ["1910", "1912", "1914", "1916"], correct: 2 },
        { q: "Which empire was ruled by Julius Caesar?", options: ["Greek", "Roman", "Ottoman", "Persian"], correct: 1 },
        { q: "Where were the first modern Olympics held?", options: ["Paris", "London", "Athens", "Rome"], correct: 2 },
        { q: "Who invented the telephone?", options: ["Thomas Edison", "Nikola Tesla", "Alexander Graham Bell", "Guglielmo Marconi"], correct: 2 },
    ],
    medium: [
        { q: "The French Revolution began in which year?", options: ["1769", "1779", "1789", "1799"], correct: 2 },
        { q: "Who was the Egyptian queen who allied with Julius Caesar?", options: ["Nefertiti", "Cleopatra", "Hatshepsut", "Isis"], correct: 1 },
        { q: "What walls fell in 1989?", options: ["Vienna", "Rome", "Berlin", "Warsaw"], correct: 2 },
        { q: "Which war was fought between the North and South in the USA?", options: ["War of Independence", "Civil War", "Korean War", "Vietnam War"], correct: 1 },
        { q: "Who was the first man to walk on the Moon?", options: ["Buzz Aldrin", "Yuri Gagarin", "Michael Collins", "Neil Armstrong"], correct: 3 },
    ],
    hard: [
        { q: "What year was the Magna Carta signed?", options: ["1199", "1215", "1230", "1265"], correct: 1 },
        { q: "Who was the longest-reigning British monarch before Queen Elizabeth II?", options: ["George III", "Victoria", "Henry VIII", "James I"], correct: 1 },
        { q: "In which year did the Titanic sink?", options: ["1909", "1910", "1912", "1914"], correct: 2 },
        { q: "Which ancient wonder was located in Alexandria?", options: ["Hanging Gardens", "Colossus of Rhodes", "Lighthouse of Alexandria", "Temple of Artemis"], correct: 2 },
        { q: "What was Napoleon's last name?", options: ["Bon", "Bonaparte", "Beauharnais", "Borsolino"], correct: 1 },
    ]
};

// ─────────────────────────────────────────────
//  GLOBAL STATE
// ─────────────────────────────────────────────
let currentCategory = 'general';
let currentDifficulty = 'easy';
let currentQuestionIndex = 0;
let score = 0;
let timeRemaining = 15;
let timerInterval = null;
let activeQuestions = [];
let streak = 0;
let maxStreak = 0;
let bonusPoints = 0;
let totalTimeBonus = 0;
let answeredCorrectly = [];

// ─────────────────────────────────────────────
//  AUDIO ENGINE (Web Audio API)
// ─────────────────────────────────────────────
let audioCtx = null;

function getAudioCtx() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    return audioCtx;
}

function playTone(frequency, type, duration, gainVal = 0.3) {
    try {
        const ctx = getAudioCtx();
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);
        oscillator.type = type;
        oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);
        gainNode.gain.setValueAtTime(gainVal, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
        oscillator.start(ctx.currentTime);
        oscillator.stop(ctx.currentTime + duration);
    } catch (e) { /* silent fail */ }
}

function playSFX(type) {
    switch (type) {
        case 'correct':
            playTone(523, 'sine', 0.15, 0.25);
            setTimeout(() => playTone(659, 'sine', 0.15, 0.25), 120);
            setTimeout(() => playTone(784, 'sine', 0.2, 0.25), 240);
            break;
        case 'wrong':
            playTone(200, 'sawtooth', 0.3, 0.3);
            setTimeout(() => playTone(150, 'sawtooth', 0.3, 0.3), 200);
            break;
        case 'timeout':
            playTone(440, 'square', 0.4, 0.2);
            setTimeout(() => playTone(220, 'square', 0.5, 0.2), 300);
            break;
        case 'start':
            [261, 329, 392, 523].forEach((f, i) => setTimeout(() => playTone(f, 'sine', 0.14, 0.2), i * 100));
            break;
        case 'streak':
            [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => playTone(f, 'triangle', 0.12, 0.25), i * 80));
            break;
        case 'perfect':
            [523, 659, 784, 1047, 1319].forEach((f, i) => setTimeout(() => playTone(f, 'sine', 0.15, 0.3), i * 90));
            break;
    }
}

// ─────────────────────────────────────────────
//  DOM REFS
// ─────────────────────────────────────────────
const hamburger = document.getElementById('hamburger-btn');
const sideMenu = document.getElementById('side-menu');
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const categoryBtns = document.querySelectorAll('.category-btn');
const difficultyChips = document.querySelectorAll('.chip');
const startBtn = document.getElementById('start-quiz-btn');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const nextBtn = document.getElementById('next-btn');
const timerDisplay = document.getElementById('timer');
const questionNumber = document.getElementById('question-number');
const progressBarFill = document.getElementById('progress-bar-fill');
const streakDisplay = document.getElementById('streak-display');

// ─────────────────────────────────────────────
//  NAVIGATION & MENU
// ─────────────────────────────────────────────
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    sideMenu.classList.toggle('active');
});

document.addEventListener('click', (e) => {
    if (!sideMenu.contains(e.target) && !hamburger.contains(e.target) && sideMenu.classList.contains('active')) {
        hamburger.classList.remove('active');
        sideMenu.classList.remove('active');
    }
});

// Nav link routing
document.getElementById('nav-home').addEventListener('click', (e) => { e.preventDefault(); showScreen('start-screen'); closeMenu(); });
document.getElementById('nav-leaderboard').addEventListener('click', (e) => { e.preventDefault(); showLeaderboardScreen(); closeMenu(); });
document.getElementById('nav-settings').addEventListener('click', (e) => { e.preventDefault(); showSettingsScreen(); closeMenu(); });
document.getElementById('nav-about').addEventListener('click', (e) => { e.preventDefault(); showAboutScreen(); closeMenu(); });

function closeMenu() {
    hamburger.classList.remove('active');
    sideMenu.classList.remove('active');
}

// ─────────────────────────────────────────────
//  CATEGORY & DIFFICULTY SELECTION
// ─────────────────────────────────────────────
categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        categoryBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentCategory = btn.dataset.category;
    });
});

difficultyChips.forEach(chip => {
    chip.addEventListener('click', () => {
        difficultyChips.forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        currentDifficulty = chip.dataset.difficulty;
        // Update timer based on difficulty
        const times = { easy: 15, medium: 12, hard: 8 };
        document.getElementById('time-per-question').textContent = times[currentDifficulty] + 's';
    });
});

// ─────────────────────────────────────────────
//  QUIZ START
// ─────────────────────────────────────────────
startBtn.addEventListener('click', startQuiz);



// ─────────────────────────────────────────────
//  CORE QUIZ LOGIC
// ─────────────────────────────────────────────
function getTimeLimit() {
    return { easy: 15, medium: 12, hard: 8 }[currentDifficulty];
}

function loadQuestion() {
    clearInterval(timerInterval);
    const q = activeQuestions[currentQuestionIndex];

    // Animate question transition
    const quizCard = document.querySelector('#quiz-screen .glass-card');
    quizCard.style.opacity = '0';
    quizCard.style.transform = 'translateY(10px)';
    setTimeout(() => {
        quizCard.style.opacity = '1';
        quizCard.style.transform = 'translateY(0)';
    }, 50);

    questionText.innerText = q.q;
    questionNumber.innerText = `Question ${currentQuestionIndex + 1}/${activeQuestions.length}`;

    // Progress Bar
    const progress = (currentQuestionIndex / activeQuestions.length) * 100;
    progressBarFill.style.width = `${progress}%`;

    // Clear options
    optionsContainer.innerHTML = '';
    nextBtn.disabled = true;

    // Generate option buttons with letter labels
    const labels = ['A', 'B', 'C', 'D'];
    q.options.forEach((opt, index) => {
        const div = document.createElement('div');
        div.className = 'option';
        div.setAttribute('role', 'button');
        div.setAttribute('tabindex', '0');
        div.innerHTML = `<span class="opt-label">${labels[index]}</span><span class="opt-text">${opt}</span>`;
        div.addEventListener('click', () => selectOption(index, div));
        div.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') selectOption(index, div); });
        optionsContainer.appendChild(div);
    });

    startTimer();
}

function startTimer() {
    timeRemaining = getTimeLimit();
    timerDisplay.innerText = `${timeRemaining}s`;
    timerDisplay.style.color = '';
    timerDisplay.classList.remove('urgent');

    const timerBar = document.getElementById('timer-bar-fill');
    if (timerBar) timerBar.style.width = '100%';

    timerInterval = setInterval(() => {
        timeRemaining--;
        timerDisplay.innerText = `${timeRemaining}s`;

        const pct = (timeRemaining / getTimeLimit()) * 100;
        if (timerBar) timerBar.style.width = `${pct}%`;

        if (timeRemaining <= 3) {
            timerDisplay.classList.add('urgent');
            if (timeRemaining > 0) playTone(880, 'square', 0.1, 0.1);
        } else if (timeRemaining <= Math.floor(getTimeLimit() / 3)) {
            timerDisplay.style.color = 'var(--neon-pink)';
        }

        if (timeRemaining <= 0) {
            clearInterval(timerInterval);
            handleTimeout();
        }
    }, 1000);
}

function handleTimeout() {
    const q = activeQuestions[currentQuestionIndex];
    const options = optionsContainer.querySelectorAll('.option');
    options[q.correct].classList.add('correct');
    options.forEach(opt => opt.style.pointerEvents = 'none');
    streak = 0;
    updateStreakDisplay();
    answeredCorrectly.push(false);
    nextBtn.disabled = false;
    playSFX('timeout');
}

function selectOption(index, element) {
    clearInterval(timerInterval);
    const q = activeQuestions[currentQuestionIndex];
    const options = optionsContainer.querySelectorAll('.option');
    options.forEach(opt => opt.style.pointerEvents = 'none');

    if (index === q.correct) {
        element.classList.add('correct');
        score++;
        streak++;
        if (streak > maxStreak) maxStreak = streak;

        // Time bonus
        const timeBonus = Math.round((timeRemaining / getTimeLimit()) * 5);
        totalTimeBonus += timeBonus;

        // Streak bonus
        if (streak >= 3) {
            bonusPoints += streak >= 5 ? 3 : 1;
            playSFX('streak');
            showStreakPopup(streak);
        } else {
            playSFX('correct');
        }

        answeredCorrectly.push(true);
        showTimeBonus(timeBonus);
    } else {
        element.classList.add('wrong');
        options[q.correct].classList.add('correct');
        streak = 0;
        answeredCorrectly.push(false);
        playSFX('wrong');
    }

    updateStreakDisplay();
    nextBtn.disabled = false;
}

function showTimeBonus(bonus) {
    if (bonus <= 0) return;
    const el = document.createElement('div');
    el.className = 'bonus-popup';
    el.textContent = `+${bonus} time bonus`;
    document.querySelector('#quiz-screen').appendChild(el);
    setTimeout(() => el.remove(), 1500);
}

function showStreakPopup(streak) {
    const el = document.createElement('div');
    el.className = 'streak-popup';
    el.innerHTML = streak >= 5 ? `🔥🔥 ${streak}x MEGA STREAK!` : `🔥 ${streak}x STREAK!`;
    document.querySelector('#quiz-screen').appendChild(el);
    setTimeout(() => el.remove(), 1800);
}

function updateStreakDisplay() {
    if (!streakDisplay) return;
    streakDisplay.textContent = streak > 0 ? `🔥 ${streak}` : '';
    streakDisplay.style.opacity = streak > 0 ? '1' : '0';
}

nextBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < activeQuestions.length) {
        loadQuestion();
    } else {
        showResults();
    }
});

// ─────────────────────────────────────────────
//  RESULTS
// ─────────────────────────────────────────────
function showResults() {
    showScreen('result-screen');
    const total = activeQuestions.length;
    const ratio = score / total;
    const finalTotal = score + bonusPoints + totalTimeBonus;

    // Animate score counter
    animateCounter('final-score', 0, score, 800);
    animateCounter('bonus-score', 0, bonusPoints + totalTimeBonus, 900);
    animateCounter('final-total-score', 0, finalTotal, 1100);

    document.getElementById('total-questions').innerText = total;
    document.getElementById('max-streak-display').innerText = maxStreak;
    document.getElementById('result-category').innerText = currentCategory.charAt(0).toUpperCase() + currentCategory.slice(1);
    document.getElementById('result-difficulty').innerText = currentDifficulty.charAt(0).toUpperCase() + currentDifficulty.slice(1);

    const message = document.getElementById('performance-message');
    const badge = document.getElementById('result-badge');

    if (ratio === 1) {
        message.innerText = "Perfect Score! You're a Genius! 🔥";
        badge.textContent = '🏆';
        badge.className = 'result-badge perfect';
        playSFX('perfect');
    } else if (ratio >= 0.8) {
        message.innerText = 'Outstanding Performance! 🌟';
        badge.textContent = '🥇';
        badge.className = 'result-badge gold';
        playSFX('streak');
    } else if (ratio >= 0.6) {
        message.innerText = 'Great Job! Keep it up! 👍';
        badge.textContent = '🥈';
        badge.className = 'result-badge silver';
    } else if (ratio >= 0.4) {
        message.innerText = 'Good effort! Practice more. 💪';
        badge.textContent = '🥉';
        badge.className = 'result-badge bronze';
    } else {
        message.innerText = 'Better luck next time! 😅';
        badge.textContent = '📚';
        badge.className = 'result-badge';
    }

    // Render answer breakdown
    renderAnswerBreakdown();

    // Update leaderboard - bump cache version
    saveToLeaderboard(currentCategory, currentDifficulty, finalTotal, score, total);
    progressBarFill.style.width = '100%';
}

function animateCounter(id, from, to, duration) {
    const el = document.getElementById(id);
    if (!el) return;
    const start = performance.now();
    function update(time) {
        const elapsed = time - start;
        const progress = Math.min(elapsed / duration, 1);
        el.innerText = Math.round(from + (to - from) * easeOut(progress));
        if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
}

function easeOut(t) { return 1 - Math.pow(1 - t, 3); }

function renderAnswerBreakdown() {
    const container = document.getElementById('answer-breakdown');
    if (!container) return;
    container.innerHTML = '';
    activeQuestions.forEach((q, i) => {
        const div = document.createElement('div');
        div.className = `breakdown-item ${answeredCorrectly[i] ? 'correct' : 'wrong'}`;
        div.innerHTML = `<span class="bd-icon">${answeredCorrectly[i] ? '✅' : '❌'}</span><span class="bd-text">${q.q}</span>`;
        container.appendChild(div);
    });
}

// ─────────────────────────────────────────────
//  LEADERBOARD
// ─────────────────────────────────────────────
function saveToLeaderboard(category, difficulty, total, correct, outOf) {
    const entry = {
        category,
        difficulty,
        score: total,
        correct,
        outOf,
        maxStreak,
        date: new Date().toLocaleDateString()
    };
    const lb = getLeaderboard();
    lb.push(entry);
    lb.sort((a, b) => b.score - a.score);
    lb.splice(10); // Keep top 10
    localStorage.setItem('neonquiz_leaderboard', JSON.stringify(lb));
}

function getLeaderboard() {
    try { return JSON.parse(localStorage.getItem('neonquiz_leaderboard')) || []; }
    catch { return []; }
}

function showLeaderboardScreen() {
    showScreen('leaderboard-screen');
    const lb = getLeaderboard();
    const container = document.getElementById('leaderboard-list');
    if (!container) return;

    if (lb.length === 0) {
        container.innerHTML = '<p class="empty-lb">No scores yet. Play a quiz to set a record!</p>';
        return;
    }

    container.innerHTML = lb.map((entry, i) => {
        const medal = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `#${i + 1}`;
        return `
            <div class="lb-entry ${i < 3 ? 'top-' + (i + 1) : ''}">
                <span class="lb-rank">${medal}</span>
                <div class="lb-info">
                    <span class="lb-category">${entry.category} • ${entry.difficulty}</span>
                    <span class="lb-date">${entry.date}</span>
                </div>
                <div class="lb-scores">
                    <span class="lb-score">${entry.score} pts</span>
                    <span class="lb-correct">${entry.correct}/${entry.outOf}</span>
                </div>
            </div>
        `;
    }).join('');
}

// ─────────────────────────────────────────────
//  SETTINGS SCREEN
// ─────────────────────────────────────────────
function showSettingsScreen() {
    showScreen('settings-screen');
    // Restore saved settings
    const saved = getSavedSettings();
    document.getElementById('setting-sound').checked = saved.sound;
    document.getElementById('setting-animations').checked = saved.animations;
}

function getSavedSettings() {
    try { return JSON.parse(localStorage.getItem('neonquiz_settings')) || { sound: true, animations: true }; }
    catch { return { sound: true, animations: true }; }
}

function saveSettings() {
    const s = {
        sound: document.getElementById('setting-sound').checked,
        animations: document.getElementById('setting-animations').checked
    };
    localStorage.setItem('neonquiz_settings', JSON.stringify(s));
    showToast('Settings saved!');
}

// ─────────────────────────────────────────────
//  ABOUT SCREEN
// ─────────────────────────────────────────────
function showAboutScreen() {
    showScreen('about-screen');
}

// ─────────────────────────────────────────────
//  UTILITY
// ─────────────────────────────────────────────
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const target = document.getElementById(screenId);
    if (target) target.classList.add('active');

    // Update active nav link
    document.querySelectorAll('.menu-links a').forEach(a => a.classList.remove('active'));
    if (screenId === 'start-screen') document.getElementById('nav-home')?.classList.add('active');
    if (screenId === 'leaderboard-screen') document.getElementById('nav-leaderboard')?.classList.add('active');
    if (screenId === 'settings-screen') document.getElementById('nav-settings')?.classList.add('active');
    if (screenId === 'about-screen') document.getElementById('nav-about')?.classList.add('active');
}

function showToast(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

// Restart & Home buttons
document.getElementById('restart-btn').addEventListener('click', startQuiz);
document.getElementById('home-btn').addEventListener('click', () => showScreen('start-screen'));

// Clear leaderboard
document.addEventListener('click', (e) => {
    if (e.target.id === 'clear-leaderboard-btn') {
        localStorage.removeItem('neonquiz_leaderboard');
        showLeaderboardScreen();
        showToast('Leaderboard cleared!');
    }
    if (e.target.id === 'save-settings-btn') {
        saveSettings();
    }
    if (e.target.id === 'lb-back-btn' || e.target.id === 'settings-back-btn' || e.target.id === 'about-back-btn' || e.target.id === 'mq-back-btn') {
        showScreen('start-screen');
    }
});

// ─────────────────────────────────────────────
//  MY QUESTIONS  –  Custom Quiz Feature
// ─────────────────────────────────────────────

const CUSTOM_KEY = 'neonquiz_custom_questions';

/** Load saved custom questions from localStorage */
function getCustomQuestions() {
    try { return JSON.parse(localStorage.getItem(CUSTOM_KEY)) || []; }
    catch { return []; }
}

/** Persist custom questions to localStorage */
function saveCustomQuestions(list) {
    localStorage.setItem(CUSTOM_KEY, JSON.stringify(list));
}

/** Render the saved-questions list in the My Questions screen */
function renderCustomQuestionsList() {
    const list = getCustomQuestions();
    const container = document.getElementById('custom-questions-list');
    const countBadge = document.getElementById('custom-q-count');
    const playBtn = document.getElementById('play-custom-btn');

    if (!container) return;
    countBadge.textContent = list.length;
    playBtn.disabled = list.length < 2;

    if (list.length === 0) {
        container.innerHTML = '<p class="cq-empty">No questions yet. Add at least 2 to play!</p>';
        return;
    }

    container.innerHTML = list.map((q, i) => `
        <div class="cq-entry" data-index="${i}">
            <div class="cq-num">${i + 1}</div>
            <div class="cq-body">
                <div class="cq-question" title="${q.q}">${q.q}</div>
                <div class="cq-answer">✓ ${q.options[q.correct]}</div>
            </div>
            <button class="cq-delete" data-index="${i}" title="Delete">🗑</button>
        </div>
    `).join('');

    // Wire delete buttons
    container.querySelectorAll('.cq-delete').forEach(btn => {
        btn.addEventListener('click', () => {
            const idx = parseInt(btn.dataset.index);
            const list = getCustomQuestions();
            list.splice(idx, 1);
            saveCustomQuestions(list);
            renderCustomQuestionsList();
            showToast('Question deleted.');
        });
    });
}

/** Validate + collect form data, then save question */
function handleAddQuestion() {
    const errEl = document.getElementById('add-q-error');
    errEl.style.display = 'none';

    const questionText = document.getElementById('q-text').value.trim();
    const opts = [
        document.getElementById('opt-0').value.trim(),
        document.getElementById('opt-1').value.trim(),
        document.getElementById('opt-2').value.trim(),
        document.getElementById('opt-3').value.trim(),
    ];
    const correctRadio = document.querySelector('input[name="correct-opt"]:checked');

    // Validation
    if (!questionText) {
        showFormError(errEl, 'Please enter a question.');
        document.getElementById('q-text').focus();
        return;
    }
    if (opts.some(o => !o)) {
        showFormError(errEl, 'Please fill in all 4 answer options.');
        return;
    }
    if (!correctRadio) {
        showFormError(errEl, 'Please select the correct answer (click the ✓ button).');
        return;
    }

    const newQ = { q: questionText, options: opts, correct: parseInt(correctRadio.value) };
    const list = getCustomQuestions();
    list.push(newQ);
    saveCustomQuestions(list);

    // Reset form
    document.getElementById('q-text').value = '';
    opts.forEach((_, i) => document.getElementById(`opt-${i}`).value = '');
    if (correctRadio) correctRadio.checked = false;

    renderCustomQuestionsList();
    showToast('Question added! 🎉');
    playSFX('correct');
}

function showFormError(el, msg) {
    el.textContent = msg;
    el.style.display = 'block';
    el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

/** Show the My Questions screen */
function showMyQuestionsScreen() {
    showScreen('my-questions-screen');
    renderCustomQuestionsList();
}

// Nav link
document.getElementById('nav-my-questions').addEventListener('click', (e) => {
    e.preventDefault();
    showMyQuestionsScreen();
    closeMenu();
});

// Add Question button
document.getElementById('add-question-btn').addEventListener('click', handleAddQuestion);

// Allow pressing Enter in text fields to submit (skip textarea)
document.querySelectorAll('.opt-input').forEach(input => {
    input.addEventListener('keydown', e => {
        if (e.key === 'Enter') { e.preventDefault(); handleAddQuestion(); }
    });
});

// "Play Custom Quiz" button inside My Questions screen
document.getElementById('play-custom-btn').addEventListener('click', () => {
    const customList = getCustomQuestions();
    if (customList.length < 2) {
        showToast('Add at least 2 questions first!');
        return;
    }
    // Switch to custom category and start
    currentCategory = 'custom';
    showScreen('start-screen');

    // Visually select the "My Questions" category button
    document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
    document.getElementById('cat-custom').classList.add('active');

    // Start quiz after a brief delay so user sees the screen switch
    setTimeout(startQuiz, 150);
});

// ─────────────────────────────────────────────
//  startQuiz dispatcher (custom + built-in)
// ─────────────────────────────────────────────
function startQuiz() {
    if (currentCategory === 'custom') {
        const customList = getCustomQuestions();
        if (customList.length < 2) {
            showToast('Add at least 2 questions in "My Questions" first!');
            showMyQuestionsScreen();
            return;
        }
        activeQuestions = [...customList].sort(() => Math.random() - 0.5).slice(0, Math.min(5, customList.length));
    } else {
        const pool = questions[currentCategory]?.[currentDifficulty];
        if (!pool) return;
        activeQuestions = [...pool].sort(() => Math.random() - 0.5).slice(0, 5);
    }

    currentQuestionIndex = 0;
    score = 0;
    streak = 0;
    maxStreak = 0;
    bonusPoints = 0;
    totalTimeBonus = 0;
    answeredCorrectly = [];

    playSFX('start');
    showScreen('quiz-screen');
    updateStreakDisplay();
    loadQuestion();
}

// (start-quiz-btn & restart-btn listeners attached above ↑)

// ─────────────────────────────────────────────
//  INIT
// ─────────────────────────────────────────────
document.querySelector('.category-btn[data-category="general"]').classList.add('active');
document.getElementById('time-per-question').textContent = '15s';
renderCustomQuestionsList(); // initialise count badge on load
