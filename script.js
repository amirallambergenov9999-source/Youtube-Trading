const videoCards = document.querySelectorAll('.video-card');
const searchInput = document.getElementById('searchInput');
const modal = document.getElementById('videoModal');
const player = document.getElementById('youtubePlayer');
const closeModal = document.getElementById('closeModal');

// Qidiruv maydoni orqali videolarni saralash
if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        videoCards.forEach(card => {
            const text = card.textContent.toLowerCase();
            card.style.display = text.includes(term) ? 'block' : 'none';
        });
    });
}

// Video kartasi bosilganda modal oynada YouTube videoni ochish
videoCards.forEach(card => {
    card.addEventListener('click', () => {
        const videoId = card.getAttribute('data-video-id');
        player.src = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
        modal.style.display = 'flex';
    });
});

// Modal oynani yopish tugmasi
if (closeModal) {
    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
        player.src = '';
    });
}

// Qora fonga bosilganda modal oynani yopish
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
        player.src = '';
    }
});
const videoGrid = document.getElementById('videoGrid');
const searchInput = document.getElementById('searchInput');
const videoCount = document.getElementById('videoCount');
const modal = document.getElementById('videoModal');
const player = document.getElementById('youtubePlayer');
const closeModal = document.getElementById('closeModal');

// Qaysi sahifada turganimizni aniqlaymiz ("home", "trading", "global", "uzbekistan")
const pageSection = document.body.getAttribute('data-section') || 'home';

function getFilteredSectionVideos() {
    if (!Array.isArray(window.VIDEOS_DATA)) return [];

    if (pageSection === 'home') {
        const featured = window.VIDEOS_DATA.filter(v => v.featured);
        return featured.length > 0 ? featured : window.VIDEOS_DATA.slice(0, 3);
    }

    return window.VIDEOS_DATA.filter(v => v.section === pageSection);
}

function updateCount(count) {
    if (videoCount) {
        videoCount.textContent = `${count} ta video topildi`;
    }
}

function renderVideos(list) {
    if (!videoGrid) return;

    updateCount(list.length);

    if (list.length === 0) {
        videoGrid.innerHTML = `
            <div class="empty-state">
                <p>Qidiruv bo'yicha video topilmadi. Boshqa so'z bilan sinab ko'ring.</p>
            </div>
        `;
        return;
    }

    videoGrid.innerHTML = list.map(video => `
        <article class="video-card" data-video-id="${video.id}" tabindex="0">
            <div class="thumbnail">
                <img src="https://img.youtube.com/vi/${video.id}/hqdefault.jpg" alt="${video.title}" loading="lazy">
                <span class="badge">${video.tag}</span>
                <span class="views">${video.views}</span>
            </div>
            <div class="video-info">
                <h3>${video.title}</h3>
                <p class="channel-name">${video.channel}</p>
            </div>
        </article>
    `).join('');

    bindCardEvents();
}

function openVideoModal(videoId) {
    if (!modal || !player || !videoId) return;
    player.src = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
    modal.style.display = 'flex';
}

function closeVideoModal() {
    if (!modal || !player) return;
    modal.style.display = 'none';
    player.src = '';
}

function bindCardEvents() {
    const cards = document.querySelectorAll('.video-card');
    cards.forEach(card => {
        card.addEventListener('click', () => {
            openVideoModal(card.getAttribute('data-video-id'));
        });
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openVideoModal(card.getAttribute('data-video-id'));
            }
        });
    });
}

const sectionVideos = getFilteredSectionVideos();
renderVideos(sectionVideos);

if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.trim().toLowerCase();
        const matches = sectionVideos.filter(v =>
            v.title.toLowerCase().includes(term) ||
            v.channel.toLowerCase().includes(term) ||
            v.tag.toLowerCase().includes(term)
        );
        renderVideos(matches);
    });
}

if (closeModal) {
    closeModal.addEventListener('click', closeVideoModal);
}

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeVideoModal();
    }
});

window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.style.display === 'flex') {
        closeVideoModal();
    }
});