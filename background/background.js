// Background script for handling extension lifecycle and API calls
chrome.runtime.onInstalled.addListener(() => {
  console.log("LeetCode AI Helper extension installed👋👋👋");
});

// Handle any background tasks if needed in the future
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  // Currently no background processing needed
  // This can be extended for API caching, rate limiting, etc.
  return true;
});
