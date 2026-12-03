// ================= BOOKING MODAL =================
(function () {
  const overlay = document.getElementById('booking-modal');
  if (!overlay) return;

  const modalTitle = overlay.querySelector('h3');
  const originalTitle = modalTitle.textContent;
  let selectedGroup = '';

  function openModal(e) {
    if (e) e.preventDefault();
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  }

  function closeModal() {
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');

    overlay.querySelector('.booking-success')?.remove();
    const form = overlay.querySelector('.booking-form');
    if (form) form.hidden = false;
    modalTitle.textContent = originalTitle;
    modalTitle.hidden = false;
    selectedGroup = '';

    overlay.querySelectorAll('.booking-field').forEach((field) => {
      field.classList.remove('has-error', 'shake');
    });
  }

  // Open triggers: any element with data-open-modal="booking",
  // plus every link/button pointing at #booking (already used across the
  // header/footer CTAs, and inside dynamically-rendered rate cards).
  // Delegated on document so it also works for elements added to the DOM
  // later — e.g. price cards rendered async after a Google Sheets fetch.
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest(
      '[data-open-modal="booking"], a[href="#booking"], a[href$="#booking"]'
    );
    if (trigger) {
      const encodedGroup = trigger.dataset.bookingGroup || '';
      try {
        selectedGroup = decodeURIComponent(encodedGroup);
      } catch {
        selectedGroup = encodedGroup;
      }
      openModal(e);
    }
  });

  // Close triggers
  overlay.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', closeModal);
  });

  // Click on the dimmed backdrop (outside the card) closes it
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });

  // Esc closes it
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('is-open')) {
      closeModal();
    }
  });

  // Form validation + submit — replace the TODO with your real submit logic
  // (EmailJS / Google Sheets / your own endpoint, same pattern as rates.js)
  const form = document.getElementById('booking-form');
  if (form) {
    function validateField(field) {
      const input = field.querySelector('input, select');
      const isValid = input.value.trim() !== '';
      field.classList.toggle('has-error', !isValid);
      return isValid;
    }

    // clear the error as soon as the person starts fixing it
    form.querySelectorAll('.booking-field').forEach((field) => {
      const input = field.querySelector('input, select');
      const eventName = input.tagName === 'SELECT' ? 'change' : 'input';
      input.addEventListener(eventName, () => validateField(field));
    });

    form.addEventListener('submit', async function (e) {
      e.preventDefault();

      const fields = form.querySelectorAll('.booking-field');
      let firstInvalid = null;
      let allValid = true;

      fields.forEach((field) => {
        const isValid = validateField(field);
        if (!isValid) {
          allValid = false;
          if (!firstInvalid) firstInvalid = field;

          field.classList.remove('shake');
          // force reflow so the animation can replay if it was already added
          void field.offsetWidth;
          field.classList.add('shake');
        }
      });

      if (!allValid) {
        firstInvalid.querySelector('input, select').focus();
        return;
      }

      const phoneField = form.elements.namedItem('phone');
      const data = {
        name: form.name.value.trim(),
        telegram: form.telegram.value.trim(),
        phone: phoneField?.value.trim() || '',
        experience:
          form.experience.selectedOptions[0]?.textContent.trim() ||
          form.experience.value,
        format:
          form.format.selectedOptions[0]?.textContent.trim() || form.format.value,
        group: selectedGroup,
        language: 'Італійська',
      };

      const submitButton = form.querySelector('[type="submit"]');
      submitButton.disabled = true;

      try {
        await window.sendBookingEmail(data);
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ event: 'lead_form_success' });
        form.reset();

        const successMessage = document.createElement('div');
        successMessage.className = 'booking-success';
        successMessage.setAttribute('role', 'status');
        successMessage.setAttribute('aria-live', 'polite');

        const icon = document.createElement('span');
        icon.className = 'booking-success-icon';
        icon.setAttribute('aria-hidden', 'true');
        icon.textContent = '✓';

        const copy = document.createElement('div');
        copy.className = 'booking-success-copy';

        const title = document.createElement('p');
        title.className = 'booking-success-title';
        title.textContent = 'Заявку успішно надіслано!';

        const message = document.createElement('p');
        message.className = 'booking-success-text';
        message.textContent = "Незабаром ми з вами зв'яжемось.";

        copy.append(title, message);
        successMessage.append(icon, copy);
        form.insertAdjacentElement('afterend', successMessage);
        form.hidden = true;
        modalTitle.hidden = true;
      } catch (error) {
        console.error('Failed to send booking request:', error);
        window.alert('Не вдалося надіслати заявку. Будь ласка, спробуйте ще раз.');
      } finally {
        submitButton.disabled = false;
      }
    });
  }
})();
