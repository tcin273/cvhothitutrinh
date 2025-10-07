// Hiệu ứng hover cho ảnh đại diện
const profilePic = document.querySelector('.profile-pic');
profilePic.addEventListener('mouseenter', () => {
  profilePic.style.transform = 'scale(1.05)';
  profilePic.style.transition = '0.3s ease';
});
profilePic.addEventListener('mouseleave', () => {
  profilePic.style.transform = 'scale(1)';
});

// Hiệu ứng fade-in cho các phần
document.addEventListener('DOMContentLoaded', () => {
  const sections = document.querySelectorAll('.section');
  sections.forEach((sec, i) => {
    sec.style.opacity = '0';
    sec.style.transition = 'opacity 0.6s ease';
    setTimeout(() => sec.style.opacity = '1', i * 150);
  });
});
