// 'window.load' olayı, tüm CSS ve resimlerin yüklenmesini bekler
window.addEventListener('load', () => {

    // --- 1. ANA BAŞLIK ANİMASYONU (HİZMETLER SAYFASINDAN GELDİ) ---
    const heroHeading = document.querySelector('.hero-section h1');
    if (heroHeading) {
        const fullText = "Size yardım etmeyi çok isteriz"; // Yazılacak tam metin
        let i = 0;
        
        heroHeading.textContent = ''; // Başlangıçta başlığı boşalt
        
        const heroTypeEffect = () => {
            if (i < fullText.length) {
                heroHeading.textContent += fullText.charAt(i);
                i++;
                setTimeout(heroTypeEffect, 70); // Yazma hızı (ms)
            } else {
                heroHeading.classList.add('typing-done'); // Animasyon bitince imleci kaldır
            }
        };
        
        // Sayfa yüklendikten 1 saniye sonra animasyonu başlat
        setTimeout(heroTypeEffect, 1000); 
    }

    // --- 2. LEAFLET HARİTA KODU ---
    // Bu bölüm, Google Maps iframe'i kullanıldığı için
    // tamamen kaldırılmıştır. Artık JavaScript'e gerek yok.


    // --- 3. SSS AKORDİYON MENÜ VE SAYMA ANİMASYONU ---
    
    function startCounterAnimation(element, durationPerStep, onComplete) {
        let current = 0;
        const target = parseInt(element.getAttribute('data-target'), 10);
        if (isNaN(target)) {
            if(onComplete) onComplete();
            return;
        }
        element.textContent = '00'; 
        const timer = setInterval(() => {
            current++;
            element.textContent = current.toString().padStart(2, '0');
            if (current >= target) {
                clearInterval(timer);
                if (onComplete) {
                    onComplete();
                }
            }
        }, durationPerStep);
    }

    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const faqItem = question.parentElement;
            const currentlyActiveItem = document.querySelector('.faq-item.active');
            if (currentlyActiveItem && currentlyActiveItem !== faqItem) {
                 currentlyActiveItem.classList.remove('active');
            }
            faqItem.classList.toggle('active');

            if (faqItem.classList.contains('active') && !faqItem.dataset.animated) {
                faqItem.dataset.animated = 'true';
                const counters = faqItem.querySelectorAll('.faq-counter');
                
                if (counters.length > 0) {
                    const speed = 200; 
                    let index = 0;
                    function nextCounter() {
                        if (index < counters.length) {
                            startCounterAnimation(counters[index], speed, () => {
                                index++;
                                nextCounter();
                            });
                        }
                    }
                    nextCounter();
                }
            }
        });
    });

    // --- 4. "BİZE ULAŞIN" (CTA) BÖLÜMÜ DAKTİLO ANİMASYONU ---
    const ctaSection = document.querySelector('.call-to-action-section');
    const ctaHeading = document.querySelector('h2.typewriter-heading-cta');
    let ctaAnimationHasRun = false;
    
    // (Orijinal 'iletisim-script.js' dosyasındaki daktilo fonksiyonu buraya taşındı)
    const typeWriter = (element, text, speed, callback) => {
        if (!element || element.classList.contains('typing-active') || !text) {
             if (callback) callback();
             return;
        }
        element.classList.add('typing-active');
        let i = 0;
        element.textContent = '';
        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            } else {
                element.classList.remove('typing-active');
                element.classList.add('typing-done');
                if (callback) {
                    callback();
                }
            }
        }
        type();
    };

    if (ctaSection && ctaHeading) {
        const ctaObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !ctaAnimationHasRun) {
                    ctaAnimationHasRun = true;
                    const text = ctaHeading.getAttribute('data-text');
                    typeWriter(ctaHeading, text, 80, null);
                    observer.unobserve(ctaSection);
                }
            });
        }, { threshold: 0.6 });
        ctaObserver.observe(ctaSection);
    } else {
        if (!ctaSection) console.error('CTA Bölümü (.call-to-action-section) bulunamadı.');
        if (!ctaHeading) console.error('CTA Başlığı (h2.typewriter-heading-cta) bulunamadı.');
    }
    
    /*
    =====================================================
    ÇAKIŞMAYI ÖNLEMEK İÇİN HAMBURGER MENÜ KODU
    BU DOSYADAN SİLİNDİ. BU İŞLEV ARTIK ANA "script.js" 
    DOSYASINDAN GELECEK.
    =====================================================
    */
});