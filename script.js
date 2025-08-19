document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.plan-card');

    // Efeito de inclinação 3D no card (Vanilla Tilt)
    const vanillaTiltEffect = (element) => {
        let rect = element.getBoundingClientRect();
        
        element.addEventListener('mousemove', (e) => {
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const middleX = rect.width / 2;
            const middleY = rect.height / 2;
            
            const offsetX = ((x - middleX) / middleX) * 10;
            const offsetY = ((y - middleY) / middleY) * 10;
            
            element.style.transform = `perspective(1000px) rotateY(${offsetX}deg) rotateX(${-offsetY}deg) scale(1.05)`;
            if(element.classList.contains('recommended')) {
                 element.style.transform = `perspective(1000px) rotateY(${offsetX}deg) rotateX(${-offsetY}deg) scale(1.1)`;
            }
        });

        element.addEventListener('mouseleave', () => {
             element.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) scale(1)';
             if(element.classList.contains('recommended')) {
                 element.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) scale(1.05)';
             }
        });
    }

    cards.forEach(card => {
        vanillaTiltEffect(card);
    });
});