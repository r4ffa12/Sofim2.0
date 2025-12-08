/* --- Preloader --- */
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
        preloader.classList.add('hidden');
    }, 500);
});


/* --- Menu Hamburguer --- */
const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');
const header = document.getElementById('main-header');

if (menuToggle && navMenu) {
    const closeMenu = () => {
        navMenu.classList.remove('active');
        menuToggle.classList.remove('active');
    };

    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        menuToggle.classList.toggle('active');
    });

    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', (e) => {
        if (navMenu.classList.contains('active')) {
            if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
                if (window.innerWidth <= 1024) {
                    closeMenu();
                }
            }
        }
    });
}


/* --- Animação de Scroll (Intersection Observer) --- */

/* 1.1. Efeito de Sticky Header Dinâmico */
if (header) {
    let lastScrollTop = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset || document.documentElement.scrollTop;
        
        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        if (currentScroll > lastScrollTop && currentScroll > 200) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }
        lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
    }, false);
}

/* 1.2. Destaque de Navegação Ativa (Intersection Observer) */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('#nav-menu a');

const options = {
    root: null,
    rootMargin: '0px 0px -70% 0px',
    threshold: 0
};

const observerNav = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navLinks.forEach(link => link.classList.remove('active'));
            const activeLink = document.querySelector(`#nav-menu a[href="#${entry.target.id}"]`);
            if (activeLink) {
                activeLink.classList.add('active');
            }
        }
    });
}, options);

sections.forEach(section => {
    observerNav.observe(section);
});


const elementsToAnimate = document.querySelectorAll('.animate-on-scroll');

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: "0px 0px -10% 0px"
});

elementsToAnimate.forEach(element => {
    observer.observe(element);
});


// ---------------------- FORMULÁRIO AJAX ----------------------
document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("contactForm");
    if (!form) return;

    const submitButton = form.querySelector('button[type="submit"]');
    const originalButtonText = submitButton.textContent;

    form.addEventListener("submit", async function (e) {
        e.preventDefault();

        // Desabilita o botão durante o envio
        submitButton.disabled = true;
        submitButton.textContent = "Enviando...";

        const data = {
            nome: form.nome.value.trim(),
            email: form.email.value.trim(),
            telefone: form.telefone.value.trim()
        };

        // Validação básica no frontend
        if (!data.nome || !data.email) {
            alert("Por favor, preencha nome e e-mail.");
            submitButton.disabled = false;
            submitButton.textContent = originalButtonText;
            return;
        }

        try {
            // ⚠️ COLE AQUI A URL DA SUA IMPLANTAÇÃO (termina com /exec)
            const URL_GOOGLE_SCRIPT = "https://script.google.com/macros/s/AKfycbyL7sKsAUs4WvqckXdN10tSHUPuB7DfGKoMyjndoMW5agtzjUCJXPKzvQQQrLZXqyakbg/exec";
            
            const response = await fetch(URL_GOOGLE_SCRIPT, {
                redirect: "follow",
                method: "POST",
                headers: {
                    "Content-Type": "text/plain;charset=utf-8"
                },
                body: JSON.stringify(data)
            });

            alert("✅ Mensagem enviada com sucesso!\n\nEntraremos em contato em breve.");
            form.reset();

        } catch (error) {
            console.error("Erro ao enviar:", error);
            alert("❌ Erro ao enviar mensagem.\n\nPor favor, tente novamente ou entre em contato pelo WhatsApp: (73) 98151-0026");
        } finally {
            // Reabilita o botão
            submitButton.disabled = false;
            submitButton.textContent = originalButtonText;
        }
    });
});