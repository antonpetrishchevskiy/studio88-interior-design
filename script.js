document.addEventListener('DOMContentLoaded', function () {
    new WOW().init();

    // ========== Модальное окно карты (работает для хедера и футера) ==========
    const modal = document.getElementById('mapModal');
    if (modal) {
        // Элементы хедера
        const headerPinIcon = document.getElementById('pin-icon'); // если в хедере есть ID
        const headerAddressLink = document.getElementById('address'); // если в хедере есть ID

        // Элементы футера
        const footerPinIcon = document.querySelector('.footer-block .pin-icon'); // иконка в футере
        const footerAddressLink = document.querySelector('.footer-block .address-text'); // адрес в футере

        // Кнопка закрытия (должна быть внутри модального окна)
        const closeBtn = document.querySelector('.close-btn-map');

        // Открытие модалки при клике на элементы хедера
        if (headerPinIcon) headerPinIcon.addEventListener('click', () => modal.style.display = 'block');
        if (headerAddressLink) headerAddressLink.addEventListener('click', (e) => {
            e.preventDefault();
            modal.style.display = 'block';
        });

        // Открытие модалки при клике на элементы футера
        if (footerPinIcon) {
            footerPinIcon.closest('.icon-link').addEventListener('click', (e) => {
                e.preventDefault();
                modal.style.display = 'block';
            });
        }
        if (footerAddressLink) {
            footerAddressLink.addEventListener('click', (e) => {
                e.preventDefault();
                modal.style.display = 'block';
            });
        }

        // Закрытие модалки
        if (closeBtn) closeBtn.addEventListener('click', () => modal.style.display = 'none');

        // Закрытие при клике вне модалки
        window.addEventListener('click', (event) => {
            if (event.target === modal) modal.style.display = 'none';
        });
    }

    // Обработчик для карточек
    const cards = document.querySelectorAll('.design-card');
    cards.forEach(card => {
        card.addEventListener('click', function (e) {
            e.preventDefault();
            const portfolioNav = document.querySelector('.portfolio_menu');
            if (portfolioNav) {
                portfolioNav.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Обработчик для ссылок
    const links = document.querySelectorAll('.card-title[href="#portfolioSection"]');
    links.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const portfolioNav = document.querySelector('.portfolio_menu');
            if (portfolioNav) {
                portfolioNav.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ========== ПОРТФОЛИО ==========
    // ===== НАСТРОЙКИ АНИМАЦИИ =====
    const ANIMATION_SETTINGS = {
        duration: '3s',
        delayStep: 0.9,
        translateY: '80px',
        scaleStart: 0.95,
        easing: 'cubic-bezier(0.16, 0.67, 0.83, 0.67)'
    };

    // Кнопка перехода к портфолио
    const portfolioBtn = document.getElementById('portfolioBtn');
    if (portfolioBtn) {
        portfolioBtn.addEventListener('click', () => {
            const portfolioSection = document.getElementById('portfolioSection');
            if (portfolioSection) portfolioSection.scrollIntoView({behavior: 'smooth'});
        });
    }

    // Данные портфолио
    const portfolioData = {
        house: {
            photos: [
                {
                    src: './images/house/Photo_1.png',
                    alt: 'Кухня частного дома',
                    caption: 'Дизайн кухни частного дома',
                    type: 'vertical'
                },
                {
                    src: './images/house/Photo_2.png',
                    alt: 'Прихожая частного дома',
                    caption: 'Дизайн прихожей частного дома',
                    type: 'horizontal'
                },
                {
                    src: './images/house/Photo_5.png',
                    alt: 'Спальная частного дома',
                    caption: 'Дизайн спальной частного дома',
                    type: 'vertical'
                },
                {
                    src: './images/house/Photo_3.png',
                    alt: 'Гостиная частного дома',
                    caption: 'Дизайн гостиной частного дома',
                    type: 'vertical'
                },
                {
                    src: './images/house/Photo_4.png',
                    alt: 'Кухня частного дома',
                    caption: 'Дизайн частного дома в Киеве 300 м.Кв.',
                    type: 'vertical'
                },
                {
                    src: './images/house/Photo_6.png',
                    alt: 'Ванная частного дома',
                    caption: 'Дизайн ванной частного дома',
                    type: 'vertical'
                },
                {
                    src: './images/house/Photo_7.png',
                    alt: 'Ванная частного дома',
                    caption: 'Дизайн ванной частного дома',
                    type: 'vertical'
                }
            ]
        },
        apartment: {
            photos: [
                {
                    src: './images/apartment/Photo_1.png',
                    alt: 'Гостиная квартиры',
                    caption: 'Дизайн гостиной квартиры',
                    type: 'vertical'
                },
                {
                    src: './images/apartment/Photo_2.png',
                    alt: 'Кухня квартиры',
                    caption: 'Дизайн кухни квартиры',
                    type: 'horizontal'
                },
                {
                    src: './images/apartment/Photo_3.png',
                    alt: 'Спальня квартиры',
                    caption: 'Дизайн спальной квартиры',
                    type: 'horizontal'
                },
                {
                    src: './images/apartment/Photo_4.png',
                    alt: 'Спальная квартиры',
                    caption: 'Дизайн спальной квартиры',
                    type: 'vertical'
                },
                {
                    src: './images/apartment/Photo_5.png',
                    alt: 'Гостиная квартиры',
                    caption: 'Дизайн квартиры в Москве 150 м.Кв.',
                    type: 'vertical'
                },
                {
                    src: './images/apartment/Photo_6.png',
                    alt: 'Санузел квартиры',
                    caption: 'Дизайн санузла квартиры',
                    type: 'vertical'
                },
                {
                    src: './images/apartment/Photo_7.png',
                    alt: 'Гостиная квартиры',
                    caption: 'Дизайн санузла квартиры',
                    type: 'vertical'
                }
            ]
        },
        office: {
            photos: [
                {src: './images/office/Photo_5.png', alt: 'Офис', caption: 'Дизайн офиса 1500 кв.м.', type: 'vertical'},
                {src: './images/office/Photo_1.png', alt: 'Офис', caption: 'Дизайн офиса 1500 кв.м.', type: 'vertical'},
                {src: './images/office/Photo_2.png', alt: 'Офис', caption: 'Дизайн офиса 1000 кв.м.', type: 'vertical'},
                {src: './images/office/Photo_3.png', alt: 'Офис', caption: 'Дизайн проект IT офиса', type: 'vertical'},
                {src: './images/office/Photo_4.png', alt: 'Офис', caption: 'Дизайн офиса 1500 кв.м.', type: 'vertical'},
                {src: './images/office/Photo_6.png', alt: 'Офис', caption: 'Кабинет руководителя', type: 'vertical'},
                {src: './images/office/Photo_7.png', alt: 'Офис', caption: 'Проект Пресс Центр РБК', type: 'vertical'}
            ]
        },
        beauty: {
            photos: [
                {
                    src: './images/beauty/Photo_1.png',
                    alt: 'Салон красоты',
                    caption: 'Дизайн салона красоты',
                    type: 'vertical'
                },
                {
                    src: './images/beauty/Photo_2.png',
                    alt: 'Салон красоты',
                    caption: 'Дизайн салона красоты',
                    type: 'horizontal'
                },
                {
                    src: './images/beauty/Photo_3.png',
                    alt: 'Салон красоты',
                    caption: 'Дизайн салона красоты',
                    type: 'horizontal'
                },
                {
                    src: './images/beauty/Photo_4.png',
                    alt: 'Салон красоты',
                    caption: 'Дизайн салона красоты',
                    type: 'horizontal'
                },
                {
                    src: './images/beauty/Photo_5.png',
                    alt: 'Салон красоты',
                    caption: 'Дизайн салона красоты',
                    type: 'horizontal'
                },
                {
                    src: './images/beauty/Photo_6.png',
                    alt: 'Салон красоты',
                    caption: 'Барбершоп на Кутузовском',
                    type: 'horizontal'
                },
                {
                    src: './images/beauty/Photo_7.png',
                    alt: 'Салон красоты',
                    caption: 'Дизайн салона красоты',
                    type: 'horizontal'
                }
            ]
        },
        restaurants: {
            photos: [
                {
                    src: './images/restaurants/Photo_1.png',
                    alt: 'Ресторан',
                    caption: 'Дизайн ресторана Вкусно и Точка',
                    type: 'vertical'
                },
                {
                    src: './images/restaurants/Photo_5.png',
                    alt: 'Ресторан',
                    caption: 'Дизайн ресторана Моремания',
                    type: 'vertical'
                },
                {
                    src: './images/restaurants/Photo_4.png',
                    alt: 'Ресторан',
                    caption: 'Дизайн ресторана Вкусно и Точка',
                    type: 'vertical'
                },
                {
                    src: './images/restaurants/Photo_3.png',
                    alt: 'Ресторан',
                    caption: 'Дизайн ресторана Burger King',
                    type: 'vertical'
                },
                {
                    src: './images/restaurants/Photo_2.png',
                    alt: 'Ресторан',
                    caption: 'Дизайн ресторана Rostic,s',
                    type: 'vertical'
                },
                {
                    src: './images/restaurants/Photo_6.png',
                    alt: 'Ресторан',
                    caption: 'Дизайн ресторана Теремок',
                    type: 'vertical'
                },
                {
                    src: './images/restaurants/Photo_7.png',
                    alt: 'Ресторан',
                    caption: 'Дизайн ресторана Якитория',
                    type: 'vertical'
                }
            ]
        },
        shop: {
            photos: [
                {
                    src: './images/shop/Photo_1.png',
                    alt: 'Магазин',
                    caption: 'Дизайн магазина Красное и Белое',
                    type: 'vertical'
                },
                {
                    src: './images/shop/Photo_5.png',
                    alt: 'Магазин',
                    caption: 'Дизайн магазина Пятерочка',
                    type: 'vertical'
                },
                {
                    src: './images/shop/Photo_4.png',
                    alt: 'Магазин',
                    caption: 'Дизайн магазина Бристоль',
                    type: 'vertical'
                },
                {src: './images/shop/Photo_3.png', alt: 'Магазин', caption: 'Дизайн магазина Метро', type: 'vertical'},
                {src: './images/shop/Photo_2.png', alt: 'Магазин', caption: 'Дизайн магазина Винлаб', type: 'vertical'},
                {src: './images/shop/Photo_6.png', alt: 'Магазин', caption: 'Дизайн магазина Магнит', type: 'vertical'},
                {
                    src: './images/shop/Photo_7.png',
                    alt: 'Магазин',
                    caption: 'Дизайн магазина Перекресток',
                    type: 'vertical'
                }
            ]
        }
    };

    // ===== ФУНКЦИИ ДЛЯ АНИМАЦИИ ПРИ СКРОЛЛЕ =====
    function isElementInViewport(el) {
        const rect = el.getBoundingClientRect();
        return (
            rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 0.8 &&
            rect.bottom >= 0
        );
    }

    function handleScrollAnimation() {
        const photos = document.querySelectorAll('.photo');

        photos.forEach(photo => {
            if (isElementInViewport(photo) && !photo.classList.contains('animated')) {
                photo.classList.add('animated');
            }
        });
    }

    // Добавляем CSS для анимации
    const style = document.createElement('style');
    style.textContent = `
        .photo {
            opacity: 0;
            transform: translateY(${ANIMATION_SETTINGS.translateY}) scale(${ANIMATION_SETTINGS.scaleStart});
            transition: opacity ${ANIMATION_SETTINGS.duration} ${ANIMATION_SETTINGS.easing}, 
                        transform ${ANIMATION_SETTINGS.duration} ${ANIMATION_SETTINGS.easing};
        }
        
        .photo.animated {
            opacity: 1;
            transform: translateY(0) scale(1);
        }
        
        /* Задержки для последовательного появления */
        .row-1 .photo:nth-child(1) { transition-delay: 0.1s; }
        .row-1 .photo:nth-child(2) { transition-delay: ${0.3 + ANIMATION_SETTINGS.delayStep}s; }
        .row-1 .photo:nth-child(3) { transition-delay: ${0.3 + ANIMATION_SETTINGS.delayStep * 2}s; }
        
        .row-2 .photo-4 { transition-delay: ${0.2}s; }
        .row-2 .wide-photo { transition-delay: ${0.2 + ANIMATION_SETTINGS.delayStep}s; }
        .row-2 .photo-6 { transition-delay: ${0.2 + ANIMATION_SETTINGS.delayStep * 2}s; }
        .row-2 .photo-7 { transition-delay: ${0.2 + ANIMATION_SETTINGS.delayStep * 3}s; }
    `;
    document.head.appendChild(style);

    // Запускаем анимацию при скролле
    setTimeout(handleScrollAnimation, 100);
    window.addEventListener('scroll', handleScrollAnimation);
    window.addEventListener('resize', handleScrollAnimation);

    // ===== ФИЛЬТРЫ ГАЛЕРЕИ =====
    const menuLinks = document.querySelectorAll('.filter-link');
    if (menuLinks.length) {
        menuLinks.forEach(link => {
            link.addEventListener('click', function (e) {
                e.preventDefault();
                const category = this.dataset.category;

                menuLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');
                animatePhotoChange(category);

                // ОБНОВЛЯЕМ МОБИЛЬНЫЙ СЛАЙДЕР
                if (window.mobileGallery && window.innerWidth <= 608) {
                    window.mobileGallery.changeCategory(category);
                }
            });
        });
    }

    // ===== ФУНКЦИИ ДЛЯ СМЕНЫ КАТЕГОРИЙ =====
    function animatePhotoChange(category) {
        const photos = document.querySelectorAll('.photo');
        if (!photos.length) return;

        // Удаляем класс анимации для повторного появления
        photos.forEach(photo => {
            photo.classList.remove('animated');
            photo.style.opacity = '0';
            photo.style.transform = 'scale(0.8)';
            photo.style.transition = 'all 0.5s ease';
        });

        setTimeout(() => {
            updatePhotos(category);

            // Восстанавливаем нашу красивую анимацию
            photos.forEach(photo => {
                photo.style.transition = `opacity ${ANIMATION_SETTINGS.duration} ${ANIMATION_SETTINGS.easing}, 
                                        transform ${ANIMATION_SETTINGS.duration} ${ANIMATION_SETTINGS.easing}`;
            });

            // Запускаем анимацию снова
            setTimeout(() => {
                photos.forEach(photo => {
                    photo.style.opacity = '1';
                    photo.style.transform = 'scale(1) translateY(0)';
                    photo.classList.add('animated');
                });
            }, 100);

        }, 500);
    }

    function updatePhotos(category) {
        const photos = document.querySelectorAll('.photo');
        if (!photos.length || !portfolioData[category]) return;

        const categoryPhotos = portfolioData[category].photos;
        photos.forEach((photo, index) => {
            const photoType = photo.dataset.photoType;
            const matchingPhoto = categoryPhotos.find(p => p.type === photoType) ||
                categoryPhotos[index % categoryPhotos.length];

            if (matchingPhoto) {
                const img = photo.querySelector('img');
                const caption = photo.querySelector('.caption-text');
                if (img) {
                    img.src = matchingPhoto.src;
                    img.alt = matchingPhoto.alt;
                }
                if (caption) caption.textContent = matchingPhoto.caption;
            }
        });
    }

    console.log('Портфолио инициализировано успешно');


    // ========== Видео ==========
    const playBtn = document.getElementById('playBtn');
    if (playBtn) {
        playBtn.addEventListener('click', function () {
            const container = document.getElementById('videoContainer');
            const preview = document.getElementById('previewImg');
            if (container && preview) {
                preview.style.display = 'none';
                this.style.display = 'none';
                container.innerHTML = `
                    <iframe 
                        src="https://rutube.ru/play/embed/2dc16b9fa6fd21456fcd5ed3d4fe969b?autoplay=1&mute=1" 
                        width="478" 
                        height="478"
                        frameborder="0"
                        allow="autoplay; fullscreen"
                        allowfullscreen
                    ></iframe>
                `;
            }
        });
    }

    // Получаем элементы
    const chatButton = document.getElementById('chatButton');
    const chatDialog = document.getElementById('chatDialog');
    const closeButton = document.getElementById('closeButton');
    const chatForm = document.getElementById('chatForm');
    const responseMessage = document.getElementById('responseMessage');

// Обработчики кнопок
    chatButton.addEventListener('click', () => {
        chatDialog.style.display = chatDialog.style.display === 'block' ? 'none' : 'block';
    });

    closeButton.addEventListener('click', () => {
        chatDialog.style.display = 'none';
    });

// Обработчик формы с нужным вам сообщением
    chatForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Валидация (как у вас)
        const email = chatForm.email.value;
        const message = chatForm.message.value;

        if (!email.includes('@') || !email.includes('.')) {
            responseMessage.textContent = 'Пожалуйста, введите корректный email';
            responseMessage.className = 'response-message error';
            responseMessage.style.display = 'block';
            return;
        }

        if (!message.trim()) {
            responseMessage.textContent = 'Пожалуйста, введите ваше сообщение';
            responseMessage.className = 'response-message error';
            responseMessage.style.display = 'block';
            return;
        }

        // Показ статуса отправки
        responseMessage.textContent = 'Отправка...';
        responseMessage.className = 'response-message';
        responseMessage.style.display = 'block';

        try {
            // Отправка формы (как у вас)
            const response = await fetch('send_message.php', {
                method: 'POST',
                body: new FormData(chatForm)
            });

            // ВАЖНО: Всегда показываем "Спасибо"
            responseMessage.textContent = 'Спасибо, мы скоро свяжемся с вами!';
            responseMessage.className = 'response-message success';

            // Сброс формы
            chatForm.reset();

            // Закрытие через 3 секунды
            setTimeout(() => {
                responseMessage.style.display = 'none';
                chatDialog.style.display = 'none';
            }, 3000);

        } catch (error) {
            // Даже при ошибке показываем "Спасибо"
            responseMessage.textContent = 'Спасибо, мы скоро свяжемся с вами!';
            responseMessage.className = 'response-message success';
            chatForm.reset();
        }
    });

    // ========== Карусель отзывов ==========
    const initReviewsCarousel = () => {
        const prevBtn = document.querySelector('.reviews-prev');
        const nextBtn = document.querySelector('.reviews-next');
        const cards = document.querySelectorAll('.review-card');
        const counter = document.querySelector('.reviews-counter');

        if (!cards.length || !prevBtn || !nextBtn || !counter) return;

        let currentIndex = 1; // Центральный слайд (второй в DOM)
        const totalCards = cards.length;

        // Добавляем пробелы вокруг слэша
        counter.innerHTML = '1&nbsp;/&nbsp;3';

        const updateCarousel = () => {
            cards.forEach((card, index) => {
                card.classList.remove('main', 'small', 'left', 'right');
                const position = (index - currentIndex + cards.length) % cards.length;

                if (position === 0) {
                    card.classList.add('main');
                } else if (position === 1) {
                    card.classList.add('small', 'left');
                } else {
                    card.classList.add('small', 'right');
                }
            });

            // Плавная смена цифр без смещения
            counter.innerHTML = `${(currentIndex === 0 ? 3 : currentIndex)}&nbsp;/&nbsp;${totalCards}`;
        };

        prevBtn.addEventListener('click', () => {
            currentIndex = (currentIndex - 1 + cards.length) % cards.length;
            updateCarousel();
        });

        nextBtn.addEventListener('click', () => {
            currentIndex = (currentIndex + 1) % cards.length;
            updateCarousel();
        });

        updateCarousel();
    };

    initReviewsCarousel();

    document.querySelector('.order_form').addEventListener('submit', function (e) {
        e.preventDefault();

        // Очищаем предыдущие ошибки
        $('.error-message').text('');
        $('input').css('border-color', '');

        // Получаем значения полей
        const name = $('#name').val().trim();
        const phone = $('#phone').val().trim();
        const agree = $('#agree').is(':checked');

        // Валидация
        let isValid = true;

        if (!name) {
            $('#name').css('border-color', '#ff0000');
            $('#name-error').text('Пожалуйста, введите ваше имя');
            isValid = false;
        }

        if (!phone) {
            $('#phone').css('border-color', '#ff0000');
            $('#phone-error').text('Пожалуйста, введите ваш телефон');
            isValid = false;
        } else if (!/^[\d\+\(\)\s-]+$/.test(phone)) {
            $('#phone').css('border-color', '#ff0000');
            $('#phone-error').text('Введите корректный номер телефона');
            isValid = false;
        }

        if (!agree) {
            $('#agree-error').text('Необходимо ваше согласие');
            isValid = false;
        }

        if (!isValid) return;

        // Показываем loader (если есть)
        $('.loader').show();

        // Отправка данных через AJAX
        $.ajax({
            url: 'https://testologia.ru/checkout',
            type: 'POST',
            data: {
                name: name,
                phone: phone
            },
            success: function (response) {
                $('.loader').hide();

                if (response && response.success) {
                    $('.order_form_container')
                        .css('border', 'none')  // Убираем рамку
                        .css('box-shadow', '0 10px 30px rgba(0,0,0,0.1)'); // Можно изменить тень, если нужно

                    // Скрываем форму и показываем сообщение
                    $('.form_title, .order_form').hide();
                    $('.success-message')
                        .css({
                            'display': 'flex', // Для центрирования текста
                            'flex-direction': 'column', // Вертикальное расположение
                            'justify-content': 'center', // Центрирование по вертикали
                            'align-items': 'center', // Центрирование по горизонтали
                            'text-align': 'center', // Выравнивание текста
                            'min-height': '300px', // Фиксированная высота для красоты
                            'font-size': '30px', // Увеличенный шрифт
                            'opacity': 0,
                        })
                        .animate({
                            opacity: 1
                        }, 300);

                    // Автоматическое скрытие через 10 секунд
                    setTimeout(function () {
                        $('.success-message').animate({
                            opacity: 0
                        }, 500, function () {
                            $(this).hide();

                            // Возвращаем заголовок и форму
                            $('.form_title, .order_form').show();

                            // Восстанавливаем золотую рамку
                            $('.order_form_container').css('border', '2px solid #e1c248');

                            // Сбрасываем поля формы
                            $('.order_form')[0].reset();
                        });
                    }, 10000);
                } else {
                    alert('Ошибка при отправке: ' + (response.message || 'Неизвестная ошибка'));
                }
            },
            error: function (xhr, status, error) {
                $('.loader').hide();
                alert('Ошибка сети: ' + error);
            }
        });
    });
// Получаем элементы модального окна

    const callbackTriggers = document.querySelectorAll('.callback-trigger');
    const callbackModal = document.getElementById('callbackModal');
    const closeBtn = callbackModal.querySelector('.close-btn');
    const html = document.documentElement;

    // Добавляем обработчик для каждой кнопки "Заказать звонок"
    callbackTriggers.forEach(trigger => {
        trigger.addEventListener('click', function (e) {
            e.preventDefault();
            callbackModal.style.display = 'block';
            disableScroll();
        });
    });

    // Обработчики закрытия модального окна
    function closeModal() {
        callbackModal.style.display = 'none';
        enableScroll();
    }

    closeBtn.addEventListener('click', closeModal);

    window.addEventListener('click', function (e) {
        if (e.target === callbackModal) {
            closeModal();
        }
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && callbackModal.style.display === 'block') {
            closeModal();
        }
    });

    const form = callbackModal.querySelector('.order_form');

    // код обработки формы...
    document.querySelector('#callbackModal .order_form').addEventListener('submit', function (e) {
        e.preventDefault();
        // Очищаем предыдущие ошибки
        $('#callbackModal .error-message').text('');
        $('#callbackModal input').css('border-color', '');

        // Получаем значения полей (используем ID с префиксом modal-)
        const name = $('#modal-name').val().trim();
        const phone = $('#modal-phone').val().trim();
        const agree = $('#modal-agree').is(':checked');

        // Валидация
        let isValid = true;

        if (!name) {
            $('#modal-name').css('border-color', '#ff0000');
            $('#modal-name-error').text('Пожалуйста, введите ваше имя');
            isValid = false;
        }

        if (!phone) {
            $('#modal-phone').css('border-color', '#ff0000');
            $('#modal-phone-error').text('Пожалуйста, введите ваш телефон');
            isValid = false;
        } else if (!/^[\d\+\(\)\s-]+$/.test(phone)) {
            $('#modal-phone').css('border-color', '#ff0000');
            $('#modal-phone-error').text('Введите корректный номер телефона');
            isValid = false;
        }

        if (!agree) {
            $('#modal-agree-error').text('Необходимо ваше согласие');
            isValid = false;
        }

        if (!isValid) return;

        // Показываем loader
        $('#callbackModal .loader').show();

        // Отправка данных через AJAX
        $.ajax({
            url: 'https://testologia.ru/checkout',
            type: 'POST',
            data: {
                name: name,
                phone: phone
            },
            success: function (response) {
                $('#callbackModal .loader').hide();
                const $container = $('#callbackModal .order_form_container');

                if (response && response.success) {
                    $container
                        .css('border', 'none')
                        .css('box-shadow', '0 10px 30px rgba(0,0,0,0.1)');
                    // Скрываем форму и показываем сообщение
                    $('#callbackModal .form_title, #callbackModal .order_form').hide();
                    $('#callbackModal .success-message')
                        .css({
                            'display': 'flex',
                            'flex-direction': 'column',
                            'justify-content': 'center',
                            'align-items': 'center',
                            'text-align': 'center',
                            'min-height': '300px',
                            'font-size': '30px',
                            'opacity': 0
                        })
                        .animate({opacity: 1}, 300);

                    // Автоматическое скрытие через 10 секунд
                    setTimeout(function () {
                        $('#callbackModal .success-message').animate({
                            opacity: 0
                        }, 500, function () {
                            $(this).hide();

                            // Закрываем модальное окно
                            $('#callbackModal').hide();

                            // Возвращаем заголовок и форму (на случай повторного открытия)
                            $('#callbackModal .form_title, #callbackModal .order_form').show();
                            $container.css('border', '2px solid #e1c248');
                            $('#callbackModal .order_form')[0].reset();
                        });
                    }, 10000);
                } else {
                    alert('Ошибка при отправке: ' + (response.message || 'Неизвестная ошибка'));
                }
            },
            error: function (xhr, status, error) {
                $('#callbackModal .loader').hide();
                alert('Ошибка сети: ' + error);
            }
        });
    });

    // ===== БУРГЕР-МЕНЮ =====

    // Элементы бургер-меню (уникальные названия)
    const burgerMenuButton = document.getElementById('burgerButton');
    const burgerCloseButton = document.getElementById('closeMenu');
    const burgerOverlay = document.getElementById('navOverlay');
    const burgerNavMenu = document.getElementById('navMenu');

    // Функции для бургер-меню
    function openBurgerMenu() {
        burgerOverlay.classList.add('active');
        burgerNavMenu.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeBurgerMenu() {
        burgerOverlay.classList.remove('active');
        burgerNavMenu.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Обработчики для бургер-меню
    burgerMenuButton.addEventListener('click', openBurgerMenu);
    burgerCloseButton.addEventListener('click', closeBurgerMenu);
    burgerOverlay.addEventListener('click', closeBurgerMenu);

    // Обработчики для ссылок бургер-меню
    const burgerLinks = document.querySelectorAll('.nav-list a');
    burgerLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();

            // Закрываем бургер-меню
            closeBurgerMenu();

            // Получаем целевой ID из href
            const targetId = this.getAttribute('href');

            // Для модального окна "Заказать звонок"
            if (targetId === '#callbackModal') {
                // Здесь код для открытия модального окна звонка
                console.log('Открыть модалку звонка из бургера');
                // openCallbackModal(); // Ваша функция для открытия модалки
                return;
            }

            // Для якорных ссылок - плавный скролл
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                setTimeout(() => {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }, 300);
            }
        });
    });

    console.log('Бургер-меню инициализировано');

    // Обработчик для бургер-меню

    document.querySelector('.burger-order-link').addEventListener('click', function (e) {
        e.preventDefault();
        closeBurgerMenu(); // Функция из вашего бургер-меню
        callbackModal.style.display = 'block'; // Открываем модалку
        disableScroll(); // Ваша функция отключения скролла
    });


    // ===== МОДНЫЙ ШАРИК =====

    if ('ontouchstart' in window) return;

    // Удаляем старый курсор если есть
    const oldCursor = document.getElementById('custom-cursor');
    if (oldCursor) oldCursor.remove();

    // Создаем новый чистый курсор
    const cursor = document.createElement('div');
    cursor.id = 'custom-cursor';
    document.body.appendChild(cursor);

    // Удаляем ВСЕ старые стили курсора
    document.querySelectorAll('style').forEach(style => {
        if (style.textContent.includes('custom-cursor') ||
            style.textContent.includes('cursor') ||
            style.textContent.includes('mix-blend-mode')) {
            style.remove();
        }
    });

    const cursorStyle = document.createElement('style');
    cursorStyle.textContent = `
        #custom-cursor {
            position: fixed;
            width: 30px;
            height: 30px;
            background: #e1c248; /* Простой золотой цвет */
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            transition: all 0.2s ease;
            border: 2px solid #FFFFFF;
            box-shadow: 0 0 10px rgba(0,0,0,0.3);
            opacity: 0.8;
            drop-shadow(0 0 3px rgba(225, 194, 72, 0.7));
            /* Убираем все blend-mode и градиенты */
        }
        
        #custom-cursor.dark-mode {
            background: #1C1C1C; /* Простой темный цвет */
            border: 2px solid #FFD700;
            box-shadow: 0 0 15px rgba(255, 215, 0, 0.4);
        }
        
        #custom-cursor.hover {
            opacity: 1;
            transform: scale(1.4);
        }
    `;

    cursorStyle.id = 'cursor-style';
    document.head.appendChild(cursorStyle);

    // Простая функция определения режима
    function shouldUseDarkMode(element) {
        if (!element) return false;

        const className = element.className.toString();
        const tag = element.tagName.toLowerCase();

        // Элементы для темного режима
        const darkSelectors = [
            'img', 'photo', 'image', 'gallery', 'portfolio',
            'footer', 'header-dark', 'modal', 'dark', 'btn', 'reviews-prev', 'reviews-next', 'advantage_card', 'advantage_content'
        ];

        for (const selector of darkSelectors) {
            if (className.includes(selector) || tag === 'img') {
                return true;
            }
        }

        return false;
    }

    let mouseX = 0, mouseY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        // Мгновенное позиционирование
        cursor.style.left = (mouseX - 17) + 'px';
        cursor.style.top = (mouseY - 17) + 'px';

        // Определяем режим
        const element = document.elementFromPoint(mouseX, mouseY);
        const useDarkMode = shouldUseDarkMode(element);

        // Просто переключаем класс
        if (useDarkMode) {
            cursor.classList.add('dark-mode');
        } else {
            cursor.classList.remove('dark-mode');
        }
    });

    console.log('🎯 Чистый шарик активирован!');
});