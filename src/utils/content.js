import siteContentJson from '../data/siteContent.json';

const SITE_CONTENT_KEY = 'lundun_audio_site_content_v3';
const SITE_PREV_KEY = 'lundun_audio_site_prev_v3';
const REMOTE_API_PATH = '/api/content';

const isBrowser = typeof window !== 'undefined' && typeof window.fetch === 'function';

/**
 * Initializes site content in localStorage from json if not already present.
 * Also merges existing localStorage with any new JSON defaults.
 */
export const initContent = () => {
  const existing = localStorage.getItem(SITE_CONTENT_KEY);
  let content = siteContentJson;

  if (existing) {
    const parsed = JSON.parse(existing);

    // Migration: Remove Outlaws Season 2 as requested (it's slowing down the site)
    if (parsed.portfolio?.projects) {
      parsed.portfolio.projects = parsed.portfolio.projects.filter(p => p.brand !== 'Outlaws Season 2');
    }

    content = mergeContent(parsed, siteContentJson);
  }

  localStorage.setItem(SITE_CONTENT_KEY, JSON.stringify(content));
};

const isPlainObject = (v) => typeof v === 'object' && v !== null && !Array.isArray(v);

/**
 * Adds missing keys from `defaults` onto `existing` without overwriting any
 * existing values. Arrays and primitives in `existing` are preserved as-is —
 * only nested plain objects get recursively merged so newly-introduced
 * sub-keys can flow in.
 */
const mergeContent = (existing, defaults) => {
  if (!isPlainObject(existing) || !isPlainObject(defaults)) return existing;

  const result = { ...existing };
  for (const key in defaults) {
    if (!(key in result)) {
      result[key] = defaults[key];
    } else if (isPlainObject(result[key]) && isPlainObject(defaults[key])) {
      result[key] = mergeContent(result[key], defaults[key]);
    }
  }
  return result;
};

/**
 * Gets all site content from localStorage, merging with latest JSON defaults.
 */
export const getSiteContent = () => {
  initContent();
  const contentString = localStorage.getItem(SITE_CONTENT_KEY);
  if (!contentString) return siteContentJson;
  return JSON.parse(contentString);
};

/**
 * Gets content for a specific page.
 */
export const getPageContent = (pageKey) => {
  const content = getSiteContent();
  return content[pageKey] || siteContentJson[pageKey];
};

export const getPages = () => {
  const content = getSiteContent();
  return content.pages || content.customPages || [];
};

/**
 * Saves entire site content to localStorage.
 */
export const saveSiteContent = (contentObj) => {
  localStorage.setItem(SITE_CONTENT_KEY, JSON.stringify(contentObj));
};

/**
 * Saves a page's content snapshot (previous state) BEFORE overwriting.
 * Enables one-step undo per page.
 */
const saveSnapshot = (pageKey, currentPageData) => {
  const prevAll = localStorage.getItem(SITE_PREV_KEY);
  const prev = prevAll ? JSON.parse(prevAll) : {};
  prev[pageKey] = JSON.parse(JSON.stringify(currentPageData));
  localStorage.setItem(SITE_PREV_KEY, JSON.stringify(prev));
};

/**
 * Returns true if a previous snapshot exists for the given page.
 */
export const hasPreviousSnapshot = (pageKey) => {
  const prevAll = localStorage.getItem(SITE_PREV_KEY);
  if (!prevAll) return false;
  const prev = JSON.parse(prevAll);
  return !!prev[pageKey];
};

export const savePageContent = (pageKey, pageData) => {
  const content = getSiteContent();
  if (content[pageKey]) saveSnapshot(pageKey, content[pageKey]);
  content[pageKey] = pageData;
  saveSiteContent(content);
};

/**
 * Reverts a specific page to its previously saved state (before last save).
 */
export const revertPageToPrevious = (pageKey) => {
  const prevAll = localStorage.getItem(SITE_PREV_KEY);
  if (!prevAll) return null;
  const prev = JSON.parse(prevAll);
  if (!prev[pageKey]) return null;

  const content = getSiteContent();
  const restoredData = prev[pageKey];

  saveSnapshot(pageKey, content[pageKey]);
  content[pageKey] = restoredData;
  saveSiteContent(content);
  return restoredData;
};

/**
 * Resets a specific page's content to the original JSON defaults.
 */
export const resetPageToDefault = (pageKey) => {
  const content = getSiteContent();
  if (content[pageKey]) saveSnapshot(pageKey, content[pageKey]);
  content[pageKey] = JSON.parse(JSON.stringify(siteContentJson[pageKey]));
  saveSiteContent(content);
  return content[pageKey];
};

const remoteRequest = async (method, body) => {
  if (!isBrowser) return null;
  try {
    const response = await fetch(REMOTE_API_PATH, {
      method,
      headers: {
        'Content-Type': 'application/json'
      },
      body: body ? JSON.stringify(body) : undefined
    });
    if (!response.ok) return null;
    return response.json();
  } catch {
    return null;
  }
};

export const fetchRemoteContent = async () => {
  const result = await remoteRequest('GET');
  return result?.content ?? null;
};

export const initRemoteContent = async () => {
  const remoteContent = await fetchRemoteContent();
  if (!remoteContent) return null;

  const localContent = getSiteContent();
  if (JSON.stringify(remoteContent) !== JSON.stringify(localContent)) {
    saveSiteContent(remoteContent);
    window.dispatchEvent(new Event('site_content_updated'));
  }
  return remoteContent;
};

export const saveRemoteContent = async (contentObj) => {
  const result = await remoteRequest('POST', { content: contentObj });
  if (result && result.success) {
    window.dispatchEvent(new Event('site_content_updated'));
    return true;
  }
  return false;
};

export const saveRemotePageContent = async (pageKey, pageData) => {
  const content = getSiteContent();
  content[pageKey] = pageData;
  return saveRemoteContent(content);
};
