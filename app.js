document.addEventListener('DOMContentLoaded', function () {
    // DOM elementlari
    const digitalClock = document.getElementById('digital-clock');
    const hourHand = document.getElementById('hour-hand');
    const minHand = document.getElementById('min-hand');
    const secondHand = document.getElementById('second-hand');
    const dateElement = document.getElementById('date');

    // Soatni yangilash funksiyasi
    function updateClock() {
        const now = new Date();

        // Digital soat
        const hours = now.getHours().toString().padStart(2, '0');
        const minutes = now.getMinutes().toString().padStart(2, '0');
        const seconds = now.getSeconds().toString().padStart(2, '0');
        digitalClock.textContent = `${hours}:${minutes}:${seconds}`;

        // Analog soat
        const hoursDegrees = (now.getHours() % 12) * 30 + (now.getMinutes() * 0.5);
        const minsDegrees = now.getMinutes() * 6;
        const secsDegrees = now.getSeconds() * 6;

        hourHand.style.transform = `rotate(${hoursDegrees}deg)`;
        minHand.style.transform = `rotate(${minsDegrees}deg)`;
        secondHand.style.transform = `rotate(${secsDegrees}deg)`;

        // Sana
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        dateElement.textContent = now.toLocaleDateString('uz-UZ', options);
    }

    // Dastlabki soatni ko'rsatish
    updateClock();

    // Har sekundda yangilash
    setInterval(updateClock, 1000);

    // Qo'shimcha: Tema o'zgartirish
    const body = document.body;
    const themes = [
        { bg: 'linear-gradient(135deg, #1e3c72, #2a5298)', text: 'white' },
        { bg: 'linear-gradient(135deg, #614385, #516395)', text: 'white' },
        { bg: 'linear-gradient(135deg, #0f2027, #203a43, #2c5364)', text: 'white' },
        { bg: 'linear-gradient(135deg, #ff7e5f, #feb47b)', text: '#333' },
        { bg: 'linear-gradient(135deg, #11998e, #38ef7d)', text: '#333' }
    ];

    let currentTheme = 0;

    // Har 5 sekundda tema o'zgarishi (ixtiyoriy)
    setInterval(() => {
        currentTheme = (currentTheme + 1) % themes.length;
        body.style.background = themes[currentTheme].bg;
        body.style.color = themes[currentTheme].text;
    }, 5000);
});

// 2-usuli
document.addEventListener('DOMContentLoaded', function () {
    // DOM elementlari
    const hoursElement = document.getElementById('hours');
    const minutesElement = document.getElementById('minutes');
    const secondsElement = document.getElementById('seconds');
    const dateElement = document.getElementById('date');
    const timezoneSelect = document.getElementById('timezone');

    // Vaqtni yangilash funksiyasi
    function updateTime() {
        const now = new Date();
        let timezone = timezoneSelect.value;
        let options;

        // Vaqt zonasiga qarab vaqtni ko'rsatish
        if (timezone === 'local') {
            options = { timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone };
        } else if (timezone === 'UTC') {
            options = { timeZone: 'UTC' };
        } else {
            options = { timeZone: timezone };
        }

        // Formatlash uchun mahalliy til
        const locale = 'uz-UZ';

        // Soat, daqiqa, soniya
        const hours = now.toLocaleTimeString(locale, { hour: '2-digit', hour12: false, ...options }).split(':')[0];
        const minutes = now.toLocaleTimeString(locale, { minute: '2-digit', ...options }).padStart(2, '0');
        const seconds = now.toLocaleTimeString(locale, { second: '2-digit', ...options }).padStart(2, '0');

        hoursElement.textContent = hours;
        minutesElement.textContent = minutes;
        secondsElement.textContent = seconds;

        // Sana
        const dateOptions = {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            ...options
        };
        dateElement.textContent = now.toLocaleDateString(locale, dateOptions);
    }

    // Dastlabki vaqtni ko'rsatish
    updateTime();

    // Har sekundda yangilash
    setInterval(updateTime, 1000);

    // Vaqt zonasini o'zgartirganda yangilash
    timezoneSelect.addEventListener('change', updateTime);

    // Animatsiya: soniya o'zgarganda effekt
    secondsElement.addEventListener('DOMSubtreeModified', function () {
        this.style.transform = 'scale(1.1)';
        this.style.color = '#e74c3c';

        setTimeout(() => {
            this.style.transform = 'scale(1)';
            this.style.color = '#2c3e50';
        }, 300);
    });
});

