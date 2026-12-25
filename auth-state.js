/* ==========================================================
   الإعداد الوحيد المطلوب منك:
   حط هنا لينك الـ Web App بتاع Google Apps Script (بينتهي بـ /exec).
   لو سايبه فاضي، الموقع شغال عادي وبيحفظ في متصفح العميل بس.
   ========================================================== */
var DARK_LEADS_ENDPOINT = 'https://script.google.com/macros/s/AKfycbwxrV5pUAQIHLqNhJquIaNpWG_pgYIJ7c4sa7eCnyV8oCnDa45sBhsQy4-SafB4xNvXRQ/exec';

/**
 * Dark Perfumes - shared login state + customer leads
 * Keeps the signed-in customer in one place so the header stays correct
 * after a refresh and on every page (index.html + products.html).
 */
(function (global) {
  var CURRENT = 'darkperfumes_current_client';
  var LEGACY = 'dark_user';
  var CLIENTS = 'darkperfumes_clients';

  function read(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function write(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      return false;
    }
  }

  function normalize(raw) {
    if (!raw || typeof raw !== 'object') return null;
    var first = raw.firstName || '';
    var last = raw.lastName || '';
    var name = raw.name || (first + ' ' + last).trim();
    return {
      name: name || '',
      firstName: first || (name ? name.split(' ')[0] : ''),
      lastName: last || '',
      email: raw.email || '',
      phone: raw.phone || '',
      address: raw.address || ''
    };
  }

  // إرسال طلب للشيت (مسار الطلبات) وأخذ رقم الطلب
  function sendOrder(order) {
    var url = String((global.DARK_LEADS_ENDPOINT || '')).trim();
    if (!url) return Promise.resolve(null);
    var items = (order && order.items) || [];
    if (!Array.isArray(items)) items = [];
    var itemsCount = items.reduce(function (sum, item) { return sum + (Number(item.qty || item.quantity) || 1); }, 0);
    var itemsText = (order && order.itemsText) || items.map(function (item, i) {
      return (i + 1) + '- ' + item.name + ' — ' + item.sizeMl + ' مل × ' + item.qty + ' = ' + item.lineTotal + ' ج.م';
    }).join(' | ');
    var payload = {
      type: 'order',
      name: (order && order.name) || '',
      phone: normalizePhone((order && order.phone) || ''),
      address: (order && order.address) || '',
      items: items,
      itemsText: itemsText,
      itemsCount: itemsCount,
      subtotal: (order && order.subtotal) || 0,
      shipping: (order && order.shipping) || 0,
      total: (order && order.total) || 0,
      currency: 'EGP',
      sentAt: new Date().toISOString()
    };
    var ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { try { ctrl.abort(); } catch (e) {} }, 8000) : null;
    return fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
      signal: ctrl ? ctrl.signal : undefined,
      keepalive: true
    }).then(function (res) {
      if (timer) clearTimeout(timer);
      return res.json().catch(function () { return { ok: false, error: 'bad-response' }; });
    }).catch(function (err) {
      if (timer) clearTimeout(timer);
      // فشل شبكة أو مهلة: بنرجّع خطأ صريح بدل null عشان الصفحة تعرف تعيد المحاولة
      return { ok: false, error: 'network', detail: String(err && err.message || err) };
    });
  }

  function getUser() {
    var user = normalize(read(CURRENT, null)) || normalize(read(LEGACY, null));
    if (!user) return null;
    return (user.name || user.email || user.phone) ? user : null;
  }

  function setUser(data) {
    var user = normalize(data) || {};
    write(CURRENT, user);
    // keep the home page's older key in sync so both pages agree
    write(LEGACY, { name: user.name, phone: user.phone, address: user.address, email: user.email });
    return user;
  }

  function logout() {
    try {
      localStorage.removeItem(CURRENT);
      localStorage.removeItem(LEGACY);
    } catch (e) {}
  }

  function normalizePhone(phone) {
    var digits = String(phone || '').replace(/\D/g, '');
    if (digits.indexOf('20') === 0 && digits.length >= 12) digits = '0' + digits.slice(2);
    return digits;
  }

  function findLeadByPhone(phone) {
    var needle = normalizePhone(phone);
    if (!needle) return null;
    var list = read(CLIENTS, []);
    for (var i = 0; i < list.length; i++) {
      if (normalizePhone(list[i].phone) === needle) return normalize(list[i]);
    }
    var current = normalize(read(CURRENT, null)) || normalize(read(LEGACY, null));
    if (current && normalizePhone(current.phone) === needle) return current;
    return null;
  }

  function getLeads() {
    var seen = {};
    var leads = [];
    var add = function (client) {
      if (!client) return;
      var email = String(client.email || '').trim().toLowerCase();
      var phone = String(client.phone || '').trim();
      if (!email && !phone) return;
      var key = email || phone;
      if (seen[key]) return;
      seen[key] = true;
      leads.push({ name: normalize(client).name, email: email, phone: phone });
    };
    read(CLIENTS, []).forEach(add);
    add(read(CURRENT, null));
    add(read(LEGACY, null));
    return leads;
  }

  function sendLead(lead) {
    var url = String((global.DARK_LEADS_ENDPOINT || '')).trim();
    var payload = {
      name: (lead && lead.name) || '',
      email: (lead && lead.email) || '',
      phone: (lead && lead.phone) || '',
      address: (lead && lead.address) || '',
      source: (lead && lead.source) || 'website',
      sentAt: new Date().toISOString()
    };
    if (!url) return Promise.resolve(null);
    var body = JSON.stringify(payload);
    return fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: body
    }).then(function (res) {
      return res.json().catch(function () { return null; });
    }).catch(function () {
      // بعض المتصفحات بتمنع قراءة الرد من Apps Script؛ نبعت تاني بدون قراءة
      return fetch(url, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: body
      }).then(function () { return null; }).catch(function () { return null; });
    });
  }

  /* ==================== سلة العميل على السيرفر ====================
     السلة بقت مربوطة برقم الموبايل عن طريق نفس الـ endpoint:
       {type:'cart_save',  phone, items, updatedAt} -> {ok:true}
       {type:'cart_get',   phone}                     -> {ok:true, items:[...]}
       {type:'cart_clear', phone}                     -> {ok:true}
     لو الـ endpoint لسه مش بيدعم العمليات دي (بيرجع خطأ أو رد مش مفهوم)،
     كل دالة بترجع null والموقع بيكمل بالسلة المحلية زي ما هي — مفيش أي كسر.
  */
  function cartRequest(payload) {
    var url = String((global.DARK_LEADS_ENDPOINT || '')).trim();
    if (!url) return Promise.resolve(null);
    var ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { try { ctrl.abort(); } catch (e) {} }, 2500) : null;
    return fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
      signal: ctrl ? ctrl.signal : undefined,
      keepalive: true
    }).then(function (res) {
      if (timer) clearTimeout(timer);
      return res.json().catch(function () { return null; });
    }).catch(function () {
      return null;
    });
  }

  function cleanCartItems(items) {
    if (!Array.isArray(items)) return [];
    return items.map(function (it) {
      var sizeMl = Number(it.sizeMl) || parseInt(String(it.size || '').replace(/\D/g, ''), 10) || 100;
      return {
        id: it.id != null ? it.id : null,
        name: it.name || '',
        latin: it.latin || '',
        size: sizeMl + ' ml',
        sizeMl: sizeMl,
        qty: Number(it.qty || it.quantity) || 1,
        price: Number(it.price || it.unitPrice) || 0,
        img: it.img || ''
      };
    });
  }

  function cartSave(phone, items) {
    var p = normalizePhone(phone);
    if (!p) return Promise.resolve(null);
    return cartRequest({
      type: 'cart_save',
      phone: p,
      items: cleanCartItems(items),
      updatedAt: new Date().toISOString()
    });
  }

  function cartLoad(phone) {
    var p = normalizePhone(phone);
    if (!p) return Promise.resolve(null);
    return cartRequest({ type: 'cart_get', phone: p }).then(function (reply) {
      if (!reply || reply.ok !== true || !Array.isArray(reply.items)) return null;
      return reply.items.map(function (it) {
        var sizeMl = Number(it.sizeMl) || parseInt(String(it.size || '').replace(/\D/g, ''), 10) || 100;
        return {
          id: it.id != null ? it.id : null,
          name: it.name || '',
          latin: it.latin || '',
          size: sizeMl,
          price: Number(it.price || it.unitPrice) || 0,
          img: it.img || '',
          qty: Number(it.qty || it.quantity) || 1
        };
      }).filter(function (it) { return it.name; });
    });
  }

  function cartClear(phone) {
    var p = normalizePhone(phone);
    if (!p) return Promise.resolve(null);
    return cartRequest({ type: 'cart_clear', phone: p }).then(function (reply) {
      // لو cart_clear مش موجودة في الإندبوينت، بنفضّي بحفظ سلة فاضية
      if (reply && reply.ok === true) return reply;
      return cartSave(p, []);
    });
  }

  global.AuthState = {
    getUser: getUser,
    setUser: setUser,
    logout: logout,
    getLeads: getLeads,
    findLeadByPhone: findLeadByPhone,
    normalizePhone: normalizePhone,
    sendLead: sendLead,
    sendOrder: sendOrder,
    cartSave: cartSave,
    cartLoad: cartLoad,
    cartClear: cartClear,
    keys: { current: CURRENT, legacy: LEGACY, clients: CLIENTS }
  };

})(window);
