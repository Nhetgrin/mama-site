
window.onload = function () {
  setTimeout(() => {
    document.querySelector('.loader').style.display = 'none';
  }, 1500);
};


document.getElementById('openGiftBtn').addEventListener('click', function () {
  const giftMessage = document.getElementById('giftMessage');
  giftMessage.classList.remove('hidden');
  this.style.display = 'none';


  confetti({
    particleCount: 150,
    spread: 70,
    origin: { y: 0.6 }
  });

});


const bgMusic = document.getElementById('bgMusic');
document.body.addEventListener('click', function () {
  bgMusic.play().catch(e => console.log("Ошибка воспроизведения:", e));
  document.body.removeEventListener('click', arguments.callee);
}, { once: true });