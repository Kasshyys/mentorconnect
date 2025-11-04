// Toggle tag active state
const tags = document.querySelectorAll('.tag');
tags.forEach(tag => {
  tag.addEventListener('click', () => {
    tag.classList.toggle('active');
  });
});

// Handle form submit
document.getElementById('mentorForm').addEventListener('submit', e => {
  e.preventDefault();
  alert('🎉 Your profile has been submitted! We’ll match you with the best mentor soon.');
});
