// Yıldızları oluştur
const starsContainer = document.getElementById('stars');
for (let i = 0; i < 100; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 60 + '%';
    star.style.animationDelay = Math.random() * 3 + 's';
    starsContainer.appendChild(star);
}

// Müzik kontrolü
const audio = new Audio('sound.mp3'); // SES DOSYASININ YOLU
audio.loop = true; // Müzik sürekli tekrarlanır
let musicPlaying = false;
const musicButton = document.querySelector('.music-control');

function toggleMusic() {
    if (musicPlaying) {
        audio.pause();
        musicButton.textContent = '🎵';
    } else {
        audio.play().catch(e => {
            console.log('Ses çalınamadı:', e);
            alert('Ses dosyası bulunamadı! sound.mp3 dosyasını HTML dosyasıyla aynı klasöre koy.');
        });
        musicButton.textContent = '🔊';
    }
    musicPlaying = !musicPlaying;
}

// İlk tıklamada otomatik başlat
document.addEventListener('click', function initMusic() {
    if (!musicPlaying) {
        toggleMusic();
    }
    document.removeEventListener('click', initMusic);
}, { once: true });
