document.addEventListener('DOMContentLoaded', async () => {
  const count = await getCountGoogleReviews();
  if (!Number.isFinite(count)) return;

  const countLabel = `${count} відгуків`;
  document.querySelectorAll('.badge-pill, .google-badge').forEach((badge) => {
    const countEl = badge.querySelector('.count');
    if (!countEl) return;

    countEl.textContent = countLabel;
    badge.setAttribute('aria-label', `${countLabel} в Google`);
  });
});
