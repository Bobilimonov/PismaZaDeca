/* === TAILWIND CONFIG === */
window.tailwind.config = {
    theme: {
        extend: {
            fontFamily: {
                serif: ['"Fraunces"', 'serif'],
                sans: ['"Inter"', 'sans-serif'],
            },
            colors: {
                night: {
                    100: '#348888',
                    200: '#348888',
                    300: '#348888',
                },
                gold: {
                    DEFAULT: '#FFD700',
                    light: '#E0B020',
                    glow: 'rgba(200, 150, 12, 0.3)',
                },
                cream: '#FAF6EE',
            },
            backgroundImage: {
                'mesh-gradient': 'radial-gradient(at 0% 0%, hsla(130, 40%, 8%, 1) 0, transparent 50%), radial-gradient(at 50% 0%, hsla(110, 50%, 5%, 1) 0, transparent 50%), radial-gradient(at 100% 0%, hsla(90, 60%, 8%, 1) 0, transparent 50%)',
            },
            animation: {
                'float-slow': 'float 8s ease-in-out infinite',
                'pulse-glow': 'pulseGlow 4s ease-in-out infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-20px)' },
                },
                pulseGlow: {
                    '0%, 100%': { opacity: 0.6, transform: 'scale(1)' },
                    '50%': { opacity: 1, transform: 'scale(1.1)' },
                }
            }
        }
    }
}

/* === SUPABASE CONFIG & AUTH LOGIC === */
const SUPABASE_URL = 'https://ehuixolpofiltajugzmw.supabase.co';
const SUPABASE_KEY = 'sb_publishable_2XgD6ZXQdbnEZWTdWwhcJA_LfeMH04D';
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

let isLoginMode = true;
let isRecoveryMode = false;
let currentUser = null;

// FAQ Logic
function toggleFaq(btn) {
    const parentContainer = btn.parentElement;
    const content = parentContainer.querySelector('.faq-content');
    const icon = btn.querySelector('svg') || btn.querySelector('i');

    // Check if it's currently open
    const isOpen = parentContainer.getAttribute('data-open') === 'true';

    // Close all other FAQ items first (Accordion behavior)
    document.querySelectorAll('#faq .faq-item').forEach(item => {
        if (item !== parentContainer) {
            item.setAttribute('data-open', 'false');
            const otherContent = item.querySelector('.faq-content');
            const otherIcon = item.querySelector('button i, button svg');
            if (otherContent) otherContent.style.gridTemplateRows = '0fr';
            if (otherIcon) otherIcon.style.transform = 'rotate(0deg)';
        }
    });

    // Toggle current item
    if (isOpen) {
        parentContainer.setAttribute('data-open', 'false');
        if (content) content.style.gridTemplateRows = '0fr';
        if (icon) icon.style.transform = 'rotate(0deg)';
    } else {
        parentContainer.setAttribute('data-open', 'true');
        if (content) content.style.gridTemplateRows = '1fr';
        if (icon) icon.style.transform = 'rotate(180deg)';
    }
}
window.toggleFaq = toggleFaq;

// Hero Slider Logic
function scrollHeroes(direction) {
    const container = document.getElementById('heroes-container');
    if (!container) return;

    const card = container.querySelector('.hero-card');
    if (!card) return;

    const cardRect = card.getBoundingClientRect();
    const style = window.getComputedStyle(container);
    const gap = parseInt(style.gap) || 24;

    const scrollAmount = cardRect.width + gap;
    const targetScroll = container.scrollLeft + (direction === 'left' ? -scrollAmount : scrollAmount);
    container.scrollTo({ left: targetScroll, behavior: 'smooth' });
}

function updateHeroArrows() {
    const container = document.getElementById('heroes-container');
    const leftBtn = document.getElementById('hero-scroll-left');
    const rightBtn = document.getElementById('hero-scroll-right');

    if (!container || !leftBtn || !rightBtn) return;

    const scrollLeft = container.scrollLeft;
    const scrollWidth = container.scrollWidth;
    const clientWidth = container.clientWidth;

    const isAtStart = scrollLeft <= 2;
    const isAtEnd = scrollLeft + clientWidth >= scrollWidth - 10;

    leftBtn.classList.remove('hidden', 'opacity-0');
    rightBtn.classList.remove('hidden', 'opacity-0');

    if (isAtStart) {
        leftBtn.style.opacity = '0.3';
        leftBtn.style.pointerEvents = 'none';
    } else {
        leftBtn.style.opacity = '1';
        leftBtn.style.pointerEvents = 'auto';
    }

    if (isAtEnd) {
        rightBtn.style.opacity = '0.3';
        rightBtn.style.pointerEvents = 'none';
    } else {
        rightBtn.style.opacity = '1';
        rightBtn.style.pointerEvents = 'auto';
    }
}

// Pricing Slider Logic
function scrollPricing(direction) {
    const container = document.getElementById('pricing-container');
    if (!container) return;

    const card = container.querySelector('.glass-panel');
    if (!card) return;

    const cardRect = card.getBoundingClientRect();
    const style = window.getComputedStyle(container);
    const gap = parseInt(style.gap) || 24;

    const scrollAmount = cardRect.width + gap;
    const targetScroll = container.scrollLeft + (direction === 'left' ? -scrollAmount : scrollAmount);
    container.scrollTo({ left: targetScroll, behavior: 'smooth' });
}

function updatePricingArrows() {
    const container = document.getElementById('pricing-container');
    const leftBtn = document.getElementById('pricing-scroll-left');
    const rightBtn = document.getElementById('pricing-scroll-right');

    if (!container || !leftBtn || !rightBtn) return;

    // Arrows are only useful when content is scrollable (mobile/tablet)
    const isScrollable = container.scrollWidth > container.clientWidth;

    if (!isScrollable) {
        leftBtn.classList.add('hidden');
        rightBtn.classList.add('hidden');
        return;
    }

    const scrollLeft = container.scrollLeft;
    const scrollWidth = container.scrollWidth;
    const clientWidth = container.clientWidth;

    const isAtStart = scrollLeft <= 10;
    const isAtEnd = scrollLeft + clientWidth >= scrollWidth - 20;

    leftBtn.classList.remove('hidden', 'opacity-0');
    rightBtn.classList.remove('hidden', 'opacity-0');

    if (isAtStart) {
        leftBtn.style.opacity = '0.3';
        leftBtn.style.pointerEvents = 'none';
    } else {
        leftBtn.style.opacity = '1';
        leftBtn.style.pointerEvents = 'auto';
    }

    if (isAtEnd) {
        rightBtn.style.opacity = '0.3';
        rightBtn.style.pointerEvents = 'none';
    } else {
        rightBtn.style.opacity = '1';
        rightBtn.style.pointerEvents = 'auto';
    }
}

// Testimonials Slider Logic
function scrollTestimonials(direction) {
    const container = document.getElementById('testimonials-container');
    if (!container) return;

    const isMobile = window.innerWidth < 768;

    if (isMobile) {
        const card = container.querySelector('.testimonial-card');
        const cardWidth = card ? card.offsetWidth + 32 : 300; // gap-8 is 32px
        const targetScroll = container.scrollLeft + (direction === 'left' ? -cardWidth : cardWidth);
        container.scrollTo({ left: targetScroll, behavior: 'smooth' });
    }
}

function updateTestimonialArrows() {
    const container = document.getElementById('testimonials-container');
    const leftBtn = document.getElementById('testimonial-scroll-left');
    const rightBtn = document.getElementById('testimonial-scroll-right');

    if (!container || !leftBtn || !rightBtn) return;

    // Only show arrows on mobile (< 768px)
    if (window.innerWidth >= 768) {
        leftBtn.classList.add('hidden');
        rightBtn.classList.add('hidden');
        return;
    }

    const scrollLeft = container.scrollLeft;
    const scrollWidth = container.scrollWidth;
    const clientWidth = container.clientWidth;

    const isAtStart = scrollLeft <= 2;
    const isAtEnd = scrollLeft + clientWidth >= scrollWidth - 2;

    leftBtn.classList.remove('hidden', 'opacity-0');
    rightBtn.classList.remove('hidden', 'opacity-0');

    if (isAtStart) {
        leftBtn.style.opacity = '0.3';
        leftBtn.style.pointerEvents = 'none';
    } else {
        leftBtn.style.opacity = '1';
        leftBtn.style.pointerEvents = 'auto';
    }

    if (isAtEnd) {
        rightBtn.style.opacity = '0.3';
        rightBtn.style.pointerEvents = 'none';
    } else {
        rightBtn.style.opacity = '1';
        rightBtn.style.pointerEvents = 'auto';
    }
}

/* --- Hero Modal Logic --- */
const heroStories = {
    'svetulcho': {
        title: 'Светулчо',
        story: 'Живее в Светулково — малко вълшебно градче сред гората, от където пише всеки месец на Вашето дете и разкрива тайните на света.',
        img: 'assets/svetulcho.webp'
    },
    'tatko_svetul': {
        title: 'Татко Светул',
        story: 'Пазителят на светлината — всяка вечер пуска лампичките по тревичките, за да не се страхува никой от тъмното.',
        img: 'assets/tatko_svetul.webp'
    },
    'mama_siqina': {
        title: 'Мама Сияйна',
        story: 'Кулинарният вълшебник на Светулково — миризмата на кифличките ѝ с нектар се усеща из целия град.',
        img: 'assets/mama_siqina.webp'
    },
    'sestrichkata_blqsuchka': {
        title: 'Сестричката Блясъчка',
        story: 'Вечно любопитна, вечно в движение — тя винаги открива нещо, което никой друг не е забелязал.',
        img: 'assets/sestrichkata_blqsuchka.webp'
    },
    'baba_zvezdica': {
        title: 'Баба Звездица',
        story: 'Най-мъдрата баба в Светулково — кърпата на главата ѝ свети в жълто, когато е щастлива.',
        img: 'assets/baba.zvezdica.webp'
    },
    'dqdo_siqn': {
        title: 'Дядо Сиян',
        story: 'Астроном с очила, с които вижда и звездите, и най-малките кристали в пръстта.',
        img: 'assets/dqdo_siqn.webp'
    },
    'brumbura_brum': {
        title: 'Бръмбарът Бръм',
        story: 'Главният пощальон — пренася пратки двойно по-големи от него, дори през най-гъстата мъгла.',
        img: 'assets/brumbura_brum.webp'
    },
    'shturecut_zvunko': {
        title: 'Щурецът Звънко',
        story: 'Душата на музиката — свири на специална цигулка и превръща вятъра в мелодия.',
        img: 'assets/shturecut_zvunko.webp'
    },
    'paqka_nishko': {
        title: 'Паякът Нишко',
        story: 'Главният архитект на Светулково — паяжините му са произведения на изкуството, макар той да не го признава.',
        img: 'assets/paqka_nishko.webp'
    }
};

function openHeroModal(heroKey) {
    console.log("Opening hero modal for:", heroKey);
    const modal = document.getElementById('hero-modal');
    const content = document.getElementById('hero-modal-content');
    const data = heroStories[heroKey];
    if (!data) {
        console.error("Hero story not found for key:", heroKey);
        return;
    }
    const modalImg = document.getElementById('modal-img');

    document.getElementById('modal-title').textContent = data.title;
    document.getElementById('modal-story').textContent = data.story;
    modalImg.src = data.img;

    if (heroKey === 'tatko_svetul') {
        modalImg.className = 'w-full h-full object-contain p-2';
    } else {
        modalImg.className = 'w-full h-full object-cover';
    }

    modal.classList.remove('hidden');
    modal.classList.add('flex');

    // Fix layout shift by compensating for scrollbar width
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.paddingRight = `${scrollbarWidth}px`;
    document.body.style.overflow = 'hidden'; // Lock background scroll

    // Smooth appearance
    setTimeout(() => {
        modal.classList.add('opacity-100');
        modal.classList.remove('opacity-0');
        if (content) {
            content.classList.remove('scale-95');
            content.classList.add('scale-100');
        }
    }, 10);

    if (window.lucide) lucide.createIcons();
}

function closeHeroModal() {
    const modal = document.getElementById('hero-modal');
    const content = document.getElementById('hero-modal-content');
    if (!modal) return;

    modal.classList.replace('opacity-100', 'opacity-0');
    if (content) {
        content.classList.remove('scale-100');
        content.classList.add('scale-95');
    }
    setTimeout(() => {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        document.body.style.overflow = ''; // Restore background scroll
        document.body.style.paddingRight = ''; // Restore padding shift
    }, 300);
}

// Auth state listener
supabaseClient.auth.onAuthStateChange((event, session) => {
    console.log("Auth Event:", event);
    if (event === 'PASSWORD_RECOVERY') {
        isRecoveryMode = true;
        handleRecoveryFlow();
    }
    if (session) {
        currentUser = session.user;
        updateUserUI(currentUser);
    } else {
        currentUser = null;
        updateUserUI(null);
    }
});

function handleRecoveryFlow() {
    isRecoveryMode = true;
    openAuthModal();
    showRecoveryUI();
    showMagicalToast("Добре дошли отново! Моля, задайте вашата нова парола.", "key");
    // Clean the hash so a refresh doesn't keep showing the modal
    setTimeout(() => {
        window.history.replaceState({}, document.title, window.location.pathname);
    }, 1000);
}

function showRecoveryUI() {
    const title = document.getElementById('auth-modal-title');
    const desc = document.getElementById('auth-modal-desc');
    const submitText = document.getElementById('auth-submit-text');
    const toggleText = document.getElementById('auth-toggle-text');
    const toggleBtn = document.getElementById('auth-toggle-btn');
    const googleBtn = document.getElementById('google-signin-btn');
    const orDivider = googleBtn?.nextElementSibling;

    const wrapFullName = document.getElementById('wrapper-fullname');
    const wrapPhone = document.getElementById('wrapper-phone');
    const wrapEmail = document.getElementById('wrapper-email');
    const wrapPass = document.getElementById('wrapper-password');
    const wrapConfirm = document.getElementById('wrapper-password-confirm');
    const wrapForgot = document.getElementById('wrapper-forgot-password');
    const wrapTerms = document.getElementById('wrapper-terms');

    // UI Transformation
    title.textContent = "Възстановяване на магията";
    desc.textContent = "Вашият достъп е възстановен. Моля, изберете силна нова парола.";
    submitText.textContent = "Запази Новата Парола";

    // Hide everything else
    if (toggleText) toggleText.classList.add('hidden');
    if (toggleBtn) toggleBtn.classList.add('hidden');
    if (googleBtn) googleBtn.classList.add('hidden');
    if (orDivider && orDivider.innerText.toLowerCase().includes('или')) orDivider.classList.add('hidden');

    wrapFullName.classList.add('hidden');
    wrapPhone.classList.add('hidden');
    wrapEmail.classList.add('hidden');
    wrapForgot.classList.add('hidden');
    if (wrapTerms) wrapTerms.classList.add('hidden');

    // Expand password fields to full width
    wrapPass.classList.remove('hidden');
    wrapPass.classList.add('sm:col-span-2');
    wrapConfirm.classList.remove('hidden');
    wrapConfirm.classList.add('sm:col-span-2');

    document.getElementById('auth-password').required = true;
    document.getElementById('auth-password-confirm').required = true;
    document.getElementById('auth-email').required = false;

    // Auto focus on the first field
    setTimeout(() => document.getElementById('auth-password').focus(), 500);
}

function handleAuthClick(e) {
    if (e) e.stopPropagation(); // Avoid triggering the global click listener
    if (currentUser) {
        const dropdown = document.getElementById('auth-dropdown');
        if (dropdown.classList.contains('hidden')) {
            dropdown.classList.remove('hidden');
            requestAnimationFrame(() => dropdown.classList.remove('opacity-0'));
        } else {
            dropdown.classList.add('opacity-0');
            setTimeout(() => dropdown.classList.add('hidden'), 200);
        }
    } else {
        openAuthModal();
    }
}

// Global click listener to close dropdown when clicking outside
window.addEventListener('click', (e) => {
    const dropdown = document.getElementById('auth-dropdown');
    const authContainer = document.getElementById('auth-container');
    if (!dropdown || !authContainer) return;

    if (!authContainer.contains(e.target) && !dropdown.classList.contains('hidden')) {
        dropdown.classList.add('opacity-0');
        setTimeout(() => dropdown.classList.add('hidden'), 200);
    }
});

async function handleSignOut() {
    try {
        await supabaseClient.auth.signOut();
        // If we are on index.html, we stay there, if elsewhere, go to index
        if (window.location.pathname.includes('index')) {
            showMagicalToast("До нови срещи в магическата гора!", "sparkles");
            updateUserUI(null);
            document.getElementById('auth-dropdown').classList.add('opacity-0');
            setTimeout(() => document.getElementById('auth-dropdown').classList.add('hidden'), 200);
        } else {
            window.location.href = 'index.html?logout=true';
        }
    } catch (err) {
        console.error("Logout error:", err);
    }
}

// Magical Toast System
function injectToastStyles() {
    if (document.getElementById('magical-toast-styles')) return;
    const style = document.createElement('style');
    style.id = 'magical-toast-styles';
    style.innerHTML = `
        .magical-toast {
            position: fixed;
            bottom: 2rem;
            left: 50%;
            transform: translateX(-50%) translateY(100px);
            background: rgba(10, 25, 47, 0.8);
            backdrop-filter: blur(12px);
            border: 1px solid rgba(255, 215, 0, 0.3);
            padding: 1rem 1.5rem;
            border-radius: 1rem;
            color: #FFD700;
            font-family: 'Fraunces', serif;
            display: flex;
            items-center;
            gap: 0.75rem;
            z-index: 10000;
            box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.5), 0 0 20px rgba(255, 215, 0, 0.1);
            transition: all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            opacity: 0;
            pointer-events: none;
        }
        .magical-toast.show {
            transform: translateX(-50%) translateY(0);
            opacity: 1;
        }
    `;
    document.head.appendChild(style);
}

function showMagicalToast(message, iconName = 'sparkles') {
    injectToastStyles();
    const toast = document.createElement('div');
    toast.className = 'magical-toast';
    toast.innerHTML = `
        <i data-lucide="${iconName}" class="w-5 h-5"></i>
        <span class="text-sm font-medium">${message}</span>
    `;
    document.body.appendChild(toast);
    lucide.createIcons();

    // Trigger animation
    requestAnimationFrame(() => {
        toast.classList.add('show');
    });

    // Remove
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 500);
    }, 4000);
}
window.showMagicalToast = showMagicalToast;

async function handleGoogleSignIn() {
    try {
        const { error } = await supabaseClient.auth.signInWithOAuth({
            provider: 'google',
            options: { redirectTo: window.location.origin }
        });
        if (error) throw error;
    } catch (error) {
        const errorDiv = document.getElementById('auth-error');
        errorDiv.textContent = "Google Sign In Error: " + error.message;
        errorDiv.classList.remove('hidden');
    }
}

function togglePasswordVisibility(inputId, iconId) {
    const input = document.getElementById(inputId);
    const icon = document.getElementById(iconId);
    if (input.type === 'password') {
        input.type = 'text';
        icon.setAttribute('data-lucide', 'eye-off');
    } else {
        input.type = 'password';
        icon.setAttribute('data-lucide', 'eye');
    }
    lucide.createIcons();
}

function validatePassword(password, confirmPassword, isRegister) {
    if (!isRegister) return null;
    if (password.length < 8) return "Паролата трябва да е поне 8 символа.";
    if (!/[a-zA-Z]/.test(password)) return "Паролата трябва да съдържа поне една буква.";
    if (password !== confirmPassword) return "Паролите не съвпадат.";
    return null;
}

function openAuthModal() {
    const modal = document.getElementById('auth-modal');
    const content = document.getElementById('auth-modal-content');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden'; // Lock background scroll
    requestAnimationFrame(() => {
        modal.classList.remove('opacity-0');
        content.classList.remove('scale-95');
        content.classList.add('scale-100');
    });
    document.getElementById('auth-error').classList.add('hidden');
}

function closeAuthModal(forceClose = false) {
    // Block closing when in recovery mode — user MUST set a new password first
    if (isRecoveryMode && !forceClose) {
        const content = document.getElementById('auth-modal-content');
        content.classList.remove('shake');
        void content.offsetWidth; // trigger reflow
        content.classList.add('shake');
        showMagicalToast("Моля, задайте нова парола преди да продължите.", "lock");
        return;
    }

    const modal = document.getElementById('auth-modal');
    const content = document.getElementById('auth-modal-content');
    modal.classList.add('opacity-0');
    content.classList.remove('scale-100');
    content.classList.add('scale-95');
    setTimeout(() => {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        document.body.style.overflow = ''; // Restore background scroll
        document.getElementById('auth-form').reset();
        document.getElementById('auth-error').classList.add('hidden');
        ['auth-password', 'auth-password-confirm'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.type = 'password';
        });
        ['auth-password-eye', 'auth-password-confirm-eye'].forEach(id => {
            const icon = document.getElementById(id);
            if (icon) icon.setAttribute('data-lucide', 'eye');
        });
        lucide.createIcons();
    }, 300);
}

async function handleForgotPassword() {
    const email = document.getElementById('auth-email').value;
    const errorDiv = document.getElementById('auth-error');
    errorDiv.classList.add('hidden');
    if (!email) {
        errorDiv.textContent = "Моля, въведете вашия имейл адрес първо.";
        errorDiv.classList.remove('hidden');
        return;
    }
    try {
        const submitBtn = document.getElementById('auth-submit-btn');
        const prevText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = "Изпращане...";
        const { error } = await supabaseClient.auth.resetPasswordForEmail(email, {
            redirectTo: window.location.origin + '/index.html'
        });
        submitBtn.disabled = false;
        submitBtn.innerHTML = prevText;
        if (error) throw error;
        showMagicalToast("Изпратихме линк за възстановяване на вашия имейл! ✉️", "mail");
        setTimeout(() => {
            closeAuthModal(true);
        }, 500);
    } catch (error) {
        errorDiv.textContent = "Грешка: " + error.message;
        errorDiv.classList.remove('hidden');
    }
}

function toggleAuthMode() {
    if (isRecoveryMode) return;
    isLoginMode = !isLoginMode;
    const title = document.getElementById('auth-modal-title');
    const desc = document.getElementById('auth-modal-desc');
    const submitText = document.getElementById('auth-submit-text');
    const toggleText = document.getElementById('auth-toggle-text');
    const toggleBtn = document.getElementById('auth-toggle-btn');
    const googleText = document.getElementById('auth-google-text');

    const wrapFullName = document.getElementById('wrapper-fullname');
    const wrapPhone = document.getElementById('wrapper-phone');
    const wrapEmail = document.getElementById('wrapper-email');
    const wrapPass = document.getElementById('wrapper-password');
    const wrapConfirm = document.getElementById('wrapper-password-confirm');
    const wrapForgot = document.getElementById('wrapper-forgot-password');
    const wrapTerms = document.getElementById('wrapper-terms');

    if (isLoginMode) {
        title.textContent = "Добре дошли в Гората";
        desc.textContent = "Влезте, за да отключите магията.";
        submitText.textContent = "Вход";
        toggleText.textContent = "Нямате профил?";
        toggleBtn.textContent = "Регистрирайте се";
        googleText.textContent = "Вход с Google";
        wrapFullName.classList.add('hidden');
        wrapPhone.classList.add('hidden');
        wrapConfirm.classList.add('hidden');
        wrapForgot.classList.remove('hidden');
        if (wrapTerms) wrapTerms.classList.add('hidden');
        wrapEmail.classList.add('sm:col-span-2');
        wrapPass.classList.add('sm:col-span-2');
        document.getElementById('auth-fullname').required = false;
        document.getElementById('auth-password-confirm').required = false;
    } else {
        title.textContent = "Създай Профил";
        desc.textContent = "Присъединете се към нашата магическа история.";
        submitText.textContent = "Регистрация";
        toggleText.textContent = "Вече имате профил?";
        toggleBtn.textContent = "Влезте";
        googleText.textContent = "Регистрация с Google";
        wrapFullName.classList.remove('hidden');
        wrapPhone.classList.remove('hidden');
        wrapConfirm.classList.remove('hidden');
        wrapForgot.classList.add('hidden');
        if (wrapTerms) wrapTerms.classList.remove('hidden');
        wrapEmail.classList.remove('sm:col-span-2');
        wrapPass.classList.remove('sm:col-span-2');
        document.getElementById('auth-fullname').required = true;
        document.getElementById('auth-password-confirm').required = true;
    }
}

async function handleAuthSubmit(e) {
    e.preventDefault();
    const email = document.getElementById('auth-email').value;
    const password = document.getElementById('auth-password').value;
    const submitText = document.getElementById('auth-submit-text');
    const loadingIcon = document.getElementById('auth-loading');
    const submitBtn = document.getElementById('auth-submit-btn');
    const errorDiv = document.getElementById('auth-error');

    errorDiv.classList.add('hidden');
    submitBtn.disabled = true;
    submitText.classList.add('opacity-0');
    loadingIcon.classList.remove('hidden');
    submitBtn.classList.add('btn-magic-loading');

    const authModalContent = document.getElementById('auth-modal-content');
    const showError = (msg) => {
        errorDiv.textContent = msg;
        errorDiv.classList.remove('hidden');

        // Shake animation
        authModalContent.classList.remove('shake');
        void authModalContent.offsetWidth; // trigger reflow
        authModalContent.classList.add('shake');

        setTimeout(() => {
            authModalContent.classList.remove('shake');
        }, 500);
    };

    try {
        if (isRecoveryMode) {
            const confirmPass = document.getElementById('auth-password-confirm').value;
            const validationError = validatePassword(password, confirmPass, true);
            if (validationError) {
                showError(validationError);
                return;
            }
            const { error } = await supabaseClient.auth.updateUser({ password: password });
            if (error) throw error;
            isRecoveryMode = false;
            closeAuthModal(true);
            showMagicalToast("Паролата е променена успешно! ✨", "check-circle");
        } else if (isLoginMode) {
            const { error } = await supabaseClient.auth.signInWithPassword({ email, password });
            if (error) throw error;
            closeAuthModal();
        } else {
            const fullName = document.getElementById('auth-fullname').value;
            const phone = document.getElementById('auth-phone').value;
            const confirmPass = document.getElementById('auth-password-confirm').value;
            const termsChecked = document.getElementById('auth-terms')?.checked;

            if (!termsChecked) {
                showError("Трябва да се съгласите с Общите условия и Политиката за поверителност.");
                return;
            }

            const validationError = validatePassword(password, confirmPass, true);
            if (validationError) {
                showError(validationError);
                return;
            }
            const { error } = await supabaseClient.auth.signUp({
                email, password, options: { data: { full_name: fullName, phone } }
            });
            if (error) throw error;
            closeAuthModal();
            alert("Регистрацията е успешна!");
        }
    } catch (error) {
        let msg = error.message;
        if (msg.includes("User already registered")) msg = "Този имейл вече е регистриран.";
        if (msg.includes("Invalid login credentials")) msg = "Грешен имейл или парола.";
        showError(msg);
    } finally {
        submitBtn.disabled = false;
        submitText.classList.remove('opacity-0');
        loadingIcon.classList.add('hidden');
        submitBtn.classList.remove('btn-magic-loading');
    }
}

function updateUserUI(user) {
    const authTooltip = document.getElementById('auth-tooltip');
    const authName = document.getElementById('auth-user-name');
    const authIcon = document.querySelector('#auth-toggle i');
    const notifBtn = document.getElementById('notif-toggle');
    if (user) {
        let displayName = user.user_metadata?.full_name || user.email.split('@')[0];
        if (authTooltip) authTooltip.textContent = 'профил';
        if (authName) authName.textContent = displayName;
        if (authIcon) {
            authIcon.classList.add('user-glow');
        }
        if (notifBtn) {
            notifBtn.classList.remove('hidden');
        }
        checkUnreadNotifications(user.id);
    } else {
        if (authTooltip) authTooltip.textContent = 'Вход';
        if (authName) authName.textContent = '...';
        if (authIcon) {
            authIcon.classList.remove('user-glow');
        }
        if (notifBtn) notifBtn.classList.add('hidden');
    }
}

async function checkUnreadNotifications(userId) {
    const navDot = document.getElementById('nav-notif-dot');
    const dropdownDot = document.getElementById('dropdown-notif-dot');

    try {
        const { data, count, error } = await supabaseClient
            .from('notifications')
            .select('*', { count: 'exact', head: true })
            .eq('user_id', userId)
            .is('read_at', null);

        if (error) {
            // It might fail if the table doesn't exist yet, ignore
            return;
        }

        if (count > 0) {
            if (navDot) navDot.classList.remove('hidden');
            if (dropdownDot) dropdownDot.classList.remove('hidden');
        } else {
            if (navDot) navDot.classList.add('hidden');
            if (dropdownDot) dropdownDot.classList.add('hidden');
        }
    } catch (err) {
        console.warn("Could not fetch notification count:", err.message);
    }
}

// Cursor State
let isCursorEnabled = localStorage.getItem('customCursor') !== 'disabled';
function updateCursorState() {
    const cursorDot = document.getElementById('cursor-dot');
    const cursorToggle = document.getElementById('cursor-toggle');
    if (isCursorEnabled) {
        document.body.style.cursor = 'none';
        if (cursorDot) cursorDot.style.display = 'block';
        document.body.classList.remove('no-custom-cursor');
    } else {
        document.body.style.cursor = 'auto';
        if (cursorDot) cursorDot.style.display = 'none';
        document.body.classList.add('no-custom-cursor');
    }
    if (cursorToggle) cursorToggle.style.opacity = isCursorEnabled ? '1' : '0.5';
}

function createParticle(x, y) {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    const size = Math.random() * 4 + 1;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.left = `${x}px`;
    particle.style.top = `${y}px`;
    const destX = (Math.random() - 0.5) * 20;
    const destY = (Math.random() - 0.5) * 20;
    particle.style.setProperty('--x', `${destX}px`);
    particle.style.setProperty('--y', `${destY}px`);
    document.body.appendChild(particle);
    setTimeout(() => particle.remove(), 1000);
}

// Cookie Consent
function acceptCookies(type) {
    const banner = document.getElementById('cookie-banner');
    if (!banner) return;
    localStorage.setItem('cookieConsent', type);
    banner.classList.add('translate-y-full', 'opacity-0');
    setTimeout(() => { banner.style.display = 'none'; }, 500);
}

// Global detection for Recovery Links (Backup for onAuthStateChange)
function checkInitialAuthParams() {
    const hash = window.location.hash;
    if (hash && hash.includes('type=recovery')) {
        console.log("Recovery type detected in URL hash");
        setTimeout(handleRecoveryFlow, 500);
    } else if (hash && hash.includes('error=')) {
        // Handle common auth errors like expired links
        const params = new URLSearchParams(hash.substring(1));
        const errorMsg = params.get('error_description') || params.get('error');
        if (errorMsg.includes('expired')) {
            showMagicalToast("Този линк е изтекъл. Моля, поискайте нов.", "alert-circle");
            window.history.replaceState({}, document.title, window.location.pathname);
        }
    }
}

// Initialization Logic
document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    AOS.init({ duration: 1000, once: false, mirror: true, offset: 50, easing: 'ease-out-back' });

    // Mobile Menu Logic
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenuOverlay = document.getElementById('mobile-menu-overlay');
    const mobileMenuClose = document.getElementById('mobile-menu-close');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    function openMobileMenu() {
        if (mobileMenuOverlay) {
            mobileMenuOverlay.classList.remove('opacity-0', 'pointer-events-none');
            // Disable body scroll when menu is open
            document.body.style.overflow = 'hidden';
            if (window.lucide) lucide.createIcons();
        }
    }

    function closeMobileMenu() {
        if (mobileMenuOverlay) {
            mobileMenuOverlay.classList.add('opacity-0', 'pointer-events-none');
            // Re-enable body scroll
            document.body.style.overflow = '';
        }
    }

    if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', openMobileMenu);
    if (mobileMenuClose) mobileMenuClose.addEventListener('click', closeMobileMenu);

    // Auto-close menu when a link is clicked
    mobileLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    // Parallax
    const bg = document.getElementById('hero-bg');
    let parallaxTicking = false;
    function updateParallaxStyle() {
        if (bg) {
            const s = window.scrollY;
            if (s < 1200) bg.style.transform = `translate3d(0,${s * 0.3}px,0)`;
        }
        parallaxTicking = false;
    }
    window.addEventListener('scroll', () => {
        if (!parallaxTicking) {
            requestAnimationFrame(updateParallaxStyle);
            parallaxTicking = true;
        }
    }, { passive: true });

    // Interactive Hero Parallax
    const heroSection = document.getElementById('hero');
    const fireflyContainer = document.getElementById('firefly-container');
    const starsLayer = document.getElementById('stars-layer');
    if (heroSection && fireflyContainer && starsLayer) {
        heroSection.addEventListener('mousemove', (e) => {
            const { clientX, clientY } = e;
            const { innerWidth, innerHeight } = window;
            const xVal = (clientX - innerWidth / 2) / 25;
            const yVal = (clientY - innerHeight / 2) / 25;
            fireflyContainer.style.transform = `rotateY(${xVal}deg) rotateX(${-yVal}deg) translateX(${xVal}px) translateY(${yVal}px)`;
            starsLayer.style.transform = `translateX(${-xVal * 2}px) translateY(${-yVal * 2}px)`;
        });
        heroSection.addEventListener('mouseleave', () => {
            fireflyContainer.style.transform = 'rotateY(0) rotateX(0) translateX(0) translateY(0)';
            starsLayer.style.transform = 'translateX(0) translateY(0)';
        });
    }

    // Hero Slider
    const container = document.getElementById('heroes-container');
    if (container) {
        container.addEventListener('scroll', updateHeroArrows);
        window.addEventListener('resize', updateHeroArrows);
        setTimeout(updateHeroArrows, 100);
    }

    // Pricing Slider
    const pricingContainer = document.getElementById('pricing-container');
    if (pricingContainer) {
        pricingContainer.addEventListener('scroll', updatePricingArrows);
        window.addEventListener('resize', updatePricingArrows);
        setTimeout(updatePricingArrows, 100);
    }

    // Pricing Scroll Buttons
    const pricingLeft = document.getElementById('pricing-scroll-left');
    const pricingRight = document.getElementById('pricing-scroll-right');
    if (pricingLeft) pricingLeft.addEventListener('click', () => scrollPricing('left'));
    if (pricingRight) pricingRight.addEventListener('click', () => scrollPricing('right'));

    // Testimonials Slider
    const testimonialsContainer = document.getElementById('testimonials-container');
    if (testimonialsContainer) {
        testimonialsContainer.addEventListener('scroll', updateTestimonialArrows);
        window.addEventListener('resize', updateTestimonialArrows);
        setTimeout(updateTestimonialArrows, 150);
    }

    // Reveal on Scroll
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal-tile').forEach((el) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.8s ease-out';
        revealObserver.observe(el);
    });

    // Cursor
    document.addEventListener('mousemove', (e) => {
        const { clientX: x, clientY: y } = e;
        const cursorDot = document.getElementById('cursor-dot');
        if (cursorDot) {
            cursorDot.style.left = `${x}px`;
            cursorDot.style.top = `${y}px`;
        }
        if (isCursorEnabled && Math.random() > 0.5) createParticle(x, y);
    });

    // Initial Auth Session Check
    supabaseClient.auth.getSession().then(({ data: { session } }) => {
        if (session) updateUserUI(session.user);
        // Special check for recovery links
        checkInitialAuthParams();
    });

    // Plan Interception
    document.querySelectorAll('a[href^="order.html?plan"]').forEach(link => {
        link.addEventListener('click', (e) => {
            if (!currentUser) {
                e.preventDefault();
                if (isLoginMode) toggleAuthMode();
                openAuthModal();
            }
        });
    });

    // Check for logout message
    if (window.location.search.includes('logout=true')) {
        setTimeout(() => {
            showMagicalToast("Успешно излязохте от профила си. До нови срещи!", "log-out");
            // Clean URL without refresh
            const url = new URL(window.location);
            url.searchParams.delete('logout');
            window.history.replaceState({}, '', url);
        }, 1000);
    }

    // Event Listeners for UI Optimizations
    const authToggle = document.getElementById('auth-toggle');
    if (authToggle) authToggle.addEventListener('click', handleAuthClick);

    const signOutBtn = document.getElementById('sign-out-btn');
    if (signOutBtn) signOutBtn.addEventListener('click', handleSignOut);

    const notifToggle = document.getElementById('notif-toggle');
    if (notifToggle) {
        notifToggle.addEventListener('click', () => {
            window.location.href = 'profile.html#notifications-container';
        });
    }

    const viewStoryBtn = document.getElementById('view-story-btn');
    if (viewStoryBtn) {
        viewStoryBtn.addEventListener('click', () => {
            const hero = document.getElementById('hero');
            if (hero) hero.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
    }

    const scrollLeftBtn = document.getElementById('hero-scroll-left');
    const scrollRightBtn = document.getElementById('hero-scroll-right');
    if (scrollLeftBtn) scrollLeftBtn.addEventListener('click', () => scrollHeroes('left'));
    if (scrollRightBtn) scrollRightBtn.addEventListener('click', () => scrollHeroes('right'));

    const testScrollLeftBtn = document.getElementById('testimonial-scroll-left');
    const testScrollRightBtn = document.getElementById('testimonial-scroll-right');
    if (testScrollLeftBtn) testScrollLeftBtn.addEventListener('click', () => scrollTestimonials('left'));
    if (testScrollRightBtn) testScrollRightBtn.addEventListener('click', () => scrollTestimonials('right'));

    // Hero Cards listeners
    document.querySelectorAll('.hero-card').forEach(card => {
        card.addEventListener('click', () => {
            const heroId = card.getAttribute('data-hero-id');
            if (heroId) openHeroModal(heroId);
        });
    });

    // FAQ delegation
    const faqContainer = document.getElementById('faq');
    if (faqContainer) {
        faqContainer.addEventListener('click', (e) => {
            const btn = e.target.closest('.faq-btn');
            if (btn) toggleFaq(btn);
        });
    }

    // Auth Modal listeners
    const authOverlay = document.getElementById('auth-modal-overlay');
    const closeAuthBtn = document.getElementById('close-auth-modal');
    if (authOverlay) authOverlay.addEventListener('click', closeAuthModal);
    if (closeAuthBtn) closeAuthBtn.addEventListener('click', closeAuthModal);

    const googleBtn = document.getElementById('google-signin-btn');
    if (googleBtn) googleBtn.addEventListener('click', handleGoogleSignIn);

    const forgotPassBtn = document.getElementById('forgot-password-btn');
    if (forgotPassBtn) forgotPassBtn.addEventListener('click', handleForgotPassword);

    const authTypeToggle = document.getElementById('auth-toggle-btn');
    if (authTypeToggle) authTypeToggle.addEventListener('click', toggleAuthMode);

    // Password Visibility togglers
    document.querySelectorAll('.password-toggle-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const inputId = btn.getAttribute('data-password-target');
            const iconId = btn.getAttribute('data-password-eye');
            togglePasswordVisibility(inputId, iconId);
        });
    });

    // Hero Modal listeners
    const heroOverlay = document.getElementById('hero-modal-overlay');
    const closeHeroBtn = document.getElementById('close-hero-modal');
    if (heroOverlay) heroOverlay.addEventListener('click', closeHeroModal);
    if (closeHeroBtn) closeHeroBtn.addEventListener('click', closeHeroModal);

    // Cookie Banner
    const cookieBanner = document.getElementById('cookie-banner');
    if (cookieBanner) {
        cookieBanner.addEventListener('click', (e) => {
            const btn = e.target.closest('[data-cookie-type]');
            if (btn) {
                const type = btn.getAttribute('data-cookie-type');
                acceptCookies(type);
            }
        });
    }

    updateCursorState();
});

// Cursor Toggle click listener (outside main DOMContentLoaded for reliability)
window.addEventListener('load', () => {
    const cursorToggle = document.getElementById('cursor-toggle');
    if (cursorToggle) {
        cursorToggle.addEventListener('click', () => {
            isCursorEnabled = !isCursorEnabled;
            localStorage.setItem('customCursor', isCursorEnabled ? 'enabled' : 'disabled');
            updateCursorState();
        });
    }

    // Cookie Banner show
    const banner = document.getElementById('cookie-banner');
    if (banner && !localStorage.getItem('cookieConsent')) {
        setTimeout(() => banner.classList.remove('translate-y-full'), 1000);
    }

    // Page Loader hide
    const loader = document.getElementById('page-loader');
    if (loader) {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => loader.style.display = 'none', 500);
        }, 300);
    }
});

// Sign out click handler defined globally
window.handleSignOut = handleSignOut;
