const newsData = {

    spartak: [
        {
            title: 'Экс-игрок "Спартака" оценил работу Карседо в команде',
            desc: 'Бывший игрок Спартака Андрей Коновалов высказался о работе Хуана Карлоса Карседо.',
            image: 'https://www.rusfootball.info/uploads/posts/2026-06/1780570256_sp58.webp'
        },
        {
            title: 'Тренер "Спартака": уверен, эта команда способна стать чемпионом',
            desc: 'Ассистент тренера Вадим Романов оценил перспективы команды.',
            image: 'https://www.rusfootball.info/uploads/posts/2026-06/1780569472_spa27.webp'
        },
        {
            title: 'Возможное возвращение Дзюбы',
            desc: 'Бывший тренер клуба высказался о возможном возвращении Артёма Дзюбы.',
            image: 'https://www.rusfootball.info/uploads/posts/2026-06/1780569069_akr4.webp'
        }
    ],

    zenit: [
        {
            title: 'Зенит ведёт переговоры с новым полузащитником',
            desc: 'Клуб рассматривает усиление средней линии.',
            image: 'https://pic2.fc-zenit.ru/upload/gallery/photo/21080/1144684_sPICT.jpg'
        },
        {
            title: 'Аршавин оценил перспективы команды',
            desc: 'Бывший капитан считает Зенит фаворитом сезона.',
            image: 'https://www.rusfootball.info/uploads/posts/2026-05/1779991217_arshavin7.webp'
        }
    ],

    cska: [
        {
            title: 'ЦСКА ищет нового полузащитника',
            desc: 'Армейцы продолжают работу на трансферном рынке.',
            image: 'https://photobooth.cdn.sports.ru/preset/wysiwyg/c/bd/36492f8de4b5481fe3c4efbe3ab32.jpeg?f=webp&q=90&s=2x&w=730'
        },
        {
            title: 'Акинфеев обратился к президенту клуба',
            desc: 'Капитан поздравил Евгения Гинера с днём рождения.',
            image: 'https://www.rusfootball.info/uploads/posts/2026-05/1779819290_akinfeev5_x2.webp'
        }
    ],

    krasnodar: [
        {
            title: 'Краснодар начал подготовку к сезону',
            desc: 'Команда вернулась к тренировкам.',
            image: 'https://www.euro-football.ru/images/gallery/bfb45de2306560f496d2a08012477866076e7e03.jpg'
        },
        {
            title: 'Сперцян рассказал о задачах клуба',
            desc: 'Капитан рассчитывает бороться за медали.',
            image: 'https://www.euro-football.ru/images/gallery/bfb45de2306560f496d2a08012477866076e7e03.jpg'
        }
    ],

    dinamo: [
        {
            title: 'Тюкавин приступил к тренировкам',
            desc: 'Форвард работает в общей группе.',
            image: 'https://www.rusfootball.info/uploads/posts/2026-05/1779993262_tyukavin5_x2.webp'
        },
        {
            title: 'Динамо готовится к старту сезона',
            desc: 'Команда продолжает сборы.',
            image: 'https://www.rusfootball.info/uploads/posts/2026-05/1779993262_tyukavin5_x2.webp'
        }
    ]

};

function loadClub(club, btn) {

    document
        .querySelectorAll('.club-btn')
        .forEach(item => item.classList.remove('active'));

    btn.classList.add('active');

    let html = '';

    newsData[club].forEach(news => {

        html += `
            <div class="card">

                <img src="${news.image}" alt="${news.title}">

                <div class="card-body">

                    <h2>${news.title}</h2>

                    <p>${news.desc}</p>

                </div>

            </div>
        `;

    });

    document.getElementById('news').innerHTML = html;
}

loadClub(
    'spartak',
    document.querySelector('.club-btn')
);