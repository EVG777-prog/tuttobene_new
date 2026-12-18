document.addEventListener('DOMContentLoaded', () => {
  document
    .querySelectorAll('.select-wrap select, .booking-select-wrap select')
    .forEach((select) => {
      createCustomSelect(select);
    });
});

function closeAllCustomSelects(except = null) {
  document.querySelectorAll('.custom-select.open').forEach((other) => {
    if (other === except) return;
    other.classList.remove('open');
    other
      .querySelector('.custom-select__button')
      ?.setAttribute('aria-expanded', 'false');
  });
}

function createCustomSelect(select) {
  const wrapper = select.parentElement;
  if (!wrapper) return;
  wrapper.classList.add('has-custom-select');

  const custom = document.createElement('div');
  custom.className = 'custom-select';

  custom.innerHTML = `
    <button
      type="button"
      class="custom-select__button"
      aria-haspopup="listbox"
      aria-expanded="false"
    >
      <span class="custom-select__value"></span>
      <svg
        class="custom-select__arrow"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        aria-hidden="true"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </button>
    <div class="custom-select__menu" role="listbox"></div>
  `;

  wrapper.appendChild(custom);

  const button = custom.querySelector('.custom-select__button');
  const value = custom.querySelector('.custom-select__value');
  const menu = custom.querySelector('.custom-select__menu');

  function syncSelection() {
    const selected = select.options[select.selectedIndex];
    if (selected) {
      value.textContent = selected.textContent;
    }

    menu.querySelectorAll('.custom-select__option').forEach((item) => {
      const isSelected = item.dataset.value === select.value;
      item.classList.toggle('selected', isSelected);
      item.setAttribute('aria-selected', isSelected ? 'true' : 'false');
    });
  }

  function renderOptions() {
    menu.replaceChildren();

    [...select.options].forEach((option) => {
      const item = document.createElement('div');
      item.className = 'custom-select__option';
      item.setAttribute('role', 'option');
      item.textContent = option.textContent;
      item.dataset.value = option.value;

      item.addEventListener('click', (e) => {
        e.stopPropagation();
        select.value = option.value;
        select.dispatchEvent(new Event('change', { bubbles: true }));
        syncSelection();
        custom.classList.remove('open');
        button.setAttribute('aria-expanded', 'false');
      });

      menu.appendChild(item);
    });

    syncSelection();
  }

  renderOptions();

  button.addEventListener('click', (e) => {
    e.stopPropagation();
    closeAllCustomSelects(custom);

    const isOpen = custom.classList.toggle('open');
    button.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  select.addEventListener('change', syncSelection);
  select.form?.addEventListener('reset', () => {
    requestAnimationFrame(syncSelection);
  });

  const observer = new MutationObserver(() => {
    renderOptions();
  });
  observer.observe(select, { childList: true });
}

document.addEventListener('click', () => closeAllCustomSelects());
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeAllCustomSelects();
});
