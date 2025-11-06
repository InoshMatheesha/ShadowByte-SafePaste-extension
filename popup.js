// Popup UI logic

document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('protectionToggle');
  const alertsList = document.getElementById('alertsList');

  // Load initial state
  loadState();

  // Toggle protection
  toggle.addEventListener('change', () => {
    const enabled = toggle.checked;
    chrome.storage.local.set({ protectionEnabled: enabled });
  });

  // Load protection state and alerts
  function loadState() {
    chrome.storage.local.get(['protectionEnabled', 'alerts'], (data) => {
      toggle.checked = data.protectionEnabled !== false;
      displayAlerts(data.alerts || []);
    });
  }

  // Display alerts in the UI
  function displayAlerts(alerts) {
    if (!alerts || alerts.length === 0) {
      alertsList.innerHTML = '<p class="no-alerts">No alerts yet</p>';
      return;
    }

    alertsList.innerHTML = alerts.map(alert => {
      const time = formatTime(alert.timestamp);
      const icon = alert.type === 'access' ? '🔍' : '⚠️';
      
      return `
        <div class="alert-item ${alert.type}">
          <div class="alert-icon">${icon}</div>
          <div class="alert-content">
            <div class="alert-message">${alert.message}</div>
            <div class="alert-meta">
              ${alert.domain || alert.dataType || ''} • ${time}
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  // Format timestamp
  function formatTime(timestamp) {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = Math.floor((now - date) / 1000); // seconds

    if (diff < 60) return 'Just now';
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return date.toLocaleDateString();
  }

  // Refresh alerts every 2 seconds
  setInterval(loadState, 2000);
});
