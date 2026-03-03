// Countdown Timer
function startCountdown() {
    let timeLeft = 3600; // 1 ساعة
    
    const countdownEl = document.getElementById('countdown');
    
    const timer = setInterval(() => {
        const hours = Math.floor(timeLeft / 3600);
        const minutes = Math.floor((timeLeft % 3600) / 60);
        const seconds = timeLeft % 60;
        
        countdownEl.textContent = 
            `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        if (timeLeft <= 0) {
            clearInterval(timer);
            countdownEl.textContent = 'انتهى العرض!';
            document.querySelector('.claim-btn').style.display = 'none';
        }
        
        timeLeft--;
    }, 1000);
}

// Claim Button Handler
function claimReward() {
    // تشغيل صوت نجاح (اختياري)
    const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAo');
    audio.play().catch(() => {});
    
    // إظهار Modal النجاح
    document.getElementById('successModal').style.display = 'block';
    
    // إخفاء الزر
    event.target.style.display = 'none';
    
    // تسجيل الحدث (للمحلل)
    console.log('User clicked claim - QR scanned');
}

// Modal Handler
document.querySelector('.close').onclick = function() {
    document.getElementById('successModal').style.display = 'none';
}

window.onclick = function(event) {
    const modal = document.getElementById('successModal');
    if (event.target == modal) {
        modal.style.display = 'none';
    }
}

// تشغيل العداد عند تحميل الصفحة
window.onload = function() {
    startCountdown();
    
    // تقليد حركة المستخدمين
    const users = document.querySelectorAll('.user');
    users.forEach((user, index) => {
        setTimeout(() => {
            user.style.opacity = '0.3';
            setTimeout(() => {
                user.style.opacity = '1';
            }, 1000);
        }, index * 4000);
    });
};
