document.addEventListener('DOMContentLoaded', () => {

    // --- 1. ANA BAŞLIK ANİMASYONU (EKSİK OLAN KISIM) ---
    const heroHeading = document.querySelector('.hero-section h1');
    if (heroHeading) {
        const fullText = "Markanız İçin Dijital Çözümler Üretiyoruz"; // Yazılacak tam metin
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

    // --- 2. HİZMET BLOKLARI İÇİN GÖRÜNÜRLÜK ANİMASYONU ---
    const serviceBlocks = document.querySelectorAll('.service-block');
    if (serviceBlocks.length > 0) {
        const serviceObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });
        serviceBlocks.forEach(block => serviceObserver.observe(block));
    }

    // --- 3. TEKNOLOJİLER BÖLÜMÜ DAKTİLO EFEKTİ ANİMASYONU ---
    const typewriterHeadings = document.querySelectorAll('.typewriter-heading');
    if (typewriterHeadings.length > 0) {
        const typewriterObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const heading = entry.target;
                    const fullText = heading.getAttribute('data-text');
                    let i = 0;
                    heading.textContent = '';
                    
                    const techTypeEffect = () => {
                        if (i < fullText.length) {
                            heading.textContent += fullText.charAt(i);
                            i++;
                            setTimeout(techTypeEffect, 50);
                        } else {
                            heading.classList.add('typing-done');
                        }
                    };
                    techTypeEffect();
                    observer.unobserve(heading);
                }
            });
        }, { threshold: 0.8 });
        typewriterHeadings.forEach(heading => typewriterObserver.observe(heading));
    }

    /*
    =====================================================
    ÇAKIŞMAYI ÖNLEMEK İÇİN HAMBURGER MENÜ KODU
    BU DOSYADAN SİLİNDİ. BU İŞLEV ARTIK ANA "script.js" 
    DOSYASINDAN GELECEK.
    =====================================================
    */

});