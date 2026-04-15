/* =====================================================
   auth.js  —  Shared auth & stories state for Explore
   ===================================================== */

const Auth = {
  /* ── user helpers ── */
  getUser() {
    try { return JSON.parse(localStorage.getItem('exploreUser')) || null; } catch { return null; }
  },
  login(user) {
    localStorage.setItem('exploreUser', JSON.stringify(user));
  },
  logout() {
    localStorage.removeItem('exploreUser');
    window.location.href = 'index.html';
  },
  isLoggedIn() { return !!this.getUser(); },

  /* ── nav update ── */
  updateNav() {
    const user = this.getUser();
    // find the Sign In CTA link in every nav
    const cta = document.querySelector('.nav-cta');
    if (!cta) return;
    if (user) {
      cta.textContent = user.name.split(' ')[0]; // show first name
      cta.href = '#';
      cta.title = 'Click to sign out';
      cta.addEventListener('click', (e) => {
        e.preventDefault();
        if (confirm('Sign out of Explore?')) Auth.logout();
      });
      // also add Write link if not present
      const ul = document.getElementById('navLinks');
      if (ul && !ul.querySelector('.write-link')) {
        const li = document.createElement('li');
        li.innerHTML = '<a href="post-editor.html" class="write-link">Write</a>';
        ul.insertBefore(li, ul.querySelector('li:last-child'));
      }
    }
  }
};

/* ── stories helpers ── */
const Stories = {
  getAll() {
    try { return JSON.parse(localStorage.getItem('exploreStories')) || []; } catch { return []; }
  },
  save(story) {
    const all = this.getAll();
    story.id = Date.now();
    story.date = new Date().toLocaleDateString('en-US', { year:'numeric', month:'long', day:'numeric' });
    story.likes = 0;
    all.unshift(story);
    localStorage.setItem('exploreStories', JSON.stringify(all));
    return story;
  }
};

/* auto-run nav update on every page */
document.addEventListener('DOMContentLoaded', () => Auth.updateNav());
