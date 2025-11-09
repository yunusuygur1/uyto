document.addEventListener('DOMContentLoaded', () => {

    // --- 1. ANA BAŞLIK ANİMASYONU (HİZMETLER SAYFASINDAN GELDİ) ---
    const heroHeading = document.querySelector('.hero-section h1');
    if (heroHeading) {
        const fullText = "Dijital Dünyada Yarattığımız Etki"; // Yazılacak tam metin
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

    /*
    =====================================================
    ÇAKIŞMAYI ÖNLEMEK İÇİN HAMBURGER MENÜ KODU
    BU DOSYADAN SİLİNDİ. BU İŞLEV ARTIK ANA "script.js" 
    DOSYASINDAN GELECEK.
    =====================================================
    */
});