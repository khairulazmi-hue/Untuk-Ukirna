// EFEK SUARA BUBBLE POP LEMBUT
function playPopSfx() {
    try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(300, audioCtx.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(150, audioCtx.currentTime + 0.05);
        
        gainNode.gain.setValueAtTime(0.2, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.05);
        
        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        
        oscillator.start();
        oscillator.stop(audioCtx.currentTime + 0.05);
    } catch(e) {
        console.log("Audio context tidak didukung");
    }
}

// DAFTAR PLAYLIST UNTUK FITUR AUTO-NEXT OTOMATIS
const playlistFiles = [
    "Bentang Jarak Asmara.mp3",
    "Beautifull.mpeg",
    "Foto Kita Blur.mpeg",
    "Niscaya.mpeg",
    "Satu Hari Di Bulan Juni.mpeg"
];
let currentSongIndex = 0;

// Fungsi otomatis lanjut ke lagu berikutnya saat lagu habis
function playNextSong() {
    currentSongIndex = (currentSongIndex + 1) % playlistFiles.length;
    playSongByIndex(currentSongIndex);
}

function playSongByIndex(index) {
    const bgm = document.getElementById('bgm');
    const source = document.getElementById('bgm-source');
    const selectEl = document.getElementById('playlist-select');
    
    currentSongIndex = index;
    source.src = playlistFiles[currentSongIndex];
    if (selectEl) {
        selectEl.selectedIndex = currentSongIndex;
    }
    bgm.load();
    bgm.play().catch(err => console.log("Menunggu interaksi pengguna"));
    document.getElementById('music-icon').innerText = "🎵";
}

// Kontrol Musik Play/Pause & Pilihan Playlist Manual
function toggleMusic() {
    const bgm = document.getElementById('bgm');
    const musicIcon = document.getElementById('music-icon');
    if (bgm.paused) {
        bgm.play();
        musicIcon.innerText = "🎵";
    } else {
        bgm.pause();
        musicIcon.innerText = "🔇";
    }
}

function changePlaylist(selectEl) {
    const selectedIndex = selectEl.selectedIndex;
    playSongByIndex(selectedIndex);
    selectEl.blur();
}

// Kuis Interaktif (3 Pertanyaan + Efek Confetti Hati di Akhir)
function answerQuiz(step, isCorrect) {
    playPopSfx();
    const feedback = document.getElementById('quiz-feedback');
    const questionEl = document.getElementById('quiz-question');
    const optionsEl = document.getElementById('quiz-options');

    if (step === 1) {
        if (isCorrect) {
            feedback.style.color = '#00e676';
            feedback.innerText = "🎉 Yeay! Benar banget! Lanjut pertanyaan ke-2 ya! ✨";
            setTimeout(() => {
                feedback.innerText = "";
                questionEl.innerText = "2. Makanan atau hal apa yang paling bisa balikin mood kamu kalau lagi ngambek?";
                optionsEl.innerHTML = `
                    <button class="game-btn" onclick="answerQuiz(2, false)">Dimarahin balik</button>
                    <button class="game-btn" onclick="answerQuiz(2, true)">Dibeliin makanan enak & diturutin 🍰</button>
                    <button class="game-btn" onclick="answerQuiz(2, false)">Tidur seharian</button>
                `;
            }, 1200);
        } else {
            feedback.style.color = '#ff477e';
            feedback.innerText = "❌ Hahaha salah! Coba pilih jawaban yang bener dong! 😉";
        }
    } else if (step === 2) {
        if (isCorrect) {
            feedback.style.color = '#00e676';
            feedback.innerText = "💖 Wah, pinter banget! Lanjut pertanyaan terakhir ya!";
            setTimeout(() => {
                feedback.innerText = "";
                questionEl.innerText = "3. Seberapa sayang kamu sama orang yang bikinin web ini? 🤭";
                optionsEl.innerHTML = `
                    <button class="game-btn" onclick="answerQuiz(3, true)">Sayang banget-banget! 💕</button>
                    <button class="game-btn" onclick="answerQuiz(3, true)">Sayang pol pokoknya! ✨</button>
                    <button class="game-btn" onclick="answerQuiz(3, true)">Sayang selamanya! 🌸</button>
                `;
            }, 1200);
        } else {
            feedback.style.color = '#ff477e';
            feedback.innerText = "❌ Kurang tepat, pilih opsi yang manis dong! 🤭";
        }
    } else if (step === 3) {
        feedback.style.color = '#00e676';
        feedback.innerText = "🎉 Yeay, kamu hebat udah selesaiin semua pertanyaannya! You're amazing! 💖";
        optionsEl.innerHTML = `<p style="color:#ff9bbb; font-weight:bold; font-size:0.9rem;">✨ Kuis Selesai! Selamat Ulang Tahun Ukirna! ✨</p>`;
        
        // Letupan Confetti Hati Otomatis
        for (let i = 0; i < 25; i++) {
            setTimeout(() => {
                createFirework(window.innerWidth / 2, window.innerHeight / 2);
            }, i * 150);
        }
    }
}

// Fungsi Interaksi Digital Bouquet
function showBouquetMessage(message) {
    playPopSfx();
    const msgBox = document.getElementById('bouquet-msg');
    msgBox.style.opacity = 0;
    setTimeout(() => {
        msgBox.innerText = `"${message}"`;
        msgBox.style.opacity = 1;
        msgBox.style.transition = "opacity 0.3s ease-in-out";
    }, 150);
}

// 1. Efek Klik Kado
document.getElementById('gift-box').addEventListener('click', (e) => {
    playPopSfx();
    
    // Mulai putar lagu pertama dari playlist
    playSongByIndex(0);
    
    document.getElementById('music-control-box').style.display = 'flex';

    const burst = document.getElementById('flower-burst');
    const particles = ['🌸', '✨', '💖', '🎉', '🎈', '💕', '🌷', '🎀', '💗', '🌻', '🌺'];
    
    for (let i = 0; i < 40; i++) {
        const p = document.createElement('div');
        p.classList.add('flower-particle');
        p.innerText = particles[Math.floor(Math.random() * particles.length)];
        
        p.style.left = e.clientX + 'px';
        p.style.top = e.clientY + 'px';
        
        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 250 + 80;
        
        p.style.setProperty('--x', Math.cos(angle) * velocity + 'px');
        p.style.setProperty('--y', Math.sin(angle) * velocity + 'px');
        p.style.fontSize = (Math.random() * 1.5 + 1) + 'rem';
        
        burst.appendChild(p);
        setTimeout(() => p.remove(), 1500);
    }

    setTimeout(() => {
        document.getElementById('sec-gift').classList.remove('active');
        document.getElementById('sec-main').classList.add('active');
        
        initScrollAnimation();
        startCountdown();
    }, 600);
});

// 2. Hitung Mundur Waktu Hidup
function startCountdown() {
    const birthDate = new Date("2006-07-21T00:00:00");

    setInterval(() => {
        const now = new Date();
        let diff = now - birthDate;

        const years = Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25));
        diff -= years * (1000 * 60 * 60 * 24 * 365.25);
        const months = Math.floor(diff / (1000 * 60 * 60 * 24 * 30.44));
        diff -= months * (1000 * 60 * 60 * 24 * 30.44);
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        diff -= days * (1000 * 60 * 60 * 24);
        const hours = Math.floor(diff / (1000 * 60 * 60));
        diff -= hours * (1000 * 60 * 60);
        const minutes = Math.floor(diff / (1000 * 60));
        diff -= minutes * (1000 * 60);
        const seconds = Math.floor(diff / 1000);

        document.getElementById('years').innerText = String(years).padStart(2, '0');
        document.getElementById('months').innerText = String(months).padStart(2, '0');
        document.getElementById('days').innerText = String(days).padStart(2, '0');
        document.getElementById('hours').innerText = String(hours).padStart(2, '0');
        document.getElementById('minutes').innerText = String(minutes).padStart(2, '0');
        document.getElementById('seconds').innerText = String(seconds).padStart(2, '0');
    }, 1000);
}

// 3. Scroll Animasi
function initScrollAnimation() {
    const elements = document.querySelectorAll('.fade-in-up');
    const checkScroll = () => {
        elements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight * 0.85) { 
                el.classList.add('visible'); 
            }
        });
    };
    window.addEventListener('scroll', checkScroll);
    checkScroll();
}

// 4. Buka Kartu & Bunyikan SFX
function revealCard(card) {
    playPopSfx();
    card.classList.toggle('reveal');
}

// 5. Logika Klik Foto Jadi Fullscreen
document.querySelectorAll('.sweet-frame img').forEach(img => {
    img.style.cursor = 'pointer';
    img.addEventListener('click', (e) => {
        e.stopPropagation();
        playPopSfx();
        const modal = document.getElementById('photo-modal');
        const modalImg = document.getElementById('modal-img');
        modalImg.src = img.src;
        modal.classList.add('active');
    });
});

function closePhotoModal() {
    playPopSfx();
    document.getElementById('photo-modal').classList.remove('active');
}

// 6. Beralih ke Halaman Kejutan Akhir
function openUltimateSurprise() {
    playPopSfx();
    
    const bgm = document.getElementById('bgm');
    if(bgm) {
        bgm.pause();
    }

    document.getElementById('music-control-box').style.display = 'none';
    document.getElementById('sec-main').style.display = 'none';
    document.getElementById('sec-surprise').classList.add('active');
}

// 7. Tiup Lilin
function blowCandle() {
    playPopSfx();
    const bgm = document.getElementById('bgm');
    if(bgm) bgm.pause();
    
    const hbd = document.getElementById('hbd');
    if(hbd) {
        hbd.play();
    }

    document.getElementById('flame').classList.add('out');
    document.getElementById('blow-btn').style.display = 'none';
    
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            const startX = Math.random() * window.innerWidth;
            const startY = Math.random() * (window.innerHeight * 0.5);
            createFirework(startX, startY);
        }, i * 400);
    }
    
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.innerHTML = ['💖', '💕', '💗', '✨'][Math.floor(Math.random() * 4)];
            heart.style.position = 'fixed';
            heart.style.left = 50 + (Math.random() * 40 - 20) + 'vw';
            heart.style.bottom = '30vh';
            heart.style.fontSize = (Math.random() * 2 + 1) + 'rem';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = 1000;
            heart.style.transition = 'all 2s ease-out';
            
            document.body.appendChild(heart);

            setTimeout(() => {
                heart.style.transform = `translateY(-60vh) translateX(${Math.random() * 200 - 100}px) scale(1.5)`;
                heart.style.opacity = '0';
            }, 50);

            setTimeout(() => heart.remove(), 2000);
        }, i * 150);
    }
    
    setTimeout(() => {
        document.getElementById('wish-text').classList.add('show');
    }, 1000);

    hbd.onended = () => {
        setTimeout(() => {
            document.getElementById('sec-surprise').classList.remove('active');
            document.getElementById('sec-games-hub').classList.add('active');
        }, 1000);
    };
}

// Fungsi Tombol Kembali ke Halaman Utama (Musik Aktif Lagi Otomatis)
function goBackToMain() {
    playPopSfx();
    const hbd = document.getElementById('hbd');
    if (hbd) hbd.pause(); // Matikan lagu HBD

    document.getElementById('sec-games-hub').classList.remove('active');
    document.getElementById('sec-surprise').classList.remove('active');
    
    const secMain = document.getElementById('sec-main');
    secMain.style.display = 'block';
    secMain.classList.add('active');

    // Nyalakan kembali musik latar belakang (BGM)
    playSongByIndex(currentSongIndex);

    // Munculkan kembali kontrol musik melayang di halaman utama
    document.getElementById('music-control-box').style.display = 'flex';
}

// 8. Kembang Api
function createFirework(x, y) {
    const colors = ['#ff0055', '#ff477e', '#ff85a2', '#ffeb3b', '#00e676', '#00e5ff', '#ffffff'];
    for (let i = 0; i < 60; i++) {
        const p = document.createElement('div');
        p.classList.add('firework-particle');
        p.style.left = x + 'px'; 
        p.style.top = y + 'px';
        p.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 200 + 70;
        
        p.style.setProperty('--fx', Math.cos(angle) * speed + 'px');
        p.style.setProperty('--fy', Math.sin(angle) * speed + 'px');
        
        document.body.appendChild(p);
        setTimeout(() => p.remove(), 1500);
    }
}

// 9. MINI GAMES
let activeGameInterval;
function closeGameModal() {
    playPopSfx();
    const modal = document.getElementById('game-overlay-modal');
    if (modal) modal.remove();
    if (activeGameInterval) clearInterval(activeGameInterval);
}

function createGameModal(title, htmlContent) {
    closeGameModal();
    const modal = document.createElement('div');
    modal.id = 'game-overlay-modal';
    modal.innerHTML = `
        <div class="game-modal-content">
            <span class="close-game" onclick="closeGameModal()">&times;</span>
            <h2 style="margin-bottom:15px; font-size:1.3rem; color:#ff9bbb;">${title}</h2>
            <div id="game-arena-inside">${htmlContent}</div>
        </div>
    `;
    document.body.appendChild(modal);
}

function playGame(gameType) {
    playPopSfx();
    if(gameType === 'match') {
        const items = ['🐱', '🌸', '🎀', '🍰', '🐱', '🌸', '🎀', '🍰'];
        items.sort(() => Math.random() - 0.5);
        let matchHTML = `<div class="mini-grid-game">`;
        items.forEach((item) => {
            matchHTML += `<div class="mini-game-card" data-item="${item}" onclick="handleMiniMatch(this)">?</div>`;
        });
        matchHTML += `</div><p style="font-size:0.8rem; margin-top:10px; color:#ffe4e1;">Temukan semua pasangan! ✨</p>`;
        createGameModal("🧩 Match the Pairs", matchHTML);
        window.selectedMiniCards = [];
        window.miniMatchCount = 0;
    } 
    else if(gameType === 'block') {
        let blockHTML = `
            <div class="stack-container">
                <div id="stack-score" style="font-size:0.9rem; color:#ff9bbb; margin-bottom:5px;">Blocks Stacked: 0 / 6</div>
                <div id="stack-box" style="position:relative; width:200px; height:180px; background:rgba(255,255,255,0.05); margin:0 auto; overflow:hidden; border-bottom: 2px solid #ff9bbb;">
                    <div id="moving-block" style="position:absolute; bottom:0; left:0; width:60px; height:20px; background:#ff477e;"></div>
                </div>
                <button class="secret-btn" style="margin-top:10px; padding:8px 15px;" onclick="placeBlock()">STACK! 🧱</button>
            </div>
        `;
        createGameModal("🧱 Block Stacker", blockHTML);
        window.stackCount = 0;
        let direction = 1, blockLeft = 0, blockWidth = 60, currentBottom = 0, speed = 4;
        
        activeGameInterval = setInterval(() => {
            let blockEl = document.getElementById('moving-block');
            if (!blockEl) return;
            blockLeft += speed * direction;
            if (blockLeft + blockWidth >= 200) direction = -1;
            if (blockLeft <= 0) direction = 1;
            blockEl.style.left = blockLeft + 'px';
        }, 30);
        
        window.placeBlock = () => {
            playPopSfx();
            let currentBlock = document.getElementById('moving-block');
            if (!currentBlock) return;
            currentBlock.id = '';
            window.stackCount++;
            document.getElementById('stack-score').innerText = `Blocks Stacked: ${window.stackCount} / 6`;
            createFirework(window.innerWidth/2, window.innerHeight/2);
            
            if(window.stackCount >= 6) {
                clearInterval(activeGameInterval);
                document.getElementById('game-arena-inside').innerHTML = `<p style="color:#ffb6c1; font-weight:bold; padding:20px;">🏆 Mantap! Fokusmu keren banget nyusun baloknya sampai puncak! 🌟</p>`;
                return;
            }
            currentBottom += 20; speed += 0.5;
            const newBlock = document.createElement('div');
            newBlock.id = 'moving-block';
            newBlock.style.position = 'absolute'; newBlock.style.bottom = currentBottom + 'px';
            newBlock.style.left = '0px'; newBlock.style.width = blockWidth + 'px'; newBlock.style.height = '20px'; newBlock.style.background = '#ff477e';
            document.getElementById('stack-box').appendChild(newBlock);
            blockLeft = 0; direction = 1;
        };
    } 
    else if(gameType === 'find') {
        let findHTML = `<div style="position:relative; width:100%; height:180px; background:rgba(0,0,0,0.2); border-radius:12px; overflow:hidden;">`;
        for (let i = 0; i < 40; i++) {
            findHTML += `<span style="position:absolute; top:${Math.random()*150}px; left:${Math.random()*85}%; font-size:0.75rem; opacity:0.3;">🌸</span>`;
        }
        findHTML += `<span style="position:absolute; top:${Math.random()*140}px; left:${Math.random()*85}%; font-size:1.3rem; cursor:pointer;" onclick="foundIt()">🐱</span>`;
        findHTML += `</div><p style="font-size:0.8rem; margin-top:10px; color:#ffe4e1;">Cari Kucing Tersembunyi diantara Bunga! 🔍</p>`;
        createGameModal("🔍 Find the Cat!", findHTML);
        
        window.foundIt = () => {
            playPopSfx();
            document.getElementById('game-arena-inside').innerHTML = `<p style="color:#ffb6c1; font-weight:bold; padding:20px;">🎉 Ketemu! Ketelitian kamu emang joss banget! 🐾💖</p>`;
            createFirework(window.innerWidth/2, window.innerHeight/2);
        };
    } 
    else if(gameType === 'pop') {
        let popHTML = `
            <div id="balloon-game-container" style="position:relative; width:100%; height:220px; background:rgba(0,0,0,0.3); border-radius:12px; overflow:hidden;">
                <div id="score-board" style="position:absolute; top:8px; left:8px; font-size:0.8rem; color:#ff9bbb; z-index:10;">Score: <span id="score-val">0</span> / 10</div>
                <div id="game-status" style="position:absolute; top:50%; left:50%; transform:translate(-50%, -50%); display:none; color:#fff; font-weight:bold; text-align:center; z-index:10; font-size:0.85rem;"></div>
            </div>
        `;
        createGameModal("🎈 Balloon Popper", popHTML);
        let popScore = 0;
        const container = document.getElementById('balloon-game-container');
        const statusText = document.getElementById('game-status');
        
        activeGameInterval = setInterval(() => {
            if (!container || popScore >= 10) return;
            const balloon = document.createElement('div');
            balloon.classList.add('balloon');
            balloon.style.left = Math.random() * (container.clientWidth - 40) + 'px';
            const hues = ['#ff69b4', '#ff477e', '#ff85a2', '#ff0055'];
            balloon.style.backgroundColor = hues[Math.floor(Math.random() * hues.length)];
            
            balloon.addEventListener('click', (e) => {
                playPopSfx();
                popScore++;
                document.getElementById('score-val').innerText = popScore;
                balloon.remove();
                createFirework(e.clientX, e.clientY);
                if (popScore >= 10) {
                    clearInterval(activeGameInterval);
                    statusText.innerText = "🏆 Horeee! Semua balon sukses dipecahkan! 🎉✨";
                    statusText.style.display = 'block';
                }
            });
            container.appendChild(balloon);
            setTimeout(() => { if(balloon.parentNode) balloon.remove(); }, 2500);
        }, 800);
    }
}

function handleMiniMatch(card) {
    playPopSfx();
    if (window.selectedMiniCards.length < 2 && !card.classList.contains('flipped')) {
        card.classList.add('flipped');
        card.innerText = card.dataset.item;
        window.selectedMiniCards.push(card);
        
        if (window.selectedMiniCards.length === 2) {
            setTimeout(() => {
                const [c1, c2] = window.selectedMiniCards;
                if (c1.dataset.item === c2.dataset.item) {
                    window.miniMatchCount += 2;
                    if(window.miniMatchCount === 8) {
                        document.getElementById('game-arena-inside').innerHTML = `<p style="color:#ffb6c1; font-weight:bold; padding:20px;">🎉 Yeeay! Ingatanmu emang mantap banget! 🧠💥</p>`;
                    }
                } else {
                    c1.classList.remove('flipped'); c1.innerText = '?';
                    c2.classList.remove('flipped'); c2.innerText = '?';
                }
                window.selectedMiniCards = [];
            }, 500);
        }
    }
}