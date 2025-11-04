// For index.html: Handle login and go to questions
if (document.getElementById('loginForm')) {
    document.getElementById('loginForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('name').value;
        localStorage.setItem('userName', name);
        window.location.href = 'questions.html';
    });
}

// For questions.html: Collect answers and calculate score
if (document.getElementById('questionForm')) {
    document.getElementById('questionForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const answers = {
            q1: parseInt(document.querySelector('input[name="q1"]:checked').value),
            q2: parseInt(document.querySelector('input[name="q2"]:checked').value),
            q3: parseInt(document.querySelector('input[name="q3"]:checked').value),
            q4: parseInt(document.querySelector('input[name="q4"]:checked').value),
            q5: parseInt(document.querySelector('input[name="q5"]:checked').value)
        };
        const score = Object.values(answers).reduce((a, b) => a + b, 0);
        localStorage.setItem('stressScore', score);
        window.location.href = 'results.html';
    });
}

// For results.html: Show results, graph, animations, quotes, music, and bubbles
if (document.getElementById('stressLevel')) {
    const score = parseInt(localStorage.getItem('stressScore')) || 0;
    const name = localStorage.getItem('userName');
    let level = 'Low Stress';
    let animationSpeed = '8s';
    if (score > 15) {
        level = 'High Stress';
        animationSpeed = '4s';
    } else if (score > 10) {
        level = 'Moderate Stress';
        animationSpeed = '6s';
    }

    document.getElementById('stressLevel').innerText = `Hi ${name}, your stress level is ${level} (Score: ${score}).`;

    // Create stress graph
    const ctx = document.getElementById('stressChart').getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Your Stress Score'],
            datasets: [{
                label: 'Stress Level (out of 25)',
                data: [score],
                backgroundColor: ['#FF69B4'],
                borderColor: ['#FFD700'],
                borderWidth: 2
            }]
        },
        options: {
            scales: {
                y: {
                    beginAtZero: true,
                    max: 25
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });

    // Adjust breathing animation speed
    const circle = document.getElementById('breathingCircle');
    circle.style.animationDuration = animationSpeed;

    // Add floating particles (small dots)
    const particlesContainer = document.getElementById('particles');
    for (let i = 0; i < 10; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 10 + 's';
        particlesContainer.appendChild(particle);
    }

    // Add background bubbles
    const bubblesContainer = document.getElementById('backgroundBubbles');
    for (let i = 0; i < 12; i++) { // 12 bubbles for calm effect
        const bubble = document.createElement('div');
        bubble.className = 'bubble';
        bubble.style.left = Math.random() * 100 + '%';
        bubble.style.animationDelay = Math.random() * 15 + 's'; // Random start time
        bubble.style.width = (Math.random() * 30 + 10) + 'px'; // Random size 10-40px
        bubble.style.height = bubble.style.width; // Keep round
        bubblesContainer.appendChild(bubble);
    }

    // Select a random quote (or based on stress level)
    const quotes = [
        '"You are stronger than you think." - Unknown',
        '"Breathe. Let go. And remind yourself that this very moment is the only one you know you have for sure." - Oprah Winfrey',
        '"Peace begins with a smile." - Mother Teresa',
        '"The greatest weapon against stress is our ability to choose one thought over another." - William James',
        '"Calmness is the cradle of power." - Josiah Gilbert Holland',
        '"In the middle of difficulty lies opportunity." - Albert Einstein',
        '"You must do the thing you think you cannot do." - Eleanor Roosevelt',
        '"The only way to do great work is to love what you do." - Steve Jobs',
        '"Happiness is not something ready made. It comes from your own actions." - Dalai Lama',
        '"Keep calm and carry on." - Winston Churchill'
    ];
    let selectedQuote;
    if (score > 15) {
        selectedQuote = quotes[Math.floor(Math.random() * 5)]; // First 5 for high stress
    } else {
        selectedQuote = quotes[Math.floor(Math.random() * quotes.length)]; // Any for low/moderate
    }

    // Show resources
    const breathing = score > 10 ? '<p>Try deep breathing: Inhale for 4 seconds, hold for 4, exhale for 4. Repeat 5 times.</p>' : '<p>Relax with gentle breathing.</p>';
    const walking = score > 10 ? '<p>Go for a 20-minute brisk walk in nature.</p>' : '<p>Take a short, leisurely stroll.</p>';
    const quotesHtml = `<p>${selectedQuote}</p>`;
    const music = ''; // Music is already in HTML

    document.getElementById('breathing').innerHTML = breathing;
    document.getElementById('walking').innerHTML = walking;
    document.getElementById('quotes').innerHTML = quotesHtml;

    // Music toggle button
    const toggleButton = document.getElementById('toggleMusic');
    const iframe = document.getElementById('musicPlayer');
    let isMuted = true;
    toggleButton.addEventListener('click', function() {
        if (isMuted) {
            iframe.src = iframe.src.replace('mute=1', 'mute=0'); // Unmute
            toggleButton.innerText = 'Mute Music';
            isMuted = false;
        } else {
            iframe.src = iframe.src.replace('mute=0', 'mute=1'); // Mute
            toggleButton.innerText = 'Unmute Music';
            isMuted = true;
        }
    });
}