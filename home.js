// --- home.js ---
function toggleSidebar() {
    const sidebar = document.getElementById('mobileSidebar');
    const overlay = document.getElementById('sidebarOverlay');
    sidebar.classList.toggle('open');
    overlay.classList.toggle('active');
}

// --- FITUR DRAG-TO-SCROLL HORIZONTAL DENGAN MOUSE ---
document.addEventListener("DOMContentLoaded", () => {
    const scrollContainers = document.querySelectorAll('.horizontal-scroll-container');

    scrollContainers.forEach(container => {
        let isDown = false;
        let startX;
        let scrollLeft;

        container.addEventListener('mousedown', (e) => {
            isDown = true;
            container.classList.add('active');
            startX = e.pageX - container.offsetLeft;
            scrollLeft = container.scrollLeft;
            // Mencegah teks/gambar ikut ter-highlight saat didrag
            e.preventDefault(); 
        });

        container.addEventListener('mouseleave', () => {
            isDown = false;
            container.classList.remove('active');
        });

        container.addEventListener('mouseup', () => {
            isDown = false;
            container.classList.remove('active');
        });

        container.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - container.offsetLeft;
            const walk = (x - startX) * 2; // Kecepatan geser (multiplier)
            container.scrollLeft = scrollLeft - walk;
        });
    });
}); // <--- PERBAIKAN: Mengganti titik dua (:) menjadi kurung kurawal tutup (})

// Fungsi pembantu untuk membedakan Emoji dan File Gambar
const renderMedia = (imgSrc) => {
    // Jika imgSrc berupa path gambar (memiliki titik / garis miring)
    if (imgSrc && (imgSrc.includes('.') || imgSrc.includes('/'))) {
        return `<img src="${imgSrc}" alt="cover" style="width:100%; height:100%; object-fit:cover; border-radius:inherit;">`;
    }
    // Jika berupa emoji biasa
    return imgSrc;
};

document.addEventListener("DOMContentLoaded", () => {
    
    // --- FITUR JEDA & TRANSISI KLIK MENU SIDEBAR ---
    const menuLinks = document.querySelectorAll('.sidebar .menu-item');

    menuLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetUrl = this.getAttribute('href');

            // 1. Selalu pindahkan efek visual aktif ke menu yang sedang diklik seketika
            menuLinks.forEach(item => item.classList.remove('active'));
            this.classList.add('active');

            // 2. Jika link mengarah ke halaman nyata (bukan '#'), tahan sebentar lalu pindah
            if(targetUrl && targetUrl !== '#') {
                e.preventDefault(); // Tahan perpindahan instan
                
                setTimeout(() => {
                    window.location.href = targetUrl;
                }, 350); // Jeda waktu transisi (350ms)
            }
        });
    });

    // --- FUNGSI RENDER LIST KONTEN ---
    const renderList = (containerId, dataList, isArtist = false) => {
        const container = document.getElementById(containerId);
        if (!container || !dataList) return;

        container.innerHTML = dataList.map(item => {
            if (isArtist) {
                return `
                    <div onclick="openArtistDetail('${item.name}')" class="artist-card" style="cursor: pointer;">
                        <div class="artist-img">${renderMedia(item.img)}</div>
                        <div class="artist-name">${item.name}</div>
                        ${item.desc ? `<div class="playlist-desc">${item.desc}</div>` : ''}
                    </div>
                `;
            } else {
                const mediaSrc = item.src || ''; 
                const safeName = item.name.replace(/'/g, "\\'");
                const safeDesc = (item.desc || '').replace(/'/g, "\\'");
                
                return `
                    <div onclick="openPlayer('${safeName}', '${safeDesc}', '${mediaSrc}')" class="playlist-card" style="cursor: pointer;">
                        <div class="playlist-img">${renderMedia(item.img)}</div>
                        <div class="playlist-name">${item.name}</div>
                        ${item.desc ? `<div class="playlist-desc">${item.desc}</div>` : ''}
                    </div>
                `;
            }
        }).join('');
    };

    // --- EKSEKUSI RENDER DATA KE HTML ---
    renderList('playlistContainer', rekomendasi);
    renderList('artistContainer', artists, true);
    renderList('recommendationContainer2', MusikLokal);
    renderList('recommendationContainer3', LagubaratSantai);
    renderList('recommendationContainer4', dll);

});

// --- FUNGSI PEMUTAR MP4 SLIDE-UP DARI BAWAH ---
function openPlayer(title, desc, mediaUrl) {
    const player = document.getElementById('slidePlayer');
    const videoElement = document.getElementById('activeVideoPlayer');
    
    // Masukkan data lagu dan path file .mp4 ke player
    document.getElementById('activeSongTitle').innerText = title;
    document.getElementById('activeSongDesc').innerText = desc;
    
    videoElement.src = mediaUrl; 
    videoElement.play(); 
    
    // Aktifkan animasi slide-up
    player.classList.add('active');
}

function closePlayer() {
    const player = document.getElementById('slidePlayer');
    const videoElement = document.getElementById('activeVideoPlayer');
    
    // Hilangkan class active agar meluncur turun
    player.classList.remove('active');
    
    // Jeda sebentar lalu pause dan kosongkan sumber video agar suara berhenti
    setTimeout(() => {
        videoElement.pause();
        videoElement.src = '';
    }, 450);
}

// --- FUNGSI PINDAH KE HALAMAN DETAIL ARTIS ---
function openArtistDetail(artistName) {
    localStorage.setItem('selectedArtist', artistName);
    window.location.href = 'artist.html';
}