// Background service worker for ShadowByte SafePaste

// Initialize storage
chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.set({
    protectionEnabled: true,
    alerts: []
  });
});

// Listen for messages from content script
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'CLIPBOARD_ACCESS') {
    handleClipboardAccess(sender.tab, message.url);
  } else if (message.type === 'SENSITIVE_DATA_COPIED') {
    handleSensitiveData(message.dataType);
  }
});

// Handle clipboard access detection
function handleClipboardAccess(tab, url) {
  chrome.storage.local.get(['protectionEnabled', 'alerts'], (data) => {
    if (!data.protectionEnabled) return;

    const alert = {
      type: 'access',
      message: `Website tried to read your clipboard`,
      url: url || 'Unknown',
      domain: extractDomain(url),
      timestamp: new Date().toISOString()
    };

    addAlert(alert, data.alerts);
    showNotification('Clipboard Access Detected', alert.message, alert.domain);
  });
}

// Handle sensitive data detection
function handleSensitiveData(dataType) {
  chrome.storage.local.get(['protectionEnabled', 'alerts'], (data) => {
    if (!data.protectionEnabled) return;

    const alert = {
      type: 'sensitive',
      message: `You copied sensitive data: ${dataType}`,
      dataType: dataType,
      timestamp: new Date().toISOString()
    };

    addAlert(alert, data.alerts);
    showNotification('Sensitive Data Warning', alert.message, '⚠️');
  });
}

// Add alert to storage (keep last 5)
function addAlert(alert, existingAlerts) {
  const alerts = existingAlerts || [];
  alerts.unshift(alert);
  
  if (alerts.length > 5) {
    alerts.splice(5);
  }

  chrome.storage.local.set({ alerts });
}

// Show notification
function showNotification(title, message, context) {
  chrome.notifications.create({
    type: 'basic',
    iconUrl: 'icon48.png',
    title: title,
    message: message,
    contextMessage: context,
    priority: 2
  });
}

// Extract domain from URL
function extractDomain(url) {
  try {
    const urlObj = new URL(url);
    return urlObj.hostname;
  } catch {
    return url;
  }
}
