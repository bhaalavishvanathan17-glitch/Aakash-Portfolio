(() => {
  const CACHE_TTL_MS = 5 * 60 * 1000;
  const ACCOUNTS = {
    Akaashviz: {
      label: "@Akaashviz",
      profileUrl: "https://github.com/Akaashviz?tab=repositories",
    },
    "bhaalavishvanathan17-glitch": {
      label: "@bhaalavishvanathan17-glitch",
      profileUrl: "https://github.com/bhaalavishvanathan17-glitch?tab=repositories",
    },
  };

  function formatDate(iso) {
    if (!iso) return "N/A";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "N/A";
    return d.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function initGitHubLive() {
    const grid = document.getElementById("github-repos-grid");
    const statusEl = document.getElementById("github-status");
    const profileLink = document.getElementById("github-profile-btn");
    const refreshBtn = document.getElementById("github-refresh-btn");
    const accountBtns = document.querySelectorAll("[data-gh-user]");

    if (!grid) return;

    let activeUser = "Akaashviz";

    function renderSkeletons() {
      grid.innerHTML = Array.from({ length: 3 })
        .map(
          () => `
          <div class="glass-card gh-card gh-skeleton">
            <div class="skel-line w60"></div>
            <div class="skel-line w90"></div>
            <div class="skel-line w75"></div>
            <div class="skel-line w40"></div>
          </div>`
        )
        .join("");
    }

    function renderRepos(repos, user) {
      if (!repos.length) {
        grid.innerHTML = `
          <div class="glass-panel gh-empty">
            <p>No public repositories were returned for <strong>@${escapeHtml(user)}</strong>.</p>
            <a href="${ACCOUNTS[user]?.profileUrl || `https://github.com/${user}`}" target="_blank" rel="noreferrer" class="btn btn-outline btn-sm">
              Visit GitHub Profile
            </a>
          </div>`;
        return;
      }

      grid.innerHTML = repos
        .slice(0, 6)
        .map(
          (repo) => `
          <article class="glass-card gh-card">
            <div class="gh-card-top">
              <h3 class="gh-repo-name">${escapeHtml(repo.name)}</h3>
              ${repo.language ? `<span class="gh-lang-badge">${escapeHtml(repo.language)}</span>` : ""}
            </div>
            <p class="gh-repo-desc">${escapeHtml(repo.description || "Public repository hosted on GitHub.")}</p>
            <div class="gh-meta">
              <span title="Stars">&#9733; ${Number(repo.stargazers_count) || 0}</span>
              <span title="Forks">&#9095; ${Number(repo.forks_count) || 0}</span>
              <span>Updated ${formatDate(repo.updated_at)}</span>
            </div>
            <a href="${escapeHtml(repo.html_url)}" target="_blank" rel="noreferrer" class="btn btn-outline btn-xs gh-view-btn">
              View Repository <span aria-hidden="true">&#8599;</span>
            </a>
          </article>`
        )
        .join("");
    }

    function renderError(user, message) {
      const url = ACCOUNTS[user]?.profileUrl || `https://github.com/${user}?tab=repositories`;
      grid.innerHTML = `
        <div class="glass-panel gh-empty">
          <p>Live GitHub API data is temporarily unavailable (${escapeHtml(message)}).</p>
          <a href="${url}" target="_blank" rel="noreferrer" class="btn btn-primary btn-sm">
            Open @${escapeHtml(user)} on GitHub &#8599;
          </a>
        </div>`;
    }

    function getCached(user) {
      try {
        const raw = localStorage.getItem(`gh_repos_${user}`);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (Date.now() - parsed.ts < CACHE_TTL_MS && Array.isArray(parsed.data)) {
          return parsed.data;
        }
      } catch {
        // Ignore storage errors
      }
      return null;
    }

    function setCached(user, data) {
      try {
        localStorage.setItem(`gh_repos_${user}`, JSON.stringify({ ts: Date.now(), data }));
      } catch {
        // Ignore storage quota errors
      }
    }

    async function loadUserRepos(user, forceRefresh = false) {
      activeUser = user;
      if (profileLink) {
        profileLink.href = ACCOUNTS[user]?.profileUrl || `https://github.com/${user}?tab=repositories`;
        profileLink.textContent = `Open ${ACCOUNTS[user]?.label || user} Profile`;
      }

      accountBtns.forEach((btn) => {
        btn.classList.toggle("is-active", btn.dataset.ghUser === user);
      });

      if (!forceRefresh) {
        const cached = getCached(user);
        if (cached) {
          if (statusEl) statusEl.textContent = `Showing ${cached.length} cached repositories for @${user} (sorted by recently updated)`;
          renderRepos(cached, user);
          return;
        }
      }

      renderSkeletons();
      if (statusEl) statusEl.textContent = `Fetching public repositories for @${user}...`;

      try {
        const endpoint = `https://api.github.com/users/${encodeURIComponent(user)}/repos?sort=updated&per_page=12`;
        const res = await fetch(endpoint, {
          headers: { Accept: "application/vnd.github+json" },
        });
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        const repos = await res.json();
        const sorted = Array.isArray(repos)
          ? repos.sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at))
          : [];
        setCached(user, sorted);
        if (statusEl) {
          statusEl.textContent = `Loaded ${sorted.length} public repositories for @${user} (sorted by recently updated)`;
        }
        renderRepos(sorted, user);
      } catch (err) {
        if (statusEl) statusEl.textContent = `Could not reach GitHub REST API for @${user}`;
        renderError(user, err.message || "Network error");
      }
    }

    accountBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        loadUserRepos(btn.dataset.ghUser, false);
      });
    });

    refreshBtn?.addEventListener("click", () => {
      loadUserRepos(activeUser, true);
    });

    loadUserRepos(activeUser, false);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initGitHubLive);
  } else {
    initGitHubLive();
  }
})();
