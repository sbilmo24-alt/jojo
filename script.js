// إنشاء عناصر عائمة (بالونات وقلوب)
function createFloatingElements() {
    const container = document.getElementById('floating-elements');
    const colors = ['#ff4d88', '#6a11cb', '#2575fc', '#FFD700', '#FFA500', '#4CAF50'];
    const types = ['balloon', 'heart'];
    
    for (let i = 0; i < 25; i++) {
        const type = types[Math.floor(Math.random() * types.length)];
        const element = document.createElement('div');
        
        if (type === 'balloon') {
            element.className = 'balloon';
            element.style.left = Math.random() * 100 + 'vw';
            element.style.background = colors[Math.floor(Math.random() * colors.length)];
            element.style.animationDuration = (Math.random() * 10 + 10) + 's';
            element.style.animationDelay = (Math.random() * 5) + 's';
        } else {
            element.className = 'heart';
            element.innerHTML = '❤';
            element.style.left = Math.random() * 100 + 'vw';
            element.style.animationDuration = (Math.random() * 15 + 15) + 's';
            element.style.animationDelay = (Math.random() * 5) + 's';
            element.style.fontSize = (Math.random() * 20 + 20) + 'px';
        }
        
        container.appendChild(element);
    }
}

// عدّاد التنازل حتى منتصف الليل
function updateCountdown() {
    const now = new Date();
    const midnight = new Date();
    midnight.setHours(24, 0, 0, 0);
    
    const difference = midnight - now;
    
    const hours = Math.floor(difference / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);
    
    document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
    document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
    document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
    
    // إذا وصل الوقت إلى منتصف الليل، ابدأ الاحتفال
    if (difference <= 0) {
        startCelebration();
    }
}

// بدء الاحتفال عند منتصف الليل
function startCelebration() {
    document.body.style.background = 'linear-gradient(135deg, #ff9a9e 0%, #fad0c4 100%)';
    document.getElementById('main-screen').innerHTML = `
        <div class="container">
            <h1>🎂🎉 الآن هو عيد ميلادك يا جني! 🎉🎂</h1>
            <div class="birthday-message">
                <p>كل عام وأنتِ أغلى انسانة في حياتي! 💖</p>
                <p>استعدي لأجمل سنة في حياتك مليئة بالنجاح والسعادة! 🌟</p>
            </div>
            <div class="music-player">
                <button class="btn btn-music" onclick="playBirthdaySong()">
                    <i class="fas fa-music"></i> تشغيل أغنية عيد الميلاد
                </button>
            </div>
            <button class="btn" onclick="showSection('congrats-section')">
                <i class="fas fa-gift"></i> اطلعي على هديتك
            </button>
        </div>
    `;
}

// تشغيل أغنية عيد الميلاد
function playBirthdaySong() {
    const audio = document.getElementById('birthdaySong');
    audio.play().catch(e => {
        alert("تعذر تشغيل الأغنية. تأكد من وجود الملف في المجلد الصحيح.");
        console.error("Error playing audio:", e);
    });
    
    // إضافة تأثيرات عند تشغيل الموسيقى
    document.body.style.animation = "partyLights 1s infinite";
    setTimeout(() => {
        document.body.style.animation = "";
    }, 5000);
}

// إيقاف أغنية عيد الميلاد
function pauseBirthdaySong() {
    const audio = document.getElementById('birthdaySong');
    audio.pause();
}

// إظهار وإخفاء الأقسام
function showSection(sectionId) {
    document.querySelectorAll('.hidden-section, .main-screen').forEach(section => {
        section.style.display = 'none';
    });
    document.getElementById(sectionId).style.display = 'flex';
}

// إنشاء تأثير الثلج
function createSnow() {
    const container = document.getElementById('floating-elements');
    container.innerHTML = '';
    
    for (let i = 0; i < 50; i++) {
        const snowflake = document.createElement('div');
        snowflake.className = 'snowflake';
        snowflake.innerHTML = '❄';
        snowflake.style.left = Math.random() * 100 + 'vw';
        snowflake.style.animationDuration = (Math.random() * 10 + 5) + 's';
        snowflake.style.fontSize = (Math.random() * 20 + 10) + 'px';
        snowflake.style.opacity = Math.random() * 0.5 + 0.3;
        container.appendChild(snowflake);
    }
}

// إنشاء تأثير القلوب
function createHearts() {
    const container = document.getElementById('floating-elements');
    container.innerHTML = '';
    
    for (let i = 0; i < 30; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.innerHTML = '❤';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = (Math.random() * 15 + 10) + 's';
        heart.style.fontSize = (Math.random() * 25 + 15) + 'px';
        heart.style.color = ['#ff4d88', '#ff0000', '#ff66b2'][Math.floor(Math.random() * 3)];
        container.appendChild(heart);
    }
}

// تهيئة الصفحة
document.addEventListener('DOMContentLoaded', function() {
    createFloatingElements();
    updateCountdown();
    setInterval(updateCountdown, 1000);
});