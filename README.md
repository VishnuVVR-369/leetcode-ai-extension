# 🤖 LeetCode AI Helper

A powerful Chrome extension that provides AI-powered assistance for solving LeetCode problems. Get instant help with code explanations, debugging, optimization suggestions, and more using OpenAI's API.

## ✨ Features

- **🔄 Auto-Data Extraction**: Automatically extracts problem descriptions and your code from LeetCode pages
- **🤖 AI-Powered Assistance**: Get help with explanations, debugging, optimization, and code reviews
- **📝 Smart Prompts**: Use custom prompts to get specific types of help
- **💾 Persistent Storage**: Saves your API key and last used prompts
- **🎨 Beautiful UI**: Clean, modern interface with syntax highlighting
- **📱 Responsive Design**: Works seamlessly across different screen sizes

## 🚀 How It Works

1. **Navigate** to any LeetCode problem page
2. **Click** the extension icon in your browser toolbar
3. **Enter** your OpenAI API key (first time only)
4. **Write** a custom prompt for the AI
5. **Click** "Refresh Data" to auto-extract problem and code
6. **Click** "Ask AI" to get intelligent assistance

## 🛠️ Installation

### From Source Code

1. **Clone** this repository:
   ```bash
   git clone https://github.com/yourusername/leetcode-extension.git
   cd leetcode-extension
   ```

2. **Open Chrome** and navigate to `chrome://extensions/`

3. **Enable** "Developer mode" in the top right corner

4. **Click** "Load unpacked" and select the project folder

5. **Pin** the extension to your toolbar for easy access

### Requirements

- Google Chrome browser
- OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

## 📋 Usage

### Basic Workflow

1. **Open** a LeetCode problem (e.g., `https://leetcode.com/problems/two-sum/`)
2. **Click** the extension icon
3. **Enter** your OpenAI API key if prompted
4. **Write** a prompt like:
   - "Explain this solution step by step"
   - "Find bugs in my code"
   - "Optimize this solution for better performance"
   - "Suggest alternative approaches"
5. **Click** "Refresh Data" to auto-populate fields
6. **Click** "Ask AI" to get help

### Example Prompts

- **Code Explanation**: "Walk me through how this solution works"
- **Debugging**: "Help me find and fix the bugs in this code"
- **Optimization**: "How can I make this solution more efficient?"
- **Learning**: "What are the key concepts I should understand from this problem?"
- **Code Review**: "Review my code and suggest improvements"

## 🔧 Technical Details

### Architecture

- **Manifest V3**: Modern Chrome extension architecture
- **Content Scripts**: Automatically extract data from LeetCode pages
- **Background Service Worker**: Handles extension lifecycle
- **Popup Interface**: User-friendly interaction panel

### Key Components

- **`manifest.json`**: Extension configuration and permissions
- **`content-scripts/leetcode-scraper.js`**: Extracts problem data and code
- **`popup/popup.html/js`**: User interface and AI interaction
- **`background/background.js`**: Background service worker
- **`highlight/`**: Syntax highlighting and markdown rendering

### Data Extraction

The extension intelligently extracts:
- **Problem Description**: From various DOM selectors
- **Your Code**: From Monaco editor or CodeMirror instances
- **Auto-refresh**: Updates data when you navigate between problems

## 🔒 Privacy & Security

- **Local Storage**: Your API key is stored locally in Chrome
- **No Data Collection**: We don't collect or store your data
- **Secure Communication**: Direct communication with OpenAI API
- **Minimal Permissions**: Only accesses LeetCode pages and stores your preferences

## 🎯 Supported LeetCode Elements

- ✅ Problem descriptions and constraints
- ✅ Code editor content (Monaco/CodeMirror)
- ✅ Problem titles and examples
- ✅ All LeetCode problem pages

## 🚨 Troubleshooting

### Common Issues

1. **"Please navigate to a LeetCode problem page first"**
   - Make sure you're on a LeetCode problem page (URL contains `/problems/`)

2. **"Could not extract problem description"**
   - Try refreshing the page and clicking "Refresh Data" again
   - Some problems may require manual copy-paste

3. **"API key not working"**
   - Verify your OpenAI API key is correct
   - Check if you have sufficient API credits
   - Ensure the key has the necessary permissions

4. **Extension not loading**
   - Check if Developer mode is enabled
   - Try reloading the extension
   - Restart Chrome if issues persist

### Manual Data Entry

If auto-extraction fails, you can manually:
- Copy the problem description from LeetCode
- Paste your code from the editor
- Still get AI assistance with manually entered data

## 🤝 Contributing

We welcome contributions! Here's how you can help:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

### Development Setup

1. **Install** dependencies (if any are added)
2. **Make** your changes
3. **Test** by loading the extension in Chrome
4. **Ensure** the extension works on various LeetCode pages

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **OpenAI** for providing the AI capabilities
- **LeetCode** for the excellent platform
- **Chrome Extensions** team for the powerful APIs
- **Open Source Community** for the libraries used

## 📞 Support

- **Issues**: Report bugs or request features on GitHub
- **Discussions**: Join community discussions
- **Email**: Contact us at [your-email@example.com]

---

**Happy coding! 🎉**

*This extension is not affiliated with LeetCode or OpenAI. Use at your own discretion and in accordance with their terms of service.*
