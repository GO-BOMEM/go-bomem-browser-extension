const GO_BOMEM_URL = 'https://dev.go-bomem.com';

const urlInput = document.getElementById('url');
const titleInput = document.getElementById('title');
const launchBtn = document.getElementById('launch-btn');
const status = document.getElementById('status');

function showStatus(msg, isError = false) {
  status.textContent = msg;
  status.classList.remove('hidden', 'error');
  if (isError) status.classList.add('error');
}

// Query active tab and populate fields via content script
chrome.tabs.query({ active: true, currentWindow: true }, ([tab]) => {
  if (!tab?.id) return;

  // Try to get info from the content script
  chrome.tabs.sendMessage(tab.id, { type: 'GET_PAGE_INFO' }, (response) => {
    if (chrome.runtime.lastError || !response) {
      // Fallback: use tab info directly
      urlInput.value = tab.url || '';
      titleInput.value = tab.title || '';
      return;
    }
    urlInput.value = response.url || tab.url || '';
    titleInput.value = response.selection || response.title || tab.title || '';
  });
});

launchBtn.addEventListener('click', () => {
  const shareUrl = urlInput.value.trim();
  if (!shareUrl) {
    showStatus('No se pudo obtener la URL de la página.', true);
    return;
  }

  const params = new URLSearchParams({ share_url: shareUrl });
  const title = titleInput.value.trim();
  if (title) params.set('share_title', title);

  chrome.tabs.create({ url: `${GO_BOMEM_URL}/?${params.toString()}` });
  window.close();
});
