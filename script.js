document.addEventListener("DOMContentLoaded", () => {
    createSnow();
});

function createSnow() {
    const container = document.getElementById('snowContainer');
    for (let i = 0; i < 60; i++) {
        let snow = document.createElement('span');
        snow.innerHTML = '❄';
        snow.style.left = Math.random() * 100 + '%';
        snow.style.animationDuration = (Math.random() * 2 + 3) + 's'; 
        snow.style.fontSize = (Math.random() * 10 + 15) + 'px'; 
        container.appendChild(snow);
    }
}

function goNext(curr, next) {
    const currentEl = document.getElementById(curr);
    currentEl.style.opacity = '0';
    setTimeout(() => {
        currentEl.classList.remove('active');
        const nextEl = document.getElementById(next);
        nextEl.classList.add('active');
        nextEl.style.opacity = '1';
    }, 450);
}

function flipCard(el) {
    if (!el.classList.contains('flipped')) {
        el.classList.add('flipped');
        if (document.querySelectorAll('.flipped').length === 5) {
            setTimeout(() => goNext('cardScreen', 'photoScreen'), 1200);
        }
    }
}