// Content script for detecting clipboard access and sensitive data

(function() {
  'use strict';

  // Sensitive data patterns
  const patterns = {
    email: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/,
    phone: /(\+\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}\b/,
    creditCard: /\b\d{4}[\s-]?\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/,
    password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
  };

  // Detect clipboard read attempts
  const originalReadText = navigator.clipboard.readText;
  navigator.clipboard.readText = function() {
    chrome.runtime.sendMessage({
      type: 'CLIPBOARD_ACCESS',
      url: window.location.href
    });
    
    return originalReadText.apply(navigator.clipboard, arguments);
  };

  // Intercept paste events to detect clipboard access
  document.addEventListener('paste', () => {
    chrome.runtime.sendMessage({
      type: 'CLIPBOARD_ACCESS',
      url: window.location.href
    });
  }, true);

  // Monitor copy events for sensitive data
  document.addEventListener('copy', (e) => {
    setTimeout(() => {
      navigator.clipboard.readText().then(text => {
        checkSensitiveData(text);
      }).catch(() => {
        // Clipboard access denied, ignore
      });
    }, 100);
  });

  // Check if copied text contains sensitive data
  function checkSensitiveData(text) {
    if (!text || text.length === 0) return;

    for (const [type, pattern] of Object.entries(patterns)) {
      if (pattern.test(text)) {
        chrome.runtime.sendMessage({
          type: 'SENSITIVE_DATA_COPIED',
          dataType: type
        });
        break; // Only alert once per copy
      }
    }
  }

  // Intercept execCommand for older clipboard API
  const originalExecCommand = document.execCommand;
  document.execCommand = function(command) {
    if (command === 'paste') {
      chrome.runtime.sendMessage({
        type: 'CLIPBOARD_ACCESS',
        url: window.location.href
      });
    }
    return originalExecCommand.apply(document, arguments);
  };
})();
