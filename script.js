// --- CONTACT & REPO LINKS (not exposed in HTML) ---
const contactEmail = 'eugene.linkin@gmail.com';
const repoLinks = [
    'https://github.com/Passe-Sleeper/aws-elastic-beanstalk-rds-app',
    'https://github.com/Passe-Sleeper/Final-Year-Project',
    'https://github.com/Passe-Sleeper/cloud-performance-benchmark'
];

// --- PORTRAIT ---
fetch('portrait.txt')
    .then(res => res.text())
    .then(data => {
        document.getElementById('portrait').src = data.trim();
    });

// --- TYPED EFFECT ---
const roles = ["Data Scientist", "AI Engineer", "Business Intelligence", "Backend Developer", "Cloud Enthusiast"];
let roleIndex = 0, charIndex = 0, isDeleting = false;
const typedOutput = document.getElementById('typed-output');

function type() {
    const currentRole = roles[roleIndex];
    if (isDeleting) {
        typedOutput.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typedOutput.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
    }
    let typeSpeed = isDeleting ? 50 : 100;
    if (!isDeleting && charIndex === currentRole.length) { typeSpeed = 2000; isDeleting = true; }
    else if (isDeleting && charIndex === 0) { isDeleting = false; roleIndex = (roleIndex + 1) % roles.length; typeSpeed = 500; }
    setTimeout(type, typeSpeed);
}
document.addEventListener('DOMContentLoaded', type);

// --- COPY TO CLIPBOARD ---
function copyToClipboard(text, message) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => showToast(message)).catch(() => fallbackCopy(text, message));
    } else {
        fallbackCopy(text, message);
    }
}

function fallbackCopy(text, message) {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.style.position = "fixed";
    textArea.style.opacity = "0";
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand("copy");
    textArea.remove();
    showToast(message);
}

// --- TOAST ---
function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');
    toastMessage.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

// --- REPO LINKS ---
document.querySelectorAll('.project-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const idx = link.getAttribute('data-repo');
        if (repoLinks[idx]) window.open(repoLinks[idx], '_blank', 'noopener');
    });
});

// --- TIMELINE TOGGLE (click + keyboard) ---
function toggleTimeline(element) {
    const isActive = element.classList.contains('active');
    document.querySelectorAll('.timeline-item').forEach(item => {
        item.classList.remove('active');
        item.setAttribute('aria-expanded', 'false');
    });
    if (!isActive) {
        element.classList.add('active');
        element.setAttribute('aria-expanded', 'true');
    }
}

document.querySelectorAll('.timeline-item').forEach(item => {
    item.addEventListener('click', () => toggleTimeline(item));
    item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleTimeline(item);
        }
    });
});   
