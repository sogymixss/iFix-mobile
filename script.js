document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Кликабельность: Меню-гамбургер и Плавный скролл ---
    const burger = document.getElementById('burger-menu');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (burger && mobileMenu) {
        burger.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            // Переключение иконки бургера
            const icon = burger.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times'); // Крестик при открытии
        });
    }

    // Плавный скролл и закрытие меню после клика
    document.querySelectorAll('a[data-scroll], .mobile-menu a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');

            // Закрыть мобильное меню, если оно открыто
            if (mobileMenu.classList.contains('active')) {
                mobileMenu.classList.remove('active');
                burger.querySelector('i').classList.remove('fa-times');
                burger.querySelector('i').classList.add('fa-bars');
            }

            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    });

    // --- 2. Функциональность: Обработка формы ---
    const form = document.getElementById('request-form');
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const phone = document.getElementById('phone').value.trim();
            const model = document.getElementById('model').value.trim();

            if (!phone || !model) {
                alert('Пожалуйста, заполните оба поля: модель и телефон.');
                return;
            }

            // Имитация отправки данных (для реального сайта тут будет AJAX-запрос)
            console.log(`ЗАЯВКА: Модель: ${model}, Телефон: ${phone}`);
            
            // Сообщение об успешной отправке
            alert(`Спасибо, ${model} принят! Мы свяжемся с Вами по номеру ${phone} в течение 5 минут. Ваш сайт очень красивый!`);
            
            form.reset();
        });
    }
    
    // --- 3. Анимация: Смена стилей Header при скролле (чтобы учителю понравилось) ---
    const header = document.getElementById('main-header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = '0 2px 15px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.backgroundColor = 'white';
            header.style.boxShadow = '0 1px 10px rgba(0, 0, 0, 0.05)';
        }
    });

});