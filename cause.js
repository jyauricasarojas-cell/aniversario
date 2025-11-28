
 const reasons = [
    { 
        text: "Cada día contigo es una mezcla perfecta entre la paz de estar en casa y la emoción de la aventura. Gracias por ser mi lugar favorito en el mundo. 🏠🗺️", 
        emoji: "🌟",
        gif: "gif1.gif"
    },
    { 
        text: "En este aniversario, quiero celebrar que tu risa es la melodía más dulce y la que más alegra mis días. Gracias por toda la felicidad que me das. 😂🎶 ", 
        emoji: "💗",
        gif: "gif2.gif"
    },
    { 
        text: "estos 2 años y 9 meses , no solo hemos compartido tiempo, sino que hemos tejido una conexión profunda, fuerte e inquebrantable. Mi corazón te pertenece. ❤️🔗 ", 
        emoji: "💕",
        gif: "gif1.gif"
    },
    { 
        text: "Cuando miro hacia adelante, sé que lo mejor está por venir, porque mi futuro incluye cada momento a tu lado. Por muchos años más creando recuerdos. ✨🥂 ", 
        emoji: "🌟",
        gif: "gif2.gif"
    }
];


let currentReasonIndex = 0;
const reasonsContainer = document.getElementById('reasons-container');
const shuffleButton = document.querySelector('.shuffle-button');
const reasonCounter = document.querySelector('.reason-counter');
let isTransitioning = false;


function createReasonCard(reason) {
    const card = document.createElement('div');
    card.className = 'reason-card';
    
    const text = document.createElement('div');
    text.className = 'reason-text';
    text.innerHTML = `${reason.emoji} ${reason.text}`;
    
    const gifOverlay = document.createElement('div');
    gifOverlay.className = 'gif-overlay';
    gifOverlay.innerHTML = `<img src="${reason.gif}" alt="Friendship Memory">`;
    
    card.appendChild(text);
    card.appendChild(gifOverlay);
    
    gsap.from(card, {
        opacity: 0,
        y: 50,
        duration: 0.5,
        ease: "back.out"
    });

    return card;
}


function displayNewReason() {
    if (isTransitioning) return;
    isTransitioning = true;

    if (currentReasonIndex < reasons.length) {
        const card = createReasonCard(reasons[currentReasonIndex]);
        reasonsContainer.appendChild(card);
        
        
        reasonCounter.textContent = `Reason ${currentReasonIndex + 1} of ${reasons.length}`;
        
        currentReasonIndex++;

        
        if (currentReasonIndex === reasons.length) {
            gsap.to(shuffleButton, {
                scale: 1.1,
                duration: 0.5,
                ease: "elastic.out",
                onComplete: () => {
                    shuffleButton.textContent = "Entra para ver nuestra historia 💫";
                    shuffleButton.classList.add('story-mode');
                    shuffleButton.addEventListener('click', () => {
                        gsap.to('body', {
                            opacity: 0,
                            duration: 1,
                            onComplete: () => {
                                window.location.href = 'last.html'; 
                            }
                        });
                    });
                }
            });
        }

        
        createFloatingElement();
        
        setTimeout(() => {
            isTransitioning = false;
        }, 500);
    } else {
        
        window.location.href = "#storylane";
       
    }
}


shuffleButton.addEventListener('click', () => {
    gsap.to(shuffleButton, {
        scale: 0.9,
        duration: 0.1,
        yoyo: true,
        repeat: 1
    });
    displayNewReason();
});


function createFloatingElement() {
    const elements = ['🌸', '✨', '💖', '🦋', '⭐'];
    const element = document.createElement('div');
    element.className = 'floating';
    element.textContent = elements[Math.floor(Math.random() * elements.length)];
    element.style.left = Math.random() * window.innerWidth + 'px';
    element.style.top = Math.random() * window.innerHeight + 'px';
    element.style.fontSize = (Math.random() * 20 + 10) + 'px';
    document.body.appendChild(element);

    gsap.to(element, {
        y: -500,
        duration: Math.random() * 10 + 10,
        opacity: 0,
        onComplete: () => element.remove()
    });
}


const cursor = document.querySelector('.custom-cursor');
document.addEventListener('mousemove', (e) => {
    gsap.to(cursor, {
        x: e.clientX - 15,
        y: e.clientY - 15,
        duration: 0.2
    });
});


setInterval(createFloatingElement, 2000);