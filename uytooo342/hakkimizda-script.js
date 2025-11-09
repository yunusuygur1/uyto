// --- 1. BÖLÜM: HERO DAKTİLO EFEKTİ ---
document.addEventListener("DOMContentLoaded", function () {

    // 1. Hedef elementi (h1) seç
    const h1 = document.getElementById('typewriter-text');
    if (h1) { // Sadece h1 varsa çalış
        const originalText = h1.textContent.trim();
        const textLength = originalText.length;
        let i = 0;
        const speed = 150;
        h1.textContent = '';

        function typeWriter() {
            if (i < textLength) {
                h1.textContent += originalText.charAt(i);
                i++;
                setTimeout(typeWriter, speed);
            } else {
                h1.classList.add('typing-complete');
            }
        }
        setTimeout(typeWriter, 500);
    }
});


// --- 2. BÖLÜM: GENEL SCROLL ANİMASYONU ---
// (Bu, 'Değerlerimiz' kartlarını kaydırarak getirir)
console.log("Uyto - Hakkımızda sayfası script'i yüklendi!");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Giriş yaptığında animasyonu başlat
            entry.target.classList.add('animate');
        } else {
            // İsteğe bağlı: Tekrar animasyon için bu satırı açabilirsin
            // entry.target.classList.remove('animate');
        }
    });
}, {
    threshold: 0.1 // %10 görünüce tetikle
});

// İzlemek istediğimiz tüm öğeleri seç
const elementsToObserve = document.querySelectorAll('.animate-on-scroll');
elementsToObserve.forEach(element => {
    observer.observe(element);
});


/*
=====================================================
ÇAKIŞMAYI ÖNLEMEK İÇİN "CTA DAKTİLO EFEKTİ" BÖLÜMÜ
BU DOSYADAN SİLİNDİ. BU İŞLEV ARTIK ANA "script.js" 
DOSYASINDAN GELİYOR.
=====================================================
*/