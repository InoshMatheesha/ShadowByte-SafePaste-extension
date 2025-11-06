# 🛡️ ShadowByte SafePaste Extension

<div align="center">

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Chrome](https://img.shields.io/badge/Chrome-Compatible-yellow.svg)
![Edge](https://img.shields.io/badge/Edge-Compatible-blue.svg)

**Your Guardian Against Clipboard Hijacking** 🔐

*Protect your sensitive data from unauthorized clipboard access attempts*

[Features](#-features) • [Installation](#-installation) • [How It Works](#-how-it-works) • [Usage](#-usage)

</div>

---

## 🌟 What is SafePaste?

SafePaste is a powerful browser extension that monitors and protects your clipboard from malicious websites trying to steal your copied data. Whether it's passwords, credit card numbers, or personal information - SafePaste has your back!

## ✨ Features

- 🚨 **Real-time Clipboard Monitoring** - Detects when websites try to access your clipboard
- 🔍 **Sensitive Data Detection** - Automatically identifies passwords, credit cards, emails, and more
- 🛑 **Instant Alerts** - Get immediate notifications when suspicious activity is detected
- 📊 **Activity Dashboard** - View all clipboard access attempts in one place
- ⚙️ **Customizable Settings** - Control what data types to protect
- 🎨 **Clean Interface** - Simple, intuitive design that stays out of your way

## 🚀 Installation

### Method 1: Install from Chrome Web Store (Coming Soon)
*The extension will be available on the Chrome Web Store soon!*

### Method 2: Install Manually (Developer Mode)

1. **Download the Extension**
   ```bash
   git clone https://github.com/InoshMatheesha/ShadowByte-SafePaste-extension.git
   ```
   Or download as ZIP and extract it.

2. **Open Extension Management**
   - **Chrome**: Navigate to `chrome://extensions/`
   - **Edge**: Navigate to `edge://extensions/`

3. **Enable Developer Mode**
   - Toggle the "Developer mode" switch in the top-right corner

4. **Load the Extension**
   - Click "Load unpacked"
   - Select the folder where you extracted/cloned the extension
   - The SafePaste icon should appear in your browser toolbar! 🎉

## 📖 How It Works

SafePaste operates silently in the background, monitoring all clipboard access attempts by websites:

```
Website tries to access clipboard
           ↓
SafePaste intercepts the request
           ↓
Checks if clipboard contains sensitive data
           ↓
    ┌─────┴─────┐
    ↓           ↓
Sensitive?    Safe?
    ↓           ↓
  ALERT!     Allow
```

## 💡 Usage

### Getting Started

1. **Click the extension icon** in your toolbar to open the dashboard
2. **View recent alerts** and clipboard access attempts
3. **Customize settings** to match your security preferences

### What SafePaste Detects

| Data Type | Example | Protection Level |
|-----------|---------|------------------|
| 💳 Credit Cards | 4111-1111-1111-1111 | High |
| 🔑 Passwords | Complex strings | High |
| 📧 Email Addresses | user@example.com | Medium |
| 📱 Phone Numbers | +1-234-567-8900 | Medium |
| 🔢 SSN/National IDs | 123-45-6789 | High |
| 🏦 Bank Accounts | Account numbers | High |

### Tips for Maximum Protection

- ✅ Keep the extension enabled at all times
- ✅ Review alerts regularly from the popup dashboard
- ✅ Be cautious of websites with frequent clipboard access attempts
- ✅ Never ignore warnings for sensitive data

## 🖼️ Screenshots

### Dashboard View
*Shows all clipboard access attempts and alerts*

### Alert Notification
*Real-time warning when suspicious activity is detected*

## 🛠️ Tech Stack

- **Manifest V3** - Latest Chrome extension API
- **Vanilla JavaScript** - Fast and lightweight
- **Chrome Storage API** - Secure local data storage
- **Notifications API** - System-level alerts

## 🔒 Privacy

SafePaste respects your privacy:
- ✅ All data stays **locally on your device**
- ✅ **No data is sent** to external servers
- ✅ **No tracking or analytics**
- ✅ **Open source** - verify the code yourself!

## 🤝 Contributing

Contributions are welcome! Feel free to:
- 🐛 Report bugs
- 💡 Suggest new features
- 🔧 Submit pull requests
- ⭐ Star the repository

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Developer

Created by **InoshMatheesha** (ShadowByte)

- GitHub: [@InoshMatheesha](https://github.com/InoshMatheesha)

## 🙏 Acknowledgments

Thanks to everyone who uses and supports SafePaste in making the web a safer place!

---

<div align="center">

**If you find SafePaste useful, please give it a ⭐ on GitHub!**

Made with ❤️ for a safer browsing experience

</div>
