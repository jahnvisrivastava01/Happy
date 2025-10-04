// Update special emoji randomly
function updateSpecialEmoji() {
    const emojis = ['🎂', '🎉', '🎁', '🥳', '✨', '🌟', '💫', '🎈'];
    const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];
    document.getElementById('special-emoji').textContent = randomEmoji;
}

// Update days since last birthday counter
function updateDaysCounter() {
    // Set the birthday to May 25th of the current year (based on the original code's logic)
    const now = new Date();
    const lastBirthday = new Date(now.getFullYear(), 4, 25); // May is month 4 (0-indexed)
    
    // If birthday hasn't occurred yet this year, use last year's birthday
    if (now < lastBirthday) {
        lastBirthday.setFullYear(lastBirthday.getFullYear() - 1);
    }
    
    const diff = now - lastBirthday;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    document.getElementById('days-counter').textContent = days;
}

// Check birthday vibe
function checkVibe() {
    const vibeFill = document.getElementById('vibe-fill');
    const vibeText = document.getElementById('vibe-text');
    
    // Reset animation
    vibeFill.style.width = '0%';
    
    // Random vibe level between 80-100%
    const vibeLevel = 80 + Math.floor(Math.random() * 21);
    
    // Animate the vibe bar
    setTimeout(() => {
        vibeFill.style.width = vibeLevel + '%';
        
        // Set vibe text based on level
        if (vibeLevel >= 95) {
            vibeText.textContent = 'MAX VIBE! 🚀';
        } else if (vibeLevel >= 85) {
            vibeText.textContent = 'AMAZING VIBE! 🎉';
        } else {
            vibeText.textContent = 'GOOD VIBE! 😎';
        }
    }, 100);
}

// Initial updates
updateSpecialEmoji();
updateDaysCounter();

// Update emoji every 3 seconds
setInterval(updateSpecialEmoji, 3000);

// Update days counter every minute
setInterval(updateDaysCounter, 60000);

function validateAndPredict() {
    const name = document.getElementById("name").value.trim().toLowerCase();
    const errorMessage = document.getElementById("error-message");
    
    // Reset error message
    errorMessage.style.display = "none";
    
    // Check if name is Khurram, Rashid, or Khurram Rashid (case insensitive)
    const validNames = ["khurram", "rashid", "khurram rashid"];
    if (!validNames.includes(name)) {
        errorMessage.textContent = "User not found in database. Please try again.";
        errorMessage.style.display = "block";
        return;
    }
    
    // If validation passes, run the prediction
    predict();
}

function predict() {
    const output = document.getElementById("output");
    const final = document.getElementById("final");
    const name = document.getElementById("name").value || "Best Friend";

    // Clear previous results
    output.textContent = "";
    final.textContent = "";

    // Fake ML predictions with personal touch
    const messages = [
        `Initializing AI/ML Birthday Predictor v2.0...`,
        `Analyzing user profile: ${name}...`,
        `Accessing Govt Database... 🗄️`,
        `Found record: October 4th 📁`,
        `Prediction: Govt database → Today 🎂`,
        `But wait! Running secondary analysis...`,
        `Analyzing with Jahnvi Model... 🤝`,
        `Processing friendship data... ❤️🤝`,
        `Prediction: Jahnvi → 25th May 🎉`, // Personal touch
        `Calculating final birthday probability...`,
        `Result: Every day should be your birthday! 🥳`
    ];

    let i = 0;
    const interval = setInterval(() => {
        output.textContent += messages[i] + "\n";
        // Scroll to bottom of output container
        const container = document.querySelector('.output-container');
        container.scrollTop = container.scrollHeight;
        
        i++;
        if (i === messages.length) {
            clearInterval(interval);
            setTimeout(() => {
                final.innerHTML = `Either way... Happy Birthday CEO 🚀💻<br>From: Jahnvi 🥳❤️`;
                launchConfetti(150); // Launch more confetti for extra fun
                checkVibe(); // Also check the vibe when prediction completes
            }, 1000);
        }
    }, 1200);
}

function showSurprise() {
    const output = document.getElementById("output");
    const final = document.getElementById("final");
    
    output.textContent = "";
    final.textContent = "";
    
    const surprises = [
        "🎉 SURPRISE! 🎉",
        "You're an amazing person!",
        "Wishing you the happiest government wala birthday hehe!🥳",
        "May all your dreams come true!",
        "You deserve the world!",
        "Let's celebrate! 🥳"
    ];
    
    let i = 0;
    const interval = setInterval(() => {
        output.textContent += surprises[i] + "\n";
        // Scroll to bottom of output container
        const container = document.querySelector('.output-container');
        container.scrollTop = container.scrollHeight;
        
        i++;
        if (i === surprises.length) {
            clearInterval(interval);
            launchConfetti(100);
        }
    }, 800);
}

function resetAll() {
    document.getElementById("output").textContent = "Click 'Predict My Birthday' to begin the analysis...";
    document.getElementById("final").textContent = "";
    document.getElementById("name").value = "";
    document.getElementById("error-message").style.display = "none";
    
    // Reset vibe meter
    document.getElementById('vibe-fill').style.width = '0%';
    document.getElementById('vibe-text').textContent = 'Click Check Vibe!';
}

// Confetti generator
function launchConfetti(count) {
    const colors = ["#ff4d6d", "#ffcc00", "#80ffdb", "#ff33aa", "#33ff77", "#ff9933", "#33ccff"];
    for (let i = 0; i < count; i++) {
        const confetti = document.createElement("div");
        confetti.classList.add("confetti");
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * window.innerWidth + "px";
        confetti.style.animationDuration = (1 + Math.random() * 3) + "s";
        confetti.style.width = (5 + Math.random() * 15) + "px";
        confetti.style.height = confetti.style.width;
        
        // Random shapes
        if (Math.random() > 0.7) {
            confetti.style.borderRadius = "0";
            confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
        }
        
        document.body.appendChild(confetti);

        // Remove confetti after animation
        setTimeout(() => confetti.remove(), 5000);
    }
}