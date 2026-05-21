// ============================================
// FinMate — AI Finance Assistant
// Smart Rule-Based Chat Engine
// ============================================

(function () {
  'use strict';

  // DOM Elements
  const chatMessages = document.getElementById('chatMessages');
  const welcomeScreen = document.getElementById('welcomeScreen');
  const messageInput = document.getElementById('messageInput');
  const sendBtn = document.getElementById('sendBtn');
  const newChatBtn = document.getElementById('newChatBtn');
  const menuBtn = document.getElementById('menuBtn');
  const sidebar = document.getElementById('sidebar');
  const sidebarClose = document.getElementById('sidebarClose');
  const sidebarOverlay = document.getElementById('sidebarOverlay');
  const themeToggle = document.getElementById('themeToggle');
  const quickActions = document.getElementById('quickActions');

  // State
  let conversationStarted = false;

  // ============ THEME ============
  function initTheme() {
    const saved = localStorage.getItem('finmate-theme');
    if (saved) {
      document.documentElement.setAttribute('data-theme', saved);
    }
  }

  themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('finmate-theme', next);
  });

  initTheme();

  // ============ SIDEBAR ============
  menuBtn.addEventListener('click', () => {
    sidebar.classList.add('open');
    sidebarOverlay.classList.add('active');
  });

  function closeSidebar() {
    sidebar.classList.remove('open');
    sidebarOverlay.classList.remove('active');
  }

  sidebarClose.addEventListener('click', closeSidebar);
  sidebarOverlay.addEventListener('click', closeSidebar);

  // Sidebar nav items
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => {
      const action = item.dataset.action;
      const prompts = {
        budget: 'Help me create a monthly budget',
        emi: 'Calculate EMI for a loan',
        savings: 'Help me set a savings goal',
        invest: 'How should a beginner start investing?',
        expense: 'Help me track my expenses better'
      };
      if (prompts[action]) {
        handleUserMessage(prompts[action]);
        closeSidebar();
      }
    });
  });

  // New chat
  newChatBtn.addEventListener('click', () => {
    conversationStarted = false;
    chatMessages.innerHTML = '';
    chatMessages.appendChild(createWelcomeScreen());
    attachQuickActionListeners();
    closeSidebar();
  });

  // ============ INPUT HANDLING ============
  messageInput.addEventListener('input', () => {
    // Auto-resize
    messageInput.style.height = 'auto';
    messageInput.style.height = Math.min(messageInput.scrollHeight, 150) + 'px';

    // Toggle send button
    const hasText = messageInput.value.trim().length > 0;
    sendBtn.classList.toggle('active', hasText);
    sendBtn.disabled = !hasText;
  });

  messageInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (messageInput.value.trim()) {
        handleUserMessage(messageInput.value.trim());
      }
    }
  });

  sendBtn.addEventListener('click', () => {
    if (messageInput.value.trim()) {
      handleUserMessage(messageInput.value.trim());
    }
  });

  // Quick actions
  function attachQuickActionListeners() {
    document.querySelectorAll('.quick-action-card').forEach(card => {
      card.addEventListener('click', () => {
        handleUserMessage(card.dataset.prompt);
      });
    });
  }
  attachQuickActionListeners();

  // ============ CHAT FLOW ============
  function handleUserMessage(text) {
    if (!conversationStarted) {
      conversationStarted = true;
      if (welcomeScreen || document.getElementById('welcomeScreen')) {
        const ws = document.getElementById('welcomeScreen');
        if (ws) ws.remove();
      }
    }

    appendMessage('user', text);
    messageInput.value = '';
    messageInput.style.height = 'auto';
    sendBtn.classList.remove('active');
    sendBtn.disabled = true;

    // Show typing indicator
    const typingEl = showTyping();

    // Simulate response delay
    const delay = 600 + Math.random() * 1200;
    setTimeout(() => {
      typingEl.remove();
      const response = generateResponse(text);
      appendMessage('bot', response);
    }, delay);
  }

  function appendMessage(role, content) {
    const row = document.createElement('div');
    row.className = `message-row ${role}`;

    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = role === 'bot' ? 'FM' : 'U';

    const bubble = document.createElement('div');
    bubble.className = 'message-bubble';
    bubble.innerHTML = content;

    const time = document.createElement('span');
    time.className = 'message-time';
    time.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    bubble.appendChild(time);

    row.appendChild(avatar);
    row.appendChild(bubble);
    chatMessages.appendChild(row);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function showTyping() {
    const row = document.createElement('div');
    row.className = 'message-row bot';
    row.id = 'typingRow';

    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = 'FM';

    const bubble = document.createElement('div');
    bubble.className = 'message-bubble';
    bubble.innerHTML = `
      <div class="typing-indicator">
        <span></span><span></span><span></span>
      </div>
    `;

    row.appendChild(avatar);
    row.appendChild(bubble);
    chatMessages.appendChild(row);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return row;
  }

  function createWelcomeScreen() {
    const div = document.createElement('div');
    div.className = 'welcome-screen';
    div.id = 'welcomeScreen';
    div.innerHTML = `
      <div class="welcome-avatar">
        <div class="avatar-ring">
          <div class="welcome-logo">
            <svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="60" height="60" rx="18" fill="url(#wg2)"/>
              <path d="M18 42V24L24 18H36L42 24V42" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M24 42V33L30 30L36 33V42" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
              <circle cx="30" cy="24" r="3" fill="white"/>
              <defs>
                <linearGradient id="wg2" x1="0" y1="0" x2="60" y2="60">
                  <stop stop-color="#10B981"/><stop offset="1" stop-color="#059669"/>
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>
      <h2 class="welcome-title">Hey there! I'm <span class="highlight">FinMate</span></h2>
      <p class="welcome-subtitle">Your friendly AI finance assistant. I can help you with budgeting, saving, investing, and making smarter money decisions.</p>
      <div class="quick-actions" id="quickActions">
        <button class="quick-action-card" data-prompt="How can I save more money?">
          <span class="qa-icon">💰</span><span class="qa-text">How to save more money?</span>
        </button>
        <button class="quick-action-card" data-prompt="Create a monthly budget for me with a salary of 50000">
          <span class="qa-icon">📋</span><span class="qa-text">Create a monthly budget</span>
        </button>
        <button class="quick-action-card" data-prompt="Calculate EMI for a home loan of 30 lakhs at 8.5% for 20 years">
          <span class="qa-icon">🏠</span><span class="qa-text">Calculate my EMI</span>
        </button>
        <button class="quick-action-card" data-prompt="Explain mutual funds in simple words">
          <span class="qa-icon">📈</span><span class="qa-text">Explain mutual funds</span>
        </button>
        <button class="quick-action-card" data-prompt="What is the 50/30/20 rule?">
          <span class="qa-icon">📐</span><span class="qa-text">The 50/30/20 rule</span>
        </button>
        <button class="quick-action-card" data-prompt="How to start investing as a beginner?">
          <span class="qa-icon">🌱</span><span class="qa-text">Beginner investing tips</span>
        </button>
      </div>
    `;
    return div;
  }

  // ============ RESPONSE ENGINE ============

  function generateResponse(input) {
    const text = input.toLowerCase().trim();

    // --- EMI Calculation ---
    if (matchesAny(text, ['emi', 'equated monthly', 'loan installment', 'loan emi'])) {
      return handleEMI(input);
    }

    // --- Budget ---
    if (matchesAny(text, ['budget', 'monthly budget', 'create a budget', 'budget plan', 'budgeting'])) {
      return handleBudget(input);
    }

    // --- 50/30/20 Rule ---
    if (matchesAny(text, ['50/30/20', '50 30 20', 'fifty thirty twenty'])) {
      return handle503020();
    }

    // --- Saving Money ---
    if (matchesAny(text, ['save money', 'save more', 'saving', 'savings', 'how to save', 'savings plan', 'saving tips'])) {
      return handleSavings();
    }

    // --- Savings Goal ---
    if (matchesAny(text, ['savings goal', 'saving goal', 'goal setting'])) {
      return handleSavingsGoal();
    }

    // --- Mutual Funds ---
    if (matchesAny(text, ['mutual fund', 'mutual funds', 'mf', 'sip'])) {
      return handleMutualFunds();
    }

    // --- Stocks ---
    if (matchesAny(text, ['stock', 'stocks', 'share market', 'stock market', 'equity', 'shares'])) {
      return handleStocks();
    }

    // --- Investing ---
    if (matchesAny(text, ['invest', 'investing', 'investment', 'where to invest', 'start investing', 'beginner invest'])) {
      return handleInvesting();
    }

    // --- Fixed Deposit ---
    if (matchesAny(text, ['fixed deposit', 'fd', 'recurring deposit', 'rd'])) {
      return handleFD();
    }

    // --- Credit Score ---
    if (matchesAny(text, ['credit score', 'cibil', 'credit rating', 'credit report'])) {
      return handleCreditScore();
    }

    // --- Tax ---
    if (matchesAny(text, ['tax', 'income tax', 'tax saving', 'tax deduction', '80c', 'tax slab'])) {
      return handleTax();
    }

    // --- Insurance ---
    if (matchesAny(text, ['insurance', 'life insurance', 'health insurance', 'term insurance', 'policy'])) {
      return handleInsurance();
    }

    // --- Emergency Fund ---
    if (matchesAny(text, ['emergency fund', 'rainy day', 'emergency savings'])) {
      return handleEmergencyFund();
    }

    // --- Expense Tracking ---
    if (matchesAny(text, ['expense', 'track expense', 'spending', 'where my money goes', 'expense tracker', 'track my expenses'])) {
      return handleExpenseTracking();
    }

    // --- Debt ---
    if (matchesAny(text, ['debt', 'loan', 'pay off', 'debt free', 'repayment', 'payoff'])) {
      return handleDebt();
    }

    // --- Inflation ---
    if (matchesAny(text, ['inflation', 'price rise', 'purchasing power'])) {
      return handleInflation();
    }

    // --- Compound Interest ---
    if (matchesAny(text, ['compound interest', 'compounding', 'power of compounding'])) {
      return handleCompoundInterest();
    }

    // --- Cryptocurrency ---
    if (matchesAny(text, ['crypto', 'bitcoin', 'cryptocurrency', 'ethereum', 'blockchain'])) {
      return handleCrypto();
    }

    // --- Retirement ---
    if (matchesAny(text, ['retirement', 'retire', 'pension', 'retirement plan'])) {
      return handleRetirement();
    }

    // --- Greetings ---
    if (matchesAny(text, ['hi', 'hello', 'hey', 'hii', 'hio', 'good morning', 'good afternoon', 'good evening', 'howdy', 'sup', 'yo'])) {
      return handleGreeting();
    }

    // --- Thanks ---
    if (matchesAny(text, ['thank', 'thanks', 'thank you', 'thx', 'ty', 'appreciate'])) {
      return handleThanks();
    }

    // --- Who are you ---
    if (matchesAny(text, ['who are you', 'what are you', 'your name', 'what can you do', 'about you'])) {
      return handleAbout();
    }

    // --- Fallback ---
    return handleFallback(input);
  }

  function matchesAny(text, keywords) {
    return keywords.some(kw => text.includes(kw));
  }

  // ============ RESPONSE HANDLERS ============

  function handleGreeting() {
    const greetings = [
      `<p>Hey there! 👋 Welcome to FinMate!</p><p>I'm your personal finance buddy. I can help you with:</p>
      <ul>
        <li>📊 Creating budgets</li>
        <li>💰 Savings plans & goals</li>
        <li>🏦 EMI calculations</li>
        <li>📈 Investment basics</li>
        <li>💳 Expense tracking tips</li>
      </ul>
      <p>What would you like to explore today?</p>`,

      `<p>Hello! 😊 Great to see you!</p><p>I'm FinMate, your friendly finance assistant. Ask me anything about money, saving, budgeting, or investing — I'll keep it simple and helpful!</p>
      <p>What's on your mind?</p>`,
    ];
    return greetings[Math.floor(Math.random() * greetings.length)];
  }

  function handleThanks() {
    const responses = [
      `<p>You're welcome! 😊 Happy to help with your finances anytime.</p><p>Got more questions? I'm right here!</p>`,
      `<p>Glad I could help! 🙌 Remember, small consistent steps lead to big financial wins.</p><p>Feel free to ask anything else!</p>`,
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  }

  function handleAbout() {
    return `<p>I'm <strong>FinMate</strong> — your AI-powered finance assistant! 🤖💚</p>
    <p>Here's what I can do:</p>
    <ul>
      <li><strong>Budget Planning</strong> — Create personalized monthly budgets</li>
      <li><strong>EMI Calculator</strong> — Calculate loan installments instantly</li>
      <li><strong>Savings Goals</strong> — Plan and track your savings</li>
      <li><strong>Investment Basics</strong> — Learn about mutual funds, stocks, FDs & more</li>
      <li><strong>Expense Tips</strong> — Better ways to manage your spending</li>
      <li><strong>Financial Concepts</strong> — Simple explanations of complex terms</li>
    </ul>
    <div class="info-badge">🔒 All conversations are private & educational only</div>`;
  }

  function handle503020() {
    return `<p>The <strong>50/30/20 Rule</strong> is one of the simplest budgeting frameworks! 📐</p>
    <p>Here's how it works:</p>
    <div class="result-card">
      <div class="result-title">50% — Needs</div>
      <div class="result-detail">Rent, groceries, utilities, insurance, minimum loan payments — things you <em>must</em> pay.</div>
    </div>
    <div class="result-card">
      <div class="result-title">30% — Wants</div>
      <div class="result-detail">Dining out, entertainment, shopping, subscriptions — things you <em>enjoy</em> but don't need.</div>
    </div>
    <div class="result-card">
      <div class="result-title">20% — Savings & Investments</div>
      <div class="result-detail">Emergency fund, investments, extra debt payments — building your <em>future</em>.</div>
    </div>
    <div class="tip-card">
      <span class="tip-icon">💡</span>
      <span class="tip-text"><strong>Example:</strong> If you earn ₹50,000/month → ₹25,000 for needs, ₹15,000 for wants, ₹10,000 for savings.</span>
    </div>
    <p>Would you like me to create a budget using this rule for your income?</p>`;
  }

  function handleSavings() {
    return `<p>Great question! Here are <strong>proven ways to save more money</strong>: 💰</p>
    <p><strong>1. Follow the 50/30/20 rule</strong></p>
    <ul><li>Allocate 50% needs, 30% wants, 20% savings</li></ul>
    <p><strong>2. Pay yourself first</strong></p>
    <ul><li>Set up auto-transfer to savings on payday — before you spend anything</li></ul>
    <p><strong>3. Track every expense</strong></p>
    <ul><li>Use an app or spreadsheet. You'll be surprised where money leaks!</li></ul>
    <p><strong>4. Cut subscriptions</strong></p>
    <ul><li>Audit monthly subscriptions — cancel what you don't use regularly</li></ul>
    <p><strong>5. 24-hour rule for purchases</strong></p>
    <ul><li>Wait 24 hours before any non-essential purchase over ₹500</li></ul>
    <div class="tip-card">
      <span class="tip-icon">🎯</span>
      <span class="tip-text">Start small! Even saving ₹100/day = ₹36,500/year. Consistency beats amount.</span>
    </div>
    <p>Want me to create a personalized savings plan for you?</p>`;
  }

  function handleSavingsGoal() {
    return `<p>Let's set a <strong>savings goal</strong>! 🎯 Here's a framework:</p>
    <p><strong>Step 1:</strong> Define your goal (e.g., vacation, car, emergency fund)</p>
    <p><strong>Step 2:</strong> Set a target amount</p>
    <p><strong>Step 3:</strong> Set a deadline</p>
    <p><strong>Step 4:</strong> Calculate monthly savings needed</p>
    <div class="result-card">
      <div class="result-title">Example Goal</div>
      <div class="result-detail">
        🎯 Goal: Vacation Fund<br>
        💰 Target: ₹1,00,000<br>
        📅 Timeline: 10 months<br>
        📊 Monthly saving: ₹10,000
      </div>
    </div>
    <div class="tip-card">
      <span class="tip-icon">💡</span>
      <span class="tip-text">Pro tip: Open a separate savings account for each goal. This prevents accidental spending!</span>
    </div>
    <p>Tell me your goal and target amount, and I'll calculate how much you need to save monthly!</p>`;
  }

  function handleBudget(input) {
    // Try to extract salary amount
    const salaryMatch = input.match(/(\d[\d,]*)\s*/);
    let salary = salaryMatch ? parseInt(salaryMatch[1].replace(/,/g, '')) : null;

    if (salary && salary > 100) {
      const needs = Math.round(salary * 0.5);
      const wants = Math.round(salary * 0.3);
      const savings = Math.round(salary * 0.2);

      return `<p>Here's your personalized <strong>monthly budget</strong> based on ₹${salary.toLocaleString()}: 📊</p>
      <table class="budget-table">
        <tr><th>Category</th><th>Allocation</th><th>Amount (₹)</th></tr>
        <tr><td>🏠 Rent / Housing</td><td>25%</td><td>${Math.round(salary * 0.25).toLocaleString()}</td></tr>
        <tr><td>🍎 Groceries & Food</td><td>15%</td><td>${Math.round(salary * 0.15).toLocaleString()}</td></tr>
        <tr><td>🚗 Transport</td><td>10%</td><td>${Math.round(salary * 0.10).toLocaleString()}</td></tr>
        <tr><td>🎬 Entertainment</td><td>10%</td><td>${Math.round(salary * 0.10).toLocaleString()}</td></tr>
        <tr><td>👗 Shopping & Personal</td><td>10%</td><td>${Math.round(salary * 0.10).toLocaleString()}</td></tr>
        <tr><td>📱 Utilities & Bills</td><td>10%</td><td>${Math.round(salary * 0.10).toLocaleString()}</td></tr>
        <tr><td>💰 Savings</td><td>10%</td><td>${Math.round(salary * 0.10).toLocaleString()}</td></tr>
        <tr><td>📈 Investments</td><td>10%</td><td>${Math.round(salary * 0.10).toLocaleString()}</td></tr>
        <tr><td><strong>Total</strong></td><td><strong>100%</strong></td><td><strong>${salary.toLocaleString()}</strong></td></tr>
      </table>
      <div class="tip-card">
        <span class="tip-icon">💡</span>
        <span class="tip-text">This is a starting template! Adjust the percentages based on your actual expenses. The key is to always save at least 20% (₹${savings.toLocaleString()}).</span>
      </div>
      <p>Want me to adjust any category?</p>`;
    }

    return `<p>I'd love to create a <strong>budget plan</strong> for you! 📊</p>
    <p>To give you a personalized budget, I'll need:</p>
    <ul>
      <li>💰 Your monthly income/salary</li>
    </ul>
    <p>For example, try: <em>"Create a budget for salary of 50000"</em></p>
    <div class="tip-card">
      <span class="tip-icon">💡</span>
      <span class="tip-text">I'll use the proven 50/30/20 framework and break it down into detailed categories for you.</span>
    </div>`;
  }

  function handleEMI(input) {
    // Try to extract loan details
    const amountMatch = input.match(/(\d[\d,.]*)\s*(lakh|lac|l|crore|cr|k)?/i);
    const rateMatch = input.match(/(\d+\.?\d*)%|(\d+\.?\d*)\s*percent/i);
    const yearMatch = input.match(/(\d+)\s*(year|yr|years)/i);

    let principal = null, rate = null, years = null;

    if (amountMatch) {
      principal = parseFloat(amountMatch[1].replace(/,/g, ''));
      const unit = (amountMatch[2] || '').toLowerCase();
      if (unit.startsWith('lakh') || unit.startsWith('lac') || unit === 'l') principal *= 100000;
      else if (unit.startsWith('crore') || unit === 'cr') principal *= 10000000;
      else if (unit === 'k') principal *= 1000;
    }

    if (rateMatch) rate = parseFloat(rateMatch[1] || rateMatch[2]);
    if (yearMatch) years = parseInt(yearMatch[1]);

    if (principal && rate && years) {
      const monthlyRate = rate / 12 / 100;
      const months = years * 12;
      const emi = principal * monthlyRate * Math.pow(1 + monthlyRate, months) / (Math.pow(1 + monthlyRate, months) - 1);
      const totalPayment = emi * months;
      const totalInterest = totalPayment - principal;

      return `<p>Here's your <strong>EMI calculation</strong>: 🏦</p>
      <div class="result-card">
        <div class="result-title">Monthly EMI</div>
        <div class="result-value">₹${Math.round(emi).toLocaleString()}</div>
        <div class="result-detail">per month for ${years} years</div>
      </div>
      <table class="budget-table">
        <tr><th>Detail</th><th>Amount</th></tr>
        <tr><td>Loan Amount</td><td>₹${principal.toLocaleString()}</td></tr>
        <tr><td>Interest Rate</td><td>${rate}% per annum</td></tr>
        <tr><td>Loan Tenure</td><td>${years} years (${months} months)</td></tr>
        <tr><td>Total Interest</td><td>₹${Math.round(totalInterest).toLocaleString()}</td></tr>
        <tr><td><strong>Total Payment</strong></td><td><strong>₹${Math.round(totalPayment).toLocaleString()}</strong></td></tr>
      </table>
      <div class="tip-card">
        <span class="tip-icon">💡</span>
        <span class="tip-text">Tip: Making small prepayments can save you ₹${Math.round(totalInterest * 0.15).toLocaleString()} or more in interest!</span>
      </div>`;
    }

    return `<p>I can calculate your <strong>EMI</strong> (Equated Monthly Installment)! 🏦</p>
    <p>Please share these details:</p>
    <ul>
      <li>💰 <strong>Loan amount</strong> (e.g., 30 lakhs)</li>
      <li>📊 <strong>Interest rate</strong> (e.g., 8.5%)</li>
      <li>📅 <strong>Loan tenure</strong> (e.g., 20 years)</li>
    </ul>
    <p>Example: <em>"Calculate EMI for 30 lakhs at 8.5% for 20 years"</em></p>
    <div class="tip-card">
      <span class="tip-icon">📐</span>
      <span class="tip-text">EMI Formula: EMI = P × r × (1+r)^n / ((1+r)^n - 1), where P = principal, r = monthly rate, n = total months</span>
    </div>`;
  }

  function handleMutualFunds() {
    return `<p>Let me explain <strong>Mutual Funds</strong> in simple words! 📈</p>
    <p>A mutual fund is like a <strong>group investment</strong>. Many people pool their money together, and a professional fund manager invests it in stocks, bonds, or other assets.</p>
    <div class="result-card">
      <div class="result-title">How it works</div>
      <div class="result-detail">
        You invest ₹500/month → Fund manager invests it → Your money grows over time 📈
      </div>
    </div>
    <p><strong>Types of Mutual Funds:</strong></p>
    <ul>
      <li><strong>Equity Funds</strong> — Invest in stocks (higher risk, higher returns)</li>
      <li><strong>Debt Funds</strong> — Invest in bonds (lower risk, stable returns)</li>
      <li><strong>Hybrid Funds</strong> — Mix of both</li>
      <li><strong>Index Funds</strong> — Track market indices like Nifty 50 (low cost)</li>
    </ul>
    <p><strong>SIP (Systematic Investment Plan)</strong> is the best way to start — invest a fixed amount monthly, starting from just ₹500!</p>
    <div class="tip-card">
      <span class="tip-icon">💡</span>
      <span class="tip-text">For beginners, index funds or large-cap funds via SIP are usually a good starting point.</span>
    </div>
    <div class="info-badge">⚠️ This is educational info, not investment advice. Consult a financial advisor.</div>`;
  }

  function handleStocks() {
    return `<p>Let's talk about <strong>Stocks (Shares)</strong>! 📊</p>
    <p>When you buy a stock, you're buying a tiny piece of a company. If the company does well, your share value goes up!</p>
    <p><strong>Key concepts:</strong></p>
    <ul>
      <li><strong>BSE & NSE</strong> — India's major stock exchanges</li>
      <li><strong>Sensex</strong> — Top 30 companies on BSE</li>
      <li><strong>Nifty 50</strong> — Top 50 companies on NSE</li>
      <li><strong>Demat Account</strong> — Needed to buy/sell stocks</li>
    </ul>
    <p><strong>Tips for beginners:</strong></p>
    <ul>
      <li>✅ Start with index funds or blue-chip stocks</li>
      <li>✅ Invest for the long term (5+ years)</li>
      <li>✅ Never invest money you might need soon</li>
      <li>❌ Don't try to "time the market"</li>
      <li>❌ Avoid tips from social media</li>
    </ul>
    <div class="info-badge">⚠️ Stock investments are subject to market risks. This is educational, not advice.</div>`;
  }

  function handleInvesting() {
    return `<p>Here's a <strong>beginner's guide to investing</strong>! 🌱</p>
    <p><strong>Step 1: Build your foundation first</strong></p>
    <ul><li>Clear high-interest debt</li><li>Build 3-6 months emergency fund</li><li>Get basic health & life insurance</li></ul>
    <p><strong>Step 2: Choose your investments</strong></p>
    <table class="budget-table">
      <tr><th>Option</th><th>Risk</th><th>Returns</th><th>Best For</th></tr>
      <tr><td>FD / RD</td><td>Low</td><td>5-7%</td><td>Safety</td></tr>
      <tr><td>PPF</td><td>Low</td><td>7-8%</td><td>Tax saving</td></tr>
      <tr><td>Mutual Funds (SIP)</td><td>Medium</td><td>10-15%</td><td>Wealth building</td></tr>
      <tr><td>Stocks</td><td>High</td><td>12-18%</td><td>Long-term growth</td></tr>
      <tr><td>Gold</td><td>Low-Med</td><td>8-10%</td><td>Diversification</td></tr>
    </table>
    <p><strong>Step 3: Start small, stay consistent</strong></p>
    <ul><li>Begin with ₹500-1000/month SIP</li><li>Increase as your income grows</li><li>Stay invested for 5+ years</li></ul>
    <div class="tip-card">
      <span class="tip-icon">🎯</span>
      <span class="tip-text">The best time to start investing was yesterday. The second best time is today!</span>
    </div>
    <div class="info-badge">⚠️ This is educational information, not professional financial advice.</div>`;
  }

  function handleFD() {
    return `<p>Here's everything about <strong>Fixed Deposits (FD) & Recurring Deposits (RD)</strong>: 🏦</p>
    <p><strong>Fixed Deposit (FD):</strong></p>
    <ul>
      <li>Deposit a lump sum for a fixed period</li>
      <li>Earn guaranteed interest (5-7.5% currently)</li>
      <li>Very safe — insured up to ₹5 lakhs</li>
      <li>Penalty for early withdrawal</li>
    </ul>
    <p><strong>Recurring Deposit (RD):</strong></p>
    <ul>
      <li>Deposit a fixed amount every month</li>
      <li>Like SIP for bank deposits</li>
      <li>Great for building savings discipline</li>
    </ul>
    <div class="tip-card">
      <span class="tip-icon">💡</span>
      <span class="tip-text">FD interest is taxable. If you're in a higher tax bracket, consider debt mutual funds for better post-tax returns.</span>
    </div>`;
  }

  function handleCreditScore() {
    return `<p>Let's understand <strong>Credit Score</strong>! 📋</p>
    <p>Your credit score (CIBIL score in India) is a 3-digit number (300-900) that shows how trustworthy you are as a borrower.</p>
    <div class="result-card">
      <div class="result-title">Score Ranges</div>
      <div class="result-detail">
        🔴 300-549: Poor<br>
        🟡 550-649: Average<br>
        🟢 650-749: Good<br>
        🌟 750-900: Excellent
      </div>
    </div>
    <p><strong>How to improve your credit score:</strong></p>
    <ul>
      <li>✅ Pay credit card bills on time (full amount)</li>
      <li>✅ Keep credit utilization below 30%</li>
      <li>✅ Maintain a healthy mix of credit</li>
      <li>❌ Don't apply for too many loans at once</li>
      <li>❌ Never miss an EMI payment</li>
    </ul>
    <div class="tip-card">
      <span class="tip-icon">🎯</span>
      <span class="tip-text">A score of 750+ helps you get loans at the best interest rates, saving you lakhs!</span>
    </div>`;
  }

  function handleTax() {
    return `<p>Here's a simple overview of <strong>Income Tax Saving</strong>: 🧾</p>
    <p><strong>Popular Tax-Saving Options (Section 80C — up to ₹1.5 Lakh):</strong></p>
    <ul>
      <li>📌 <strong>PPF</strong> — Public Provident Fund (safe, 7-8% returns)</li>
      <li>📌 <strong>ELSS</strong> — Tax-saving mutual funds (market-linked, 3-year lock)</li>
      <li>📌 <strong>NPS</strong> — National Pension Scheme (additional ₹50K deduction under 80CCD)</li>
      <li>📌 <strong>Life Insurance Premium</strong></li>
      <li>📌 <strong>Home Loan Principal</strong></li>
      <li>📌 <strong>Children's Tuition Fees</strong></li>
    </ul>
    <p><strong>Other deductions:</strong></p>
    <ul>
      <li>💊 Section 80D — Health insurance premium (up to ₹25,000)</li>
      <li>🏠 Section 24 — Home loan interest (up to ₹2,00,000)</li>
      <li>📚 Section 80E — Education loan interest</li>
    </ul>
    <div class="tip-card">
      <span class="tip-icon">💡</span>
      <span class="tip-text">Don't invest just to save tax. Choose options that align with your financial goals!</span>
    </div>
    <div class="info-badge">⚠️ Tax laws change yearly. Consult a CA for personalized advice.</div>`;
  }

  function handleInsurance() {
    return `<p>Insurance is your <strong>financial safety net</strong>! 🛡️</p>
    <p><strong>Must-have insurance types:</strong></p>
    <div class="result-card">
      <div class="result-title">1. Health Insurance</div>
      <div class="result-detail">Covers medical expenses. Get at least ₹5-10 lakh cover. A single hospitalization can drain your savings!</div>
    </div>
    <div class="result-card">
      <div class="result-title">2. Term Life Insurance</div>
      <div class="result-detail">Pure protection. Get 10-15x your annual income as cover. Cheapest form of life insurance.</div>
    </div>
    <p><strong>Tips:</strong></p>
    <ul>
      <li>✅ Buy insurance early — premiums are lower when you're young</li>
      <li>✅ Always compare policies online</li>
      <li>❌ Avoid ULIPs and endowment plans for investment — returns are poor</li>
      <li>❌ Don't under-insure yourself to save on premium</li>
    </ul>
    <div class="tip-card">
      <span class="tip-icon">💡</span>
      <span class="tip-text">Insurance is for protection, not investment. Keep them separate for better results.</span>
    </div>`;
  }

  function handleEmergencyFund() {
    return `<p>An <strong>Emergency Fund</strong> is your financial cushion! 🆘</p>
    <div class="result-card">
      <div class="result-title">How much to save?</div>
      <div class="result-value">3-6 months of expenses</div>
      <div class="result-detail">If your monthly expenses are ₹30,000, aim for ₹90,000 to ₹1,80,000</div>
    </div>
    <p><strong>Where to keep it:</strong></p>
    <ul>
      <li>✅ High-interest savings account</li>
      <li>✅ Liquid mutual funds (instant redemption)</li>
      <li>✅ Short-term FD (sweep-in account)</li>
      <li>❌ NOT in stocks or long-term investments</li>
    </ul>
    <p><strong>How to build it:</strong></p>
    <ul>
      <li>Start with saving ₹2,000-5,000/month</li>
      <li>Automate the transfer on payday</li>
      <li>Use windfalls (bonus, tax refund) to boost it</li>
    </ul>
    <div class="tip-card">
      <span class="tip-icon">🎯</span>
      <span class="tip-text">This is your #1 financial priority before investing. It prevents you from going into debt during emergencies.</span>
    </div>`;
  }

  function handleExpenseTracking() {
    return `<p>Smart <strong>expense tracking</strong> is the first step to financial control! 💳</p>
    <p><strong>Simple tracking method:</strong></p>
    <ul>
      <li>📱 Use apps like Walnut, Money Manager, or a simple spreadsheet</li>
      <li>📝 Record every expense daily — takes just 2 minutes</li>
      <li>📊 Review weekly and monthly</li>
    </ul>
    <p><strong>Categorize your spending:</strong></p>
    <table class="budget-table">
      <tr><th>Category</th><th>Type</th><th>Examples</th></tr>
      <tr><td>🏠 Housing</td><td>Need</td><td>Rent, maintenance</td></tr>
      <tr><td>🍎 Food</td><td>Need</td><td>Groceries, essentials</td></tr>
      <tr><td>🚗 Transport</td><td>Need</td><td>Fuel, metro pass</td></tr>
      <tr><td>🎬 Entertainment</td><td>Want</td><td>Movies, dining out</td></tr>
      <tr><td>👗 Shopping</td><td>Want</td><td>Clothes, gadgets</td></tr>
      <tr><td>📱 Subscriptions</td><td>Want</td><td>Netflix, Spotify</td></tr>
    </table>
    <div class="tip-card">
      <span class="tip-icon">💡</span>
      <span class="tip-text">Most people find they can cut 15-20% of spending just by tracking it! The awareness itself changes behavior.</span>
    </div>`;
  }

  function handleDebt() {
    return `<p>Let's tackle <strong>debt management</strong>! 💪</p>
    <p><strong>Two popular strategies:</strong></p>
    <div class="result-card">
      <div class="result-title">❄️ Avalanche Method (saves more money)</div>
      <div class="result-detail">Pay minimums on all debts, then put extra money toward the <strong>highest interest rate</strong> debt first.</div>
    </div>
    <div class="result-card">
      <div class="result-title">⛄ Snowball Method (builds motivation)</div>
      <div class="result-detail">Pay minimums on all debts, then put extra money toward the <strong>smallest balance</strong> first.</div>
    </div>
    <p><strong>Quick debt tips:</strong></p>
    <ul>
      <li>✅ Always pay more than the minimum</li>
      <li>✅ Prioritize high-interest debt (credit cards first!)</li>
      <li>✅ Consider balance transfer for lower rates</li>
      <li>❌ Don't take new debt to pay old debt</li>
      <li>❌ Avoid personal loans for lifestyle expenses</li>
    </ul>
    <div class="tip-card">
      <span class="tip-icon">🎯</span>
      <span class="tip-text">Credit card debt at 36-42% interest is a financial emergency. Pay it off ASAP!</span>
    </div>`;
  }

  function handleInflation() {
    return `<p>Understanding <strong>Inflation</strong> — the silent wealth killer! 📉</p>
    <p>Inflation means prices go up over time, so your money buys less.</p>
    <div class="result-card">
      <div class="result-title">Real-World Impact</div>
      <div class="result-detail">
        At 6% inflation:<br>
        ₹100 today = ₹55 in purchasing power after 10 years<br>
        ₹1,00,000 saved = worth only ₹55,000 in real terms
      </div>
    </div>
    <p><strong>How to beat inflation:</strong></p>
    <ul>
      <li>📈 Invest in assets that grow faster than inflation (equity, mutual funds)</li>
      <li>🏠 Real estate and gold historically beat inflation</li>
      <li>❌ Keeping all money in savings account (3.5%) LOSES value against 6% inflation</li>
    </ul>
    <div class="tip-card">
      <span class="tip-icon">💡</span>
      <span class="tip-text">Your investments need to earn at least 6-7% after tax to just maintain purchasing power!</span>
    </div>`;
  }

  function handleCompoundInterest() {
    return `<p>The <strong>power of compounding</strong> — the 8th wonder of the world! ✨</p>
    <p>Compound interest means you earn <strong>interest on your interest</strong>. Over time, it creates exponential growth.</p>
    <div class="result-card">
      <div class="result-title">Example: ₹5,000/month SIP at 12% for...</div>
      <div class="result-detail">
        10 years → ₹11.6 Lakhs (invested ₹6L)<br>
        20 years → ₹49.9 Lakhs (invested ₹12L)<br>
        30 years → ₹1.76 Crore (invested ₹18L) 🤯
      </div>
    </div>
    <p><strong>Key takeaways:</strong></p>
    <ul>
      <li>🕐 <strong>Time</strong> is the biggest factor — start early!</li>
      <li>📈 Even small amounts grow massively over decades</li>
      <li>🔄 Reinvest your returns, don't withdraw</li>
      <li>⏰ Starting 10 years earlier can double your final amount</li>
    </ul>
    <div class="tip-card">
      <span class="tip-icon">🎯</span>
      <span class="tip-text">A 25-year-old investing ₹5,000/month will have MORE at 60 than a 35-year-old investing ₹15,000/month!</span>
    </div>`;
  }

  function handleCrypto() {
    return `<p>Let's talk about <strong>Cryptocurrency</strong>! 🪙</p>
    <p>Crypto is a <strong>digital currency</strong> that uses blockchain technology. Bitcoin and Ethereum are the most well-known.</p>
    <p><strong>Key things to know:</strong></p>
    <ul>
      <li>🔸 <strong>Extremely volatile</strong> — prices can swing 30-50% in days</li>
      <li>🔸 <strong>Not regulated</strong> in most countries</li>
      <li>🔸 <strong>Tax:</strong> 30% flat tax on crypto gains in India + 1% TDS</li>
      <li>🔸 <strong>No loss offset</strong> — can't set off crypto losses against other income</li>
    </ul>
    <p><strong>If you still want to invest:</strong></p>
    <ul>
      <li>✅ Only invest what you can afford to lose completely</li>
      <li>✅ Keep it under 5% of your portfolio</li>
      <li>✅ Use reputed Indian exchanges (WazirX, CoinDCX)</li>
      <li>❌ Don't FOMO into trending coins</li>
      <li>❌ Never invest borrowed money in crypto</li>
    </ul>
    <div class="tip-card">
      <span class="tip-icon">⚠️</span>
      <span class="tip-text">Crypto is speculative, not investing. Build your core portfolio with mutual funds/stocks first.</span>
    </div>
    <div class="info-badge">⚠️ This is educational info only, not investment advice.</div>`;
  }

  function handleRetirement() {
    return `<p>Let's plan for your <strong>retirement</strong>! 🏖️</p>
    <p><strong>How much do you need?</strong></p>
    <div class="result-card">
      <div class="result-title">Quick estimation</div>
      <div class="result-detail">
        Monthly expenses × 12 × 25 = Retirement corpus<br>
        Example: ₹50,000/month → ₹50,000 × 12 × 25 = <strong>₹1.5 Crore</strong>
      </div>
    </div>
    <p><strong>Best retirement instruments:</strong></p>
    <ul>
      <li>📌 <strong>EPF</strong> — Employee Provident Fund (employer match = free money!)</li>
      <li>📌 <strong>PPF</strong> — Safe, tax-free returns</li>
      <li>📌 <strong>NPS</strong> — National Pension Scheme (extra tax benefit)</li>
      <li>📌 <strong>Equity Mutual Funds</strong> — For long-term wealth building</li>
    </ul>
    <p><strong>The earlier you start, the easier it is:</strong></p>
    <ul>
      <li>Age 25: Need to save ~₹5,000/month for ₹1Cr at 60</li>
      <li>Age 35: Need to save ~₹15,000/month for ₹1Cr at 60</li>
      <li>Age 45: Need to save ~₹45,000/month for ₹1Cr at 60</li>
    </ul>
    <div class="tip-card">
      <span class="tip-icon">💡</span>
      <span class="tip-text">Don't touch your EPF when changing jobs. Let it compound — it's your retirement gold!</span>
    </div>`;
  }

  function handleFallback(input) {
    const fallbacks = [
      `<p>That's an interesting question! 🤔</p>
      <p>While I specialize in personal finance, I'm happy to help where I can.</p>
      <p>Here are some topics I'm really good at:</p>
      <ul>
        <li>💰 Saving money & budgeting</li>
        <li>📊 EMI calculations</li>
        <li>📈 Investment basics (MF, stocks, FD)</li>
        <li>🧾 Tax saving tips</li>
        <li>💳 Expense tracking</li>
        <li>🛡️ Insurance guidance</li>
      </ul>
      <p>Try asking about any of these! 😊</p>`,

      `<p>Hmm, I want to make sure I give you the best answer! 😊</p>
      <p>Could you tell me a bit more about what you're looking for? Or you can try one of these:</p>
      <ul>
        <li>"How to save more money?"</li>
        <li>"Create a budget for salary of 40000"</li>
        <li>"Calculate EMI for 20 lakhs at 9% for 15 years"</li>
        <li>"Explain mutual funds simply"</li>
      </ul>`,
    ];
    return fallbacks[Math.floor(Math.random() * fallbacks.length)];
  }

})();
