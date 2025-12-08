/* --- Preloader --- */
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
        preloader.classList.add('hidden');
    }, 500); // 0.5 segundo de exibição mínima
    // Nota: O tempo total do preloader será o tempo de carregamento + 500ms
});


/* --- Menu Hamburguer --- */
/* --- Menu Hamburguer (3.2. Organização do JavaScript) --- */
const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');
const header = document.getElementById('main-header');

if (menuToggle && navMenu) {
    // Função local para fechar o menu
    const closeMenu = () => {
        navMenu.classList.remove('active');
        menuToggle.classList.remove('active');
    };

    // Abre/Fecha o menu ao clicar no ícone
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        menuToggle.classList.toggle('active');
    });

    // Fecha o menu ao clicar em um link
    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // Fecha o menu se o usuário clicar fora do menu (apenas em mobile)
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
        
        if (currentScroll > 50) { // Começa a reduzir o header após 50px de scroll
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Efeito de mostrar/esconder ao rolar para cima/baixo
        if (currentScroll > lastScrollTop && currentScroll > 200) {
            // Rolando para baixo (esconde ou reduz mais)
            header.style.transform = 'translateY(-100%)';
        } else {
            // Rolando para cima (mostra)
            header.style.transform = 'translateY(0)';
        }
        lastScrollTop = currentScroll <= 0 ? 0 : currentScroll; // Para evitar números negativos
    }, false);
}

/* 1.2. Destaque de Navegação Ativa (Intersection Observer) */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('#nav-menu a');

const options = {
    root: null,
    rootMargin: '0px 0px -70% 0px', // Ajuste para que a seção seja considerada ativa bem antes de chegar ao topo
    threshold: 0 // Começa a observar assim que o elemento entra na viewport
};

const observerNav = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Remove a classe 'active' de todos os links
            navLinks.forEach(link => link.classList.remove('active'));

            // Adiciona a classe 'active' ao link correspondente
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

// Cria uma nova instância do Intersection Observer
const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        // Se o elemento estiver visível (ou quase visível)
        if (entry.isIntersecting) {
            // Adiciona a classe 'is-visible' para iniciar a transição CSS
            entry.target.classList.add('is-visible');
            // Opcional: Para a observação depois que a animação for aplicada
            observer.unobserve(entry.target);
        }
    });
}, {
    // A animação começa quando 10% do elemento estiver visível.
    threshold: 0.1,
    // Garante que a animação comece *antes* de chegar ao centro da tela, 
    // dando tempo para o usuário ver a entrada.
    rootMargin: "0px 0px -10% 0px"
});

// Observa cada elemento
elementsToAnimate.forEach(element => {
    observer.observe(element);
});


// ---------------------- FORMULÁRIO AJAX ----------------------
document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("contactForm");
    if (!form) return;

    form.addEventListener("submit", async function (e) {
        e.preventDefault();

        const data = new FormData(form);

        try {
            await fetch("https://script.google.com/macros/s/AKfycbzjBsKZBWqVUP2RA1wFgwnC13b6TsJwolH_96EgtF3DVk-HH23uFwSd78DiUbAwH-BeNQ/exec", {
                method: "POST",
                body: data
            });

            alert("Mensagem enviada com sucesso!");
            form.reset();

        } catch (error) {
            console.error("Erro:", error);
            alert("Erro ao enviar. Tente novamente.");
        }
    });
});