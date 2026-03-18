/**
 * ============================================================
 * MSA CHATBOT — API-Ready Frontend Component
 * ============================================================
 * 
 * INTEGRATION GUIDE FOR DEVELOPERS:
 * 
 * 1. Set your API endpoint and auth in MSA_CHATBOT_CONFIG below
 * 2. The sendToAPI() function is the single integration point
 * 3. Replace the mock response logic with your real API call
 * 4. The chatbot handles all UI states automatically:
 *    - idle, loading, success, error, offline
 * 
 * SUPPORTED API RESPONSE FORMAT:
 * {
 *   "message": "Response text",
 *   "actions": [
 *     { "label": "Button text", "type": "link|page|phone", "value": "url or action" }
 *   ]
 * }
 * ============================================================
 */

/* ─── CONFIGURATION — EDIT THIS SECTION FOR API INTEGRATION ─── */
const MSA_CHATBOT_CONFIG = {
  // TODO: Replace with your real chatbot API endpoint
  API_URL: '',  // e.g. 'https://api.example.com/chat'
  
  // TODO: Replace with your real API key or auth token
  API_KEY: '',  // e.g. 'sk-xxxxxxxxxxxx'
  
  // Additional headers for your API (if needed)
  CUSTOM_HEADERS: {},
  
  // Set to true once your API is connected
  API_CONNECTED: false,
  
  // Brand info used in welcome messages
  BRAND_NAME: 'MSA',
  BRAND_FULL: 'MSA | Marketing Systems Architecture',
  PHONE: '0939589239',
  PHONE_DISPLAY: '0939 58 92 39',
  
  // Chatbot personality
  WELCOME_MESSAGE: 'Xin chào, mình là trợ lý từ MSA.\nMình có thể giúp bạn hiểu rõ hơn về AI Marketing, dịch vụ phù hợp, hoặc nhu cầu tư vấn hiện tại.\nBạn muốn bắt đầu từ đâu?',
  
  // Quick action buttons shown on welcome
  QUICK_ACTIONS: [
    { label: 'Hiểu Về AI Marketing', type: 'page', value: 'marketing-ai.html' },
    { label: 'Xem dịch vụ phù hợp', type: 'page', value: 'dich-vu.html' },
    { label: 'Đặt lịch tư vấn', type: 'page', value: 'lien-he.html' },
    { label: 'Liên hệ nhanh', type: 'phone', value: '0939589239' }
  ],
  
  // Fallback message when API is unavailable
  FALLBACK_MESSAGE: 'Hiện tại trợ lý chưa sẵn sàng trả lời tự động.\nBạn có thể liên hệ trực tiếp để được tư vấn ngay:',
  FALLBACK_ACTIONS: [
    { label: 'Gọi / Zalo: 0939 58 92 39', type: 'phone', value: '0939589239' },
    { label: 'Gửi yêu cầu tư vấn', type: 'page', value: 'lien-he.html' }
  ]
};
/* ─── END CONFIGURATION ─── */


/* ─── STATE ─── */
let chatState = {
  isOpen: false,
  messages: [],
  status: 'idle', // idle | loading | success | error
  conversationId: null
};

/* ─── API INTEGRATION POINT ─── */

/**
 * sendToAPI — THE MAIN INTEGRATION FUNCTION
 * 
 * Replace the body of this function with your real API call.
 * 
 * @param {string} userMessage — the user's text input
 * @param {Array} history — conversation history [{role:'user'|'assistant', content:'...'}]
 * @returns {Promise<{message: string, actions?: Array}>}
 * 
 * Expected return format:
 * {
 *   message: "Bot response text",
 *   actions: [
 *     { label: "Button text", type: "link"|"page"|"phone", value: "url or tel" }
 *   ]
 * }
 */
async function sendToAPI(userMessage, history) {
  const config = MSA_CHATBOT_CONFIG;
  
  // ─── REAL API CALL (uncomment and customize when API is ready) ───
  // 
  // const response = await fetch(config.API_URL, {
  //   method: 'POST',
  //   headers: {
  //     'Content-Type': 'application/json',
  //     'Authorization': `Bearer ${config.API_KEY}`,
  //     ...config.CUSTOM_HEADERS
  //   },
  //   body: JSON.stringify({
  //     message: userMessage,
  //     history: history,
  //     conversation_id: chatState.conversationId
  //   })
  // });
  // 
  // if (!response.ok) {
  //   throw new Error(`API Error: ${response.status}`);
  // }
  // 
  // const data = await response.json();
  // if (data.conversation_id) {
  //   chatState.conversationId = data.conversation_id;
  // }
  // return {
  //   message: data.message || data.response || data.text,
  //   actions: data.actions || data.buttons || []
  // };
  // ─── END REAL API CALL ───
  
  
  // ─── DEMO MODE (remove when API is connected) ───
  if (!config.API_CONNECTED) {
    // Simulate a brief network delay for realistic feel
    await new Promise(r => setTimeout(r, 800));
    return getDemoResponse(userMessage);
  }
  // ─── END DEMO MODE ───
}

/**
 * Demo response logic — provides contextual placeholder responses
 * Remove this entire function once your real API is connected
 */
function getDemoResponse(userMessage) {
  const msg = userMessage.toLowerCase();
  
  if (msg.includes('marketing ai') || msg.includes('ai')) {
    return {
      message: 'AI Marketing là cách tiếp cận mới, giúp doanh nghiệp xây dựng hệ thống marketing thông minh hơn — từ phân tích dữ liệu, cá nhân hoá nội dung, đến tự động hoá quy trình.\n\nBạn có thể tìm hiểu chi tiết tại trang Hiểu Về AI Marketing.',
      actions: [
        { label: 'Xem trang AI Marketing', type: 'page', value: 'marketing-ai.html' },
        { label: 'Đặt lịch tư vấn', type: 'page', value: 'lien-he.html' }
      ]
    };
  }
  
  if (msg.includes('dịch vụ') || msg.includes('giá') || msg.includes('chi phí') || msg.includes('gói')) {
    return {
      message: 'MSA cung cấp giải pháp marketing theo hệ thống — không bán dịch vụ lẻ. Mỗi gói được thiết kế riêng theo mục tiêu kinh doanh của bạn.\n\nBạn có thể xem tổng quan dịch vụ hoặc liên hệ để nhận tư vấn cụ thể.',
      actions: [
        { label: 'Xem dịch vụ', type: 'page', value: 'dich-vu.html' },
        { label: 'Liên hệ tư vấn', type: 'page', value: 'lien-he.html' }
      ]
    };
  }
  
  if (msg.includes('liên hệ') || msg.includes('tư vấn') || msg.includes('gọi') || msg.includes('zalo')) {
    return {
      message: 'Bạn có thể liên hệ Thương Đinh — founder MSA — để được tư vấn trực tiếp.',
      actions: [
        { label: 'Gọi / Zalo: 0939 58 92 39', type: 'phone', value: '0939589239' },
        { label: 'Gửi yêu cầu tư vấn', type: 'page', value: 'lien-he.html' }
      ]
    };
  }
  
  // Default response
  return {
    message: 'Cảm ơn bạn đã nhắn tin. Đây là phiên bản demo — trợ lý AI đang được phát triển.\n\nĐể được hỗ trợ ngay, bạn có thể liên hệ trực tiếp hoặc để lại thông tin tư vấn.',
    actions: [
      { label: 'Gọi / Zalo: 0939 58 92 39', type: 'phone', value: '0939589239' },
      { label: 'Gửi yêu cầu tư vấn', type: 'page', value: 'lien-he.html' }
    ]
  };
}


/* ─── UI RENDERING ─── */

function createChatbotHTML() {
  const chatbot = document.createElement('div');
  chatbot.id = 'msa-chatbot';
  chatbot.innerHTML = `
    <!-- Floating Launcher — Smart Robot Icon -->
    <button class="chatbot-launcher" id="chatbot-launcher" aria-label="Mở trợ lý MSA">
      <svg class="chatbot-launcher__icon chatbot-launcher__icon--chat" width="28" height="28" viewBox="0 0 32 32" fill="none">
        <!-- Antenna -->
        <line x1="16" y1="2" x2="16" y2="7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        <circle cx="16" cy="2" r="1.5" fill="currentColor"/>
        <!-- Head -->
        <rect x="6" y="7" width="20" height="16" rx="4" stroke="currentColor" stroke-width="2"/>
        <!-- Eyes -->
        <circle cx="12" cy="15" r="2.5" fill="currentColor"/>
        <circle cx="20" cy="15" r="2.5" fill="currentColor"/>
        <!-- Eye highlights -->
        <circle cx="13" cy="14" r="0.8" fill="white"/>
        <circle cx="21" cy="14" r="0.8" fill="white"/>
        <!-- Mouth -->
        <path d="M12 20h8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
        <!-- Ears -->
        <rect x="2" y="12" width="3" height="6" rx="1.5" fill="currentColor" opacity="0.7"/>
        <rect x="27" y="12" width="3" height="6" rx="1.5" fill="currentColor" opacity="0.7"/>
        <!-- Body hint -->
        <path d="M11 23v3a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
      </svg>
      <svg class="chatbot-launcher__icon chatbot-launcher__icon--close" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <line x1="18" y1="6" x2="6" y2="18"/>
        <line x1="6" y1="6" x2="18" y2="18"/>
      </svg>
    </button>

    <!-- Chat Panel -->
    <div class="chatbot-panel" id="chatbot-panel" role="dialog" aria-label="Trợ lý MSA">
      <!-- Header -->
      <div class="chatbot-header">
        <div class="chatbot-header__info">
          <div class="chatbot-header__avatar">
            <svg width="20" height="20" viewBox="0 0 32 32" fill="none">
              <rect x="2" y="2" width="12" height="12" rx="2" stroke="currentColor" stroke-width="2"/>
              <rect x="18" y="2" width="12" height="12" rx="2" stroke="currentColor" stroke-width="2"/>
              <rect x="2" y="18" width="12" height="12" rx="2" stroke="currentColor" stroke-width="2"/>
              <rect x="18" y="18" width="12" height="12" rx="2" fill="currentColor"/>
            </svg>
          </div>
          <div>
            <div class="chatbot-header__title">Trợ lý MSA</div>
            <div class="chatbot-header__status">
              <span class="chatbot-header__dot"></span>
              ${MSA_CHATBOT_CONFIG.API_CONNECTED ? 'Trực tuyến' : 'Demo mode'}
            </div>
          </div>
        </div>
        <button class="chatbot-header__close" id="chatbot-close" aria-label="Đóng chat">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      </div>

      <!-- Messages Area -->
      <div class="chatbot-messages" id="chatbot-messages">
        <!-- Messages inserted dynamically -->
      </div>

      <!-- Input Area -->
      <div class="chatbot-input-area">
        <div class="chatbot-input-wrap">
          <input 
            type="text" 
            class="chatbot-input" 
            id="chatbot-input" 
            placeholder="Nhập tin nhắn..."
            autocomplete="off"
            maxlength="500"
          >
          <button class="chatbot-send" id="chatbot-send" aria-label="Gửi tin nhắn" disabled>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="22" y1="2" x2="11" y2="13"/>
              <polygon points="22 2 15 22 11 13 2 9 22 2"/>
            </svg>
          </button>
        </div>
        <div class="chatbot-powered">
          Trợ lý từ <strong>MSA</strong> · <a href="tel:${MSA_CHATBOT_CONFIG.PHONE}">${MSA_CHATBOT_CONFIG.PHONE_DISPLAY}</a>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(chatbot);
}


/* ─── MESSAGE RENDERING ─── */

function appendMessage(role, content, actions) {
  const container = document.getElementById('chatbot-messages');
  const bubble = document.createElement('div');
  bubble.className = `chatbot-msg chatbot-msg--${role}`;
  
  // Format message text (preserve newlines)
  const textHTML = content.replace(/\n/g, '<br>');
  
  let html = `<div class="chatbot-msg__text">${textHTML}</div>`;
  
  // Add action buttons if present
  if (actions && actions.length > 0) {
    html += '<div class="chatbot-msg__actions">';
    actions.forEach(action => {
      if (action.type === 'phone') {
        html += `<a href="tel:${action.value}" class="chatbot-action chatbot-action--phone">${action.label}</a>`;
      } else if (action.type === 'page') {
        html += `<a href="${action.value}" class="chatbot-action chatbot-action--link">${action.label}</a>`;
      } else if (action.type === 'link') {
        html += `<a href="${action.value}" target="_blank" rel="noopener" class="chatbot-action chatbot-action--link">${action.label}</a>`;
      } else {
        html += `<button class="chatbot-action chatbot-action--btn" data-action="${action.value}">${action.label}</button>`;
      }
    });
    html += '</div>';
  }
  
  bubble.innerHTML = html;
  container.appendChild(bubble);
  
  // Smooth scroll to bottom
  requestAnimationFrame(() => {
    container.scrollTop = container.scrollHeight;
  });
  
  // Add to history
  chatState.messages.push({ role, content });
}

function appendQuickActions(actions) {
  const container = document.getElementById('chatbot-messages');
  const wrap = document.createElement('div');
  wrap.className = 'chatbot-quick-actions';
  
  actions.forEach(action => {
    const btn = document.createElement('button');
    btn.className = 'chatbot-quick-btn';
    btn.textContent = action.label;
    btn.addEventListener('click', () => handleQuickAction(action));
    wrap.appendChild(btn);
  });
  
  container.appendChild(wrap);
  requestAnimationFrame(() => {
    container.scrollTop = container.scrollHeight;
  });
}

function showTypingIndicator() {
  const container = document.getElementById('chatbot-messages');
  const typing = document.createElement('div');
  typing.className = 'chatbot-typing';
  typing.id = 'chatbot-typing';
  typing.innerHTML = `
    <span class="chatbot-typing__dot"></span>
    <span class="chatbot-typing__dot"></span>
    <span class="chatbot-typing__dot"></span>
  `;
  container.appendChild(typing);
  requestAnimationFrame(() => {
    container.scrollTop = container.scrollHeight;
  });
}

function hideTypingIndicator() {
  const typing = document.getElementById('chatbot-typing');
  if (typing) typing.remove();
}

function showError() {
  const container = document.getElementById('chatbot-messages');
  const errorEl = document.createElement('div');
  errorEl.className = 'chatbot-msg chatbot-msg--assistant chatbot-msg--error';
  
  errorEl.innerHTML = `
    <div class="chatbot-msg__text">
      ${MSA_CHATBOT_CONFIG.FALLBACK_MESSAGE.replace(/\n/g, '<br>')}
    </div>
    <div class="chatbot-msg__actions">
      ${MSA_CHATBOT_CONFIG.FALLBACK_ACTIONS.map(a => {
        if (a.type === 'phone') {
          return `<a href="tel:${a.value}" class="chatbot-action chatbot-action--phone">${a.label}</a>`;
        }
        return `<a href="${a.value}" class="chatbot-action chatbot-action--link">${a.label}</a>`;
      }).join('')}
    </div>
  `;
  
  container.appendChild(errorEl);
  requestAnimationFrame(() => {
    container.scrollTop = container.scrollHeight;
  });
}


/* ─── EVENT HANDLERS ─── */

function handleQuickAction(action) {
  if (action.type === 'page') {
    // Navigate to the page
    window.location.href = action.value;
  } else if (action.type === 'phone') {
    window.location.href = `tel:${action.value}`;
  } else if (action.type === 'action' && action.value === 'contact_form') {
    window.location.href = 'lien-he.html';
  } else {
    // Treat as a text message
    handleSendMessage(action.label);
  }
}

async function handleSendMessage(text) {
  const input = document.getElementById('chatbot-input');
  const sendBtn = document.getElementById('chatbot-send');
  const message = text || input.value.trim();
  
  if (!message) return;
  
  // Clear input
  if (!text) {
    input.value = '';
    sendBtn.disabled = true;
  }
  
  // Remove quick actions if present
  const quickActions = document.querySelectorAll('.chatbot-quick-actions');
  quickActions.forEach(el => el.remove());
  
  // Show user message
  appendMessage('user', message);
  
  // Show typing indicator
  chatState.status = 'loading';
  showTypingIndicator();
  
  try {
    // ─── THIS IS WHERE THE API CALL HAPPENS ───
    const response = await sendToAPI(message, chatState.messages);
    
    hideTypingIndicator();
    chatState.status = 'success';
    
    // Show bot response
    appendMessage('assistant', response.message, response.actions);
    
  } catch (error) {
    console.error('[MSA Chatbot] API Error:', error);
    hideTypingIndicator();
    chatState.status = 'error';
    showError();
  }
}

function toggleChat() {
  const panel = document.getElementById('chatbot-panel');
  const launcher = document.getElementById('chatbot-launcher');
  
  chatState.isOpen = !chatState.isOpen;
  
  if (chatState.isOpen) {
    panel.classList.add('is-open');
    launcher.classList.add('is-active');
    
    // Show welcome message on first open
    if (chatState.messages.length === 0) {
      appendMessage('assistant', MSA_CHATBOT_CONFIG.WELCOME_MESSAGE);
      appendQuickActions(MSA_CHATBOT_CONFIG.QUICK_ACTIONS);
    }
    
    // Focus input
    setTimeout(() => {
      document.getElementById('chatbot-input').focus();
    }, 300);
  } else {
    panel.classList.remove('is-open');
    launcher.classList.remove('is-active');
  }
}

function initChatbot() {
  createChatbotHTML();
  
  // Event: Toggle chat
  document.getElementById('chatbot-launcher').addEventListener('click', toggleChat);
  document.getElementById('chatbot-close').addEventListener('click', toggleChat);
  
  // Event: Send message
  const input = document.getElementById('chatbot-input');
  const sendBtn = document.getElementById('chatbot-send');
  
  input.addEventListener('input', () => {
    sendBtn.disabled = !input.value.trim();
  });
  
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  });
  
  sendBtn.addEventListener('click', () => handleSendMessage());
  
  // Event: Handle action button clicks inside messages
  document.getElementById('chatbot-messages').addEventListener('click', (e) => {
    const actionBtn = e.target.closest('.chatbot-action--btn');
    if (actionBtn) {
      const action = actionBtn.dataset.action;
      if (action === 'contact_form') {
        window.location.href = 'lien-he.html';
      }
    }
  });
  
  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && chatState.isOpen) {
      toggleChat();
    }
  });
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initChatbot);
} else {
  initChatbot();
}
