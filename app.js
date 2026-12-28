const GITHUB_OWNER = 'ayankhatri655-wq';
const CACHE_KEY = 'bgs_art_release_cache_v1';
const DOWNLOADED_KEY = 'bgs_art_downloaded_v1';
const WEB_DOWNLOADS_KEY = 'bgs_art_web_downloads_v1';
const TRASH_KEY = 'bgs_art_trash_v1';

const APPS = [
  {
    id: 'bulky',
    name: 'Bulky',
    repo: 'Bulky',
    category: 'Utility',
    description: 'Bulk tools & productivity companion app.',
    fallback: {
      tag: 'v1.2.0',
      assetName: 'Bulky.apk',
      size: 31654927,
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
    description: 'Real-time digital audio delay, 10-band EQ & volume booster.',
    fallback: {
      tag: 'v2.0.1',
      assetName: 'DigitalDelayMAX.apk',
      size: 8599058,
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
      tag: 'v1.0.2',
      assetName: 'Object-Remover.apk',
      size: 300593009,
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
      tag: 'v1.1.2',
      assetName: 'BGS-Video.apk',
      size: 223662478,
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
      tag: 'v1.0.2',
      assetName: 'BGS-Reader.apk',
      size: 74242359,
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
      tag: 'v1.0.2',
      assetName: 'BGS-Status-Saver.apk',
      size: 22761453,
      downloadUrl: 'https://github.com/ayankhatri655-wq/BGS-status-saver/releases/latest/download/BGS-Status-Saver.apk'
    },
    gradient: 'linear-gradient(135deg, #14b8a6, #0d9488)',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`
  },
  {
    id: 'cadence',
    name: 'Cadence',
    repo: 'Cadence',
    category: 'Focus',
    description: 'Stay focused, build habits, and regain your time.',
    fallback: {
      tag: 'v1.0.2',
      assetName: 'Cadence.apk',
      size: 18912880,
      downloadUrl: 'https://github.com/ayankhatri655-wq/Cadence/releases/latest/download/Cadence.apk'
    },
    gradient: 'linear-gradient(135deg, #f59e0b, #d97706)',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>`
  },
  {
    id: 'bgs-audio',
    name: 'BGS Audio',
    repo: 'BGS-audio',
    category: 'Audio',
    description: 'On-device AI voice studio — cloning, speech, dubbing, dictation & audiobooks.',
    fallback: {
      tag: 'v1.0.1',
      assetName: 'BGS-Audio.apk',
      size: 154587522,
      downloadUrl: 'https://github.com/ayankhatri655-wq/BGS-audio/releases/latest/download/BGS-Audio.apk'
    },
    gradient: 'linear-gradient(135deg, #38bdf8, #818cf8)',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 10v4"/><path d="M9 6v12"/><path d="M13 3v18"/><path d="M17 7v10"/><path d="M21 10v4"/></svg>`
  },
  {
    id: 'bgs-art',
    name: 'BGS Art',
    repo: 'BGS-studio',
    category: 'App Hub',
    description: 'Official BGS Studio app hub & updater.',
    fallback: {
      tag: 'v1.0.9',
      assetName: 'BGS-Art.apk',
      size: 4928026,
      downloadUrl: 'https://github.com/ayankhatri655-wq/BGS-studio/releases/latest/download/BGS-Art.apk'
    },
    gradient: 'linear-gradient(135deg, #38bdf8, #818cf8)',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 21 7 21 17 12 22 3 17 3 7 12 2"/><path d="M9 9h4a2 2 0 0 1 0 4H9V9z"/><path d="M9 13h4.5a2 2 0 0 1 0 4H9v-4z"/></svg>`
  }
];

let releaseData = loadJson(CACHE_KEY, {});
let downloadedData = loadJson(DOWNLOADED_KEY, {});
let webDownloads = loadJson(WEB_DOWNLOADS_KEY, []);
let trashedIds = loadJson(TRASH_KEY, []);
let androidDownloads = [];
let currentFilter = 'all';
let activeAppId = null;
let openItemMenuId = null;

const appGrid = document.getElementById('appGrid');
const downloadsView = document.getElementById('downloadsView');
const refreshBtn = document.getElementById('refreshBtn');
const syncStatus = document.getElementById('syncStatus');
const allCount = document.getElementById('allCount');
const updatesCount = document.getElementById('updatesCount');
const downloadsCount = document.getElementById('downloadsCount');
const modalBackdrop = document.getElementById('modalBackdrop');
const closeModalBtn = document.getElementById('closeModalBtn');
const aboutBackdrop = document.getElementById('aboutBackdrop');
const closeAboutBtn = document.getElementById('closeAboutBtn');
const moreBtn = document.getElementById('moreBtn');
const moreMenu = document.getElementById('moreMenu');
const globalUpdateBanner = document.getElementById('globalUpdateBanner');
const globalUpdateMsg = document.getElementById('globalUpdateMsg');
const viewUpdatesBtn = document.getElementById('viewUpdatesBtn');
const toastEl = document.getElementById('toast');

let deviceInstalledVersions = {};

function refreshDeviceInstalledApps() {
  if (isAndroidBridge() && window.BgsAndroid.getInstalledApps) {
    try {
      deviceInstalledVersions = JSON.parse(window.BgsAndroid.getInstalledApps()) || {};
    } catch {
      deviceInstalledVersions = {};
    }
  }
}

function normalizeVer(v) {
  return String(v || '')
    .replace(/^v/i, '')
    .split(/[^0-9]+/)
    .filter(Boolean)
    .map(Number);
}

function isRemoteVersionNewer(installedVer, remoteTag) {
  const a = normalizeVer(installedVer);
  const b = normalizeVer(remoteTag);
  if (a.length === 0 || b.length === 0) return false;
  const len = Math.max(a.length, b.length);
  for (let i = 0; i < len; i++) {
    const av = a[i] || 0;
    const bv = b[i] || 0;
    if (bv > av) return true;
    if (bv < av) return false;
  }
  return false;
}

function isAndroidBridge() {
  return typeof window.BgsAndroid !== 'undefined' && window.BgsAndroid !== null;
}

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
  if (!bytes || Number.isNaN(bytes) || bytes <= 0) return '0 KB';
  const mb = bytes / (1024 * 1024);
  if (mb >= 1) return `${mb.toFixed(1)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

function formatSpeed(bps) {
  if (!bps || bps <= 0) return 'Connecting...';
  const mbps = bps / (1024 * 1024);
  if (mbps >= 1) return `${mbps.toFixed(1)} MB/s`;
  return `${Math.max(1, Math.round(bps / 1024))} KB/s`;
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

function getItemKey(item) {
  return String(item.downloadId || item.id);
}

function isDownloadedOnDevice(app) {
  if (deviceInstalledVersions[app.id]) return true;
  if (isAndroidBridge()) {
    return androidDownloads.some(
      (d) => d.appId === app.id && d.state === 'completed' && !trashedIds.includes(getItemKey(d))
    );
  }
  return Boolean(downloadedData[app.id]);
}

function getAppStatus(app) {
  const rel = getRelease(app);
  const dl = downloadedData[app.id];
  const installedVer = deviceInstalledVersions[app.id];
  const onDevice = isDownloadedOnDevice(app);
  if (!rel || !rel.downloadUrl) {
    return { type: 'pending', label: 'No release' };
  }
  if (installedVer) {
    if (isRemoteVersionNewer(installedVer, rel.tag)) {
      return { type: 'update', label: 'Update' };
    }
    return { type: 'installed', label: 'Installed' };
  }
  if (dl || onDevice) {
    const isNewer =
      dl &&
      ((rel.assetId && dl.assetId && dl.assetId !== rel.assetId) ||
        dl.tag !== rel.tag);
    return isNewer
      ? { type: 'update', label: 'Update' }
      : { type: 'installed', label: 'Downloaded' };
  }
  return { type: 'ready', label: rel.tag || 'Get' };
}

function getDownloadItems() {
  return isAndroidBridge() ? androidDownloads : webDownloads;
}

function updateTabCounts() {
  allCount.textContent = APPS.length;
  const updateApps = APPS.filter((a) => getAppStatus(a).type === 'update');
  updatesCount.textContent = updateApps.length;
  const visibleDownloads = getDownloadItems().filter((i) => !trashedIds.includes(getItemKey(i)));
  downloadsCount.textContent = visibleDownloads.length;

  if (updateApps.length > 0 && currentFilter !== 'downloads') {
    globalUpdateMsg.textContent =
      updateApps.length === 1
        ? `Update available for ${updateApps[0].name}`
        : `${updateApps.length} app updates available`;
    globalUpdateBanner.classList.remove('hidden');
  } else {
    globalUpdateBanner.classList.add('hidden');
  }
}

function setFilter(filter) {
  currentFilter = filter;
  document.querySelectorAll('.tab').forEach((t) => {
    const active = t.dataset.filter === filter;
    t.classList.toggle('active', active);
    t.setAttribute('aria-selected', String(active));
  });
  renderCurrentView();
}

function renderCurrentView() {
  updateTabCounts();
  if (currentFilter === 'downloads') {
    appGrid.classList.add('hidden');
    downloadsView.classList.remove('hidden');
    renderDownloadsView();
  } else {
    downloadsView.classList.add('hidden');
    appGrid.classList.remove('hidden');
    renderGrid();
  }
}

function renderGrid() {
  const updateApps = APPS.filter((a) => getAppStatus(a).type === 'update');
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

function renderDownloadsView() {
  const items = [...getDownloadItems()].sort((a, b) => (b.startedAt || 0) - (a.startedAt || 0));
  downloadsView.innerHTML = '';

  if (items.length === 0) {
    downloadsView.innerHTML = `
      <div class="empty-state">
        No downloads yet. Tap any app icon to download its APK.
      </div>
    `;
    return;
  }

  const activeItems = items.filter(
    (i) => (i.state === 'downloading' || i.state === 'paused') && !trashedIds.includes(getItemKey(i))
  );
  const completedItems = items.filter(
    (i) => i.state !== 'downloading' && i.state !== 'paused' && !trashedIds.includes(getItemKey(i))
  );
  const trashedItems = items.filter((i) => trashedIds.includes(getItemKey(i)));

  if (activeItems.length > 0) {
    const title = document.createElement('h3');
    title.className = 'downloads-section-title';
    title.textContent = `Downloading (${activeItems.length})`;
    downloadsView.appendChild(title);

    const list = document.createElement('div');
    list.className = 'download-list';
    activeItems.forEach((item) => list.appendChild(createDownloadRow(item, true, false)));
    downloadsView.appendChild(list);
  }

  if (completedItems.length > 0) {
    const title = document.createElement('h3');
    title.className = 'downloads-section-title';
    title.textContent = `Downloaded on Device (${completedItems.length})`;
    downloadsView.appendChild(title);

    const list = document.createElement('div');
    list.className = 'download-list';
    completedItems.forEach((item) => list.appendChild(createDownloadRow(item, false, false)));
    downloadsView.appendChild(list);
  }

  if (trashedItems.length > 0) {
    const title = document.createElement('h3');
    title.className = 'downloads-section-title';
    title.textContent = `Trash (${trashedItems.length})`;
    downloadsView.appendChild(title);

    const list = document.createElement('div');
    list.className = 'download-list';
    trashedItems.forEach((item) => list.appendChild(createDownloadRow(item, false, true)));
    downloadsView.appendChild(list);
  }
}

function createDownloadRow(item, isActive, isTrashed) {
  const app = APPS.find((a) => a.id === item.appId) || {
    id: item.appId,
    name: item.fileName || 'APK Download',
    repo: 'BGS-studio',
    gradient: 'linear-gradient(135deg, #38bdf8, #6366f1)',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`
  };

  const total = item.total || 0;
  const bytes = item.bytes || 0;
  const pct = total > 0 ? Math.min(100, Math.round((bytes / total) * 100)) : 0;
  const rowId = getItemKey(item);
  const menuOpen = openItemMenuId === rowId;

  const row = document.createElement('div');
  row.className = 'download-item';

  const statusText = isActive
    ? `${formatBytes(bytes)} / ${total > 0 ? formatBytes(total) : '—'} • ${pct}%`
    : item.state === 'failed'
      ? 'Download failed'
      : isTrashed
        ? `${formatBytes(total || bytes)} • In Trash`
        : `${formatBytes(total || bytes)} • Downloaded in Downloads/${item.fileName}`;

  const itemMenuHtml = isActive
    ? `<button class="menu-item danger" data-item-action="cancel" type="button">Cancel Download</button>`
    : isTrashed
      ? `<button class="menu-item" data-item-action="restore" type="button">Restore</button>
         <button class="menu-item danger" data-item-action="delete" type="button">Delete Permanently</button>`
      : `${isAndroidBridge() && item.state === 'completed' ? `<button class="menu-item" data-item-action="install" type="button">Install APK</button>` : ''}
         <button class="menu-item" data-item-action="redownload" type="button">Re-download</button>
         <button class="menu-item" data-item-action="repo" type="button">Open GitHub Release</button>
         <div class="menu-divider"></div>
         <button class="menu-item" data-item-action="trash" type="button">Move to Trash</button>
         <button class="menu-item danger" data-item-action="delete" type="button">Delete Permanently</button>`;

  row.innerHTML = `
    <div class="download-item-icon">
      <div class="app-icon-tile" style="background: ${app.gradient}">${app.svg}</div>
    </div>
    <div class="download-item-body">
      <div class="download-item-top">
        <h4 class="download-item-title">${app.name}</h4>
        ${isActive ? `<span class="speed-pill">${formatSpeed(item.speedBps)}</span>` : ''}
      </div>
      <p class="download-item-meta">${statusText}</p>
      ${isActive ? `<div class="progress-track"><div class="progress-fill" style="width: ${pct}%"></div></div>` : ''}
    </div>
    <div class="download-item-actions">
      ${!isActive && !isTrashed && item.state === 'completed' && isAndroidBridge() ? `<button class="install-pill-btn" type="button">Install</button>` : ''}
      ${isTrashed ? `<button class="restore-pill-btn" type="button">Restore</button>` : ''}
      <div class="menu-anchor">
        <button class="icon-btn item-more-btn" type="button" aria-label="Options">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <circle cx="12" cy="5" r="2" />
            <circle cx="12" cy="12" r="2" />
            <circle cx="12" cy="19" r="2" />
          </svg>
        </button>
        <div class="dropdown-menu ${menuOpen ? '' : 'hidden'}" role="menu">
          ${itemMenuHtml}
        </div>
      </div>
    </div>
  `;

  const installBtn = row.querySelector('.install-pill-btn');
  if (installBtn) {
    installBtn.addEventListener('click', () => {
      if (isAndroidBridge()) window.BgsAndroid.installDownload(item.downloadId);
    });
  }

  const restoreBtn = row.querySelector('.restore-pill-btn');
  if (restoreBtn) {
    restoreBtn.addEventListener('click', () => handleDownloadItemAction('restore', item, app));
  }

  const moreItemBtn = row.querySelector('.item-more-btn');
  moreItemBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    openItemMenuId = openItemMenuId === rowId ? null : rowId;
    renderDownloadsView();
  });

  row.querySelectorAll('[data-item-action]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openItemMenuId = null;
      handleDownloadItemAction(btn.dataset.itemAction, item, app);
    });
  });

  return row;
}

function handleDownloadItemAction(action, item, app) {
  const key = getItemKey(item);
  if (action === 'trash') {
    if (!trashedIds.includes(key)) {
      trashedIds.push(key);
      saveJson(TRASH_KEY, trashedIds);
    }
    showToast('Moved to Trash');
    renderCurrentView();
    return;
  }
  if (action === 'restore') {
    trashedIds = trashedIds.filter((id) => id !== key);
    saveJson(TRASH_KEY, trashedIds);
    showToast('Restored from Trash');
    renderCurrentView();
    return;
  }
  if (action === 'cancel' || action === 'delete') {
    trashedIds = trashedIds.filter((id) => id !== key);
    saveJson(TRASH_KEY, trashedIds);
    if (isAndroidBridge()) {
      if (action === 'delete' && window.BgsAndroid.deletePermanently) {
        window.BgsAndroid.deletePermanently(item.downloadId);
      } else {
        window.BgsAndroid.cancelDownload(item.downloadId);
      }
    } else {
      webDownloads = webDownloads.filter((d) => d.id !== item.id);
      saveJson(WEB_DOWNLOADS_KEY, webDownloads);
    }
    if (downloadedData[app.id]) {
      delete downloadedData[app.id];
      saveJson(DOWNLOADED_KEY, downloadedData);
    }
    showToast(action === 'cancel' ? 'Download cancelled' : 'Deleted permanently');
    renderCurrentView();
    return;
  }
  if (action === 'install' && isAndroidBridge()) {
    window.BgsAndroid.installDownload(item.downloadId);
    return;
  }
  if (action === 'redownload') {
    startAppDownload(app.id);
    return;
  }
  if (action === 'repo') {
    window.open(`https://github.com/${GITHUB_OWNER}/${app.repo}/releases/latest`, '_blank', 'noopener,noreferrer');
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

function startAppDownload(appId) {
  const app = APPS.find((a) => a.id === appId);
  const rel = app ? getRelease(app) : null;
  if (!rel || !rel.downloadUrl) return;

  downloadedData[appId] = {
    tag: rel.tag,
    assetId: rel.assetId || null,
    downloadedAt: new Date().toISOString()
  };
  saveJson(DOWNLOADED_KEY, downloadedData);

  const fileName = rel.assetName || `${app.name}.apk`;
  if (isAndroidBridge()) {
    window.BgsAndroid.startDownload(appId, rel.downloadUrl, fileName);
  } else {
    webDownloads.unshift({
      id: `${appId}-${Date.now()}`,
      appId,
      fileName,
      url: rel.downloadUrl,
      state: 'completed',
      bytes: rel.size || 0,
      total: rel.size || 0,
      startedAt: Date.now()
    });
    saveJson(WEB_DOWNLOADS_KEY, webDownloads);
    const a = document.createElement('a');
    a.href = rel.downloadUrl;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  setFilter('downloads');
  showToast(`Downloading ${fileName}...`);
}

document.getElementById('downloadBtn').addEventListener('click', (e) => {
  if (!activeAppId) return;
  if (isAndroidBridge()) {
    e.preventDefault();
  }
  startAppDownload(activeAppId);
  closeModal();
});

closeModalBtn.addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', (e) => {
  if (e.target === modalBackdrop) closeModal();
});

closeAboutBtn.addEventListener('click', () => aboutBackdrop.classList.add('hidden'));
aboutBackdrop.addEventListener('click', (e) => {
  if (e.target === aboutBackdrop) aboutBackdrop.classList.add('hidden');
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
    aboutBackdrop.classList.add('hidden');
    moreMenu.classList.add('hidden');
    openItemMenuId = null;
  }
});

// Topbar 3-dots menu
moreBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  const isHidden = moreMenu.classList.toggle('hidden');
  moreBtn.setAttribute('aria-expanded', String(!isHidden));
});

document.addEventListener('click', () => {
  moreMenu.classList.add('hidden');
  moreBtn.setAttribute('aria-expanded', 'false');
  if (openItemMenuId !== null) {
    openItemMenuId = null;
    if (currentFilter === 'downloads') renderDownloadsView();
  }
});

moreMenu.querySelectorAll('.menu-item').forEach((item) => {
  item.addEventListener('click', (e) => {
    e.stopPropagation();
    moreMenu.classList.add('hidden');
    const action = item.dataset.action;
    if (action === 'check-updates') {
      syncAllReleases(true);
    } else if (action === 'update-settings') {
      if (isAndroidBridge() && window.BgsAndroid.openUpdateSettings) {
        window.BgsAndroid.openUpdateSettings();
      } else {
        setFilter('updates');
      }
    } else if (action === 'open-downloads') {
      setFilter('downloads');
    } else if (action === 'clear-downloads') {
      if (isAndroidBridge()) {
        window.BgsAndroid.clearCompleted();
      } else {
        webDownloads = [];
        saveJson(WEB_DOWNLOADS_KEY, webDownloads);
      }
      renderCurrentView();
      showToast('Cleared completed downloads');
    } else if (action === 'reset-installed') {
      downloadedData = {};
      saveJson(DOWNLOADED_KEY, downloadedData);
      renderCurrentView();
      showToast('Reset installed status badges');
    } else if (action === 'about') {
      aboutBackdrop.classList.remove('hidden');
    }
  });
});

viewUpdatesBtn.addEventListener('click', () => setFilter('updates'));

document.querySelectorAll('.tab').forEach((tab) => {
  tab.addEventListener('click', () => setFilter(tab.dataset.filter));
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
  refreshDeviceInstalledApps();
  if (!navigator.onLine) {
    syncStatus.textContent = 'Offline • showing saved versions';
    renderCurrentView();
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
  renderCurrentView();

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

window.onAndroidDownloadsUpdate = (list) => {
  androidDownloads = Array.isArray(list) ? list : [];
  updateTabCounts();
  if (currentFilter === 'downloads') {
    renderDownloadsView();
  }
};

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

refreshDeviceInstalledApps();
renderCurrentView();
syncAllReleases(false);
if (isAndroidBridge()) {
  window.BgsAndroid.refreshDownloads();
}
