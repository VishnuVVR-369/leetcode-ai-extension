class LeetCodeHelper {
  constructor() {
    this.initializeElements();
    this.loadSavedData();
    this.attachEventListeners();
    this.refreshData();
    this.configureMarked();
  }

  configureMarked() {
    // Configure marked options
    marked.setOptions({
      breaks: true, // Convert line breaks to <br>
      gfm: true,    // GitHub Flavored Markdown
      sanitize: false, // Allow HTML (we'll sanitize manually)
      highlight: function(code, lang) {
        if (lang && hljs.getLanguage(lang)) {
          try {
            return hljs.highlight(code, { language: lang }).value;
          } catch (err) {
            console.warn('Highlight.js error:', err);
          }
        }
        return hljs.highlightAuto(code).value;
      }
    });
  }

  initializeElements() {
    this.elements = {
      apiKey: document.getElementById("apiKey"),
      prompt: document.getElementById("prompt"),
      question: document.getElementById("question"),
      code: document.getElementById("code"),
      refreshBtn: document.getElementById("refreshBtn"),
      submitBtn: document.getElementById("submitBtn"),
      loading: document.getElementById("loading"),
      response: document.getElementById("response"),
      responseContent: document.getElementById("responseContent"),
    };
  }

  async loadSavedData() {
    try {
      const result = await chrome.storage.sync.get(["apiKey", "lastPrompt"]);
      if (result.apiKey) {
        this.elements.apiKey.value = result.apiKey;
      }
      if (result.lastPrompt) {
        this.elements.prompt.value = result.lastPrompt;
      }
    } catch (error) {
      console.error("Error loading saved data:", error);
    }
  }

  attachEventListeners() {
    this.elements.refreshBtn.addEventListener("click", () =>
      this.refreshData()
    );
    this.elements.submitBtn.addEventListener("click", () => this.submitToAI());

    // Save API key when changed
    this.elements.apiKey.addEventListener("change", () => {
      chrome.storage.sync.set({
        apiKey: this.elements.apiKey.value,
      });
    });

    // Save prompt when changed
    this.elements.prompt.addEventListener("change", () => {
      chrome.storage.sync.set({
        lastPrompt: this.elements.prompt.value,
      });
    });
  }

  async refreshData() {
    try {
      const [tab] = await chrome.tabs.query({
        active: true,
        currentWindow: true,
      });

      if (!tab.url.includes("leetcode.com/problems/")) {
        this.showError("Please navigate to a LeetCode problem page first.");
        return;
      }

      const response = await chrome.tabs.sendMessage(tab.id, {
        action: "extractData",
      });

      if (response.success) {
        this.elements.question.value = response.data.question;
        this.elements.code.value = response.data.code;
        this.hideResponse();
      } else {
        this.showError(
          response.error ||
            "Failed to extract data. Make sure you're on a LeetCode problem page."
        );
      }
    } catch (error) {
      console.error("Error refreshing data:", error);
      this.showError(
        "Error connecting to the page. Please refresh and try again."
      );
    }
  }

  async submitToAI() {
    const apiKey = this.elements.apiKey.value.trim();
    const prompt = this.elements.prompt.value.trim();
    const question = this.elements.question.value.trim();
    const code = this.elements.code.value.trim();

    if (!apiKey) {
      this.showError("Please enter your OpenAI API key.");
      return;
    }

    if (!prompt) {
      this.showError("Please enter a prompt for the AI.");
      return;
    }

    if (!question && !code) {
      this.showError(
        "Please make sure question or code is filled. Try refreshing the data."
      );
      return;
    }

    this.showLoading(true);
    this.elements.submitBtn.disabled = true;

    try {
      const response = await this.callOpenAI(apiKey, prompt, question, code);
      this.showResponse(response);
    } catch (error) {
      console.error("Error calling AI:", error);
      this.showError(
        error.message || "Failed to get response from AI. Please try again."
      );
    } finally {
      this.showLoading(false);
      this.elements.submitBtn.disabled = false;
    }
  }

  async callOpenAI(apiKey, prompt, question, code) {

    let userMessage = prompt + "\n\n";
    if (question) {
      userMessage += `Problem Description:\n${question}\n\n`;
    }
    if (code) {
      userMessage += `Current Code:\n\`\`\`\n${code}\n\`\`\``;
    }

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-5-2025-08-07",
        messages: [
          { role: "user", content: userMessage },
        ],
        max_completion_tokens: 10000,
        temperature: 1,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(
        errorData.error?.message ||
          `API request failed with status ${response.status}`
      );
    }

    const data = await response.json();
    return data.choices[0].message.content;
  }

  showLoading(show) {
    this.elements.loading.style.display = show ? "block" : "none";
    if (show) {
      this.hideResponse();
    }
  }

  showResponse(content) {
    try {
      // Parse markdown and set as HTML
      const htmlContent = marked.parse(content);
      this.elements.responseContent.innerHTML = htmlContent;
      
      // Apply syntax highlighting to all code blocks
      this.elements.responseContent.querySelectorAll('pre code').forEach((block) => {
        hljs.highlightElement(block);
      });
      
      this.elements.response.style.display = "block";
      this.elements.response.classList.remove("error");
    } catch (error) {
      console.error('Error parsing markdown:', error);
      // Fallback to plain text if markdown parsing fails
      this.elements.responseContent.textContent = content;
      this.elements.response.style.display = "block";
      this.elements.response.classList.remove("error");
    }
  }

  showError(message) {
    this.elements.responseContent.textContent = message;
    this.elements.response.style.display = "block";
    this.elements.response.classList.add("error");
  }

  hideResponse() {
    this.elements.response.style.display = "none";
    this.elements.response.classList.remove("error");
  }
}

// Initialize the extension when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  new LeetCodeHelper();
});
