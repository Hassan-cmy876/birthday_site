// ===== CONFIG =====
const SECRET_PASSWORD = "AyeshaKela"; // CHANGE THIS
let bgMusic = new Audio('Isabel_LaRosa_-_Baby_i_m_yours_(mp3.pm).mp3'); // make sure file exists
bgMusic.loop = true;
bgMusic.volume = 0.6;
let musicPlaying = false;

// ===== UTILITY SOUND FUNCTIONS =====
const audioContext = new (window.AudioContext || window.webkitAudioContext)();
 
function playBeep(frequency, duration) {
    try {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        oscillator.frequency.value = frequency;
        oscillator.type = 'sine';
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + duration);
    } catch(e) {
        console.log('Sound effect error:', e);
    }
}

function playHappySound() {
    playBeep(523.25, 0.2);
    setTimeout(() => playBeep(659.25, 0.2), 150);
    setTimeout(() => playBeep(783.99, 0.3), 300);
}

function playSadSound() {
    playBeep(392, 0.2);
    setTimeout(() => playBeep(349.23, 0.3), 150);
}

function playCelebration() {
    const notes = [523.25, 587.33, 659.25, 698.46, 783.99, 880, 987.77, 1046.50];
    notes.forEach((note, i) => setTimeout(() => playBeep(note, 0.15), i * 100));
}

// ===== ON PAGE LOAD =====
window.onload = () => {
    // ---- ELEMENTS ----
    const passwordInput = document.getElementById("passwordInput");
    const errorText = document.getElementById("errorText");
    const lockScreen = document.getElementById("lockScreen");
    const musicToggle = document.getElementById('musicToggle');

    const screen1 = document.getElementById('screen1');
    const screen2 = document.getElementById('screen2');
    const screen3 = document.getElementById('screen3');
    const screen4 = document.getElementById('screen4');
    const screenCake = document.getElementById('screenCake');
    const screenLetter = document.getElementById('screenLetter');
    const screenEnd = document.getElementById('screenEnd');

    const startBtn = document.getElementById('startBtn');
    const yesBtn = document.getElementById('yesBtn');
    const yesBtn2 = document.getElementById('yesBtn2');
    const noBtn = document.getElementById('noBtn');
    const runNo = document.getElementById('runNo');
    const toCake = document.getElementById('toCake');
    const toLetter = document.getElementById('toLetter');
    const cakeDiv = document.getElementById('cakeDiv');
    const cakeMessage = document.getElementById('cakeMessage');
    const finalBtn = document.getElementById('finalBtn');

    const noLines = [
        "You can't say no! 😏",
        "Click YES! 😤",
        "Catch me if you can! 😂",
        "Say yes already! 😜",
        "Nice try! 😎",
        "Give up! 🤣"
    ];

    // ===== LOCK SCREEN =====
    window.unlock = () => {
        if(passwordInput.value === SECRET_PASSWORD){
            lockScreen.style.display = "none";
        } else {
            errorText.innerText = "❌ Wrong password, try again";
        }
    };

    // ===== MUSIC TOGGLE =====
    musicToggle.addEventListener('click', () => {
        if(musicPlaying){
            bgMusic.pause();
            musicToggle.textContent = '🔇 Music OFF';
            musicPlaying = false;
        } else {
            bgMusic.play()
            .then(() => {
                musicToggle.textContent = '🎵 Music ON';
                musicPlaying = true;
            })
            .catch(e => {
                console.log('Music play error:', e);
                musicToggle.textContent = '❌ Click to Play';
            });
        }
    });

    // ===== START BUTTON =====
    startBtn.addEventListener('click', () => {
        screen1.classList.add('hidden');
        screen2.classList.remove('hidden');
        bgMusic.play().catch(()=>{}); // try autoplay
    });

    // ===== YES BUTTONS =====
    yesBtn.addEventListener('click', () => { yesClick(); });
    yesBtn2.addEventListener('click', () => { yesClick(); });

    function yesClick(){
        screen2.classList.add('hidden');
        screen3.classList.add('hidden');
        screen4.classList.remove('hidden');
        createFloatingHearts();
    }

    // ===== NO BUTTON =====
    noBtn.addEventListener('click', () => {
        screen2.classList.add('hidden');
        screen3.classList.remove('hidden');
        playSadSound();
    });

    // ===== RUNNING NO BUTTON =====
    function moveNo(){
        const x = Math.random()*300-150;
        const y = Math.random()*200-100;
        runNo.style.transform = `translate(${x}px, ${y}px)`;
        runNo.innerText = noLines[Math.floor(Math.random()*noLines.length)];
    }
    runNo.addEventListener('mouseenter', moveNo);
    runNo.addEventListener('click', moveNo);

    // ===== GALLERY -> CAKE =====
    toCake.addEventListener('click', () => {
        screen4.classList.add('hidden');
        screenCake.classList.remove('hidden');
    });

    // ===== CAKE CLICK =====
    let cakeCut = false;
    cakeDiv.addEventListener('click', () => {
        if(!cakeCut){
            const img = cakeDiv.querySelector('img');
            if(img){
                img.src = 'https://media1.tenor.com/m/NjiqSwYzh68AAAAC/birthday-happy-birthday.gif';
                img.onerror = function(){ this.style.display='none'; cakeDiv.innerHTML='🎉'; };
            } else {
                cakeDiv.innerHTML = '🎉';
            }
            cakeMessage.textContent = '🎊 Happy Birthday! 🎊';
            playCelebration();
            launchConfetti();
            createFloatingHearts();

            setTimeout(() => toLetter.classList.remove('hidden'), 2000);
            cakeCut = true;
        }
    });

    // ===== LETTER BUTTON =====
    toLetter.addEventListener('click', () => {
        screenCake.classList.add('hidden');
        screenLetter.classList.remove('hidden');
        createFloatingHearts();
    });

    // ===== FINAL BUTTON =====
    finalBtn.addEventListener('click', () => {
        screenLetter.classList.add('hidden');
        screenEnd.classList.remove('hidden');
        createFloatingHearts();
        launchConfetti();
    });

    // ===== CONFETTI =====
    function launchConfetti(){
        const colors = ['#ff0000','#00ff00','#0000ff','#ffff00','#ff00ff','#00ffff','#ff8800','#ff0088','#88ff00','#0088ff'];
        for(let i=0;i<200;i++){
            setTimeout(()=>{
                const confetti = document.createElement('div');
                confetti.classList.add('confetti-piece');
                confetti.style.backgroundColor = colors[Math.floor(Math.random()*colors.length)];
                confetti.style.left = Math.random()*100+'%';
                confetti.style.top = '-20px';
                confetti.style.animationDelay = Math.random()*0.5+'s';
                confetti.style.animationDuration = (Math.random()*2+3)+'s';
                document.body.appendChild(confetti);
                setTimeout(()=>confetti.remove(),5000);
            }, i*15);
        }
    }

    // ===== FLOATING HEARTS =====
    function createFloatingHearts(){
        const heartEmojis = ['❤️','💕','💖','💗','💘','💝'];
        for(let i=0;i<30;i++){
            setTimeout(()=>{
                const heart = document.createElement('div');
                heart.classList.add('hearts');
                heart.textContent = heartEmojis[Math.floor(Math.random()*heartEmojis.length)];
                heart.style.left = Math.random()*100+'%';
                heart.style.bottom = '-50px';
                heart.style.animationDuration = (Math.random()*2+4)+'s';
                document.body.appendChild(heart);
                setTimeout(()=>heart.remove(),6000);
            }, i*100);
        }
    }
};
