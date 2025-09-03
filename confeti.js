// Script para generar el confeti de forma dinámica
const confettiContainer = document.getElementById('confetti-wrapper');
const colors = ['#006847', '#FFFFFF', '#CE1126']; // Verde, Blanco, Rojo
const confettiCount = 100;

for (let i = 0; i < confettiCount; i++) {
    const confetti = document.createElement('div');
    confetti.classList.add('confetti');
    
    // Posición, duración y retraso aleatorios
    confetti.style.left = `${Math.random() * 100}vw`;
    confetti.style.animationDuration = `${Math.random() * 3 + 4}s`; // Entre 4 y 7 segundos
    confetti.style.animationDelay = `${Math.random() * 5}s`;
    
    // Color y opacidad aleatorios
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.opacity = Math.random();

    // Forma aleatoria (rectángulo o cuadrado)
    if (Math.random() > 0.5) {
        confetti.style.width = '6px';
        confetti.style.height = '12px';
    } else {
        confetti.style.width = '8px';
        confetti.style.height = '8px';
        confetti.style.borderRadius = '50%';
    }

    confettiContainer.appendChild(confetti);
}
