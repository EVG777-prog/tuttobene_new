const teachersContainer = document.querySelector('.teachers-grid');

document.addEventListener('DOMContentLoaded', async () => {
  if (!teachersContainer) return;

  const teachers = await getTeachers('Італійська');
  if (!teachers.length) {
    document.querySelector('.teachers')?.setAttribute('hidden', '');
    return;
  }

  showTeachers(teachers);
  fitTeacherCards();
  window.addEventListener('resize', fitTeacherCards);

  const arrows = document.querySelectorAll('.carousel-arrows button');
  arrows.forEach((button, index) => {
    button.addEventListener('click', () => {
      const step = parseFloat(teachersContainer.dataset.step) || 340;
      teachersContainer.scrollBy({
        left: (index === 0 ? -1 : 1) * step,
        behavior: 'smooth',
      });
    });
  });
});

function showTeachers(teachers) {
  teachersContainer.replaceChildren();

  teachers.forEach((teacher) => {
    const card = document.createElement('article');
    card.className = 'teacher-card';

    if (teacher.photo) {
      const photo = document.createElement('div');
      photo.className = 'teacher-photo';
      const image = document.createElement('img');
      const photoName = teacher.photo
        .replace(/\.(webp|jpe?g|png)$/i, '')
        .replace(/^teacher_[a-z]+_/i, 'teacher_italian_');
      image.src = /^https?:\/\//i.test(teacher.photo)
        ? teacher.photo
        : `assets/teachers/${photoName}.webp`;
      image.alt = teacher.name ? `Photo of ${teacher.name}` : 'Teacher photo';
      image.loading = 'lazy';
      photo.append(image);
      card.append(photo);
    }

    const info = document.createElement('div');
    info.className = 'teacher-info';
    const name = document.createElement('div');
    name.className = 'teacher-name';
    name.append(document.createTextNode(teacher.name));

    if (teacher.link) {
      const videoButton = document.createElement('button');
      videoButton.className = 'yt-icon';
      videoButton.type = 'button';
      videoButton.setAttribute('aria-label', `Watch ${teacher.name} on YouTube`);
      videoButton.innerHTML = `
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path fill="currentColor" d="M0 12C0 5.37258 5.37258 0 12 0C18.6274 0 24 5.37258 24 12C24 18.6274 18.6274 24 12 24C5.37258 24 0 18.6274 0 12Z"/>
          <path stroke="white" stroke-linecap="round" stroke-linejoin="round" d="M10.0002 18.6666H14.0002C17.3335 18.6666 18.6668 17.3333 18.6668 13.9999V9.99992C18.6668 6.66659 17.3335 5.33325 14.0002 5.33325H10.0002C6.66683 5.33325 5.3335 6.66659 5.3335 9.99992V13.9999C5.3335 17.3333 6.66683 18.6666 10.0002 18.6666Z"/>
          <path stroke="white" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" d="M10.0669 12V11.0133C10.0669 9.73999 10.9669 9.22666 12.0669 9.85999L12.9202 10.3533L13.7736 10.8467C14.8736 11.48 14.8736 12.52 13.7736 13.1533L12.9202 13.6467L12.0669 14.14C10.9669 14.7733 10.0669 14.2533 10.0669 12.9867V12Z"/>
        </svg>`;
      videoButton.addEventListener('click', () => showTeacherVideo(teacher.link));
      name.append(videoButton);
    }

    const bio = document.createElement('p');
    bio.className = 'teacher-bio';
    bio.textContent = teacher.description;
    info.append(name, bio);
    card.append(info);
    teachersContainer.append(card);
  });
}

function fitTeacherCards() {
  if (!teachersContainer || !teachersContainer.children.length) return;
  const firstCard = teachersContainer.querySelector('.teacher-card');
  const gap = parseFloat(getComputedStyle(teachersContainer).columnGap) || 24;
  teachersContainer.dataset.step = firstCard
    ? firstCard.getBoundingClientRect().width + gap
    : 340;
}
