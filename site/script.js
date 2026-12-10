document.addEventListener('DOMContentLoaded', () => {

    // 0. BACKGROUND MUSIC (plays after first user interaction)
    const bgm = document.getElementById('bgm');
    const bgmPrompt = document.getElementById('bgmPrompt');
    const bgmToggle = document.getElementById('bgmToggle');
    let fadeRafId = null;

    function setToggleIcon() {
        if (!bgmToggle) return;
        const isPlaying = bgm && !bgm.paused;
        bgmToggle.textContent = isPlaying ? '🔊' : '🔇';
    }

    function fadeInVolume(audio, targetVolume = 0.5, durationMs = 3000) {
        if (!audio) return;
        if (fadeRafId) cancelAnimationFrame(fadeRafId);

        const start = performance.now();
        const from = Math.max(0, Math.min(1, audio.volume || 0));
        const to = Math.max(0, Math.min(1, targetVolume));

        const tick = (now) => {
            const t = Math.min(1, (now - start) / durationMs);
            // easeOutQuad
            const eased = 1 - (1 - t) * (1 - t);
            audio.volume = from + (to - from) * eased;
            if (t < 1 && !audio.paused) {
                fadeRafId = requestAnimationFrame(tick);
            } else {
                fadeRafId = null;
            }
        };

        fadeRafId = requestAnimationFrame(tick);
    }

    // Use pointerdown/touchstart/keydown to reliably count as user gesture on mobile/desktop.
    const gestureEvents = ['pointerdown', 'touchstart', 'keydown', 'click'];
    function detachGestureListeners() {
        gestureEvents.forEach((evt) => {
            window.removeEventListener(evt, startBgm, { capture: true });
        });
    }

    async function startBgm() {
        if (!bgm) return;

        // start quiet, then fade in
        bgm.volume = 0;

        try {
            await bgm.play();
            detachGestureListeners();
            fadeInVolume(bgm, 0.5, 2500);
            if (bgmPrompt) bgmPrompt.classList.add('hidden');
            if (bgmToggle) bgmToggle.hidden = false;
            setToggleIcon();
        } catch (e) {
            // Autoplay policy: we only try on user gesture; if still blocked, keep prompt.
        }
    }
    gestureEvents.forEach((evt) => {
        window.addEventListener(evt, startBgm, { capture: true, passive: true });
    });

    if (bgmToggle && bgm) {
        bgmToggle.addEventListener('click', async () => {
            if (bgm.paused) {
                await startBgm();
            } else {
                bgm.pause();
                setToggleIcon();
            }
        });
        bgm.addEventListener('play', setToggleIcon);
        bgm.addEventListener('pause', setToggleIcon);
    }

    // 1. SWIPER GALLERY
    var mySwiper = new Swiper('.swiper-container', {
        loop: true,
        slidesPerView: 1,
        spaceBetween: 30,
        autoplay: { delay: 5000, disableOnInteraction: false },
        pagination: { el: '.swiper-pagination', clickable: true },
        speed: 800,
    });

    // 2. SCROLL FADE-IN
    const faders = document.querySelectorAll('.scroll-fade');
    const appearOptions = { threshold: 0, rootMargin: "0px 0px -100px 0px" };
    const appearOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        });
    }, appearOptions);
    faders.forEach(fader => appearOnScroll.observe(fader));

    // ⭐ 3. FALLING HEARTS (ထပ်တိုး - စာတွေအပေါ်ကနေ ကျစေရန်) ⭐
    function createHeart() {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.innerHTML = '❤'; 
        
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.fontSize = Math.random() * 20 + 15 + "px";
        
        // အရောင်စုံဖြစ်အောင် Color Array
        const colors = ['#ff4d6d', '#ff758f', '#ffb3c1', '#fb6f92', '#ff0054', '#c9184a', '#71f473ff','#9297f9ff','#8d79faff',];
        heart.style.color = colors[Math.floor(Math.random() * colors.length)];
        
        const duration = Math.random() * 5 + 5; // ၅ ကနေ ၁၀ စက္ကန့်ကြား ဖြည်းဖြည်းကျမယ်
        heart.style.animationDuration = duration + "s";
        heart.style.opacity = Math.random() * 0.7 + 0.3;

        document.body.appendChild(heart);
        setTimeout(() => { heart.remove(); }, duration * 1000);
    }
    setInterval(createHeart, 200); // ၀.၄ စက္ကန့်တိုင်း တစ်ခုကျမယ်

    // 4. RIGHT CLICK DISABLE
    document.addEventListener('contextmenu', e => e.preventDefault());
});