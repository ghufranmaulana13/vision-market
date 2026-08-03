document.addEventListener('DOMContentLoaded', () => {
  // 1. Referral Code Detection (?r=KOJGZUS5)
  const urlParams = new URLSearchParams(window.location.search);
  const referralCode = urlParams.get('r') || 'KOJGZUS5';
  const refDisplay = document.getElementById('referral-code-display');
  if (refDisplay) {
    refDisplay.textContent = referralCode;
  }

  // 2. Theme Toggle (Dark / Light)
  const themeBtn = document.getElementById('theme-toggle');
  const htmlEl = document.documentElement;

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const currentTheme = htmlEl.getAttribute('data-theme') || 'dark';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      htmlEl.setAttribute('data-theme', newTheme);
      themeBtn.innerHTML = newTheme === 'dark' 
        ? `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path></svg>`
        : `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path></svg>`;
    });
  }

  // 3. Mobile Navigation Drawer Toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileDrawer.classList.toggle('active');
    });
  }

  // 4. Wallet Connect Modal
  const connectBtns = document.querySelectorAll('.btn-connect-wallet');
  const walletModal = document.getElementById('wallet-modal');
  const closeModalBtn = document.getElementById('close-modal');
  const walletOptions = document.querySelectorAll('.wallet-option');
  const walletBtnText = document.getElementById('wallet-btn-text');

  connectBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (walletModal) walletModal.classList.add('active');
    });
  });

  if (closeModalBtn && walletModal) {
    closeModalBtn.addEventListener('click', () => {
      walletModal.classList.remove('active');
    });
  }

  walletOptions.forEach(opt => {
    opt.addEventListener('click', () => {
      const walletName = opt.getAttribute('data-wallet');
      if (walletModal) walletModal.classList.remove('active');
      if (walletBtnText) {
        walletBtnText.textContent = '0x71C...84F (' + walletName + ')';
      }
      alert('Successfully connected with ' + walletName + '! Referral Code ' + referralCode + ' applied.');
    });
  });

  // 5. Signal Category Filtering
  const signalTabs = document.querySelectorAll('.tab-btn');
  const signalRows = document.querySelectorAll('.signal-row');

  signalTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      signalTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const category = tab.getAttribute('data-category');
      signalRows.forEach(row => {
        if (category === 'all' || row.getAttribute('data-category') === category) {
          row.style.display = 'table-row';
        } else {
          row.style.display = 'none';
        }
      });
    });
  });

  // 6. Live Crypto Ticker Simulation
  const tokenPrices = {
    btc: { base: 94850.00, change: 3.42 },
    eth: { base: 3420.50, change: 5.18 },
    sol: { base: 215.80, change: 8.74 },
    aitech: { base: 0.185, change: 14.30 },
    vm: { base: 1.45, change: 22.80 }
  };

  setInterval(() => {
    for (const key in tokenPrices) {
      const elPrice = document.getElementById(`price-${key}`);
      const elChange = document.getElementById(`change-${key}`);
      if (elPrice && elChange) {
        // Random micro fluctuation
        const delta = (Math.random() - 0.48) * (tokenPrices[key].base * 0.003);
        tokenPrices[key].base += delta;
        
        const isCryptoSmall = tokenPrices[key].base < 1;
        elPrice.textContent = '$' + tokenPrices[key].base.toLocaleString('en-US', {
          minimumFractionDigits: isCryptoSmall ? 4 : 2,
          maximumFractionDigits: isCryptoSmall ? 4 : 2
        });
      }
    }
  }, 3000);
});
