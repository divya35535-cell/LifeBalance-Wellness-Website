// ============================================================
// LIFEBALANCE - MAIN JAVASCRIPT
// ============================================================


// ============================================================
// GLOBAL VARIABLES
// ============================================================

let waterCount = 0;
const waterGoal = 8;

let currentStreak = 0;
let bestStreak = 0;


// ============================================================
// MOOD TRACKER
// ============================================================

function selectMood(mood, emoji) {

    const emojiElement =
        document.getElementById("selectedMoodEmoji");

    const textElement =
        document.getElementById("selectedMoodText");

    const messageElement =
        document.getElementById("moodMessage");


    if (!emojiElement || !textElement || !messageElement) {
        console.error("Mood Tracker HTML elements are missing!");
        return;
    }


    // Update selected mood
    emojiElement.textContent = emoji;
    textElement.textContent = mood;


    // Update mood message
    if (mood === "Happy") {

        messageElement.textContent =
            "That's wonderful! Keep spreading positive energy today. 🌟";

    } else if (mood === "Good") {

        messageElement.textContent =
            "Great! Keep taking care of yourself and enjoy your day. 🌿";

    } else if (mood === "Okay") {

        messageElement.textContent =
            "That's okay. Take a short break and do something you enjoy. ☕";

    } else if (mood === "Sad") {

        messageElement.textContent =
            "It's okay to have difficult days. Take some rest and be kind to yourself. 💙";

    } else if (mood === "Stressed") {

        messageElement.textContent =
            "Take a deep breath and step away for a few minutes. You've got this! 🧘";
    }


    // Remove previous selection
    document.querySelectorAll(".mood-btn").forEach(function(button) {
        button.classList.remove("selected");
    });


    // Highlight selected mood
    document.querySelectorAll(".mood-btn").forEach(function(button) {

        const smallText =
            button.querySelector("small");

        if (
            smallText &&
            smallText.textContent.trim() === mood
        ) {
            button.classList.add("selected");
        }

    });


    saveWellnessData();
    updateAchievements();
    updateDashboard();
}


// ============================================================
// WATER TRACKER
// ============================================================

function addWater() {

    if (waterCount < waterGoal) {
        waterCount++;
    }


    const waterNumber =
        document.getElementById("waterCount");

    if (waterNumber) {
        waterNumber.textContent = waterCount;
    }


    // Update glasses
    const glasses =
        document.querySelectorAll("#waterGlasses span");

    glasses.forEach(function(glass, index) {

        if (index < waterCount) {
            glass.classList.add("active");
        } else {
            glass.classList.remove("active");
        }

    });


    // Update progress bar
    const progress =
        (waterCount / waterGoal) * 100;

    const progressBar =
        document.getElementById("waterProgress");

    if (progressBar) {
        progressBar.style.width =
            progress + "%";
    }


    // Update message
    const message =
        document.getElementById("waterMessage");

    if (message) {

        if (waterCount === 0) {

            message.textContent =
                "Start drinking water 💧";

        } else if (waterCount < 4) {

            message.textContent =
                "Keep going! Stay hydrated 💧";

        } else if (waterCount < waterGoal) {

            message.textContent =
                "Great! You're doing well 🌊";

        } else {

            message.textContent =
                "Hydration goal completed! 🎉";
        }
    }


    // Update everything
    updateDashboard();
    updateAchievements();
    saveWellnessData();
}


// ============================================================
// RESET WATER
// ============================================================

function resetWater() {

    waterCount = 0;


    localStorage.setItem(
        "waterCount",
        "0"
    );


    const waterNumber =
        document.getElementById("waterCount");

    if (waterNumber) {
        waterNumber.textContent = "0";
    }


    document
        .querySelectorAll("#waterGlasses span")
        .forEach(function(glass) {

            glass.classList.remove("active");

        });


    const progressBar =
        document.getElementById("waterProgress");

    if (progressBar) {
        progressBar.style.width = "0%";
    }


    const message =
        document.getElementById("waterMessage");

    if (message) {
        message.textContent =
            "Start drinking water 💧";
    }


    updateDashboard();
    updateAchievements();
}


// ============================================================
// DASHBOARD
// ============================================================

function updateDashboard() {

    const sleepInput =
        document.getElementById("smartSleep");

    const movementInput =
        document.getElementById("smartMovement");

    const studyInput =
        document.getElementById("smartStudy");


    const dashboardSleep =
        document.getElementById("dashboardSleep");

    const dashboardWater =
        document.getElementById("dashboardWater");

    const dashboardMovement =
        document.getElementById("dashboardMovement");

    const dashboardStudy =
        document.getElementById("dashboardStudy");


    // Sleep
    if (dashboardSleep) {

        const sleep =
            sleepInput ? sleepInput.value : 0;

        dashboardSleep.textContent =
            sleep + " hrs";
    }


    // Water
    if (dashboardWater) {

        dashboardWater.textContent =
            waterCount + " glasses";
    }


    // Movement
    if (dashboardMovement) {

        const movement =
            movementInput ? movementInput.value : 0;

        dashboardMovement.textContent =
            movement + " min";
    }


    // Study
    if (dashboardStudy) {

        const study =
            studyInput ? studyInput.value : 0;

        dashboardStudy.textContent =
            study + " hrs";
    }
}


// ============================================================
// GOALS
// ============================================================

function updateGoals() {

    const goals =
        document.querySelectorAll(
            '.goal-item input[type="checkbox"]'
        );


    let completed = 0;


    goals.forEach(function(goal) {

        if (goal.checked) {
            completed++;
        }

    });


    const totalGoals =
        goals.length;


    // Percentage
    const percentage =
        totalGoals > 0
            ? Math.round(
                (completed / totalGoals) * 100
            )
            : 0;


    const percentageElement =
        document.getElementById("goalPercentage");

    if (percentageElement) {

        percentageElement.textContent =
            percentage + "%";
    }


    // Progress bar
    const progressElement =
        document.getElementById("goalProgress");

    if (progressElement) {

        progressElement.style.width =
            percentage + "%";
    }


    // Count
    const countElement =
        document.getElementById("goalCount");

    if (countElement) {

        countElement.textContent =
            completed +
            " / " +
            totalGoals +
            " goals completed";
    }


    // Message
    const message =
        document.getElementById("goalMessage");

    if (message) {

        if (completed === 0) {

            message.textContent =
                "Start completing your goals today! 🌱";

        } else if (completed < totalGoals) {

            message.textContent =
                "Great progress! Keep going! 💪";

        } else {

            message.textContent =
                "Amazing! All your goals are completed! 🎉🏆";
        }
    }


    // Update streak
    updateStreak();


    // Update achievements
    updateAchievements();


    // Save
    saveWellnessData();
}


// ============================================================
// STREAK SYSTEM
// ============================================================

function updateStreak() {

    const goals =
        document.querySelectorAll(
            '.goal-item input[type="checkbox"]'
        );


    let completed = 0;


    goals.forEach(function(goal) {

        if (goal.checked) {
            completed++;
        }

    });


    const totalGoals =
        goals.length;


    const streakNumber =
        document.getElementById("streakNumber");

    const streakBest =
        document.getElementById("streakBest");

    const streakCompleted =
        document.getElementById("streakCompleted");

    const streakMessage =
        document.getElementById("streakMessage");


    // Completed goals number
    if (streakCompleted) {

        streakCompleted.textContent =
            completed;
    }


    // All goals completed
    if (
        totalGoals > 0 &&
        completed === totalGoals
    ) {

        const today =
            new Date()
                .toISOString()
                .split("T")[0];


        const lastCompleted =
            localStorage.getItem(
                "lastCompletedDate"
            );


        // First completed day
        if (!lastCompleted) {

            currentStreak = 1;

        } else {

            const lastDate =
                new Date(lastCompleted);

            const todayDate =
                new Date(today);


            const difference =
                Math.floor(
                    (todayDate - lastDate) /
                    (1000 * 60 * 60 * 24)
                );


            if (difference === 1) {

                currentStreak++;

            } else if (difference === 0) {

                currentStreak =
                    Number(
                        localStorage.getItem(
                            "currentStreak"
                        )
                    ) || 1;

            } else {

                currentStreak = 1;
            }
        }


        // Save streak
        localStorage.setItem(
            "lastCompletedDate",
            today
        );

        localStorage.setItem(
            "currentStreak",
            currentStreak
        );


        // Best streak
        if (currentStreak > bestStreak) {

            bestStreak =
                currentStreak;

            localStorage.setItem(
                "bestStreak",
                bestStreak
            );
        }


        if (streakMessage) {

            streakMessage.textContent =
                "🔥 Amazing! You completed all your goals today!";
        }

    } else {

        if (streakMessage) {

            streakMessage.textContent =
                "Complete all your goals to maintain your streak! 🌱";
        }
    }


    // Display streak
    if (streakNumber) {

        streakNumber.textContent =
            currentStreak;
    }


    if (streakBest) {

        streakBest.textContent =
            bestStreak;
    }
}


// ============================================================
// LOAD STREAK DATA
// ============================================================

function loadStreakData() {

    currentStreak =
        Number(
            localStorage.getItem(
                "currentStreak"
            )
        ) || 0;


    bestStreak =
        Number(
            localStorage.getItem(
                "bestStreak"
            )
        ) || 0;


    const streakNumber =
        document.getElementById("streakNumber");

    const streakBest =
        document.getElementById("streakBest");


    if (streakNumber) {

        streakNumber.textContent =
            currentStreak;
    }


    if (streakBest) {

        streakBest.textContent =
            bestStreak;
    }
}


// ============================================================
// SAVE WELLNESS DATA
// ============================================================

function saveWellnessData() {

    // Save water
    localStorage.setItem(
        "waterCount",
        waterCount
    );


    // Save mood
    const mood =
        document.getElementById(
            "selectedMoodText"
        );

    const moodEmoji =
        document.getElementById(
            "selectedMoodEmoji"
        );


    if (mood) {

        localStorage.setItem(
            "selectedMood",
            mood.textContent
        );
    }


    if (moodEmoji) {

        localStorage.setItem(
            "selectedMoodEmoji",
            moodEmoji.textContent
        );
    }


    // Save goals
    const goals =
        document.querySelectorAll(
            '.goal-item input[type="checkbox"]'
        );


    const goalStates = [];


    goals.forEach(function(goal) {

        goalStates.push(
            goal.checked
        );

    });


    localStorage.setItem(
        "goalStates",
        JSON.stringify(goalStates)
    );


    // Save dashboard inputs
    const sleep =
        document.getElementById("smartSleep");

    const movement =
        document.getElementById("smartMovement");

    const study =
        document.getElementById("smartStudy");


    if (sleep) {

        localStorage.setItem(
            "smartSleep",
            sleep.value
        );
    }


    if (movement) {

        localStorage.setItem(
            "smartMovement",
            movement.value
        );
    }


    if (study) {

        localStorage.setItem(
            "smartStudy",
            study.value
        );
    }
}


// ============================================================
// LOAD WELLNESS DATA
// ============================================================

function loadWellnessData() {

    // -----------------------------
    // WATER
    // -----------------------------

    const savedWater =
        Number(
            localStorage.getItem(
                "waterCount"
            )
        ) || 0;


    waterCount =
        Math.min(
            savedWater,
            waterGoal
        );


    const waterNumber =
        document.getElementById(
            "waterCount"
        );


    if (waterNumber) {

        waterNumber.textContent =
            waterCount;
    }


    const glasses =
        document.querySelectorAll(
            "#waterGlasses span"
        );


    glasses.forEach(function(glass, index) {

        if (index < waterCount) {

            glass.classList.add("active");

        } else {

            glass.classList.remove("active");
        }

    });


    const waterProgress =
        document.getElementById(
            "waterProgress"
        );


    if (waterProgress) {

        waterProgress.style.width =
            (waterCount / waterGoal) * 100 +
            "%";
    }


    const waterMessage =
        document.getElementById(
            "waterMessage"
        );


    if (waterMessage) {

        if (waterCount === 0) {

            waterMessage.textContent =
                "Start drinking water 💧";

        } else if (waterCount < 4) {

            waterMessage.textContent =
                "Keep going! Stay hydrated 💧";

        } else if (waterCount < waterGoal) {

            waterMessage.textContent =
                "Great! You're doing well 🌊";

        } else {

            waterMessage.textContent =
                "Hydration goal completed! 🎉";
        }
    }


    // -----------------------------
    // MOOD
    // -----------------------------

    const savedMood =
        localStorage.getItem(
            "selectedMood"
        );

    const savedMoodEmoji =
        localStorage.getItem(
            "selectedMoodEmoji"
        );


    const moodText =
        document.getElementById(
            "selectedMoodText"
        );

    const moodEmoji =
        document.getElementById(
            "selectedMoodEmoji"
        );


    if (
        savedMood &&
        savedMood !== "Select your mood" &&
        moodText
    ) {

        moodText.textContent =
            savedMood;
    }


    if (
        savedMoodEmoji &&
        moodEmoji
    ) {

        moodEmoji.textContent =
            savedMoodEmoji;
    }


    // -----------------------------
    // GOALS
    // -----------------------------

    const savedGoals =
        localStorage.getItem(
            "goalStates"
        );


    if (savedGoals) {

        try {

            const goalStates =
                JSON.parse(savedGoals);


            const goals =
                document.querySelectorAll(
                    '.goal-item input[type="checkbox"]'
                );


            goals.forEach(
                function(goal, index) {

                    if (
                        goalStates[index] !==
                        undefined
                    ) {

                        goal.checked =
                            goalStates[index];
                    }

                }
            );

        } catch (error) {

            console.error(
                "Could not load saved goals:",
                error
            );
        }
    }


    // -----------------------------
    // DASHBOARD INPUTS
    // -----------------------------

    const savedSleep =
        localStorage.getItem(
            "smartSleep"
        );

    const savedMovement =
        localStorage.getItem(
            "smartMovement"
        );

    const savedStudy =
        localStorage.getItem(
            "smartStudy"
        );


    const sleepInput =
        document.getElementById(
            "smartSleep"
        );

    const movementInput =
        document.getElementById(
            "smartMovement"
        );

    const studyInput =
        document.getElementById(
            "smartStudy"
        );


    if (
        sleepInput &&
        savedSleep !== null
    ) {

        sleepInput.value =
            savedSleep;
    }


    if (
        movementInput &&
        savedMovement !== null
    ) {

        movementInput.value =
            savedMovement;
    }


    if (
        studyInput &&
        savedStudy !== null
    ) {

        studyInput.value =
            savedStudy;
    }
}


// ============================================================
// ACHIEVEMENT SYSTEM
// ============================================================


// Unlock badge
function unlockBadge(badgeId) {

    const badge =
        document.getElementById(
            badgeId
        );


    if (!badge) {

        console.error(
            "Badge not found:",
            badgeId
        );

        return;
    }


    // Remove locked style
    badge.classList.remove(
        "locked"
    );


    // Add unlocked style
    badge.classList.add(
        "unlocked"
    );


    // Change status
    const status =
        badge.querySelector(
            ".badge-status"
        );


    if (status) {

        status.textContent =
            "🏆 Unlocked";
    }


    // Remember unlocked badge
    localStorage.setItem(
        "achievement_" + badgeId,
        "unlocked"
    );
}


// ============================================================
// UPDATE ALL ACHIEVEMENTS
// ============================================================

function updateAchievements() {

    // -----------------------------
    // GET GOALS
    // -----------------------------

    const goals =
        document.querySelectorAll(
            '.goal-item input[type="checkbox"]'
        );


    let completedGoals = 0;


    goals.forEach(function(goal) {

        if (goal.checked) {

            completedGoals++;
        }

    });


    const totalGoals =
        goals.length;


    // -----------------------------
    // GET MOOD
    // -----------------------------

    const moodElement =
        document.getElementById(
            "selectedMoodText"
        );


    let moodSelected =
        false;


    if (
        moodElement &&
        moodElement.textContent.trim() !== "" &&
        moodElement.textContent.trim() !==
            "Select your mood"
    ) {

        moodSelected =
            true;
    }


    // ========================================================
    // 1. FIRST STEP
    // Complete at least one goal
    // ========================================================

    if (completedGoals >= 1) {

        unlockBadge(
            "badgeFirst"
        );
    }


    // ========================================================
    // 2. HYDRATION HERO
    // Drink 8 glasses
    // ========================================================

    if (
        waterCount >= waterGoal
    ) {

        unlockBadge(
            "badgeWater"
        );
    }


    // ========================================================
    // 3. GOAL CRUSHER
    // Complete all goals
    // ========================================================

    if (
        totalGoals > 0 &&
        completedGoals === totalGoals
    ) {

        unlockBadge(
            "badgeGoals"
        );
    }


    // ========================================================
    // 4. STREAK STARTER
    // Start a streak
    // ========================================================

    if (
        currentStreak >= 1
    ) {

        unlockBadge(
            "badgeStreak"
        );
    }


    // ========================================================
    // 5. MOOD MASTER
    // Select a mood
    // ========================================================

    if (
        moodSelected
    ) {

        unlockBadge(
            "badgeMood"
        );
    }


    // ========================================================
    // 6. WELLNESS CHAMPION
    // Complete all major activities
    // ========================================================

    if (
        totalGoals > 0 &&
        completedGoals === totalGoals &&
        waterCount >= waterGoal &&
        moodSelected
    ) {

        unlockBadge(
            "badgeChampion"
        );
    }
}


// ============================================================
// LOAD SAVED ACHIEVEMENTS
// ============================================================

function loadAchievements() {

    const badges = [

        "badgeFirst",

        "badgeWater",

        "badgeGoals",

        "badgeStreak",

        "badgeMood",

        "badgeChampion"

    ];


    badges.forEach(function(badgeId) {

        const saved =
            localStorage.getItem(
                "achievement_" + badgeId
            );


        if (
            saved === "unlocked"
        ) {

            unlockBadge(
                badgeId
            );
        }

    });
}


// ============================================================
// PAGE LOAD
// ============================================================

document.addEventListener(
    "DOMContentLoaded",
    function() {

        console.log(
            "LifeBalance JavaScript loaded successfully."
        );


        // Load saved information
        loadStreakData();

        loadWellnessData();

        loadAchievements();


        // Update website
        updateGoals();

        updateStreak();

        updateAchievements();

        updateDashboard();

    }
);
// ================================
// SMART WELLNESS ANALYSIS
// ================================

function generateWellnessInsights() {

    // Get user inputs
    const sleep = Number(document.getElementById("smartSleep").value);
    const movement = Number(document.getElementById("smartMovement").value);
    const study = Number(document.getElementById("smartStudy").value);

    // Get output elements
    const scoreElement = document.getElementById("smartScore");
    const summaryElement = document.getElementById("smartSummary");
    const recommendationList = document.getElementById("recommendationList");

    // Safety check
    if (!scoreElement || !summaryElement || !recommendationList) {
        console.error("Wellness analysis elements not found.");
        return;
    }

    // ================================
    // CALCULATE SCORES
    // ================================

    // Sleep score: ideal around 8 hours
    let sleepScore = 0;

    if (sleep >= 7 && sleep <= 9) {
        sleepScore = 35;
    } else if (sleep >= 6 && sleep < 7) {
        sleepScore = 25;
    } else if (sleep > 9 && sleep <= 10) {
        sleepScore = 25;
    } else if (sleep > 0) {
        sleepScore = 15;
    }

    // Movement score: 30+ minutes is good
    let movementScore = 0;

    if (movement >= 30) {
        movementScore = 30;
    } else if (movement >= 20) {
        movementScore = 22;
    } else if (movement >= 10) {
        movementScore = 15;
    } else {
        movementScore = 5;
    }

    // Study score: balanced study time
    let studyScore = 0;

    if (study >= 3 && study <= 6) {
        studyScore = 35;
    } else if (study > 6 && study <= 8) {
        studyScore = 25;
    } else if (study > 0 && study < 3) {
        studyScore = 20;
    } else if (study > 8) {
        studyScore = 15;
    }

    // Final wellness score
    let totalScore = sleepScore + movementScore + studyScore;

    // Make sure score stays between 0 and 100
    totalScore = Math.max(0, Math.min(100, totalScore));

    // Display score
    scoreElement.textContent = totalScore;

    // ================================
    // SUMMARY
    // ================================

    let summary = "";

    if (totalScore >= 85) {
        summary = "🌟 Excellent! Your wellness balance is great!";
    } else if (totalScore >= 70) {
        summary = "😊 Good job! Your wellness habits are looking healthy.";
    } else if (totalScore >= 50) {
        summary = "🌱 You're doing okay. A few improvements can help.";
    } else {
        summary = "💙 Your wellness needs some attention today.";
    }

    summaryElement.textContent = summary;

    // ================================
    // RECOMMENDATIONS
    // ================================

    let recommendations = [];

    // Sleep recommendation
    if (sleep < 7) {
        recommendations.push(
            "😴 Try to get at least 7–8 hours of sleep tonight."
        );
    } else if (sleep > 9) {
        recommendations.push(
            "😴 You're sleeping quite long. Try maintaining a consistent sleep schedule."
        );
    } else {
        recommendations.push(
            "🌙 Great sleep duration! Keep maintaining your sleep routine."
        );
    }

    // Movement recommendation
    if (movement < 30) {
        recommendations.push(
            "🏃 Try adding at least 30 minutes of movement or exercise today."
        );
    } else {
        recommendations.push(
            "💪 Great movement! Keep staying physically active."
        );
    }

    // Study recommendation
    if (study > 8) {
        recommendations.push(
            "📚 You are studying for a long time. Take regular breaks to avoid burnout."
        );
    } else if (study < 3) {
        recommendations.push(
            "📖 Try increasing your focused study time gradually."
        );
    } else {
        recommendations.push(
            "🎓 Your study duration looks balanced. Keep taking short breaks."
        );
    }

    // General recommendation
    if (totalScore >= 85) {
        recommendations.push(
            "🏆 Keep following your current routine and maintain this healthy balance!"
        );
    } else if (totalScore >= 70) {
        recommendations.push(
            "✨ You're on the right track. Small improvements can make your routine even better."
        );
    } else {
        recommendations.push(
            "🌿 Focus on one habit at a time and improve your routine gradually."
        );
    }

    // ================================
    // SHOW RECOMMENDATIONS
    // ================================

    recommendationList.innerHTML = "";

    recommendations.forEach(function(recommendation) {

        const paragraph = document.createElement("p");

        paragraph.className = "recommendation";

        paragraph.textContent = recommendation;

        recommendationList.appendChild(paragraph);
    });

    // Save analysis
    localStorage.setItem("wellnessScore", totalScore);

    console.log("Wellness analysis completed:", totalScore);
}