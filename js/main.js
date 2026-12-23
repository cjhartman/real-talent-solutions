// Real Talent Solutions (RTS) — minimal client-side JS

(function () {
    // 1. Mobile navigation drawer
    const toggle = document.querySelector('.menu-toggle');
    const drawer = document.querySelector('.mobile-drawer');

    if (toggle && drawer) {
        toggle.addEventListener('click', () => {
            const isOpen = drawer.classList.toggle('open');
            toggle.setAttribute('aria-expanded', String(isOpen));
            toggle.textContent = isOpen ? 'Close' : 'Menu';
        });
    }

    // 2. Dynamic copyright year
    document.querySelectorAll('[data-year]').forEach((el) => {
        el.textContent = new Date().getFullYear();
    });

    // 3. One-click copy email button on contact page
    const copyBtn = document.getElementById('copy-email-btn');
    if (copyBtn) {
        copyBtn.addEventListener('click', async () => {
            const email = copyBtn.dataset.email || 'hello@realtalentsolution.com';
            const status = document.getElementById('copy-status');
            const originalLabel = copyBtn.textContent;

            try {
                await navigator.clipboard.writeText(email);
            } catch {
                const temp = document.createElement('textarea');
                temp.value = email;
                temp.style.position = 'fixed';
                temp.style.opacity = '0';
                document.body.appendChild(temp);
                temp.select();
                document.execCommand('copy');
                document.body.removeChild(temp);
            }

            copyBtn.textContent = 'Copied!';
            if (status) {
                status.textContent = `${email} copied to your clipboard.`;
            }

            setTimeout(() => {
                copyBtn.textContent = originalLabel;
            }, 2200);
        });
    }
})();
