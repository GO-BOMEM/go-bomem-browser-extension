const GO_BOMEM_URL = 'https://dev.go-bomem.com';

// Create context menu items on install
chrome.runtime.onInstalled.addListener(() => {
  // Right-click on a link
  chrome.contextMenus.create({
    id: 'gobomem-link',
    title: 'Lanzar en GO BOMEM',
    contexts: ['link'],
  });

  // Right-click on the page (uses current tab URL)
  chrome.contextMenus.create({
    id: 'gobomem-page',
    title: 'Lanzar esta página en GO BOMEM',
    contexts: ['page'],
  });

  // Right-click on selected text
  chrome.contextMenus.create({
    id: 'gobomem-selection',
    title: 'Lanzar selección en GO BOMEM',
    contexts: ['selection'],
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  let shareUrl = '';
  let shareTitle = '';

  if (info.menuItemId === 'gobomem-link' && info.linkUrl) {
    shareUrl = info.linkUrl;
    shareTitle = info.selectionText || '';
  } else if (info.menuItemId === 'gobomem-page') {
    shareUrl = tab?.url || '';
    shareTitle = tab?.title || '';
  } else if (info.menuItemId === 'gobomem-selection') {
    shareUrl = tab?.url || '';
    shareTitle = info.selectionText || '';
  }

  if (!shareUrl) return;

  const params = new URLSearchParams({ share_url: shareUrl });
  if (shareTitle) params.set('share_title', shareTitle);

  chrome.tabs.create({ url: `${GO_BOMEM_URL}/?${params.toString()}` });
});
