
function showLove() {
    document.querySelector('.cake').style.display = 'none';
    document.getElementById('photo').style.display = 'block';
    document.getElementById('message').style.display = 'block';
    for (let i = 0; i < 30; i++) {
        createHeart();
    }
}

function createHeart() {
    let heart = document.createElement('div');
    heart.className = 'heart';
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = Math.random() * 100 + "vh";
    heart.style.background = `hsl(${Math.random() * 360}, 100%, 75%)`;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 3000);
}
