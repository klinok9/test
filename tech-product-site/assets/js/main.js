// Файл main.js отвечает за интерактивные элементы сайта

document.addEventListener("DOMContentLoaded", function() {
    // Бургер-меню для мобильной версии
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav');

    burger.addEventListener('click', function() {
        nav.classList.toggle('active');
        burger.classList.toggle('active');
    });

    // Плавная прокрутка при переходе по якорным ссылкам
    const links = document.querySelectorAll('a[href^="#"]');
    for (let link of links) {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            targetElement.scrollIntoView({ behavior: 'smooth' });
        });
    }

    // Анимация появления элементов при скролле
    const animatedElements = document.querySelectorAll('.animate-on-scroll');

    function handleScroll() {
        const scrollPosition = window.scrollY + window.innerHeight;
        animatedElements.forEach(element => {
            if (element.getBoundingClientRect().top < scrollPosition) {
                element.classList.add('visible');
            }
        });
    }

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Проверка при загрузке страницы

    // Параллакс-эффект в герой-секции
    const heroSection = document.querySelector('.hero');
    window.addEventListener('scroll', function() {
        const scrollY = window.scrollY;
        heroSection.style.backgroundPositionY = `${scrollY * 0.5}px`;
    });
});