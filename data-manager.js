/**
 * Dark Perfumes - Data Manager
 * Handles localStorage-based data persistence for clients, orders, and cart
 * Provides encryption for passwords and data validation
 */

(function() {
  'use strict';

  // ========================================
  // Constants & Configuration
  // ========================================
  const STORAGE_KEYS = {
    CLIENTS: 'darkperfumes_clients',
    ORDERS: 'darkperfumes_orders',
    CART: 'darkperfumes_cart',
    CURRENT_CLIENT: 'darkperfumes_current_client',
    GUEST_ID: 'darkperfumes_guest_id'
  };

  const PRODUCT_CATALOG = [
    {
      id: 'blue-de-chanel',
      name: 'Blue De Chanel',
      price: 1200,
      originalPrice: 1500,
      category: 'men',
      description: 'عطر خشبي عطري بلمسات حمضية منعشة، يجمع بين نوتات الجريب فروت، النعناع، والعود.',
      shortDesc: 'Wood aromatic with citrus notes',
      notes: ['Grapefruit', 'Mint', 'Sandalwood', 'Cedar', 'Amber'],
      sizes: ['50ml', '100ml'],
      image: 'images/4.jpg',
      badge: 'BEST SELLER',
      rating: 4.8,
      reviews: 324,
      inStock: true
    },
    {
      id: 'baccarat-rouge-540',
      name: 'Baccarat Rouge 540',
      price: 2800,
      originalPrice: 3200,
      category: 'unisex',
      description: 'عطر زهري خشبي فاخر بنوتات الزعفران، الياسمين، خشب الأرز، والعنبر الرمادي.',
      shortDesc: 'Floral woody luxury fragrance',
      notes: ['Saffron', 'Jasmine', 'Cedarwood', 'Ambergris', 'Fir Resin'],
      sizes: ['70ml'],
      image: 'images/2.jpg',
      badge: 'LUXURY',
      rating: 4.9,
      reviews: 189,
      inStock: true
    },
    {
      id: 'stronger-with-you',
      name: 'Stronger With You',
      price: 1100,
      originalPrice: 1350,
      category: 'men',
      description: 'عطر شرقي حار يجمع بين الفانيليا، الكستناء، القرفة، واللافندر لرائحة دافئة وجذابة.',
      shortDesc: 'Oriental spicy with vanilla & chestnut',
      notes: ['Chestnut', 'Vanilla', 'Cinnamon', 'Lavender', 'Sage'],
      sizes: ['50ml', '100ml'],
      image: 'images/3.jpg',
      badge: 'POPULAR',
      rating: 4.7,
      reviews: 256,
      inStock: true
    },
    {
      id: 'tom-ford-tobacco-vanille',
      name: 'Tom Ford Tobacco Vanille',
      price: 3200,
      originalPrice: 3800,
      category: 'unisex',
      description: 'عطر شرقي غني يجمع بين التبغ، الفانيليا، الكاكاو، والتوابل الدافئة لرائحة فاخرة لا تُنسى.',
      shortDesc: 'Rich oriental tobacco vanilla',
      notes: ['Tobacco Leaf', 'Vanilla', 'Cacao', 'Tonka Bean', 'Dried Fruits', 'Spices'],
      sizes: ['50ml', '100ml'],
      image: 'images/1.png',
      badge: 'PREMIUM',
      rating: 4.9,
      reviews: 142,
      inStock: true
    },
    {
      id: 'creed-aventus',
      name: 'Creed Aventus',
      price: 4500,
      originalPrice: 5200,
      category: 'men',
      description: 'أيقونة العطور الرجالية، يجمع بين الأناناس، البيرغموت، الباتشولي، والبتولا الدخانية.',
      shortDesc: 'Iconic pineapple smoky fragrance',
      notes: ['Pineapple', 'Bergamot', 'Black Currant', 'Apple', 'Patchouli', 'Birch', 'Musk', 'Oakmoss'],
      sizes: ['50ml', '100ml'],
      image: 'images/1.png',
      badge: 'LEGENDARY',
      rating: 4.9,
      reviews: 412,
      inStock: true
    },
    {
      id: 'dior-sauvage',
      name: 'Dior Sauvage',
      price: 1400,
      originalPrice: 1650,
      category: 'men',
      description: 'عطر منعش وقوي بنوتات البرغموت، الفلفل، الجيرانيوم، وال Ambroxan لرائحة تدوم طويلاً.',
      shortDesc: 'Fresh spicy with ambroxan',
      notes: ['Bergamot', 'Pepper', 'Geranium', 'Lavender', 'Ambroxan', 'Cedar', 'Patchouly'],
      sizes: ['60ml', '100ml', '200ml'],
      image: 'images/1.png',
      badge: 'TRENDING',
      rating: 4.8,
      reviews: 567,
      inStock: true
    },
    {
      id: 'ysl-y-edp',
      name: 'YSL Y Eau de Parfum',
      price: 1300,
      originalPrice: 1550,
      category: 'men',
      description: 'عطر خشبي عطري حديث يجمع بين التفاح، الزنجبيل، المريمية، وخشب الأرز.',
      shortDesc: 'Woody aromatic modern scent',
      notes: ['Apple', 'Ginger', 'Bergamot', 'Sage', 'Geranium', 'Cedarwood', 'Tonka Bean', 'Olibanum'],
      sizes: ['60ml', '100ml'],
      image: 'images/1.png',
      badge: 'NEW',
      rating: 4.6,
      reviews: 98,
      inStock: true
    },
    {
      id: 'versace-eros',
      name: 'Versace Eros',
      price: 1000,
      originalPrice: 1200,
      category: 'men',
      description: 'عطر عطري فوار يجمع بين النعناع، التفاح الأخضر، الليمون، والفانيليا لرائحة شبابية وجريئة.',
      shortDesc: 'Aromatic fougere fresh mint',
      notes: ['Mint', 'Green Apple', 'Lemon', 'Tonka Bean', 'Vanilla', 'Vetiver', 'Oakmoss', 'Cedar'],
      sizes: ['50ml', '100ml', '200ml'],
      image: 'images/1.png',
      badge: 'BEST VALUE',
      rating: 4.7,
      reviews: 389,
      inStock: true
    }
  ];

  // ========================================
  // Utility Functions
  // ========================================
  const generateId = (prefix = '') => {
    const timestamp = Date.now().toString(36);
    const random = Math.random().toString(36).substring(2, 8);
    return `${prefix}${prefix ? '-' : ''}${timestamp}${random}`.toUpperCase();
  };

  const generateOrderId = () => {
    const date = new Date();
    const dateStr = date.getFullYear().toString() +
      String(date.getMonth() + 1).padStart(2, '0') +
      String(date.getDate()).padStart(2, '0');
    const random = Math.random().toString(36).substring(2, 5).toUpperCase();
    return `ORD-${dateStr}-${random}`;
  };

  const hashPassword = async (password) => {
    const encoder = new TextEncoder();
    const data = encoder.encode(password + 'DARK_PERFUMES_SALT_2026');
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  };

  const verifyPassword = async (password, hash) => {
    const hashedInput = await hashPassword(password);
    return hashedInput === hash;
  };

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const validatePhone = (phone) => {
    return /^[\+]?[\d\s\-\(\)]{10,}$/.test(phone);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('ar-EG', { style: 'currency', currency: 'EGP', minimumFractionDigits: 0 }).format(price);
  };

  // ========================================
  // Storage Helpers
  // ========================================
  const getStorage = (key, defaultValue = []) => {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : defaultValue;
    } catch (e) {
      console.error(`Error reading ${key}:`, e);
      return defaultValue;
    }
  };

  const setStorage = (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      console.error(`Error writing ${key}:`, e);
      return false;
    }
  };

  // ========================================
  // Product Catalog API
  // ========================================
  const getProducts = () => PRODUCT_CATALOG;

  const getProductById = (id) => PRODUCT_CATALOG.find(p => p.id === id);

  const getProductsByCategory = (category) => {
    if (!category || category === 'all') return PRODUCT_CATALOG;
    return PRODUCT_CATALOG.filter(p => p.category === category);
  };

  const searchProducts = (query) => {
    if (!query || !query.trim()) return PRODUCT_CATALOG;
    const q = query.toLowerCase().trim();
    return PRODUCT_CATALOG.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.shortDesc.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.notes.some(note => note.toLowerCase().includes(q))
    );
  };

  // ========================================
  // Client Management
  // ========================================
  const getClients = () => getStorage(STORAGE_KEYS.CLIENTS, []);

  const getClientById = (id) => getClients().find(c => c.id === id);

  const getClientByEmail = (email) => getClients().find(c => c.email.toLowerCase() === email.toLowerCase());

  const saveClient = async (clientData) => {
    const clients = getClients();
    const existingIndex = clients.findIndex(c => c.id === clientData.id);

    const client = {
      ...clientData,
      password: clientData.password ? await hashPassword(clientData.password) : undefined,
      updatedAt: new Date().toISOString()
    };

    if (existingIndex >= 0) {
      clients[existingIndex] = { ...clients[existingIndex], ...client };
    } else {
      client.id = client.id || generateId('CLI');
      client.createdAt = client.createdAt || new Date().toISOString();
      client.orders = client.orders || [];
      clients.push(client);
    }

    setStorage(STORAGE_KEYS.CLIENTS, clients);
    return client;
  };

  const authenticateClient = async (email, password) => {
    const client = getClientByEmail(email);
    if (!client) return { success: false, error: 'البريد الإلكتروني غير مسجل' };

    const isValid = await verifyPassword(password, client.password);
    if (!isValid) return { success: false, error: 'كلمة المرور غير صحيحة' };

    const { password: _, ...clientSafe } = client;
    return { success: true, client: clientSafe };
  };

  const registerClient = async (clientData) => {
    if (getClientByEmail(clientData.email)) {
      return { success: false, error: 'هذا البريد الإلكتروني مسجل بالفعل' };
    }

    const client = {
      id: generateId('CLI'),
      firstName: clientData.firstName.trim(),
      lastName: clientData.lastName.trim(),
      email: clientData.email.toLowerCase().trim(),
      phone: clientData.phone?.trim() || '',
      password: await hashPassword(clientData.password),
      newsletter: clientData.newsletter || false,
      createdAt: new Date().toISOString(),
      orders: [],
      preferences: {}
    };

    const clients = getClients();
    clients.push(client);
    setStorage(STORAGE_KEYS.CLIENTS, clients);

    const { password: _, ...clientSafe } = client;
    return { success: true, client: clientSafe };
  };

  const updateClient = (clientId, updates) => {
    const clients = getClients();
    const index = clients.findIndex(c => c.id === clientId);
    if (index === -1) return false;

    clients[index] = { ...clients[index], ...updates, updatedAt: new Date().toISOString() };
    setStorage(STORAGE_KEYS.CLIENTS, clients);
    return true;
  };

  const setCurrentClient = (client) => {
    if (client) {
      const { password: _, ...safe } = client;
      setStorage(STORAGE_KEYS.CURRENT_CLIENT, safe);
    } else {
      localStorage.removeItem(STORAGE_KEYS.CURRENT_CLIENT);
    }
  };

  const getCurrentClient = () => getStorage(STORAGE_KEYS.CURRENT_CLIENT, null);

  const logoutClient = () => {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_CLIENT);
  };

  // ========================================
  // Order Management
  // ========================================
  const getOrders = () => getStorage(STORAGE_KEYS.ORDERS, []);

  const getOrderById = (id) => getOrders().find(o => o.id === id);

  const getClientOrders = (clientId) => getOrders().filter(o => o.clientId === clientId);

  const saveOrder = (orderData) => {
    const orders = getOrders();
    const order = {
      ...orderData,
      id: orderData.id || generateOrderId(),
      createdAt: orderData.createdAt || new Date().toISOString(),
      status: orderData.status || 'pending',
      whatsappSent: orderData.whatsappSent || false
    };

    orders.unshift(order);
    setStorage(STORAGE_KEYS.ORDERS, orders);
    return order;
  };

  const updateOrderStatus = (orderId, status) => {
    const orders = getOrders();
    const index = orders.findIndex(o => o.id === orderId);
    if (index === -1) return false;

    orders[index].status = status;
    orders[index].updatedAt = new Date().toISOString();
    setStorage(STORAGE_KEYS.ORDERS, orders);
    return true;
  };

  const markOrderWhatsAppSent = (orderId) => {
    const orders = getOrders();
    const index = orders.findIndex(o => o.id === orderId);
    if (index === -1) return false;

    orders[index].whatsappSent = true;
    orders[index].whatsappSentAt = new Date().toISOString();
    setStorage(STORAGE_KEYS.ORDERS, orders);
    return true;
  };

  // ========================================
  // Cart Management (for guests)
  // ========================================
  const getGuestId = () => {
    let guestId = localStorage.getItem(STORAGE_KEYS.GUEST_ID);
    if (!guestId) {
      guestId = generateId('GST');
      localStorage.setItem(STORAGE_KEYS.GUEST_ID, guestId);
    }
    return guestId;
  };

  const getCart = () => getStorage(STORAGE_KEYS.CART, { items: [], guestId: getGuestId() });

  const saveCart = (cart) => {
    cart.guestId = cart.guestId || getGuestId();
    cart.updatedAt = new Date().toISOString();
    return setStorage(STORAGE_KEYS.CART, cart);
  };

  const addToCart = (productId, size = '100ml', quantity = 1) => {
    const product = getProductById(productId);
    if (!product) return { success: false, error: 'المنتج غير موجود' };

    const cart = getCart();
    const existingIndex = cart.items.findIndex(item => item.productId === productId && item.size === size);

    if (existingIndex >= 0) {
      cart.items[existingIndex].quantity += quantity;
    } else {
      cart.items.push({
        productId,
        name: product.name,
        price: product.price,
        size,
        quantity,
        image: product.image
      });
    }

    saveCart(cart);
    return { success: true, cart };
  };

  const removeFromCart = (productId, size) => {
    const cart = getCart();
    cart.items = cart.items.filter(item => !(item.productId === productId && item.size === size));
    saveCart(cart);
    return cart;
  };

  const updateCartQuantity = (productId, size, quantity) => {
    const cart = getCart();
    const item = cart.items.find(item => item.productId === productId && item.size === size);
    if (item) {
      item.quantity = Math.max(1, quantity);
      saveCart(cart);
    }
    return cart;
  };

  const clearCart = () => {
    const cart = { items: [], guestId: getGuestId() };
    saveCart(cart);
    return cart;
  };

  const getCartTotal = () => {
    const cart = getCart();
    return cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  const getCartCount = () => {
    const cart = getCart();
    return cart.items.reduce((sum, item) => sum + item.quantity, 0);
  };

  // ========================================
  // Language Management
  // ========================================
  const getLanguage = () => localStorage.getItem('darkperfumes_lang') || 'en';
  const setLanguage = (lang) => localStorage.setItem('darkperfumes_lang', lang);
  const generateWhatsAppMessage = (order) => {
    const itemsText = order.items.map((item, i) =>
      `${i + 1}. ${item.name} (${item.size}) x${item.quantity} - ${formatPrice(item.price * item.quantity)}`
    ).join('\n');

    const message = `🌙 *Dark Perfumes - طلب جديد* 🌙

📦 *المنتجات:*
${itemsText}

💵 *الإجمالي:* ${formatPrice(order.total)}

👤 *العميل:* ${order.shippingInfo.fullName}
📞 *الهاتف:* ${order.shippingInfo.phone}
📍 *العنوان:* ${order.shippingInfo.address}
🏙️ *المدينة:* ${order.shippingInfo.city}
${order.shippingInfo.notes ? `📝 *ملاحظات:* ${order.shippingInfo.notes}` : ''}
💳 *الدفع:* ${order.paymentMethod}

🆔 *رقم الطلب:* ${order.id}`;

    return encodeURIComponent(message);
  };

  // رقم واتساب المتجر
  const WHATSAPP_ORDER_NUMBER = '201029521561';

  const sendOrderToWhatsApp = async (order, phoneNumber = WHATSAPP_ORDER_NUMBER) => {
    // بنفتح التاب فورًا عشان المتصفح مايعتبرهوش popup
    const pending = window.open('', '_blank');

    let orderNumber = null;
    try {
      if (window.AuthState && window.AuthState.sendOrder) {
        const items = (order.items || []).map(function (item) {
          return item.name + ' ×' + item.quantity;
        }).join(' | ');
        const info = order.shippingInfo || {};
        const reply = await window.AuthState.sendOrder({
          name: info.fullName || '',
          phone: info.phone || '',
          address: [info.address, info.city].filter(Boolean).join(' - '),
          items: items,
          total: order.total
        });
        if (reply && reply.ok && reply.orderNumber) orderNumber = reply.orderNumber;
      }
    } catch (e) { orderNumber = null; }

    let message = generateWhatsAppMessage(order);
    if (orderNumber) {
      message = encodeURIComponent('رقم الطلب: ' + orderNumber + '\n' + decodeURIComponent(message));
    }
    const url = `https://wa.me/${phoneNumber}?text=${message}`;
    try {
      if (pending && !pending.closed) {
        pending.location.href = url;
      } else {
        window.open(url, '_blank', 'noopener,noreferrer');
      }
    } catch (e) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
    markOrderWhatsAppSent(order.id);
    return orderNumber;
  };

  // ========================================
  // Data Export/Import (for backup)
  // ========================================
  const exportAllData = () => {
    return {
      clients: getClients(),
      orders: getOrders(),
      cart: getCart(),
      exportedAt: new Date().toISOString(),
      version: '1.0'
    };
  };

  const importAllData = (data) => {
    if (data.clients) setStorage(STORAGE_KEYS.CLIENTS, data.clients);
    if (data.orders) setStorage(STORAGE_KEYS.ORDERS, data.orders);
    if (data.cart) setStorage(STORAGE_KEYS.CART, data.cart);
    return true;
  };

  const clearAllData = () => {
    Object.values(STORAGE_KEYS).forEach(key => localStorage.removeItem(key));
  };

  // ========================================
  // Public API
  // ========================================
  window.DarkPerfumesData = {
    // Products
    getProducts,
    getProductById,
    getProductsByCategory,
    searchProducts,
    formatPrice,

    // Clients
    getClients,
    getClientById,
    getClientByEmail,
    saveClient,
    authenticateClient,
    registerClient,
    updateClient,
    setCurrentClient,
    getCurrentClient,
    logoutClient,

    // Orders
    getOrders,
    getOrderById,
    getClientOrders,
    saveOrder,
    updateOrderStatus,
    markOrderWhatsAppSent,

    // Cart
    getGuestId,
    getCart,
    saveCart,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    getCartTotal,
    getCartCount,

    // WhatsApp
    generateWhatsAppMessage,
    sendOrderToWhatsApp,

    // Backup
    exportAllData,
    importAllData,
    clearAllData,

    // i18n
    getLanguage,
    setLanguage,
  };
})();
