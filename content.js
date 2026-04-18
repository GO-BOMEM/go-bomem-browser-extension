// content.js — injected into all pages
// Listens for messages from the popup to get page metadata
chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message.type === 'GET_PAGE_INFO') {
    sendResponse({
      url: window.location.href,
      title: document.title,
      selection: window.getSelection()?.toString() || '',
    });
  }
  return true;
});
