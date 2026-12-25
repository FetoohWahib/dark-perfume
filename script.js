/**
 * Dark Perfumes - Main JavaScript
 * Handles modals, form validation, toast notifications, live search, cart, orders, and interactions
 */

(function() {
  'use strict';

  // ========================================
  // Utility Functions
  // ========================================
  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));

  const formatPrice = (price) => {
    return window.DarkPerfumesData ? window.DarkPerfumesData.formatPrice(price) :
      new Intl.NumberFormat('ar-EG', { style: 'currency', currency: 'EGP', minimumFractionDigits: 0 }).format(price);
  };

  // ========================================
  // WhatsApp Order (direct, no form)
  // ========================================
  const PRODUCT_PAGE_URL = 'https://fetoohwahib.github.io/dark-perfume/products.html';
  const productPageUrl = (id) => 'https://fetoohwahib.github.io/dark-perfume/products/' + id + '.html';
  const isArabicUI = () => (window.DarkPerfumesData ? window.DarkPerfumesData.getLanguage() : 'ar') !== 'en';

  const WA_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.2-1.8-.9-2-1-.3-.1-.5-.2-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.2-1.2-.5-2.3-1.4-.8-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6.1-.1.3-.4.5-.6.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.2-.7-1.6-.9-2.2-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.2.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4z"/><path d="M12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.5 1.3 4.9L2 22l5.2-1.3c1.4.8 3 1.3 4.8 1.3 5.5 0 10-4.5 10-10S17.5 2 12 2zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3.1.8.8-3-.2-.3C4 15 3.6 13.5 3.6 12 3.6 7.4 7.4 3.6 12 3.6s8.4 3.8 8.4 8.4-3.8 8.2-8.4 8.2z"/></svg>';

  // أرقام عربية مبسطة داخل رسالة واتساب (أوضح للقراية)
  const waPrice = (value) => new Intl.NumberFormat('en-US').format(value) + ' ج.م';

  const openWhatsApp = (message) => {
    if (window.DarkPerfumesData && window.DarkPerfumesData.openOrderWhatsApp) {
      window.DarkPerfumesData.openOrderWhatsApp(message);
      return;
    }
    window.open(`https://wa.me/201029521561?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  const WA_NUMBER = '201029521561';
  const waUrl = (message) => 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(message);

  // بيسجل الطلب في الشيت ويرجّع رقم الطلب (أو null لو فشل)
  const submitOrderToServer = async (itemsText, total) => {
    try {
      if (!window.AuthState || !window.AuthState.sendOrder) return null;
      const user = (window.AuthState.getUser && window.AuthState.getUser()) || {};
      const reply = await window.AuthState.sendOrder({
        name: user.name || '',
        phone: user.phone || '',
        address: user.address || '',
        items: itemsText,
        total: total
      });
      if (reply && reply.ok && reply.orderNumber) return reply.orderNumber;
      return null;
    } catch (e) {
      return null;
    }
  };

  // بيفتح تاب واتساب فورًا (عشان المتصفح مايعتبرهوش popup)، وبعدين يحط الرابط بعد رقم الطلب
  const openWhatsAppWithOrder = async (baseMessage, itemsText, total) => {
    const pending = window.open('', '_blank');
    if (pending) {
      try { pending.document.write('<p style="font-family:sans-serif;padding:20px">بنجهز رقم الطلب…</p>'); } catch (e) {}
    }
    if (isArabicUI()) showToast('بنجهز رقم الطلب…', 'info', 2500);
    const orderNumber = await submitOrderToServer(itemsText, total);
    const message = (orderNumber ? 'رقم الطلب: ' + orderNumber + '\n' : '') + baseMessage;
    const url = waUrl(message);
    if (pending && !pending.closed) {
      pending.location.href = url;
    } else {
      window.location.href = url;
    }
    return orderNumber;
  };

  const orderOneOnWhatsApp = (product, quantity = 1) => {
    if (!product) return;
    const total = product.price * quantity;
    const baseMessage = [
      'مرحبًا دارك بيرفيوم 🌙',
      'عايز أطلب: ' + product.name,
      'السعر: ' + waPrice(product.price),
      'الكمية: ' + quantity,
      'الإجمالي: ' + waPrice(total),
      'اللينك: ' + productPageUrl(product.id)
    ].join('\n');
    return openWhatsAppWithOrder(baseMessage, product.name + ' ×' + quantity, total);
  };

  const orderCartOnWhatsApp = () => {
    const cart = window.DarkPerfumesData.getCart();
    if (!cart.items || cart.items.length === 0) {
      showToast(isArabicUI() ? 'السلة فاضية' : 'Your cart is empty', 'info');
      return;
    }
    const lines = cart.items.map((item, i) =>
      `${i + 1}. ${item.name} (${item.size}) × ${item.quantity} — ${waPrice(item.price * item.quantity)}`
    );
    const baseMessage = [
      'مرحبًا دارك بيرفيوم 🌙',
      'عايز أطلب:',
      ...lines,
      'الإجمالي: ' + waPrice(window.DarkPerfumesData.getCartTotal()),
      'اللينك: ' + PRODUCT_PAGE_URL
    ].join('\n');
    const itemsText = cart.items.map(item => item.name + ' ×' + item.quantity).join(' | ');
    return openWhatsAppWithOrder(baseMessage, itemsText, window.DarkPerfumesData.getCartTotal());
  };

  const showToast = (message, type = 'info', duration = 4000) => {
    const container = $('.toast-container') || createToastContainer();
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.setAttribute('role', 'alert');
    toast.setAttribute('aria-live', 'polite');

    const icons = {
      success: '<svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>',
      error: '<svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>',
      info: '<svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>'
    };

    toast.innerHTML = `
      ${icons[type] || icons.info}
      <span class="toast-message">${message}</span>
      <button class="toast-close" aria-label="Dismiss notification">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>
    `;

    container.appendChild(toast);

    toast.querySelector('.toast-close').addEventListener('click', () => {
      toast.style.animation = 'toastOut 0.3s ease-in forwards';
      setTimeout(() => toast.remove(), 300);
    });

    setTimeout(() => {
      if (toast.parentNode) {
        toast.style.animation = 'toastOut 0.3s ease-in forwards';
        setTimeout(() => toast.remove(), 300);
      }
    }, duration);
  };

  const createToastContainer = () => {
    const container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
    return container;
  };

  // ========================================
  // Modal Management
  // ========================================
  const modals = {
    signIn: $('#signInModal'),
    register: $('#registerModal'),
    order: $('#orderModal'),
    cart: $('#cartModal')
  };

  let lastFocusedElement = null;

  const openModal = (modal) => {
    if (!modal) return;
    lastFocusedElement = document.activeElement;
    modal.showModal();
    document.body.style.overflow = 'hidden';
    // Focus first focusable element
    const focusable = modal.querySelector('input, button, [href], select, textarea, [tabindex]:not([tabindex="-1"])');
    if (focusable) focusable.focus();
  };

  const closeModal = (modal) => {
    if (!modal) return;
    modal.close();
    document.body.style.overflow = '';
    if (lastFocusedElement) {
      lastFocusedElement.focus();
      lastFocusedElement = null;
    }
  };

  const closeAllModals = () => {
    Object.values(modals).forEach(closeModal);
  };

  // Close modal on backdrop click
  Object.values(modals).forEach(modal => {
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal || e.target.classList.contains('modal-backdrop')) {
          closeModal(modal);
        }
      });
    }
  });

  // Close modal on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllModals();
    }
    // Search shortcut: "/" key focuses search input
    if (e.key === '/' && e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
      e.preventDefault();
      const searchInput = $('#searchInput');
      if (searchInput) searchInput.focus();
    }
  });

  // ========================================
  // Sign In Button (Home Page)
  // ========================================
  const signInBtn = $('#signInBtn');
  const openSignInModal = () => openModal(modals.signIn);
  if (signInBtn) {
    signInBtn.onclick = openSignInModal;
  }

  // ========================================
  // Modal Close Buttons
  // ========================================
  $$('.modal-close').forEach(btn => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('.modal');
      closeModal(modal);
    });
  });

  // ========================================
  // Switch Between Sign In & Register
  // ========================================
  $('#switchToRegister')?.addEventListener('click', (e) => {
    e.preventDefault();
    closeModal(modals.signIn);
    openModal(modals.register);
  });

  $('#switchToSignIn')?.addEventListener('click', (e) => {
    e.preventDefault();
    closeModal(modals.register);
    openModal(modals.signIn);
  });

  // ========================================
  // Password Toggle
  // ========================================
  $$('.password-toggle').forEach(toggle => {
    toggle.addEventListener('click', () => {
      const wrapper = toggle.closest('.password-wrapper');
      const input = wrapper.querySelector('.form-input');
      const isPassword = input.type === 'password';
      input.type = isPassword ? 'text' : 'password';
      toggle.setAttribute('aria-pressed', isPassword);
      wrapper.querySelector('.icon-eye-open').style.display = isPassword ? 'none' : 'block';
      wrapper.querySelector('.icon-eye-closed').style.display = isPassword ? 'block' : 'none';
    });
  });

  // ========================================
  // Form Validation
  // ========================================
  const validators = {
    email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
    password: (value) => value.length >= 8,
    strongPassword: (value) => /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,}$/.test(value),
    required: (value) => value.trim().length > 0,
    phone: (value) => !value || (/^[\+]?[\d\s\-\(\)]+$/.test(value) && value.replace(/\D/g, '').length >= 10),
    name: (value) => value.trim().length >= 2
  };

  const errorMessages = {
    email: 'Please enter a valid email address',
    password: 'Password must be at least 8 characters',
    strongPassword: 'Password must contain uppercase, lowercase, number & symbol',
    required: 'This field is required',
    phone: 'Please enter a valid phone number',
    phoneDigits: 'أرقام فقط — من غير حروف أو رموز في رقم الموبايل',
    name: 'Name must be at least 2 characters',
    confirmPassword: 'Passwords do not match',
    city: 'Please select a city',
    payment: 'Please select a payment method',
    address: 'Please enter your full address'
  };

  const validateField = (input) => {
    const name = input.name;
    const value = input.value;
    let isValid = true;
    let errorMessage = '';

    // Clear previous error state
    input.classList.remove('error');
    const errorEl = document.getElementById(`${name}Error`);
    if (errorEl) errorEl.textContent = '';

    // Required check
    if (input.hasAttribute('required') && !validators.required(value)) {
      isValid = false;
      errorMessage = errorMessages.required;
    }
    // Type-specific validation
    else if (name === 'email' && value && !validators.email(value)) {
      isValid = false;
      errorMessage = errorMessages.email;
    }
    else if (name === 'password' && value) {
      if (input.id === 'registerPassword' || input.id === 'confirmPassword') {
        if (!validators.strongPassword(value)) {
          isValid = false;
          errorMessage = errorMessages.strongPassword;
        }
      } else if (!validators.password(value)) {
        isValid = false;
        errorMessage = errorMessages.password;
      }
    }
    else if (name === 'confirmPassword' && value) {
      const passwordInput = document.getElementById('registerPassword');
      if (passwordInput && value !== passwordInput.value) {
        isValid = false;
        errorMessage = errorMessages.confirmPassword;
      }
    }
    else if (name === 'phone' && value && /[^\d\s\-\+\(\)]/.test(value)) {
      isValid = false;
      errorMessage = errorMessages.phoneDigits;
    }
    else if (name === 'phone' && value && !validators.phone(value)) {
      isValid = false;
      errorMessage = errorMessages.phone;
    }
    else if ((name === 'firstName' || name === 'lastName' || name === 'fullName') && value && !validators.name(value)) {
      isValid = false;
      errorMessage = errorMessages.name;
    }
    else if (name === 'city' && !value) {
      isValid = false;
      errorMessage = errorMessages.city;
    }
    else if (name === 'payment' && !value) {
      isValid = false;
      errorMessage = errorMessages.payment;
    }
    else if (name === 'address' && !validators.required(value)) {
      isValid = false;
      errorMessage = errorMessages.address;
    }

    if (!isValid) {
      input.classList.add('error');
      if (errorEl) errorEl.textContent = errorMessage;
    }

    return isValid;
  };

  const validateForm = (form) => {
    const inputs = form.querySelectorAll('.form-input[required], .form-select[required], .form-textarea[required]');
    let isValid = true;

    inputs.forEach(input => {
      if (!validateField(input)) {
        isValid = false;
      }
    });

    // Check checkboxes
    const checkboxes = form.querySelectorAll('.form-checkbox[required]');
    checkboxes.forEach(checkbox => {
      if (!checkbox.checked) {
        isValid = false;
        checkbox.classList.add('error');
      } else {
        checkbox.classList.remove('error');
      }
    });

    return isValid;
  };

  // Real-time validation on blur
  $$('.form-input, .form-select, .form-textarea').forEach(input => {
    input.addEventListener('blur', () => validateField(input));
    input.addEventListener('input', () => {
      if (input.classList.contains('error')) {
        validateField(input);
      }
    });
  });

  // ========================================
  // Cart Icon Click (Home Page)
  // ========================================
  const cartIcon = $('#cartIcon');
  if (cartIcon) {
    cartIcon.addEventListener('click', () => {
      if (window.DarkPerfumesData.getCartCount() > 0) {
        renderCartModal();
        openModal(modals.cart);
      } else {
        showToast('Your cart is empty', 'info');
      }
    });
  }

  // ========================================
  // Form Submission - Sign In (Home Page)
  // ========================================
  const handleSignIn = async (e) => {
    e.preventDefault();
    const form = e.target;

    if (!validateForm(form)) {
      showToast('Please fix the errors above', 'error');
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Signing in...';

    const formData = new FormData(form);
    const email = formData.get('email');
    const password = formData.get('password');

    const result = await window.DarkPerfumesData.authenticateClient(email, password);

    if (result.success) {
      window.DarkPerfumesData.setCurrentClient(result.client);
      if (window.AuthState) window.AuthState.setUser(result.client);
      showToast(`Welcome back, ${result.client.firstName}!`, 'success');
      closeModal(modals.signIn);
      form.reset();
      updateAuthUI();
      updateCartCount();
    } else {
      showToast(result.error, 'error');
    }

    submitBtn.disabled = false;
    submitBtn.textContent = originalText;
  };

  // ========================================
  // Form Submission - Register (Home Page)
  // ========================================
  const handleRegister = async (e) => {
    e.preventDefault();
    const form = e.target;

    if (!validateForm(form)) {
      showToast('Please fix the errors above', 'error');
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Creating account...';

    const formData = new FormData(form);
    const clientData = {
      firstName: (formData.get('firstName') || '').trim(),
      lastName: (formData.get('lastName') || '').trim(),
      email: (formData.get('email') || '').trim(),
      phone: (formData.get('phone') || '').trim(),
      address: (formData.get('address') || '').trim(),
      password: formData.get('password'),
      newsletter: formData.get('newsletter') === 'on'
    };

    const fullName = [clientData.firstName, clientData.lastName].filter(Boolean).join(' ');

    // السيرفر هو اللي بيقرر لو الرقم مسجل قبل كده (حتى من جهاز تاني)
    let leadResponse = null;
    if (window.AuthState && window.AuthState.sendLead) {
      leadResponse = await window.AuthState.sendLead({
        name: fullName,
        email: clientData.email,
        phone: clientData.phone,
        address: clientData.address,
        source: 'products-signup'
      });
    }

    if (leadResponse && leadResponse.duplicate) {
      // عنده حساب بالفعل: ندخله على القديم ببيانات الشيت
      const existing = {
        name: leadResponse.name || fullName,
        email: leadResponse.email || clientData.email,
        phone: leadResponse.phone || clientData.phone,
        address: leadResponse.address || clientData.address
      };
      window.DarkPerfumesData.setCurrentClient(existing);
      if (window.AuthState) window.AuthState.setUser(existing);
      showToast('عندك حساب بالفعل بنفس الرقم — سجلنا دخولك عليه', 'info');
      closeModal(modals.register);
      form.reset();
      updateAuthUI();
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
      return;
    }

    const result = await window.DarkPerfumesData.registerClient(clientData);

    if (result.success) {
      window.DarkPerfumesData.setCurrentClient(result.client);
      if (window.AuthState) window.AuthState.setUser(result.client);
      showToast(`Account created successfully! Welcome, ${result.client.firstName}!`, 'success');
      closeModal(modals.register);
      form.reset();
      updateAuthUI();
    } else if (result.duplicate && result.client) {
      // نفس رقم الموبايل مسجل قبل كده: ندخله على حسابه القديم من غير صف جديد
      const safe = { ...result.client };
      delete safe.password;
      window.DarkPerfumesData.setCurrentClient(safe);
      if (window.AuthState) window.AuthState.setUser(safe);
      showToast('عندك حساب بالفعل بنفس الرقم — سجلنا دخولك عليه', 'info');
      closeModal(modals.register);
      form.reset();
      updateAuthUI();
    } else {
      showToast(result.error, 'error');
    }

    submitBtn.disabled = false;
    submitBtn.textContent = originalText;
  };

  // ========================================
  // Form Submission - Order (Home Page)
  // ========================================
  let currentOrderProduct = null;

  const handleOrder = async (e) => {
    e.preventDefault();
    const form = e.target;

    if (!validateForm(form)) {
      showToast('Please fix the errors above', 'error');
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;

    const formData = new FormData(form);

    let orderData;
    if (currentOrderProduct) {
      // Single product order
      const quantity = parseInt(formData.get('quantity')) || 1;
      const unitPrice = currentOrderProduct.price;
      const total = unitPrice * quantity;

      orderData = {
        clientId: window.DarkPerfumesData.getCurrentClient()?.id || null,
        items: [{
          productId: currentOrderProduct.id,
          name: currentOrderProduct.name,
          price: unitPrice,
          size: currentOrderProduct.selectedSize || '100ml',
          quantity,
          image: currentOrderProduct.image
        }],
        total,
        status: 'pending',
        shippingInfo: {
          fullName: formData.get('fullName'),
          phone: formData.get('phone'),
          address: formData.get('address'),
          city: formData.get('city'),
          notes: formData.get('notes') || ''
        },
        paymentMethod: formData.get('payment')
      };
    } else {
      // Cart checkout
      const cart = window.DarkPerfumesData.getCart();
      const cartCount = window.DarkPerfumesData.getCartCount();
      const cartTotal = window.DarkPerfumesData.getCartTotal();

      if (cartCount === 0) {
        showToast('Your cart is empty', 'info');
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
        return;
      }

      orderData = {
        clientId: window.DarkPerfumesData.getCurrentClient()?.id || null,
        items: cart.items.map(item => ({
          productId: item.productId,
          name: item.name,
          price: item.price,
          size: item.size,
          quantity: item.quantity,
          image: item.image
        })),
        total: cartTotal,
        status: 'pending',
        shippingInfo: {
          fullName: formData.get('fullName'),
          phone: formData.get('phone'),
          address: formData.get('address'),
          city: formData.get('city'),
          notes: formData.get('notes') || ''
        },
        paymentMethod: formData.get('payment')
      };

      // Clear cart after saving order
      window.DarkPerfumesData.clearCart();
    }

    // Save order
    const savedOrder = window.DarkPerfumesData.saveOrder(orderData);

    // Send to WhatsApp
    window.DarkPerfumesData.sendOrderToWhatsApp(savedOrder);

    showToast(`Order confirmed! Order ID: ${savedOrder.id}`, 'success');
    closeModal(modals.order);
    form.reset();
    currentOrderProduct = null;
    updateCartCount();

    submitBtn.classList.remove('loading');
    submitBtn.disabled = false;
  };

  const renderCartModal = () => {
    const cart = window.DarkPerfumesData.getCart();
    const cartItems = cart.items;
    const cartCount = window.DarkPerfumesData.getCartCount();
    const cartTotal = window.DarkPerfumesData.getCartTotal();

    const cartEmpty = $('#cartEmpty');
    const cartContent = $('#cartContent');
    const cartItemsList = $('#cartItemsList');
    const cartSubtotal = $('#cartSubtotal');
    const cartShipping = $('#cartShipping');
    const cartTotalValue = $('#cartTotal');
    const cartCheckoutBtn = $('#cartCheckoutBtn');

    // Reset UI
    cartEmpty.style.display = 'none';
    cartContent.style.display = 'none';
    cartItemsList.innerHTML = '';

    if (cartCount === 0) {
      cartEmpty.style.display = 'block';
      cartContent.style.display = 'none';
    } else {
      cartEmpty.style.display = 'none';
      cartContent.style.display = 'block';

      // Render cart items
      cartItems.forEach(item => {
        const itemRow = document.createElement('div');
        itemRow.className = 'cart-item-row';
        itemRow.dataset.productId = item.productId;
        itemRow.dataset.size = item.size;

        itemRow.innerHTML = `
          <img class="cart-item-image" src="${item.image}" alt="${item.name} perfume" loading="lazy">
          <div class="cart-item-details">
            <div class="cart-item-name">${item.name}</div>
            <div class="cart-item-size">Size: ${item.size}</div>
          </div>
          <div class="cart-item-qty">
            <button class="qty-btn-minus" aria-label="Decrease quantity">−</button>
            <span class="qty-value">${item.quantity}</span>
            <button class="qty-btn-plus" aria-label="Increase quantity">+</button>
          </div>
          <div class="cart-item-total">${formatPrice(item.price * item.quantity)}</div>
          <button class="cart-item-remove-btn" aria-label="Remove item" data-product-id="${item.productId}" data-size="${item.size}">×</button>
        `;
        cartItemsList.appendChild(itemRow);

        // Quantity controls
        itemRow.querySelector('.qty-btn-minus').addEventListener('click', () => {
            if (item.quantity > 1) {
                window.DarkPerfumesData.updateCartQuantity(item.productId, item.size, item.quantity - 1);
                renderCartModal();
                updateCartCount();
            }
        });

        itemRow.querySelector('.qty-btn-plus').addEventListener('click', () => {
            if (item.quantity < 99) {
                window.DarkPerfumesData.updateCartQuantity(item.productId, item.size, item.quantity + 1);
                renderCartModal();
                updateCartCount();
            }
        });

        // Remove handler
        itemRow.querySelector('.cart-item-remove-btn').addEventListener('click', (e) => {
          window.DarkPerfumesData.removeFromCart(e.target.dataset.productId, e.target.dataset.size);
          renderCartModal();
          updateCartCount();
        });
      });

      // Update cart totals
      cartSubtotal.textContent = formatPrice(cartTotal);
      cartTotalValue.textContent = formatPrice(cartTotal);
      cartShipping.textContent = 'Free';
    }

    // Add event listener to checkout button
    if (cartCheckoutBtn) {
      cartCheckoutBtn.onclick = () => {
        const cart = window.DarkPerfumesData.getCart();
        const cartCount = window.DarkPerfumesData.getCartCount();

        if (cartCount === 0) {
          showToast('Your cart is empty', 'info');
          return;
        }

        // Close cart modal and open the order form pre-filled with cart data
        closeModal(modals.cart);
        openCartOrderModal(cart);
      };
    }

    // Order the whole cart straight on WhatsApp
    const cartWhatsAppBtn = $('#cartWhatsAppBtn');
    if (cartWhatsAppBtn) {
      cartWhatsAppBtn.onclick = () => orderCartOnWhatsApp();
    }
  };

  // ========================================
  // Form Submission - Order (Products Page)
  // ========================================
  const handleProductsPageOrder = async (e, productCard) => {
    e.preventDefault();
    const form = e.target;

    if (!validateForm(form)) {
      showToast('Please fix the errors above', 'error');
      return;
    }

    if (!currentOrderProduct) {
      showToast('No product selected', 'error');
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;

    const formData = new FormData(form);
    const quantity = parseInt(formData.get('quantity')) || 1;
    const unitPrice = currentOrderProduct.price;
    const total = unitPrice * quantity;

    const orderData = {
      clientId: window.DarkPerfumesData.getCurrentClient()?.id || null,
      items: [{
        productId: currentOrderProduct.id,
        name: currentOrderProduct.name,
        price: unitPrice,
        size: currentOrderProduct.selectedSize || '100ml',
        quantity,
        image: currentOrderProduct.image
      }],
      total,
      status: 'pending',
      shippingInfo: {
        fullName: formData.get('fullName'),
        phone: formData.get('phone'),
        address: formData.get('address'),
        city: formData.get('city'),
        notes: formData.get('notes') || ''
      },
      paymentMethod: formData.get('payment')
    };

    // Save order
    const savedOrder = window.DarkPerfumesData.saveOrder(orderData);

    // Send to WhatsApp
    window.DarkPerfumesData.sendOrderToWhatsApp(savedOrder);

    showToast(`Order confirmed! Order ID: ${savedOrder.id}`, 'success');
    closeModal(modals.order);
    form.reset();
    currentOrderProduct = null;
    updateCartCount();

    submitBtn.classList.remove('loading');
    submitBtn.disabled = false;
  };

  const openCartOrderModal = (cart) => {
    const orderForm = $('#orderForm');
    if (!orderForm) return;

    // Fill product summary
    const summary = $('#orderProductSummary');
    if (summary) {
      summary.innerHTML = `
        <img class="order-product-image" src="${cart.items[0].image}" alt="${cart.items[0].name}" loading="lazy">
        <div class="order-product-info">
          <div class="order-product-name">${cart.items[0].name}</div>
          <div class="order-product-size">Size: ${cart.items[0].size}</div>
        </div>
        <div class="order-product-price">${formatPrice(cart.items[0].price)}</div>
        <div class="order-product-qty">
          <button type="button" class="qty-btn" id="qtyMinus" aria-label="Decrease quantity">−</button>
          <span class="qty-value" id="qtyValue">${cart.items[0].quantity}</span>
          <button type="button" class="qty-btn" id="qtyPlus" aria-label="Increase quantity">+</button>
        </div>
      `;

      // Quantity controls
      const qtyValue = $('#qtyValue');
      const qtyMinus = $('#qtyMinus');
      const qtyPlus = $('#qtyPlus');

      const updateTotal = () => {
        const qty = parseInt(qtyValue.textContent) || 1;
        const price = cart.items[0].price;
        const total = price * qty;
        if ($('#orderTotalAmount')) $('#orderTotalAmount').textContent = formatPrice(total);
      };

      qtyMinus.addEventListener('click', () => {
        const current = parseInt(qtyValue.textContent) || 1;
        if (current > 1) {
          qtyValue.textContent = current - 1;
          updateTotal();
        }
      });

      qtyPlus.addEventListener('click', () => {
        const current = parseInt(qtyValue.textContent) || 1;
        if (current < 99) {
          qtyValue.textContent = current + 1;
          updateTotal();
        }
      });

      updateTotal();
    }

    // Pre-fill user info if logged in
    const client = window.DarkPerfumesData.getCurrentClient();
    if (client) {
      $('#orderFullName').value = `${client.firstName} ${client.lastName}`;
      $('#orderPhone').value = client.phone || '';
    }

    openModal(modals.order);
  };

  // ========================================
  // Auth UI Update
  // ========================================
  const updateAuthUI = () => {
    const shared = window.AuthState ? window.AuthState.getUser() : null;
    const client = shared || window.DarkPerfumesData.getCurrentClient();
    const signInBtn = $('#signInBtn');
    if (!signInBtn) return;

    if (client && (client.name || client.firstName)) {
      const label = client.name || client.firstName;
      signInBtn.textContent = label;
      signInBtn.classList.add('btn-outline');
      signInBtn.classList.remove('btn-primary');
      signInBtn.setAttribute('aria-label', `Logged in as ${label}`);
      signInBtn.onclick = handleLogout;
    } else {
      signInBtn.textContent = (window.i18n && window.i18n[window.DarkPerfumesData.getLanguage()].signIn) || 'Sign In';
      signInBtn.classList.add('btn-primary');
      signInBtn.classList.remove('btn-outline');
      signInBtn.setAttribute('aria-label', 'Sign in to your account');
      signInBtn.onclick = openSignInModal;
    }
  };

  const handleLogout = () => {
    window.DarkPerfumesData.logoutClient();
    if (window.AuthState) window.AuthState.logout();
    const signInBtn = $('#signInBtn');
    if (signInBtn) {
      signInBtn.textContent = (window.i18n && window.i18n[window.DarkPerfumesData.getLanguage()].signIn) || 'Sign In';
      signInBtn.classList.add('btn-primary');
      signInBtn.classList.remove('btn-outline');
      signInBtn.setAttribute('aria-label', 'Sign in to your account');
      signInBtn.onclick = openSignInModal;
    }
    showToast('You have been logged out', 'info');
  };

  // ========================================
  // Social Auth Buttons (Mock)
  // ========================================
  $$('.btn-social').forEach(btn => {
    btn.addEventListener('click', async () => {
      const provider = btn.textContent.trim();
      const submitBtn = btn.closest('.modal').querySelector('button[type="submit"]');

      showToast(`${provider} redirecting...`, 'info');

      // Mock delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      const mockClient = {
        id: `social-${provider.toLowerCase()}-123`,
        firstName: provider,
        lastName: 'User',
        email: `${provider.toLowerCase()}@example.com`,
        createdAt: new Date().toISOString()
      };

      window.DarkPerfumesData.setCurrentClient(mockClient);
      if (window.AuthState) window.AuthState.setUser(mockClient);
      showToast(`Logged in successfully with ${provider}!`, 'success');
      closeAllModals();
      updateAuthUI();
      updateCartCount();
    });
  });

  // ========================================
  // Product Rendering
  // ========================================
  const renderProducts = (products, container, page = 'home') => {
    if (!container) return;

    container.innerHTML = products.map(product => `
      <article class="product-card" data-product-id="${product.id}">
        <a href="products/${product.id}.html" class="product-image-link" aria-label="View ${product.name} details">
          ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
          <img class="product-image" src="${product.image}" alt="${product.name} perfume bottle" loading="lazy">
        </a>
        <div class="product-info">
          <div class="product-details">
            <h3 class="product-name"><a href="products/${product.id}.html" class="product-name-link">${product.name}</a></h3>
            <span class="product-price">${formatPrice(product.price)}</span>
          </div>
          <button type="button" class="product-buy-link" aria-label="Buy ${product.name}" data-product-id="${product.id}">
            <img src="images/online-shopping.png" alt="Buy online" class="buy-icon">
          </button>
          <button type="button" class="btn product-whatsapp-btn" data-product-id="${product.id}" aria-label="Order ${product.name} on WhatsApp">
            ${WA_ICON}<span>${isArabicUI() ? 'اطلب على واتساب' : 'Order on WhatsApp'}</span>
          </button>
        </div>
      </article>
    `).join('');

    // Add click handlers to buy buttons
    container.querySelectorAll('.product-buy-link').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const productId = btn.dataset.productId;
        openOrderModal(productId);
      });
    });

    // WhatsApp order button per product
    container.querySelectorAll('.product-whatsapp-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const product = window.DarkPerfumesData.getProductById(btn.dataset.productId);
        if (product) orderOneOnWhatsApp(product, 1);
      });
    });

    // Add 'Add to Cart' buttons to each product card
    container.querySelectorAll('.product-card').forEach(card => {
      const buyButton = card.querySelector('.product-buy-link');
      if (buyButton && !card.querySelector('.product-add-to-cart-btn')) {
        const addToCartButton = document.createElement('button');
        addToCartButton.type = 'button';
        addToCartButton.className = 'btn btn-outline product-add-to-cart-btn';
        addToCartButton.textContent = 'Add to Cart';
        addToCartButton.style.marginTop = 'var(--space-sm)';
        addToCartButton.style.width = '100%';

        card.appendChild(addToCartButton);

        addToCartButton.addEventListener('click', (e) => {
          e.preventDefault();
          const productId = card.dataset.productId;
          const product = window.DarkPerfumesData.getProductById(productId);
          if (product) {
            window.DarkPerfumesData.addToCart(productId, '100ml', 1);
            showToast(`${product.name} added to cart!`, 'success');
          }
        });
      }
    });

    // If on products page, also add view details handler
    if (page === 'products') {
      container.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('click', (e) => {
          if (!e.target.closest('.product-buy-link') && !e.target.closest('.product-add-to-cart-btn') && !e.target.closest('.product-whatsapp-btn') && !e.target.closest('a')) {
            window.location.href = 'products/' + card.dataset.productId + '.html';
          }
        });
      });
    }
  };

  // ========================================
  // Home Page: Render Featured Products
  // ========================================
  const renderFeaturedProducts = () => {
    const products = window.DarkPerfumesData.getProducts();
    // Show only 3 perfumes on home page: Blue De Chanel, Baccarat Rouge 540, Stronger With You
    const featuredIds = ['blue-de-chanel', 'baccarat-rouge-540', 'stronger-with-you'];
    const featured = products.filter(p => featuredIds.includes(p.id));
    renderProducts(featured, $('#featuredProductsGrid'), 'home');
  };

  // ========================================
  // Search Functionality (Consolidated)
  // ========================================
  const initSearch = () => {
    const searchInput = $('#searchInput') || $('#productsSearchInput');
    const searchResults = $('#searchResults') || $('#productsSearchResults');
    const searchForm = $('#searchForm') || $('#productsSearchForm');
    const searchClearBtn = $('#searchClearBtn') || $('#productsSearchClearBtn');

    if (!searchInput) return;

    let searchTimeout = null;
    let highlightedIndex = -1;

    const renderSearchResults = (products, query) => {
      if (!searchResults) return;

      if (!query.trim()) {
        searchResults.classList.remove('active');
        searchResults.innerHTML = '';
        highlightedIndex = -1;
        return;
      }

      if (products.length === 0) {
        searchResults.innerHTML = `
          <div class="search-result-no-results">
            <p>No perfumes found for "${query}"</p>
          </div>
        `;
        searchResults.classList.add('active');
        return;
      }

      searchResults.innerHTML = products.slice(0, 8).map((product, index) => `
        <div class="search-result-item" data-product-id="${product.id}" role="option" tabindex="-1">
          <img class="search-result-image" src="${product.image}" alt="${product.name}" loading="lazy">
          <div class="search-result-info">
            <div class="search-result-name">${product.name}</div>
            <div class="search-result-price">${formatPrice(product.price)}</div>
            <span class="search-result-category">${product.category}</span>
          </div>
        </div>
      `).join('');

      searchResults.classList.add('active');
      highlightedIndex = -1;

      // Add click handlers
      searchResults.querySelectorAll('.search-result-item').forEach(item => {
        item.addEventListener('click', () => {
          const productId = item.dataset.productId;
          searchInput.value = '';
          searchResults.classList.remove('active');
          if (searchClearBtn) searchClearBtn.style.display = 'none';
          openOrderModal(productId);
        });
      });
    };

    searchInput.addEventListener('input', (e) => {
      if (searchClearBtn) searchClearBtn.style.display = e.target.value.trim() ? 'flex' : 'none';
      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(() => {
        const query = e.target.value;
        const results = window.DarkPerfumesData.searchProducts(query);
        renderSearchResults(results, query);
      }, 150);
    });

    if (searchClearBtn) {
      searchClearBtn.addEventListener('click', () => {
        searchInput.value = '';
        searchInput.focus();
        searchResults.classList.remove('active');
        searchClearBtn.style.display = 'none';
      });
    }

    if (searchForm) {
      searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const query = searchInput.value.trim();
        if (query) {
          const results = window.DarkPerfumesData.searchProducts(query);
          if (results.length === 1) {
            openOrderModal(results[0].id);
          } else if (results.length > 1) {
            showToast(`Found ${results.length} perfumes.`, 'info');
          } else {
            showToast(`No perfumes found for "${query}"`, 'error');
          }
        }
      });
    }
  };

  // Replace old search logic in init with initSearch()
  document.addEventListener('DOMContentLoaded', () => {
    // ...
    initSearch();
    // ...
  });

  // ========================================
  // Products Page Rendering
  // ========================================
// ========================================
  // Filter Controls (Home Page & Products Page)
  // ========================================
  const renderProductsPage = () => {
    const products = window.DarkPerfumesData.getProducts();

    // Get filter values
    const filterCategory = $('#filterCategory')?.value || 'all';
    const filterPrice = $('#filterPrice')?.value || 'all';
    const filterSize = $('#filterSize')?.value || 'all';

    let filtered = products.filter(product => {
      const categoryMatch = filterCategory === 'all' || product.category === filterCategory;
      const priceMatch = filterPrice === 'all' ||
        (filterPrice === 'under1000' && product.price < 1000) ||
        (filterPrice === '1000to2000' && product.price >= 1000 && product.price < 2000) ||
        (filterPrice === '2000to3000' && product.price >= 2000 && product.price < 3000) ||
        (filterPrice === 'over3000' && product.price >= 3000);
      const sizeMatch = filterSize === 'all' || product.sizes.includes(filterSize);
      return categoryMatch && priceMatch && sizeMatch;
    });

    // Home page: render featured (3 specific products matching filters)
    const featuredContainer = $('#featuredProductsGrid');
    if (featuredContainer) {
      const featuredIds = ['blue-de-chanel', 'baccarat-rouge-540', 'stronger-with-you'];
      const featured = filtered.filter(p => featuredIds.includes(p.id));
      renderProducts(featured, featuredContainer, 'home');
    }

    // Products page: render with pagination
    const productsContainer = $('#productsGrid');
    if (!productsContainer) return;

    renderProducts(filtered, productsContainer, 'products');

    const productsPerPage = 6;
    const totalPages = Math.ceil(filtered.length / productsPerPage) || 1;
    const pageCountSpan = $('#pageIndicator');
    if (pageCountSpan) {
      pageCountSpan.textContent = '1';
    }

    let currentPage = 1;

    const prevPageBtn = $('.prev-page');
    const nextPageBtn = $('.next-page');

    if (prevPageBtn && nextPageBtn) {
      prevPageBtn.onclick = () => {
        if (currentPage > 1) {
          currentPage--;
          renderProductsPagePartial(filtered, currentPage, productsPerPage);
        }
      };

      nextPageBtn.onclick = () => {
        if (currentPage < totalPages) {
          currentPage++;
          renderProductsPagePartial(filtered, currentPage, productsPerPage);
        }
      };
    }

    renderProductsPagePartial(filtered, 1, productsPerPage);
  };

// Home-page current page tracking (used by products page pagination too)
  const renderProductsPagePartial = (products, page, perPage) => {
    const container = $('#productsGrid');
    if (!container) return;

    const start = (page - 1) * perPage;
    const end = start + perPage;
    const pageProducts = products.slice(start, end);

    renderProducts(pageProducts, container, 'products');

    const totalPages = Math.ceil(products.length / perPage) || 1;
    const pageCountSpan = $('#pageIndicator');
    if (pageCountSpan) pageCountSpan.textContent = page;

    const prevPageBtn = $('.prev-page');
    const nextPageBtn = $('.next-page');

    if (prevPageBtn) prevPageBtn.disabled = page <= 1;
    if (nextPageBtn) nextPageBtn.disabled = page >= totalPages;
  };

  // ========================================
  // Filter Controls (Home Page & Products Page)
  // ========================================
  if ($('#filterCategory')) {
    $('#filterCategory').addEventListener('change', renderProductsPage);
    $('#filterPrice').addEventListener('change', renderProductsPage);
    $('#filterSize').addEventListener('change', renderProductsPage);
  }

  // ========================================
  // Reset Filters
  // ========================================
  const resetFilters = () => {
    const filterCategory = $('#filterCategory');
    const filterPrice = $('#filterPrice');
    const filterSize = $('#filterSize');

    if (filterCategory) filterCategory.value = 'all';
    if (filterPrice) filterPrice.value = 'all';
    if (filterSize) filterSize.value = 'all';

    renderProductsPage();
  };

  const resetFiltersBtn = $('#resetFiltersBtn');
  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener('click', resetFilters);
  }

  // ========================================
  // Order Modal
  // ========================================
  const openOrderModal = (productId) => {
    const product = window.DarkPerfumesData.getProductById(productId);
    if (!product) {
      showToast('Product not found', 'error');
      return;
    }

    currentOrderProduct = {
      ...product,
      selectedSize: '100ml'
    };

    // Fill product summary
    const summary = $('#orderProductSummary');
    if (summary) {
      summary.innerHTML = `
        <img class="order-product-image" src="${product.image}" alt="${product.name}" loading="lazy">
        <div class="order-product-info">
          <div class="order-product-name">${product.name}</div>
          <div class="order-product-size">Size: ${product.sizes[0] || '100ml'}</div>
        </div>
        <div class="order-product-price">${formatPrice(product.price)}</div>
        <div class="order-product-qty">
          <button type="button" class="qty-btn" id="qtyMinus" aria-label="Decrease quantity">−</button>
          <span class="qty-value" id="qtyValue">1</span>
          <button type="button" class="qty-btn" id="qtyPlus" aria-label="Increase quantity">+</button>
        </div>
      `;

      // Quantity controls
      const qtyValue = $('#qtyValue');
      const qtyMinus = $('#qtyMinus');
      const qtyPlus = $('#qtyPlus');

      const updateTotal = () => {
        const qty = parseInt(qtyValue.textContent) || 1;
        const price = product.price;
        const total = price * qty;
        if ($('#orderTotalAmount')) $('#orderTotalAmount').textContent = formatPrice(total);
      };

      qtyMinus.addEventListener('click', () => {
        const current = parseInt(qtyValue.textContent) || 1;
        if (current > 1) {
          qtyValue.textContent = current - 1;
          updateTotal();
        }
      });

      qtyPlus.addEventListener('click', () => {
        const current = parseInt(qtyValue.textContent) || 1;
        if (current < 99) {
          qtyValue.textContent = current + 1;
          updateTotal();
        }
      });

      updateTotal();
    }

    // Pre-fill user info if logged in
    const client = window.DarkPerfumesData.getCurrentClient();
    if (client) {
      $('#orderFullName').value = `${client.firstName} ${client.lastName}`;
      $('#orderPhone').value = client.phone || '';
    }

    openModal(modals.order);
  };

  // ========================================
  // Cart Management
  // ========================================
  const updateCartCount = () => {
    const count = window.DarkPerfumesData.getCartCount();
    const cartCount = $('#cartCount');
    if (cartCount) {
      cartCount.textContent = count;
      cartCount.classList.toggle('has-items', count > 0);
    }
  };

  // ========================================
  // Products Page Order Form
  // ========================================
  // The products page order form will be handled differently - each product card
  // has its own buy link that opens the order modal

  // ========================================
  // Smooth Scroll for Anchor Links
  // ========================================
  $$('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId === '#signin' || targetId === '#register' || targetId === '#forgot-password' || targetId === '#terms' || targetId === '#privacy') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ========================================
  // Header Scroll Effect
  // ========================================
  let lastScroll = 0;
  const header = $('.header');

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
      header.style.boxShadow = '0 4px 24px rgba(0, 0, 0, 0.15)';
      header.style.backgroundColor = 'rgba(31, 15, 5, 0.95)';
      header.style.backdropFilter = 'blur(10px)';
    } else {
      header.style.boxShadow = 'none';
      header.style.backgroundColor = 'var(--color-bg-dark)';
      header.style.backdropFilter = 'none';
    }

    lastScroll = currentScroll;
  }, { passive: true });

  // ========================================
  // Intersection Observer for Animations
  // ========================================
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const animateOnScroll = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  // Observe product cards
  $$('.product-card').forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
    animateOnScroll.observe(card);
  });

  // ========================================
  // Language Switcher Logic
  // ========================================
  const initLanguageSwitcher = () => {
    const langBtn = $('#langToggleBtn');
    if (!langBtn) return;

    let currentLang = window.DarkPerfumesData.getLanguage();

    const applyLanguage = (lang) => {
      window.DarkPerfumesData.setLanguage(lang);
      document.documentElement.lang = lang === 'ar' ? 'ar' : 'en';
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      langBtn.textContent = lang === 'ar' ? 'EN' : 'عربي';

      // Update all elements with data-i18n
      $$('[data-i18n]').forEach(el => {
        // keep the signed-in customer's name on the header button
        if (el.id === 'signInBtn' && window.AuthState && window.AuthState.getUser()) return;
        const key = el.getAttribute('data-i18n');
        if (window.i18n[lang][key]) {
          el.textContent = window.i18n[lang][key];
        }
      });

      // Update placeholders
      $$('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (window.i18n[lang][key]) {
          el.placeholder = window.i18n[lang][key];
        }
      });

      updateAuthUI();
    };

    applyLanguage(currentLang);

    langBtn.addEventListener('click', () => {
      currentLang = currentLang === 'en' ? 'ar' : 'en';
      applyLanguage(currentLang);
    });
  };

  // Observe sections
  $$('.section-header').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    animateOnScroll.observe(section);
  });

  // ========================================
  // Initialize
  // ========================================
  document.addEventListener('DOMContentLoaded', () => {
    // Add toast container
    createToastContainer();

    // Initialize language
    initLanguageSwitcher();

    // Update cart count
    updateCartCount();

    // Check if user is logged in
    updateAuthUI();

    // Home page: render featured products
    if ($('#featuredProductsGrid')) renderFeaturedProducts();
    // Home page: render products with filters
    if ($('#featuredProductsGrid')) renderProductsPage();

    // Products page
    if ($('#productsGrid') && !$('#featuredProductsGrid')) {
      renderProductsPage();
    }

    // Initialize search
    initSearch();

    // Attach auth listeners
    $('#signInForm')?.addEventListener('submit', handleSignIn);
    $('#registerForm')?.addEventListener('submit', handleRegister);
    $('#orderForm')?.addEventListener('submit', handleOrder);

    console.log('Dark Perfumes initialized');
  });

  // ========================================
  // Export for testing (optional)
  // ========================================
  window.DarkPerfumes = {
    showToast,
    openModal: (name) => openModal(modals[name]),
    closeModal: (name) => closeModal(modals[name]),
    validateField,
    validateForm,
    openOrderModal,
    updateCartCount,
    renderProductsPage,
    resetFilters
  };
})();