class LeetCodeScraper {
  constructor() {
    this.setupMessageListener();
  }

  setupMessageListener() {
    chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
      if (request.action === "extractData") {
        try {
          const data = this.extractLeetCodeData();
          sendResponse({ success: true, data });
        } catch (error) {
          console.error("Error extracting LeetCode data:", error);
          sendResponse({ success: false, error: error.message });
        }
      }
      return true; // Keep message channel open for async response
    });
  }

  extractLeetCodeData() {
    const question = this.extractQuestion();
    const code = this.extractCode();

    return {
      question: question || "Could not extract problem description",
      code: code || "// No code found in editor",
    };
  }

  extractQuestion() {
    // Try multiple selectors for problem description
    const selectors = [
      '[data-track-load="description_content"]',
      ".content__u3I1 .question-content",
      ".question-content",
      '[data-cy="question-detail-main-tabs"] .content__u3I1',
      ".elfjS",
      ".content__RR2G",
    ];

    for (const selector of selectors) {
      const element = document.querySelector(selector);
      if (element) {
        // Clean up the text content
        let text = element.innerText || element.textContent || "";
        text = text.replace(/\s+/g, " ").trim();

        // Remove common UI elements that might be included
        text = text.replace(/^(Description|Problem|Example|Constraints)/i, "");
        text = text.replace(/\n{3,}/g, "\n\n");

        if (text.length > 50) {
          // Only return if we got substantial content
          return text;
        }
      }
    }

    // Fallback: try to get problem title and any visible content
    const titleElement = document.querySelector(
      '[data-cy="question-title"], .css-v3d350, h1'
    );
    const title = titleElement ? titleElement.textContent.trim() : "";

    if (title) {
      return `Problem: ${title}\n\n(Full description could not be extracted. Please copy manually if needed.)`;
    }

    return null;
  }

  extractCode() {
    // Try multiple approaches to get code from Monaco editor
    const code = this.getMonacoEditorCode() || this.getCodeMirrorCode();

    if (code && code.trim()) {
      return code.trim();
    }

    return null;
  }

  getMonacoEditorCode() {
    try {
      // Method 1: Try to access Monaco editor directly
      if (window.monaco && window.monaco.editor) {
        const editors = window.monaco.editor.getEditors();
        if (editors && editors.length > 0) {
          const mainEditor = editors[0];
          const code = mainEditor.getValue();
          if (code && code.trim()) {
            return code;
          }
        }
      }

      // Method 2: Look for Monaco editor DOM elements
      const monacoElements = document.querySelectorAll(
        ".view-lines, .monaco-mouse-cursor-text"
      );

      for (const element of monacoElements) {
        if (element.value) {
          return element.value;
        }
      }

      // Method 3: Try to find code in view-lines
      const viewLines = document.querySelector(".view-lines");
      if (viewLines) {
        const lines = viewLines.querySelectorAll(".view-line");
        if (lines.length > 0) {
          const codeLines = Array.from(lines)
            .map((line) => {
              // Extract text content, handling Monaco's span structure
              const spans = line.querySelectorAll("span");
              return Array.from(spans)
                .map((span) => span.textContent)
                .join("");
            })
            .filter((line) => line.trim() !== "");

          if (codeLines.length > 0) {
            return codeLines.join("\n");
          }
        }
      }
    } catch (error) {
      console.error("Error extracting Monaco editor code:", error);
    }

    return null;
  }

  getCodeMirrorCode() {
    try {
      // Look for CodeMirror instances
      const codeMirrorElements = document.querySelectorAll(
        ".CodeMirror, .cm-editor"
      );

      for (const element of codeMirrorElements) {
        // Try CodeMirror 5
        if (element.CodeMirror) {
          const code = element.CodeMirror.getValue();
          if (code && code.trim()) {
            return code;
          }
        }

        // Try CodeMirror 6
        const textArea = element.querySelector("textarea");
        if (textArea && textArea.value) {
          return textArea.value;
        }

        // Try to extract from content
        const content = element.querySelector(".cm-content, .CodeMirror-code");
        if (content) {
          const text = content.textContent || content.innerText;
          if (text && text.trim()) {
            return text;
          }
        }
      }
    } catch (error) {
      console.error("Error extracting CodeMirror code:", error);
    }

    return null;
  }
}

// Initialize the scraper
new LeetCodeScraper();
