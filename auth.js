/* Sip and Chill Cafe — shared customer auth.
   Real Supabase Auth only. Public anon key; no secrets in this file. */

(function () {
  'use strict';

  var CFG = window.SIP_CHILL_SUPABASE || {};
  var EMAIL_DOMAIN = 'sipandchill.in';   // mobile numbers are mapped to an Auth email identity
  var STORAGE_KEY = 'sipchill_auth';     // separate from the site's existing localStorage keys
  var client = null;

  function getClient() {
    if (client) return client;
    if (!CFG.url || !CFG.anonKey || !window.supabase || !window.supabase.createClient) return null;
    try {
      client = window.supabase.createClient(CFG.url, CFG.anonKey, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true,
          storageKey: STORAGE_KEY
        }
      });
      return client;
    } catch (e) {
      return null;
    }
  }

  function digits(v) { return String(v == null ? '' : v).replace(/\D/g, ''); }
  function isValidMobile(v) { return /^[6-9]\d{9}$/.test(digits(v)); }
  function emailForMobile(v) { return digits(v) + '@' + EMAIL_DOMAIN; }

  function friendlyError(err) {
    var msg = (err && err.message) || 'Something went wrong. Please try again.';
    if (/invalid login credentials/i.test(msg)) return 'Incorrect mobile number or password. Please try again.';
    if (/email not confirmed/i.test(msg)) return 'This account is not confirmed yet. Please ask the cafe to enable instant sign-in.';
    if (/already registered/i.test(msg)) return 'An account with this mobile number already exists. Please sign in.';
    if (/weak password/i.test(msg)) return 'Please choose a stronger password of at least 6 characters.';
    if (/rate limit|too many requests/i.test(msg)) return 'Too many attempts. Please wait a minute and try again.';
    if (/provider is not enabled|unsupported provider/i.test(msg)) return 'Google sign-in is not enabled yet. Please use your mobile number and password.';
    if (/failed to fetch|networkerror|load failed/i.test(msg)) return 'Cannot reach the server right now. Please check your connection.';
    return msg;
  }

  function signUp(data) {
    var sb = getClient();
    if (!sb) return Promise.reject(new Error('Sign-in service is unavailable. Please try again later.'));
    return sb.auth.signUp({
      email: emailForMobile(data.mobile),
      password: data.password,
      options: {
        data: {
          name: data.name,
          full_name: data.name,
          mobile: digits(data.mobile),
          address: data.address || ''
        }
      }
    });
  }

  function signIn(mobile, password) {
    var sb = getClient();
    if (!sb) return Promise.reject(new Error('Sign-in service is unavailable. Please try again later.'));
    // Supabase checks the password on the server. A wrong password or an
    // unknown number always fails here; there is no local bypass.
    return sb.auth.signInWithPassword({ email: emailForMobile(mobile), password: password });
  }

  function signInWithGoogle(redirectTo) {
    var sb = getClient();
    if (!sb) return Promise.reject(new Error('Sign-in service is unavailable. Please try again later.'));
    return sb.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: redirectTo || window.location.href.split('?')[0] }
    });
  }

  function signOut() {
    var sb = getClient();
    if (!sb) return Promise.resolve({ error: null });
    return sb.auth.signOut();
  }

  function getSession() {
    var sb = getClient();
    if (!sb) return Promise.resolve({ data: { session: null }, error: null });
    return sb.auth.getSession();
  }

  function onChange(cb) {
    var sb = getClient();
    if (!sb || typeof cb !== 'function') return { unsubscribe: function () {} };
    return sb.auth.onAuthStateChange(cb);
  }

  // Profile is stored in public.customers once the migration is applied.
  // Until then the same values are kept in Auth user_metadata.
  function profileFromMetadata(user) {
    var md = (user && user.user_metadata) || {};
    return {
      id: (user && user.id) || '',
      name: md.name || md.full_name || '',
      mobile: digits(md.mobile || ''),
      address: md.address || '',
      source: 'metadata'
    };
  }

  function getProfile(user) {
    var fallback = profileFromMetadata(user);
    var sb = getClient();
    if (!sb || !user || !user.id) return Promise.resolve(fallback);
    return sb.from('customers')
      .select('id,name,mobile,address')
      .eq('id', user.id)
      .maybeSingle()
      .then(function (res) {
        if (res && !res.error && res.data) {
          return {
            id: res.data.id,
            name: res.data.name || fallback.name,
            mobile: digits(res.data.mobile || fallback.mobile),
            address: res.data.address || '',
            source: 'customers'
          };
        }
        return fallback;
      })
      .catch(function () { return fallback; });
  }

  function saveProfile(user, data) {
    var sb = getClient();
    if (!sb || !user) return Promise.resolve({ tableSaved: false });
    var row = {
      id: user.id,
      name: String(data.name || '').trim(),
      mobile: digits(data.mobile),
      address: String(data.address || '').trim()
    };
    var meta = sb.auth.updateUser({ data: {
      name: row.name, full_name: row.name, mobile: row.mobile, address: row.address
    } });
    return meta.then(function () {
      return sb.from('customers').upsert(row, { onConflict: 'id' }).then(function (res) {
        return { tableSaved: !!(res && !res.error) };
      }).catch(function () { return { tableSaved: false }; });
    }).catch(function () { return { tableSaved: false }; });
  }

  window.SipChillAuth = {
    getClient: getClient,
    digits: digits,
    isValidMobile: isValidMobile,
    emailForMobile: emailForMobile,
    friendlyError: friendlyError,
    signUp: signUp,
    signIn: signIn,
    signInWithGoogle: signInWithGoogle,
    signOut: signOut,
    getSession: getSession,
    getProfile: getProfile,
    saveProfile: saveProfile,
    profileFromMetadata: profileFromMetadata,
    onChange: onChange,
    ready: function () { return !!getClient(); }
  };
})();
