const trigger = document.querySelector('.dropdown');
const wrapper = document.querySelector('.dropdown-menu');

trigger.addEventListener('click', () => {
  trigger.classList.toggle('active');
});