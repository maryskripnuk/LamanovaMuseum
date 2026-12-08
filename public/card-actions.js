
const shareIcon = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>';
function shareButton(href) {
  return `<button class="copy-link" type="button" data-copy-link="${href}" title="Копировать ссылку" aria-label="Копировать ссылку">${shareIcon}</button>`;
}

const copyStatus = document.createElement('div');
copyStatus.className = 'copy-status';
copyStatus.setAttribute('role','status');
document.body.append(copyStatus);
let copyTimer;

document.addEventListener('click', async event => {
  const button = event.target.closest('[data-copy-link]');
  if (!button) return;
  const link = new URL(button.dataset.copyLink, location.href).href;
  let copied = false;
  try {
    await navigator.clipboard.writeText(link);
    copied = true;
  } catch {
    const field = document.createElement('textarea');
    field.className = 'copy-fallback';
    field.value = link;
    field.readOnly = true;
    document.body.append(field);
    field.select();
    try {
      copied = document.execCommand('copy');
    } catch {
      copied = false;
    } finally {
      field.remove();
      button.focus();
    }
  }
  clearTimeout(copyTimer);
  copyStatus.textContent = copied ? 'Ссылка скопирована' : 'Не удалось скопировать ссылку';
  if (!copied) window.prompt('Ссылка на карточку', link);
  copyTimer = setTimeout(() => { copyStatus.textContent = ''; }, 2500);
});
