// Shared browser utilities loaded before feature scripts.
(function (global) {
  const HTML_ENTITIES = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  };

  function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, (char) => HTML_ENTITIES[char]);
  }

  function formatPrice(price) {
    return new Intl.NumberFormat('uk-UA', {
      maximumFractionDigits: 0,
      useGrouping: true,
    })
      .format(price)
      .replace(/[\u00a0\u202f]/g, ' ');
  }

  function pluralizeLessons(count) {
    const number = Math.abs(Number(count));
    const lastTwoDigits = number % 100;
    const lastDigit = number % 10;

    if (lastTwoDigits >= 11 && lastTwoDigits <= 14) return 'уроків';
    if (lastDigit === 1) return 'урок';
    if (lastDigit >= 2 && lastDigit <= 4) return 'уроки';
    return 'уроків';
  }

  global.TuttoBeneUtils = {
    escapeHTML,
    formatPrice,
    pluralizeLessons,
  };
})(window);
