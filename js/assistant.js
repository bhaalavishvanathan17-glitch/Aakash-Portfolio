(() => {
  const SUGGESTED_QUESTIONS = [
    "Who is Aakash?",
    "What are his technical skills?",
    "Explain his Power BI projects.",
    "What internships has he completed?",
    "What technologies does he use?",
    "How can I contact him?",
    "Can I download his resume?",
  ];

  function initAssistant() {
    const toggleBtn = document.getElementById("ai-toggle-btn");
    const panel = document.getElementById("ai-chat-panel");
    const closeBtn = document.getElementById("ai-close-btn");
    const clearBtn = document.getElementById("ai-clear-btn");
    const messagesEl = document.getElementById("ai-messages");
    const suggestionsEl = document.getElementById("ai-suggestions");
    const formEl = document.getElementById("ai-chat-form");
    const inputEl = document.getElementById("ai-chat-input");
    const modeBadge = document.getElementById("ai-mode-badge");

    if (!toggleBtn || !panel || !messagesEl || !formEl || !inputEl) return;

    let conversation = [];
    let isBusy = false;

    function addWelcomeMessage() {
      messagesEl.innerHTML = "";
      conversation = [];
      appendMessage(
        "assistant",
        "Hi! I'm Aakash AI Assistant. Ask me anything about Aakash S's Data Analytics skills, Power BI projects, internships, education, or resume."
      );
    }

    function appendMessage(role, text) {
      const bubble = document.createElement("div");
      bubble.className = `ai-msg ai-msg-${role}`;
      bubble.textContent = text;
      messagesEl.appendChild(bubble);
      messagesEl.scrollTop = messagesEl.scrollHeight;
      return bubble;
    }

    function showTyping() {
      const loader = document.createElement("div");
      loader.className = "ai-msg ai-msg-assistant ai-typing";
      loader.innerHTML = "<span></span><span></span><span></span>";
      messagesEl.appendChild(loader);
      messagesEl.scrollTop = messagesEl.scrollHeight;
      return loader;
    }

    async function askAssistant(questionText) {
      const trimmed = questionText.trim();
      if (!trimmed || isBusy) return;

      isBusy = true;
      inputEl.value = "";
      inputEl.disabled = true;

      appendMessage("user", trimmed);
      conversation.push({ role: "user", content: trimmed });

      const typingEl = showTyping();

      let replyText = "";
      let modeLabel = "Knowledge Base";

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: conversation }),
        });

        if (res.ok) {
          const data = await res.json();
          if (data && typeof data.reply === "string" && data.reply.trim()) {
            replyText = data.reply.trim();
            modeLabel = data.mode === "llm" ? `AI (${data.provider || "LLM"})` : "Knowledge Base";
          }
        }
      } catch {
        // Static hosting or network offline — seamless fallback below
      }

      if (!replyText) {
        replyText = window.PortfolioData
          ? window.PortfolioData.answerQuestion(trimmed)
          : "Please check the Skills, Projects, and Resume sections for full details.";
        modeLabel = "Local Knowledge Base";
      }

      typingEl.remove();
      if (modeBadge) modeBadge.textContent = modeLabel;
      appendMessage("assistant", replyText);
      conversation.push({ role: "assistant", content: replyText });

      isBusy = false;
      inputEl.disabled = false;
      inputEl.focus();
    }

    function togglePanel(forceOpen) {
      const shouldOpen =
        typeof forceOpen === "boolean" ? forceOpen : !panel.classList.contains("is-open");
      panel.classList.toggle("is-open", shouldOpen);
      panel.setAttribute("aria-hidden", String(!shouldOpen));
      toggleBtn.setAttribute("aria-expanded", String(shouldOpen));
      if (shouldOpen) {
        setTimeout(() => inputEl.focus(), 180);
      }
    }

    if (suggestionsEl) {
      suggestionsEl.innerHTML = "";
      SUGGESTED_QUESTIONS.forEach((q) => {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "ai-chip";
        chip.textContent = q;
        chip.addEventListener("click", () => askAssistant(q));
        suggestionsEl.appendChild(chip);
      });
    }

    toggleBtn.addEventListener("click", () => togglePanel());
    closeBtn?.addEventListener("click", () => togglePanel(false));
    clearBtn?.addEventListener("click", addWelcomeMessage);

    formEl.addEventListener("submit", (e) => {
      e.preventDefault();
      askAssistant(inputEl.value);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && panel.classList.contains("is-open")) {
        togglePanel(false);
      }
    });

    addWelcomeMessage();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAssistant);
  } else {
    initAssistant();
  }
})();
