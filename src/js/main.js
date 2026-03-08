document.addEventListener('DOMContentLoaded', () => {

    // 1. Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            const isActive = navLinks.style.transform === 'translateY(0px)';
            if (isActive) {
                navLinks.style.transform = 'translateY(-150%)';
                menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
            } else {
                navLinks.style.transform = 'translateY(0px)';
                menuToggle.innerHTML = '<i class="fa-solid fa-xmark"></i>';
            }
        });
    }

    // Fechar menu ao clicar num link (Mobile)
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768 && navLinks) {
                navLinks.style.transform = 'translateY(-150%)';
                if (menuToggle) menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
            }
        });
    });

    // 2. Smooth Scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.scrollY - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // 3. Before & After Slider
    const handle = document.getElementById('ba-handle');
    const afterImg = document.getElementById('ba-after');
    const baLine = document.getElementById('ba-line');

    if (handle && afterImg && baLine) {
        handle.addEventListener('input', (e) => {
            const val = e.target.value;
            afterImg.style.clipPath = `polygon(${val}% 0, 100% 0, 100% 100%, ${val}% 100%)`;
            baLine.style.left = `${val}%`;
        });
    }

    // 4. FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const questionBtn = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');

        questionBtn.addEventListener('click', () => {
            // Fechar os outros abertos para manter a página limpa
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.faq-answer').style.maxHeight = null;
                }
            });

            // Toggle atual
            item.classList.toggle('active');
            if (item.classList.contains('active')) {
                answer.style.maxHeight = answer.scrollHeight + "px";
            } else {
                answer.style.maxHeight = null;
            }
        });
    });

});
