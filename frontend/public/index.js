document.addEventListener('DOMContentLoaded', function () {

    const partnersSlider = document.querySelector('.partners-slider');
    const partnerSlides = document.querySelectorAll('.partner-slide');
    const partnersPrevBtn = document.querySelector('.partners-prev');
    const partnersNextBtn = document.querySelector('.partners-next');
    const partnerDots = document.querySelectorAll('.partners-dots .dot');
    if (partnersSlider && partnerSlides.length > 0 && partnersPrevBtn && partnersNextBtn) {
        let currentPartnerSlide = 0;

        function updatePartnersSlider() {
            partnersSlider.style.transform = `translateX(-${currentPartnerSlide * 100}%)`;

            partnerDots.forEach((dot, index) => {
                if (index === currentPartnerSlide) {
                    dot.classList.add('active');
                } else {
                    dot.classList.remove('active');
                }
            });
        }

        partnersNextBtn.addEventListener('click', () => {
            currentPartnerSlide = (currentPartnerSlide + 1) % partnerSlides.length;
            updatePartnersSlider();
        });
        partnersPrevBtn.addEventListener('click', () => {
            currentPartnerSlide = (currentPartnerSlide - 1 + partnerSlides.length) % partnerSlides.length;
            updatePartnersSlider();
        });
        partnerDots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                currentPartnerSlide = index;
                updatePartnersSlider();
            });
        });
        let partnersInterval = setInterval(() => {
            currentPartnerSlide = (currentPartnerSlide + 1) % partnerSlides.length;
            updatePartnersSlider();
        }, 5000);
        partnersSlider.addEventListener('mouseenter', () => {
            clearInterval(partnersInterval);
        });
        partnersSlider.addEventListener('mouseleave', () => {
            partnersInterval = setInterval(() => {
                currentPartnerSlide = (currentPartnerSlide + 1) % partnerSlides.length;
                updatePartnersSlider();
            }, 5000);
        });

        updatePartnersSlider();
    } })