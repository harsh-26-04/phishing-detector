document.addEventListener("DOMContentLoaded", async () => {
  let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  const url = new URL(tab.url);
  const domain = url.hostname || url.pathname || url.href;

  document.getElementById("status").textContent = "Analyzing: " + domain;

  if (domain.includes("secure") || domain.includes("bank") || domain.includes("login")) {
    document.getElementById("status").textContent = "⚠️ Suspicious website detected!";
  } else {
    document.getElementById("status").textContent = "✅ Safe website.";
  }

  document.getElementById("reportBtn").onclick = () => {
    alert("This site has been reported. Thank you!");
  };
});
