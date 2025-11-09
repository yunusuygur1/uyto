// Daktilo fonksiyonu
// Daktilo fonksiyonu (GÜNCELLENMİŞ HALİ)
const typeWriter = (element, text, speed, callback) => {
    if (!element || !text || element.classList.contains('typing-active')) {
        if (callback) callback();
        return;
    }
    element.classList.add('typing-active');

    // === ÇÖZÜM KODU BURADA BAŞLIYOR ===
    // Metni silmeden önce, elemanın mevcut genişliğini al
    const currentWidth = element.getBoundingClientRect().width;
    
    // Bu genişliği 'min-width' olarak ayarla ki,
    // içi boşalınca kutu çökmesin (ve sola kaymasın).
    element.style.minWidth = `${currentWidth}px`;
    // === ÇÖZÜM KODU BİTTİ ===

    let i = 0;
    element.textContent = ''; // Artık bu satır zararsız
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        } else {
            element.classList.remove('typing-active');
            element.classList.add('typing-done');
            
            // İşi bitince, responsivede sorun olmasın diye
            // eklediğimiz kuralı temizleyelim.
            element.style.minWidth = null; 
            
            if (callback) callback();
        }
    }
    type();
};

// AOS'u başlat
document.addEventListener("DOMContentLoaded", function() {
    AOS.init({
        duration: 1000, 
        once: true 
    });
});


// === TÜM KODLAR SAYFA TAMAMEN YÜKLENDİKTEN SONRA ÇALIŞSIN ===
window.addEventListener('load', () => {

    console.log("Sayfa tamamen yüklendi (load event), scriptler başlıyor.");

    // --- SWIPER AYARLARI ---
    try {
        var swiper = new Swiper(".mySwiper", {
            slidesPerView: 1,
            spaceBetween: 30,
            loop: true,
            centeredSlides: true,
            pagination: {
                el: ".swiper-pagination",
                clickable: true,
            },
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
        });
        console.log("Swiper başarıyla başlatıldı.");
    } catch (e) {
        console.warn("Swiper başlatılırken hata:", e);
    }

    // --- HERO DAKTİLO EFEKTİ ---
    const heroHeading = document.querySelector('.hero-text h1');
    const heroParagraph = document.querySelector('.hero-text p');
    const headingText = heroHeading ? heroHeading.getAttribute('data-text') : null;

    if (heroHeading && headingText && heroParagraph) {
        console.log("Hero başlığı için Typewriter çağrılıyor.");
        typeWriter(heroHeading, headingText, 70, () => {
             console.log("Hero başlık yazımı bitti.");
        });
    }

    // --- HİZMETLER BÖLÜMÜ DAKTİLO EFEKTİ ---
    const servicesHeading = document.querySelector('.services-heading');
    const servicesSection = document.querySelector('.visual-divider-section');
    const servicesHeadingText = servicesHeading ? servicesHeading.getAttribute('data-text') : null;
    let servicesTyped = false;
    if (servicesHeading && servicesSection && servicesHeadingText) {
        const servicesObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !servicesTyped) {
                servicesTyped = true;
                typeWriter(servicesHeading, servicesHeadingText, 60, null);
                servicesObserver.unobserve(servicesSection);
            }
        }, { threshold: 0.2 }); // Mobilde çalışması için 0.5'ten 0.2'ye çekildi
        servicesObserver.observe(servicesSection);
    }

    // --- BÜYÜME BÖLÜMÜ DAKTİLO EFEKTİ ---
    const growthHeading = document.querySelector('.growth-heading');
    const growthSection = document.querySelector('.growth-section');
    const growthHeadingText = growthHeading ? growthHeading.getAttribute('data-text') : null;
    let growthTyped = false;
    if (growthHeading && growthSection && growthHeadingText) {
        const growthObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !growthTyped) {
                growthTyped = true;
                typeWriter(growthHeading, growthHeadingText, 60, null);
                growthObserver.unobserve(growthSection);
            }
        }, { threshold: 0.2 }); // Mobilde çalışması için 0.5'ten 0.2'ye çekildi
        growthObserver.observe(growthSection);
    }

    // --- CTA BÖLÜMÜ DAKTİLO EFEKTİ ---
    const ctaHeading = document.querySelector('.typewriter-heading-cta');
    const ctaSection = document.querySelector('.call-to-action-section');
    const ctaHeadingText = ctaHeading ? ctaHeading.getAttribute('data-text') : null;
    let ctaTyped = false;
    if (ctaHeading && ctaSection && ctaHeadingText) {
        const ctaObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !ctaTyped) {
                ctaTyped = true;
                typeWriter(ctaHeading, ctaHeadingText, 80, null);
                ctaObserver.unobserve(ctaSection);
            }
        }, { threshold: 0.2 }); // Mobilde çalışması için 0.6'dan 0.2'ye çekildi
        ctaObserver.observe(ctaSection);
    }
    
    // --- HAMBURGER MENÜ TETİKLEYİCİSİ (KAPATMA BUTONLU) ---
    const menuToggle = document.getElementById('mobile-menu-toggle');
    const navLinks = document.getElementById('nav-links-container');
    const hamburgerIcon = menuToggle ? menuToggle.querySelector('i') : null;
    const closeBtn = document.getElementById('mobile-menu-close');

    if (menuToggle && navLinks && hamburgerIcon) {
        console.log("Hamburger menü scriptleri yüklendi.");

        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('open');
            if (navLinks.classList.contains('open')) {
                hamburgerIcon.classList.remove('fa-bars');
                hamburgerIcon.classList.add('fa-arrow-up-right');
                hamburgerIcon.style.color = '#0d253f';
                if (closeBtn) closeBtn.style.display = 'inline';
            } else {
                hamburgerIcon.classList.remove('fa-arrow-up-right');
                hamburgerIcon.classList.add('fa-bars');
                hamburgerIcon.style.color = '#1a1aa6';
                if (closeBtn) closeBtn.style.display = 'none';
            }
        });

        if (closeBtn) {
            closeBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                navLinks.classList.remove('open');
                hamburgerIcon.classList.remove('fa-arrow-up-right');
                hamburgerIcon.classList.add('fa-bars');
                hamburgerIcon.style.color = '#1a1aa6';
                closeBtn.style.display = 'none';
            });
        }

        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('open');
                hamburgerIcon.classList.remove('fa-arrow-up-right');
                hamburgerIcon.classList.add('fa-bars');
                hamburgerIcon.style.color = '#1a1aa6';
                if (closeBtn) closeBtn.style.display = 'none';
            });
        });

    } else {
        console.warn("Hamburger menü için gerekli ID'ler bulunamadı.");
    }
    // --- HAMBURGER MENÜ KODU BİTİŞİ ---


    // === YENİ HEADER GİZLEME/GÖSTERME KODU EKLENDİ ===
    const header = document.querySelector('.navbar'); 
    
    if (header) {
        console.log("Header gizleme/gösterme scripti yüklendi.");
        
        let lastScrollTop = 0; // Son scroll pozisyonunu saklar
        const scrollThreshold = 100; // Efektin başlaması için gereken min. kaydırma

        window.addEventListener('scroll', () => {
            let currentScroll = window.scrollY || document.documentElement.scrollTop;

            // Sayfanın en tepesindeysek (100px'den az kaydırdıysak)
            // Header'ı sıfırla, class'ları temizle
            if (currentScroll <= scrollThreshold) {
                header.classList.remove('scrolled-up');
                header.classList.remove('scrolled-down');
                lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
                return;
            }

            // Önceki scroll pozisyonundan daha aşağıdaysak (AŞAĞI kaydırma)
            if (currentScroll > lastScrollTop) {
                header.classList.remove('scrolled-up');
                header.classList.add('scrolled-down'); // Gizle
            } 
            // Önceki scroll pozisyonundan daha yukarıdaysak (YUKARI kaydırma)
            else if (currentScroll < lastScrollTop) {
                header.classList.remove('scrolled-down');
                header.classList.add('scrolled-up'); // Göster
            }

            // Son pozisyonu güncelle
            lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
        }, false);
        
    } else {
        console.warn("Header (.navbar) bulunamadı. Gizleme scripti çalışmayacak.");
    }
    // === HEADER KODU BİTİŞİ ===


}); // <-- window.addEventListener('load') BURADA BİTİYOR