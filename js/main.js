// main.js

// --- Mock Data ---
const organizationData = {
    waliKelas: { role: 'Wali Kelas', name: 'Herliana, S.Pd', image: 'https://i.pravatar.cc/150?u=herliana' },
    ketua: { role: 'Ketua Kelas', name: 'M. Erfansyah', image: 'https://i.pravatar.cc/150?u=erfansyah' },
    wakil: { role: 'Wakil Ketua Kelas', name: 'Dinda Tri Hapsari', image: 'https://i.pravatar.cc/150?u=dinda' },
    sekretaris: [
        { role: 'Sekretaris 1', name: 'Saidatul Khorimah', image: 'https://i.pravatar.cc/150?u=saidatul' },
        { role: 'Sekretaris 2', name: 'Raisa', image: 'https://i.pravatar.cc/150?u=raisa' }
    ],
    bendahara: { role: 'Bendahara', name: 'Widya Sari', image: 'https://i.pravatar.cc/150?u=widya' }
};

const studentsData = [
    { name: 'M.NAUFAL GIFARI', skills: ['Routing', 'Switching'], motto: 'Networking is my life.', image: 'D:\Antigravity\Rancangan web tkj\gifari.png' },
    { name: 'NAZRIEL AULIA SALIM', skills: ['Web Dev', 'UI/UX'], motto: 'Designing the future.', image: 'D:\Antigravity\Rancangan web tkj\adly.png' },
    { name: 'M.ADLY FARIZI', skills: ['Linux Server', 'Security'], motto: 'Secure your data.', image: 'D:\Antigravity\Rancangan web tkj\najriel.png' },
    { name: 'GALANG SURYA MUKTI', skills: ['Fiber Optic', 'Cabling'], motto: 'Connecting the world.', image: 'D:\Antigravity\Rancangan web tkj\galang.png' },
];

const scheduleData = [
    { day: 'Senin', subjects: ['IPAS', 'PAI', 'INFORMATIKA'] },
    { day: 'Selasa', subjects: ['MATEMATIKA', 'IPAS', 'PANCASILA', 'SENI BUDAYA'] },
    { day: 'Rabu', subjects: ['DASAR KEJURUAN', 'BAHASA INDONESIA'] },
    { day: 'Kamis', subjects: ['BAHASA INGGRIS', 'DASAR KEJURUAN', 'PJOK'] },
    { day: 'Jumat', subjects: ['SEJARAH', 'CODING AI', 'MULOK'] }
];

// --- DOM Manipulation ---

document.addEventListener('DOMContentLoaded', () => {
    renderOrganization();
    renderStudents();
    renderSchedule();
    setupScrollAnimations();
    setupNavbar();
    initParticles();
    initCustomCursor();
});

// 1. Render Struktur Organisasi
function renderOrganization() {
    const container = document.getElementById('org-container');
    if (!container) return;

    // Helper function to generate a glassmorphism card
    const createCard = (person, isMain = false, delay = 0) => `
        <div class="flex flex-col items-center p-6 bg-slate-800/40 backdrop-blur-md rounded-3xl border border-white/10 hover:-translate-y-2 transition-all duration-300 hover:shadow-[0_0_20px_rgba(59,130,246,0.5)] hover:border-blue-400/50 fade-in w-full max-w-[280px]" style="transition-delay: ${delay}ms">
            <div class="${isMain ? 'w-32 h-32' : 'w-24 h-24'} rounded-full overflow-hidden mb-4 border-4 border-slate-700">
                <img src="${person.image}" alt="${person.name}" class="w-full h-full object-cover">
            </div>
            <h4 class="text-xl font-bold text-white text-center mb-1">${person.name}</h4>
            <span class="mt-2 px-3 py-1 bg-accent/20 text-accent font-semibold rounded-full text-xs">${person.role}</span>
        </div>
    `;

    let html = `
        <!-- Level 1: Wali Kelas -->
        <div class="flex justify-center w-full">
            ${createCard(organizationData.waliKelas, true, 0)}
        </div>

        <!-- Level 2: Ketua & Wakil -->
        <div class="flex flex-col md:flex-row justify-center gap-6 md:gap-12 w-full mt-2">
            ${createCard(organizationData.ketua, false, 100)}
            ${createCard(organizationData.wakil, false, 200)}
        </div>

        <!-- Level 3: Sekretaris & Bendahara -->
        <div class="flex flex-col md:flex-row justify-center flex-wrap gap-6 md:gap-12 w-full mt-2">
            ${createCard(organizationData.sekretaris[0], false, 300)}
            ${createCard(organizationData.sekretaris[1], false, 400)}
            ${createCard(organizationData.bendahara, false, 500)}
        </div>
    `;

    container.innerHTML = html;
}

// 2. Render Daftar Siswa
function renderStudents() {
    const container = document.getElementById('students-container');
    if (!container) return;

    let html = '';
    studentsData.forEach(student => {
        const skillsHtml = student.skills.map(skill => `<span class="px-2 py-1 bg-slate-100 text-slate-600 rounded text-xs font-medium">${skill}</span>`).join('');

        html += `
            <div class="bg-white rounded-2xl overflow-hidden shadow-md hover-lift border border-slate-100 fade-in group">
                <div class="h-32 bg-gradient-to-r from-maroon to-maroonLight relative">
                    <div class="absolute -bottom-10 left-1/2 transform -translate-x-1/2 w-20 h-20 rounded-full border-4 border-white overflow-hidden bg-white">
                        <img src="${student.image}" alt="${student.name}" class="w-full h-full object-cover">
                    </div>
                </div>
                <div class="pt-14 pb-6 px-6 text-center">
                    <h4 class="text-lg font-bold text-slate-800 mb-1">${student.name}</h4>
                    <p class="text-sm text-slate-500 italic mb-4">"${student.motto}"</p>
                    <div class="flex flex-wrap justify-center gap-2 mt-4">
                        ${skillsHtml}
                    </div>
                </div>
                <div class="bg-slate-50 p-3 text-center border-t border-slate-100">
                    <button class="text-maroon text-sm font-semibold hover:text-accent transition-colors">Lihat Profil</button>
                </div>
            </div>
        `;
    });
    container.innerHTML = html;
}

// 3. Render Jadwal
function renderSchedule() {
    const container = document.getElementById('schedule-container');
    if (!container) return;

    // Menentukan hari ini (0 = Minggu, 1 = Senin, ..., 6 = Sabtu)
    const today = new Date().getDay();
    // Konversi ke index array scheduleData (Senin = 0, Selasa = 1, dst)
    const dayMap = { 1: 0, 2: 1, 3: 2, 4: 3, 5: 4 };
    const currentDayIndex = dayMap[today] !== undefined ? dayMap[today] : -1;

    let html = '';
    scheduleData.forEach((item, index) => {
        const isToday = index === currentDayIndex;

        // CSS Classes untuk Glassmorphism dan state glow
        const baseClasses = "relative overflow-hidden rounded-3xl p-6 border transition-all duration-300 fade-in h-full flex flex-col";
        const glassClasses = "bg-slate-800/40 backdrop-blur-xl border-white/10";
        // Jika hari ini, berikan glow effect (ring accent)
        const glowClasses = isToday
            ? "ring-2 ring-accent shadow-[0_0_30px_rgba(249,115,22,0.4)] transform -translate-y-2 bg-slate-800/60"
            : "hover:-translate-y-1 hover:bg-slate-800/60 hover:border-white/20";

        let subjectsHtml = '';
        item.subjects.forEach(subject => {
            subjectsHtml += `
                <li class="flex items-center text-slate-300 mb-3 bg-slate-900/60 p-3 rounded-xl border border-white/5 group-hover:border-white/10 transition-colors">
                    <svg class="w-5 h-5 text-accent mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    <span class="font-medium text-sm leading-tight">${subject}</span>
                </li>
            `;
        });

        html += `
            <div class="${baseClasses} ${glassClasses} ${glowClasses} group" style="transition-delay: ${index * 100}ms">
                ${isToday ? '<div class="absolute top-0 right-0 bg-accent text-white text-xs font-bold px-4 py-1.5 rounded-bl-xl shadow-lg z-10">HARI INI</div>' : ''}
                <div class="absolute -right-10 -top-10 w-32 h-32 bg-maroon/30 rounded-full blur-2xl pointer-events-none transition-transform group-hover:scale-150"></div>
                <h3 class="text-2xl font-bold text-white mb-6 border-b border-white/10 pb-4 relative z-10">${item.day}</h3>
                <ul class="flex-grow relative z-10">
                    ${subjectsHtml}
                </ul>
            </div>
        `;
    });
    container.innerHTML = html;
}

// 4. Scroll Animations (Intersection Observer)
function setupScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

// 5. Navbar interaction
function setupNavbar() {
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('shadow-lg');
            navbar.classList.replace('py-5', 'py-3');
        } else {
            navbar.classList.remove('shadow-lg');
            navbar.classList.replace('py-3', 'py-5');
        }
    });

    // Mobile menu toggle
    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }
}

// 6. Particles.js Initialization
function initParticles() {
    if (typeof particlesJS !== 'undefined') {
        particlesJS("particles-js", {
            "particles": {
                "number": { "value": 80, "density": { "enable": true, "value_area": 800 } },
                "color": { "value": "#f97316" }, // Accent color (Orange)
                "shape": { "type": "circle" },
                "opacity": { "value": 0.5 },
                "size": { "value": 3 },
                "line_linked": {
                    "enable": true,
                    "distance": 150,
                    "color": "#f97316",
                    "opacity": 0.4,
                    "width": 1
                },
                "move": { "enable": true, "speed": 2 }
            },
            "interactivity": {
                "detect_on": "canvas",
                "events": {
                    "onhover": { "enable": true, "mode": "grab" },
                    "onclick": { "enable": true, "mode": "push" },
                    "resize": true
                },
                "modes": {
                    "grab": { "distance": 200, "line_linked": { "opacity": 1 } },
                    "push": { "particles_nb": 4 }
                }
            },
            "retina_detect": true
        });
    }
}

// 7. Custom Cursor Logic
function initCustomCursor() {
    // Only run on non-touch devices
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const cursor = document.querySelector('.custom-cursor');
    const ring = document.querySelector('.custom-cursor-ring');
    const glow = document.querySelector('.cursor-glow');

    if (!cursor || !ring || !glow) return;

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;

    // Smooth following for the ring
    function animateRing() {
        // Easing function
        ringX += (mouseX - ringX) * 0.2;
        ringY += (mouseY - ringY) * 0.2;

        ring.style.transform = `translate(calc(-50% + ${ringX}px), calc(-50% + ${ringY}px))`;
        requestAnimationFrame(animateRing);
    }
    requestAnimationFrame(animateRing);

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        cursor.style.transform = `translate(calc(-50% + ${mouseX}px), calc(-50% + ${mouseY}px))`;
        glow.style.transform = `translate(calc(-50% + ${mouseX}px), calc(-50% + ${mouseY}px))`;
    });

    // Add hover state for links and buttons
    const hoverElements = document.querySelectorAll('a, button, input');
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => document.body.classList.add('hovering'));
        el.addEventListener('mouseleave', () => document.body.classList.remove('hovering'));
    });
}
