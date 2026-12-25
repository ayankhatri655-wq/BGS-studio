const GITHUB_OWNER = 'ayankhatri655-wq';
const CACHE_KEY = 'bgs_art_release_cache_v1';
const DOWNLOADED_KEY = 'bgs_art_downloaded_v1';

const APPS = [
  {
    id: 'bulky',
    name: 'Bulky',
    repo: 'Bulky',
    category: 'Utility',
    description: 'Bulk tools & productivity companion app.',
    fallback: {
      tag: 'latest',
      assetName: 'Bulky.apk',
      size: 31650231,
      downloadUrl: 'https://github.com/ayankhatri655-wq/Bulky/releases/latest/download/Bulky.apk'
    },
    gradient: 'linear-gradient(135deg, #f97316, #ea580c)',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>`
  },
  {
    id: 'digital-delay',
    name: 'Digital Delay MAX',
    repo: 'Digital-delay-experiment-',
    category: 'Audio',
    description: 'Real-time digital audio delay & FX experiment.',
    fallback: {
      tag: 'v1.0.0',
      assetName: 'DigitalDelayMAX.apk',
      size: 8038238,
      downloadUrl: 'https://github.com/ayankhatri655-wq/Digital-delay-experiment-/releases/latest/download/DigitalDelayMAX.apk'
    },
    gradient: 'linear-gradient(135deg, #8b5cf6, #6366f1)',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12h2l3-7 4 14 3-9 2 4h6"/></svg>`
  },
  {
    id: 'object-remover',
    name: 'Object Remover',
    repo: 'Object-remover',
    category: 'Photo AI',
    description: 'Remove unwanted objects cleanly from photos.',
    fallback: {
      tag: 'v1.0.0',
      assetName: 'Object-Remover.apk',
      size: 300118704,
      downloadUrl: 'https://github.com/ayankhatri655-wq/Object-remover/releases/latest/download/Object-Remover.apk'
    },
    gradient: 'linear-gradient(135deg, #ec4899, #be185d)',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 3.9L18 8.8l-3 2.9.7 4.1L12 13.8l-3.7 2 .7-4.1-3-2.9 4.1-.9L12 3z"/><path d="M5 19l4-4"/><path d="M19 19l-4-4"/></svg>`
  },
  {
    id: 'bgs-video',
    name: 'BGS Video',
    repo: 'BGS-video',
    category: 'Media',
    description: 'Smooth video player & media toolkit.',
    fallback: {
      tag: 'v1.0.0',
      assetName: 'BGS-Video.apk',
      size: 223073461,
      downloadUrl: 'https://github.com/ayankhatri655-wq/BGS-video/releases/latest/download/BGS-Video.apk'
    },
    gradient: 'linear-gradient(135deg, #06b6d4, #2563eb)',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="3"/><polygon points="10 9 16 12 10 15 10 9" fill="currentColor"/></svg>`
  },
  {
    id: 'bgs-reader',
    name: 'BGS Reader',
    repo: 'BGS-reader',
    category: 'Reading',
    description: 'Fast, distraction-free document & book reader.',
    fallback: {
      tag: 'v1.0.0',
      assetName: 'BGS-Reader.apk',
      size: 74132473,
      downloadUrl: 'https://github.com/ayankhatri655-wq/BGS-reader/releases/latest/download/BGS-Reader.apk'
    },
    gradient: 'linear-gradient(135deg, #10b981, #059669)',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`
  },
  {
    id: 'bgs-status-saver',
    name: 'BGS Status Saver',
    repo: 'BGS-status-saver',
    category: 'Social',
    description: 'Save and organize statuses in one tap.',
    fallback: {
      tag: 'v1.0.0',
      assetName: 'BGS-Status-Saver.apk',
      size: 22205345,
      downloadUrl: 'https://github.com/ayankhatri655-wq/BGS-status-saver/releases/latest/download/BGS-Status-Saver.apk'
    },
    gradient: 'linear-gradient(135deg, #14b8a6, #0d9488)',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`
  }
];

let releaseData = loadJson(CACHE_KEY, {});
let downloadedData = loadJson(DOWNLOADED_KEY, {});
let currentFilter = 'all';
let activeAppId = null;

const appGrid = document.getElementById('appGrid');
const refreshBtn = document.getElementById('refreshBtn');
const syncStatus = document.getElementById('syncStatus');
const allCount = document.getElementById('allCount');
const updatesCount = document.getElementById('updatesCount');
const modalBackdrop = document.getElementById('modalBackdrop');
const closeModalBtn = document.getElementById('closeModalBtn');
const toastEl = document.getElementById('toast');

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

function formatBytes(bytes) {
  if (!bytes || Number.isNaN(bytes)) return 'Unknown';
  const mb = bytes / (1024 * 1024);
  if (mb >= 1) return `${mb.toFixed(1)} MB`;
  return `${Math.round(bytes / 1024)} KB`;
}

function formatDate(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
}

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.remove('hidden');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toastEl.classList.add('hidden'), 2600);
}

function getRelease(app) {
  return releaseData[app.id] || app.fallback || null;
}

function getAppStatus(app) {
  const rel = getRelease(app);
  const dl = downloadedData[app.id];
  if (!rel || !rel.downloadUrl) {
    return { type: 'pending', label: 'No release' };
  }
  if (dl) {
    const isNewer =
      (rel.assetId && dl.assetId && dl.assetId !== rel.assetId) ||
      dl.tag !== rel.tag;
    return isNewer
      ? { type: 'update', label: 'Update' }
      : { type: 'installed', label: 'Latest' };
  }
  return { type: 'ready', label: rel.tag || 'Get' };
}

function renderGrid() {
  allCount.textContent = APPS.length;
  const updateApps = APPS.filter((a) => getAppStatus(a).type === 'update');
  updatesCount.textContent = updateApps.length;

  const list = currentFilter === 'updates' ? updateApps : APPS;
  appGrid.innerHTML = '';

  if (list.length === 0) {
    appGrid.innerHTML = `<div class="empty-state">All downloaded apps are up to date!</div>`;
    return;
  }

  for (const app of list) {
    const rel = getRelease(app);
    const status = getAppStatus(app);
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'app-card';
    card.innerHTML = `
      <span class="badge ${status.type}">${status.label}</span>
      <div class="app-icon-tile" style="background: ${app.gradient}">${app.svg}</div>
      <h2 class="app-name">${app.name}</h2>
      <p class="app-sub">${rel && rel.size ? formatBytes(rel.size) : app.category}</p>
    `;
    card.addEventListener('click', () => openModal(app.id));
    appGrid.appendChild(card);
  }
}

function openModal(appId) {
  const app = APPS.find((a) => a.id === appId);
  if (!app) return;
  activeAppId = appId;

  const rel = getRelease(app);
  const status = getAppStatus(app);

  document.getElementById('modalIcon').innerHTML =
    `<div class="app-icon-tile" style="background: ${app.gradient}">${app.svg}</div>`;
  document.getElementById('modalCategory').textContent = app.category;
  document.getElementById('modalTitle').textContent = app.name;
  document.getElementById('modalDesc').textContent = app.description;

  document.getElementById('modalVersion').textContent = rel ? (rel.tag || rel.name || 'Latest') : 'Checking...';
  document.getElementById('modalSize').textContent = rel ? formatBytes(rel.size) : '—';
  document.getElementById('modalDate').textContent = rel ? formatDate(rel.publishedAt) : '—';
  document.getElementById('modalNotes').textContent =
    rel && rel.notes ? rel.notes : 'Tap Download APK to get the latest build directly from GitHub Releases.';

  const banner = document.getElementById('modalUpdateBanner');
  if (status.type === 'update') {
    banner.classList.remove('hidden');
    document.getElementById('modalUpdateText').textContent =
      `New update available (${rel.tag}) — ready to download`;
  } else {
    banner.classList.add('hidden');
  }

  const downloadBtn = document.getElementById('downloadBtn');
  const downloadBtnText = document.getElementById('downloadBtnText');
  if (rel && rel.downloadUrl) {
    downloadBtn.href = rel.downloadUrl;
    downloadBtn.setAttribute('download', rel.assetName || `${app.name}.apk`);
    downloadBtn.classList.remove('disabled');
    downloadBtnText.textContent = status.type === 'update' ? 'Update APK' : 'Download APK';
  } else {
    downloadBtn.href = '#';
    downloadBtn.classList.add('disabled');
    downloadBtnText.textContent = 'No APK Found';
  }

  document.getElementById('repoLink').href = `https://github.com/${GITHUB_OWNER}/${app.repo}`;
  modalBackdrop.classList.remove('hidden');
  modalBackdrop.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  modalBackdrop.classList.add('hidden');
  modalBackdrop.setAttribute('aria-hidden', 'true');
  activeAppId = null;
}

document.getElementById('downloadBtn').addEventListener('click', () => {
  if (!activeAppId) return;
  const app = APPS.find((a) => a.id === activeAppId);
  const rel = app ? getRelease(app) : null;
  if (!rel || !rel.downloadUrl) return;
  downloadedData[activeAppId] = {
    tag: rel.tag,
    assetId: rel.assetId || null,
    downloadedAt: new Date().toISOString()
  };
  saveJson(DOWNLOADED_KEY, downloadedData);
  renderGrid();
  showToast(`Downloading ${rel.assetName || 'APK'}...`);
});

closeModalBtn.addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', (e) => {
  if (e.target === modalBackdrop) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

document.querySelectorAll('.tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach((t) => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    currentFilter = tab.dataset.filter;
    renderGrid();
  });
});

async function fetchLatestRelease(app) {
  const url = `https://api.github.com/repos/${GITHUB_OWNER}/${app.repo}/releases/latest`;
  const res = await fetch(url, {
    cache: 'no-store',
    headers: { Accept: 'application/vnd.github+json' }
  });
  if (!res.ok) return null;
  const data = await res.json();
  const apkAsset =
    (data.assets || []).find((a) => a.name.toLowerCase().endsWith('.apk')) ||
    (data.assets || [])[0];
  return {
    tag: data.tag_name || data.name || 'latest',
    name: data.name || data.tag_name,
    publishedAt: data.published_at,
    notes: (data.body || '').trim(),
    assetId: apkAsset ? apkAsset.id : null,
    assetName: apkAsset ? apkAsset.name : null,
    size: apkAsset ? apkAsset.size : null,
    downloadUrl: apkAsset ? apkAsset.browser_download_url : null
  };
}

async function syncAllReleases(manual = false) {
  if (!navigator.onLine) {
    syncStatus.textContent = 'Offline • showing saved versions';
    return;
  }

  refreshBtn.classList.add('spinning');
  syncStatus.textContent = 'Checking GitHub releases...';

  const results = await Promise.allSettled(APPS.map((app) => fetchLatestRelease(app)));
  let updatedCount = 0;

  results.forEach((result, idx) => {
    if (result.status === 'fulfilled' && result.value) {
      releaseData[APPS[idx].id] = result.value;
      updatedCount += 1;
    }
  });

  saveJson(CACHE_KEY, releaseData);
  renderGrid();

  if (activeAppId) {
    openModal(activeAppId);
  }

  const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  syncStatus.textContent = `Synced ${updatedCount}/${APPS.length} apps • ${timeStr}`;
  refreshBtn.classList.remove('spinning');

  if (manual) {
    showToast('Checked GitHub for the latest releases');
  }
}

refreshBtn.addEventListener('click', () => syncAllReleases(true));
window.syncAllReleases = syncAllReleases;

window.addEventListener('online', () => {
  showToast('Connected to internet — checking for updates');
  syncAllReleases(false);
});

window.addEventListener('offline', () => {
  syncStatus.textContent = 'Offline • showing saved versions';
});

document.addEventListener('visibilitychange', () => {
  if (!document.hidden && navigator.onLine) {
    syncAllReleases(false);
  }
});

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}

renderGrid();
syncAllReleases(false);
