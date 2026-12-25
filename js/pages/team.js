import { bootSite, icon, escapeHTML, initReveals, initTiltCards } from '../core.js';
import { FOUNDER, TEAM_MEMBERS } from '../data/team.js';

bootSite('team');

const founderMount = document.getElementById('founder-spotlight');
if (founderMount) {
  founderMount.innerHTML = `
    <div class="founder-card reveal">
      <div class="portrait-frame">
        <div class="portrait-silhouette">${icon('user', 36)}</div>
        <span>Portrait Placeholder<br/>Add photo in js/data/team.js</span>
      </div>
      <div style="display:grid;gap:1.15rem;">
        <span class="placeholder-pill" style="width:fit-content;">${escapeHTML(FOUNDER.badge)}</span>
        <div>
          <h2 class="display-lg" style="color:var(--ink);">${escapeHTML(FOUNDER.name)}</h2>
          <p style="font-family:var(--font-mono);font-size:0.8rem;color:var(--gold-text);margin-top:0.35rem;text-transform:uppercase;letter-spacing:0.08em;">
            ${escapeHTML(FOUNDER.role)}
          </p>
        </div>
        <p class="lead text-muted-dark">${escapeHTML(FOUNDER.bio)}</p>
        <blockquote style="padding:1rem 1.25rem;border-left:3px solid var(--gold);background:var(--bg-ivory);font-family:var(--font-display);font-size:1.05rem;color:var(--ink);border-radius:0 var(--radius-xs) var(--radius-xs) 0;">
          ${escapeHTML(FOUNDER.quote)}
        </blockquote>
        <div class="tag-row">
          ${FOUNDER.expertise.map((e) => `<span class="tag">${escapeHTML(e)}</span>`).join('')}
        </div>
      </div>
    </div>
  `;
}

const teamMount = document.getElementById('team-grid');
const dialog = document.getElementById('team-dialog');
const dialogBody = document.getElementById('team-dialog-body');
const dialogClose = document.getElementById('team-dialog-close');

if (teamMount) {
  teamMount.innerHTML = TEAM_MEMBERS.map(
    (m) => `
    <button class="team-card tilt-card reveal" type="button" data-member="${m.id}" aria-label="View profile for ${escapeHTML(m.name)}">
      <div class="portrait-frame">
        <div class="portrait-silhouette">${icon('user', 30)}</div>
        <span>Portrait Placeholder</span>
      </div>
      <div class="team-card-info">
        <h3>${escapeHTML(m.name)}</h3>
        <p class="team-card-role">${escapeHTML(m.role)}</p>
        <p style="font-size:0.86rem;color:var(--text-dark-muted);margin-top:0.45rem;">${escapeHTML(m.specialty)}</p>
        <div class="tag-row" style="margin-top:0.85rem;">
          ${m.skills.slice(0, 3).map((sk) => `<span class="tag">${escapeHTML(sk)}</span>`).join('')}
        </div>
      </div>
    </button>`
  ).join('');

  teamMount.querySelectorAll('[data-member]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const m = TEAM_MEMBERS.find((x) => x.id === btn.dataset.member);
      if (!m || !dialog) return;
      dialogBody.innerHTML = `
        <span class="placeholder-pill" style="margin-bottom:1rem;">Placeholder Team Profile</span>
        <h2 class="display-md" style="color:var(--ink);">${escapeHTML(m.name)}</h2>
        <p style="font-family:var(--font-mono);font-size:0.78rem;color:var(--gold-text);text-transform:uppercase;letter-spacing:0.08em;margin-top:0.3rem;">
          ${escapeHTML(m.role)}
        </p>
        <p class="text-muted-dark" style="margin-top:1.1rem;line-height:1.7;">${escapeHTML(m.bio)}</p>
        <div class="tag-row" style="margin-top:1.5rem;">
          ${m.skills.map((sk) => `<span class="tag">${escapeHTML(sk)}</span>`).join('')}
        </div>
      `;
      dialog.showModal();
    });
  });

  dialogClose?.addEventListener('click', () => dialog.close());
  dialog?.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
}

initReveals();
initTiltCards();
