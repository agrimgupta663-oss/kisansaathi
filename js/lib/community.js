/* KisanSaathi Phase 3 — Local-First Community Voice-Note & Tip Board
 * Honest local preview storage (connect backend database + moderation before public launch!).
 * Blocks spammy loan/OTP/phone-harvesting text heuristically!
 */
window.KS = window.KS || {};

(function () {
  const STORAGE_KEY = 'kisansaathi_community_v1';

  const SEED_POSTS = [
    {
      id: 'seed_1', isSeed: true, state: 'Uttar Pradesh', crop: 'wheat', author: 'Example Farmer Note • Barabanki',
      date: 'Verified Demo', type: 'tip',
      text: 'Growing 1 line of Mustard every 9 lines of Wheat brought honeybees and gave extra ₹6,500 oilseed income with zero extra irrigation!',
      audioUrl: null
    },
    {
      id: 'seed_2', isSeed: true, state: 'Maharashtra', crop: 'soybean', author: 'Example Farmer Note • Nashik',
      date: 'Verified Demo', type: 'question',
      text: 'My tip for new farmers: after unseasonal hail, call PMFBY helpline 14447 within 72 hours and take timestamped field photos immediately.',
      audioUrl: null
    },
    {
      id: 'seed_3', isSeed: true, state: 'Punjab', crop: 'paddy', author: 'Example Farmer Note • Ludhiana',
      date: 'Verified Demo', type: 'tip',
      text: 'Alternate Wetting & Drying (AWD) in paddy saved us 4 diesel pump runs this season without hurting yield. Also check residue machine subsidy before burning!',
      audioUrl: null
    },
    {
      id: 'seed_4', isSeed: true, state: 'Rajasthan', crop: 'mustard', author: 'Example Farmer Note • Alwar',
      date: 'Verified Demo', type: 'tip',
      text: 'Never spray insecticide in the morning when honeybees are active on mustard flowers! Spray only in evening if threshold crossed.',
      audioUrl: null
    }
  ];

  function loadUserPosts() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); }
    catch (_) { return []; }
  }

  function saveUserPosts(posts) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(posts)); } catch (_) {}
  }

  window.KS.Community = {
    /** Simple anti-scam moderation filter blocking OTP/PIN/instant-loan spam */
    isSafePost(text) {
      const lower = String(text || '').toLowerCase();
      const blocked = ['otp', 'cvv', 'upi pin', 'aadhaar number', 'send money', 'instant loan app', 'bit.ly', 'tinyurl', 'telegram'];
      return !blocked.some((w) => lower.includes(w));
    },

    getAllPosts(filterCrop = 'all') {
      const combined = [...loadUserPosts(), ...SEED_POSTS];
      if (!filterCrop || filterCrop === 'all') return combined;
      return combined.filter((p) => p.crop === filterCrop);
    },

    addPost({ state, crop, author, text, type = 'question', audioUrl = null }) {
      const clean = String(text || '').trim();
      if (!clean && !audioUrl) return { ok: false, error: 'Please record a voice note or type a short question.' };
      if (clean && !this.isSafePost(clean)) {
        return { ok: false, error: 'Blocked for safety: never share OTPs, Aadhaar numbers, shortened links, or loan-app promotions!' };
      }
      const post = {
        id: 'u_' + Date.now(), isSeed: false, state, crop,
        author: (author || 'Farmer').slice(0, 40),
        date: new Date().toISOString().slice(0, 10),
        type, text: clean || '(Voice note attached)', audioUrl
      };
      const existing = loadUserPosts();
      existing.unshift(post);
      saveUserPosts(existing.slice(0, 30));
      return { ok: true, post };
    },

    deletePost(id) {
      const next = loadUserPosts().filter((p) => p.id !== id);
      saveUserPosts(next);
    }
  };
})();
