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

  global.AuthState = {
    getUser: getUser,
    setUser: setUser,
    logout: logout,
    getLeads: getLeads,
    keys: { current: CURRENT, legacy: LEGACY, clients: CLIENTS }
  };

  // Hidden way into the customer list: five quick taps on the footer brand.
  document.addEventListener('DOMContentLoaded', function () {
    var clicks = 0;
    var timer = null;
    Array.prototype.forEach.call(document.querySelectorAll('.footer-brand, [data-i18n="footerBrand"]'), function (el) {
      el.addEventListener('click', function () {
        clicks += 1;
        clearTimeout(timer);
        timer = setTimeout(function () { clicks = 0; }, 2000);
        if (clicks >= 5) {
          clicks = 0;
          window.location.href = 'admin.html';
        }
      });
    });
  });
})(window);
