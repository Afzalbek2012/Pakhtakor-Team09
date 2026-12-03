const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('show');
});
const langBtn = document.getElementById('langBtn');
const langDropdown = document.getElementById('langDropdown');
langBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    langDropdown.classList.toggle('show');
});
document.addEventListener('click', () => langDropdown.classList.remove('show'));

let currentLang = 'uz';
let activeSquadKey = 'u8';

function closeMenu() {
    navMenu.classList.remove('show');
}

const translations = {
    uz: {
        top_motto: "INSPIRED BY DORTMUND • PAKHTAKOR TEAM FUTBOL AKADEMIYASI",
        top_loc: "📍 SERGELI, XON TEPA",
        nav_home: "Bosh sahifa",
        nav_players: "Jamoa va Qabul",
        nav_schedule: "Jadval",
        nav_stadium: "Stadion",
        nav_tg: "TELEGRAM QABUL ⚽",
        hero_tag: "QABUL 2026 • O‘G‘IL VA QIZ BOLALAR UCHUN",
        hero_title: "PAKHTAKOR TEAM — KELAJAK CHEMPIONLARI!",
        hero_desc: "Bosh murabbiy Salahov Aydin rahbarligida 2012, 2014, 2016, 2018-yilgi guruhlar va qizlar futbol jamoasiga qabul ochiq. Birinchi sinov mashg‘uloti 100% bepul!",
        hero_btn1: "O‘Z GURUHINGIZNI TANLANG →",
        hero_btn2: "TELEGRAM ORQALI YOZILISH",
        sec_players_title: "JAMOA VA QABUL GURUHLARI",
        sec_players_link: "Barcha guruhlar Telegramda →",
        p1_badge: "2012-YIL",
        p1_label: "U-14 GURUHI • 2012-YILLAR",
        p1_desc: "2012-yilda tug‘ilgan o‘smirlar jamoasi. Taktika, jismoniy tayyorgarlik va shahar turnirlari guruhi.",
        p2_badge: "2014-YIL",
        p2_label: "U-12 GURUHI • 2014-YILLAR",
        p2_desc: "2014-yilda tug‘ilgan bolalar jamoasi. Dribling, to‘p nazorati va jamoaviy o‘yin texnikasi.",
        p3_badge: "2016-YIL",
        p3_label: "U-10 GURUHI • 2016-YILLAR",
        p3_desc: "2016-yilda tug‘ilgan yosh futbolchilar. Aniq pas, zarba texnikasi va chaqqonlik mashg‘ulotlari.",
        p4_badge: "2018-YIL",
        p4_label: "U-8 GURUHI • 2018-YILLAR",
        p4_desc: "2018-yilda tug‘ilgan bolalar uchun boshlang‘ich tayyorlov: koordinatsiya va futbolga ilk qadam.",
        p5_badge: "QIZLAR FUTBOLI",
        p5_label: "QIZLARGA HAM QABUL BOR • U-8 / U-14",
        p5_desc: "Qiz bolalar uchun maxsus futbol guruhi! Barcha yoshdagi qizlar uchun qabul ochiq va birinchi dars bepul.",
        join_btn: "SHU GURUHGA QO‘SHILISH →",
        sec_sched_title: "MASHG‘ULOT JADVALI VA BOSH MURABBIY",
        tab_u8: "U-8 (2018-yillar)",
        tab_u10: "U-10 (2016-yillar)",
        tab_u12: "U-12 (2014-yillar)",
        tab_u14: "U-14 (2012-yillar)",
        tab_girls: "Qizlar guruhi",
        spec_days_lbl: "Mashg‘ulot kunlari:",
        spec_time_lbl: "Davomiyligi:",
        spec_coach_lbl: "Bosh murabbiy:",
        sq_join_btn: "TELEGRAMDA GURUHGA QO‘SHILISH →",
        coach_badge: "AKADEMIYA BOSH MURABBIYI",
        coach_bio: "Barcha yosh guruhlari (2012, 2014, 2016, 2018 va Qizlar jamoasi) bosh murabbiyi. Yevropa metodikasi asosida texnika, koordinatsiya va jamoaviy o‘yin tayyorgarligi mutaxassisi.",
        reg_tag: "100% BEPUL SINOV DARSI",
        reg_title: "FARZANDINGIZNI BUGUNOQ SINOVGA OLIB KELING!",
        reg_desc: "O‘zingizga mos yosh guruhini tanlang va to‘g‘ridan-to‘g‘ri Telegram guruhimizga yozing. O‘zingiz bilan faqat sport kiyimi olsangiz kifoya!",
        st_phone: "Tezkor aloqa:",
        st_tg: "Rasmiy Telegram Qabul:",
        st_addr_lbl: "Stadion manzili:",
        st_addr: "Toshkent shahri, Sergeli tumani, \"Xon Tepa\" MFY (Taraqqiyot ko‘chasi, 106)",
        btn_yandex: "🚖 Yandex Maps orqali borish",
        btn_google: "🗺️ Google Maps orqali borish",
        form_title: "TEZKOR TELEGRAM QABUL",
        form_name_lbl: "Farzandingiz ismi",
        form_group_lbl: "Yosh guruhini tanlang",
        opt_u8: "U-8 (2018-yillar)",
        opt_u10: "U-10 (2016-yillar)",
        opt_u12: "U-12 (2014-yillar)",
        opt_u14: "U-14 (2012-yillar)",
        opt_girls: "Qizlar guruhi (U-8 – U-14)",
        form_submit: "TELEGRAM GURUHIGA O‘TISH ⚽",
        footer_sub: "Inspired by Dortmund • Toshkent, Sergeli tumani",
        footer_copy: "© 2026 PAKHTAKOR TEAM. Barcha huquqlar himoyalangan."
    },
    ru: {
        top_motto: "INSPIRED BY DORTMUND • ФУТБОЛЬНАЯ АКАДЕМИЯ PAKHTAKOR TEAM",
        top_loc: "📍 СЕРГЕЛИ, ХОН ТЕПА",
        nav_home: "Главная",
        nav_players: "Команда и Набор",
        nav_schedule: "Расписание",
        nav_stadium: "Стадион",
        nav_tg: "TELEGRAM НАБОР ⚽",
        hero_tag: "НАБОР 2026 • ДЛЯ МАЛЬЧИКОВ И ДЕВОЧЕК",
        hero_title: "PAKHTAKOR TEAM — БУДУЩИЕ ЧЕМПИОНЫ!",
        hero_desc: "Под руководством главного тренера Салахова Айдина открыт набор в группы 2012, 2014, 2016, 2018 г.р. и женскую команду. Первая пробная тренировка — 100% бесплатно!",
        hero_btn1: "ВЫБЕРИТЕ СВОЮ ГРУППУ →",
        hero_btn2: "ЗАПИСАТЬСЯ В TELEGRAM",
        sec_players_title: "КОМАНДА И ГРУППЫ НАБОРА",
        sec_players_link: "Все группы в Telegram →",
        p1_badge: "2012 Г.Р.",
        p1_label: "ГРУППА U-14 • 2012 Г.Р.",
        p1_desc: "Юношеская команда 2012 года рождения. Тактика, физическая подготовка и участие в городских турнирах.",
        p2_badge: "2014 Г.Р.",
        p2_label: "ГРУППА U-12 • 2014 Г.Р.",
        p2_desc: "Команда 2014 года рождения. Дриблинг, контроль мяча и техника командной игры.",
        p3_badge: "2016 Г.Р.",
        p3_label: "ГРУППА U-10 • 2016 Г.Р.",
        p3_desc: "Юные футболисты 2016 года рождения. Точный пас, техника удара и развитие ловкости.",
        p4_badge: "2018 Г.Р.",
        p4_label: "ГРУППА U-8 • 2018 Г.Р.",
        p4_desc: "Начальная подготовка для детей 2018 г.р.: координация и первые шаги в большом футболе.",
        p5_badge: "ЖЕНСКИЙ ФУТБОЛ",
        p5_label: "НАБОР ДЛЯ ДЕВОЧЕК • U-8 / U-14",
        p5_desc: "Специальная футбольная группа для девочек! Открыт набор для всех возрастов, первый урок бесплатно.",
        join_btn: "ВСТУПИТЬ В ЭТУ ГРУППУ →",
        sec_sched_title: "РАСПИСАНИЕ ТРЕНИРОВОК И ГЛАВНЫЙ ТРЕНЕР",
        tab_u8: "U-8 (2018 г.р.)",
        tab_u10: "U-10 (2016 г.р.)",
        tab_u12: "U-12 (2014 г.р.)",
        tab_u14: "U-14 (2012 г.р.)",
        tab_girls: "Группа девочек",
        spec_days_lbl: "Дни тренировок:",
        spec_time_lbl: "Длительность:",
        spec_coach_lbl: "Главный тренер:",
        sq_join_btn: "ПЕРЕЙТИ В ГРУППУ TELEGRAM →",
        coach_badge: "ГЛАВНЫЙ ТРЕНЕР АКАДЕМИИ",
        coach_bio: "Главный тренер всех возрастных групп (2012, 2014, 2016, 2018 и команда девочек). Специалист по технике, координации и командной игре по европейской методике.",
        reg_tag: "100% БЕСПЛАТНАЯ ПРОБНАЯ ТРЕНИРОВКА",
        reg_title: "ПРИВЕДИТЕ РЕБЁНКА НА ПРОБНЫЙ УРОК УЖЕ СЕГОДНЯ!",
        reg_desc: "Выберите подходящую возрастную группу и напишите напрямую в наш Telegram. С собой нужна только спортивная форма!",
        st_phone: "Быстрая связь:",
        st_tg: "Официальный набор Telegram:",
        st_addr_lbl: "Адрес стадиона:",
        st_addr: "г. Ташкент, Сергелийский район, МСГ «Хон Тепа» (ул. Тараккиёт, 106)",
        btn_yandex: "🚖 Маршрут в Яндекс Картах",
        btn_google: "🗺️ Маршрут в Google Maps",
        form_title: "БЫСТРАЯ ЗАПИСЬ В TELEGRAM",
        form_name_lbl: "Имя вашего ребёнка",
        form_group_lbl: "Выберите возрастную группу",
        opt_u8: "U-8 (2018 г.р.)",
        opt_u10: "U-10 (2016 г.р.)",
        opt_u12: "U-12 (2014 г.р.)",
        opt_u14: "U-14 (2012 г.р.)",
        opt_girls: "Группа девочек (U-8 – U-14)",
        form_submit: "ПЕРЕЙТИ В ГРУППУ TELEGRAM ⚽",
        footer_sub: "Inspired by Dortmund • Ташкент, Сергелийский район",
        footer_copy: "© 2026 PAKHTAKOR TEAM. Все права защищены."
    },
    en: {
        top_motto: "INSPIRED BY DORTMUND • PAKHTAKOR TEAM FOOTBALL ACADEMY",
        top_loc: "📍 SERGELI, KHON TEPA",
        nav_home: "Home",
        nav_players: "Teams & Admission",
        nav_schedule: "Schedule",
        nav_stadium: "Stadium",
        nav_tg: "TELEGRAM JOIN ⚽",
        hero_tag: "ADMISSION 2026 • FOR BOYS AND GIRLS",
        hero_title: "PAKHTAKOR TEAM — FUTURE CHAMPIONS!",
        hero_desc: "Led by Head Coach Salahov Aydin, enrollment is open for 2012, 2014, 2016, 2018 age groups and the Girls Football Team. First trial session is 100% free!",
        hero_btn1: "CHOOSE YOUR GROUP →",
        hero_btn2: "JOIN VIA TELEGRAM",
        sec_players_title: "SQUAD & ADMISSION GROUPS",
        sec_players_link: "All groups on Telegram →",
        p1_badge: "BORN 2012",
        p1_label: "U-14 SQUAD • 2012",
        p1_desc: "Youth squad born in 2012. Tactical discipline, physical conditioning, and city tournaments.",
        p2_badge: "BORN 2014",
        p2_label: "U-12 SQUAD • 2014",
        p2_desc: "Team born in 2014. Dribbling, close ball control, and team play fundamentals.",
        p3_badge: "BORN 2016",
        p3_label: "U-10 SQUAD • 2016",
        p3_desc: "Young talents born in 2016. Accurate passing, shooting technique, and agility drills.",
        p4_badge: "BORN 2018",
        p4_label: "U-8 SQUAD • 2018",
        p4_desc: "Foundation stage for kids born in 2018: coordination, balance, and first steps in football.",
        p5_badge: "GIRLS FOOTBALL",
        p5_label: "GIRLS ADMISSION OPEN • U-8 / U-14",
        p5_desc: "Dedicated football squad for girls! Enrollment is open for all ages with a free first trial session.",
        join_btn: "JOIN THIS GROUP →",
        sec_sched_title: "TRAINING SCHEDULE & HEAD COACH",
        tab_u8: "U-8 (Born 2018)",
        tab_u10: "U-10 (Born 2016)",
        tab_u12: "U-12 (Born 2014)",
        tab_u14: "U-14 (Born 2012)",
        tab_girls: "Girls Squad",
        spec_days_lbl: "Training Days:",
        spec_time_lbl: "Duration:",
        spec_coach_lbl: "Head Coach:",
        sq_join_btn: "JOIN GROUP ON TELEGRAM →",
        coach_badge: "ACADEMY HEAD COACH",
        coach_bio: "Head Coach for all age groups (2012, 2014, 2016, 2018, and Girls Team). Specialist in European training methodology, technical skills, and team coordination.",
        reg_tag: "100% FREE TRIAL SESSION",
        reg_title: "BRING YOUR CHILD FOR A FREE TRIAL TODAY!",
        reg_desc: "Select the right age group and message us directly in our Telegram group. Just bring sportswear!",
        st_phone: "Direct Phone:",
        st_tg: "Official Telegram Admission:",
        st_addr_lbl: "Stadium Address:",
        st_addr: "Tashkent, Sergeli District, \"Khon Tepa\" (Tarakkiyot St., 106)",
        btn_yandex: "🚖 Navigate via Yandex Maps",
        btn_google: "🗺️ Navigate via Google Maps",
        form_title: "QUICK TELEGRAM ADMISSION",
        form_name_lbl: "Child's Name",
        form_group_lbl: "Select Age Group",
        opt_u8: "U-8 (Born 2018)",
        opt_u10: "U-10 (Born 2016)",
        opt_u12: "U-12 (Born 2014)",
        opt_u14: "U-14 (Born 2012)",
        opt_girls: "Girls Squad (U-8 – U-14)",
        form_submit: "GO TO TELEGRAM GROUP ⚽",
        footer_sub: "Inspired by Dortmund • Tashkent, Sergeli District",
        footer_copy: "© 2026 PAKHTAKOR TEAM. All rights reserved."
    }
};

const squadDataByLang = {
    uz: {
        u8: { tag: "BOSHLANG‘ICH BOSQICH • 2018", title: "U-8 (2018-yillar): Koordinatsiya va to‘p nazorati", desc: "2018-yilda tug‘ilgan bolalar uchun chaqqonlik, muvozanat va jamoaviy o‘yin zavqini shakllantiruvchi maxsus dastur.", days: "Dushanba, Chorshanba, Juma (16:30)", time: "60 daqiqa", coach: "Salahov Aydin", num: "2018", link: "https://t.me" },
        u10: { tag: "TEXNIKA VA PAS • 2016", title: "U-10 (2016-yillar): Dribling va maydonni ko‘rish", desc: "2016-yilda tug‘ilgan futbolchilar uchun to‘p nazorati, aniq pas va zarba texnikasi mashg‘ulotlari.", days: "Seshanba, Payshanba, Shanba (16:30)", time: "75 daqiqa", coach: "Salahov Aydin", num: "2016", link: "https://t.me" },
        u12: { tag: "TAKTIKA VA O‘YIN • 2014", title: "U-12 (2014-yillar): Pozitsion o‘yin va turnirlar", desc: "2014-yilda tug‘ilgan o‘yinchilar uchun jamoaviy kombinatsiyalar va musobaqalarga tayyorgarlik.", days: "Dushanba, Chorshanba, Juma (18:00)", time: "90 daqiqa", coach: "Salahov Aydin", num: "2014", link: "https://t.me" },
        u14: { tag: "PRO AKADEMIYA • 2012", title: "U-14 (2012-yillar): Katta futbolga tayyorlov", desc: "2012-yilda tug‘ilgan o‘smirlar uchun jismoniy chidamlilik, taktika va rasmiy turnirlar guruhi.", days: "Har kuni (18:30)", time: "90 daqiqa", coach: "Salahov Aydin", num: "2012", link: "https://t.me" },
        girls: { tag: "QIZLAR FUTBOLI • QABUL OCHIQ", title: "Qizlar jamoasi (U-8 dan U-14 gacha)", desc: "Qiz bolalar uchun maxsus futbol mashg‘ulotlari. Birinchi sinov darsi mutlaqo bepul!", days: "Seshanba, Payshanba, Shanba (17:00)", time: "75 daqiqa", coach: "Salahov Aydin", num: "QIZLAR", link: "https://t.me" }
    },
    ru: {
        u8: { tag: "НАЧАЛЬНЫЙ ЭТАП • 2018", title: "U-8 (2018 г.р.): Координация и контроль мяча", desc: "Специальная программа для детей 2018 года рождения: ловкость, баланс и радость командной игры.", days: "Понедельник, Среда, Пятница (16:30)", time: "60 минут", coach: "Салахов Айдин", num: "2018", link: "https://t.me" },
        u10: { tag: "ТЕХНИКА И ПАС • 2016", title: "U-10 (2016 г.р.): Дриблинг и видение поля", desc: "Тренировки контроля мяча, точного паса и техники удара для футболистов 2016 года рождения.", days: "Вторник, Четверг, Суббота (16:30)", time: "75 минут", coach: "Салахов Айдин", num: "2016", link: "https://t.me" },
        u12: { tag: "ТАКТИКА И ИГРА • 2014", title: "U-12 (2014 г.р.): Позиционная игра и турниры", desc: "Командные комбинации и подготовка к городским соревнованиям для игроков 2014 года рождения.", days: "Понедельник, Среда, Пятница (18:00)", time: "90 минут", coach: "Салахов Айдин", num: "2014", link: "https://t.me" },
        u14: { tag: "PRO АКАДЕМИЯ • 2012", title: "U-14 (2012 г.р.): Подготовка к большому футболу", desc: "Физическая выносливость, тактика и официальные турниры для юношей 2012 года рождения.", days: "Ежедневно (18:30)", time: "90 минут", coach: "Салахов Айдин", num: "2012", link: "https://t.me" },
        girls: { tag: "ЖЕНСКИЙ ФУТБОЛ • НАБОР ОТКРЫТ", title: "Команда девочек (от U-8 до U-14)", desc: "Специальные футбольные тренировки для девочек. Первое пробное занятие абсолютно бесплатно!", days: "Вторник, Четверг, Суббота (17:00)", time: "75 минут", coach: "Салахов Айдин", num: "GIRLS", link: "https://t.me" }
    },
    en: {
        u8: { tag: "FOUNDATION STAGE • 2018", title: "U-8 (Born 2018): Coordination & Ball Control", desc: "Special program for kids born in 2018 focusing on agility, balance, and enjoying team football.", days: "Monday, Wednesday, Friday (16:30)", time: "60 minutes", coach: "Salahov Aydin", num: "2018", link: "https://t.me" },
        u10: { tag: "TECHNIQUE & PASSING • 2016", title: "U-10 (Born 2016): Dribbling & Field Vision", desc: "Ball mastery, accurate passing, and shooting drills for young players born in 2016.", days: "Tuesday, Thursday, Saturday (16:30)", time: "75 minutes", coach: "Salahov Aydin", num: "2016", link: "https://t.me" },
        u12: { tag: "TACTICS & MATCHPLAY • 2014", title: "U-12 (Born 2014): Positional Play & Tournaments", desc: "Team combinations and competitive tournament preparation for players born in 2014.", days: "Monday, Wednesday, Friday (18:00)", time: "90 minutes", coach: "Salahov Aydin", num: "2014", link: "https://t.me" },
        u14: { tag: "PRO ACADEMY • 2012", title: "U-14 (Born 2012): Pro Football Preparation", desc: "Physical endurance, tactical discipline, and official leagues for youth born in 2012.", days: "Daily (18:30)", time: "90 minutes", coach: "Salahov Aydin", num: "2012", link: "https://t.me" },
        girls: { tag: "GIRLS FOOTBALL • OPEN ADMISSION", title: "Girls Squad (Ages U-8 to U-14)", desc: "Dedicated football training sessions for girls. Your first trial session is completely free!", days: "Tuesday, Thursday, Saturday (17:00)", time: "75 minutes", coach: "Salahov Aydin", num: "GIRLS", link: "https://t.me" }
    }
};

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('bvb_lang', lang);
    document.getElementById('currentLangText').textContent = lang.toUpperCase();
    langDropdown.classList.remove('show');

    const dict = translations[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) el.textContent = dict[key];
    });

    updateSquadDisplay();
}

function showSquad(key, btn) {
    activeSquadKey = key;
    document.querySelectorAll('.sq-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    updateSquadDisplay();
}

function updateSquadDisplay() {
    const d = squadDataByLang[currentLang][activeSquadKey];
    document.getElementById('sqTag').textContent = d.tag;
    document.getElementById('sqTitle').textContent = d.title;
    document.getElementById('sqDesc').textContent = d.desc;
    document.getElementById('sqDays').textContent = d.days;
    document.getElementById('sqTime').textContent = d.time;
    document.getElementById('sqCoach').textContent = d.coach;
    document.getElementById('sqNum').textContent = d.num;
    document.getElementById('sqLink').href = d.link;
}

document.getElementById('tryoutForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const groupLink = document.getElementById('ageGroup').value;
    window.open(groupLink, '_blank');
});

const savedLang = localStorage.getItem('bvb_lang');
if (savedLang) setLanguage(savedLang);


document.getElementById('tryoutForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const groupLink = document.getElementById('ageGroup').value;
    window.open(groupLink, '_blank');
});