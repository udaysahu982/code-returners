export const API_BASE = 'http://localhost:8080/api/chapter';

// Cloudinary PDF link -> link that forces a download instead of opening in the browser.
// Local preview links (blob:) and other URLs are returned unchanged.
export const pdfDownloadUrl = (url) =>
  url && url.includes('/upload/') ? url.replace('/upload/', '/upload/fl_attachment/') : url;

// Turns any common YouTube link into an embeddable URL. Returns null if it is not valid.
export const getYouTubeEmbedUrl = (link) => {
  if (!link) return null;
  try {
    const url = new URL(link.trim());
    const host = url.hostname.replace(/^(www\.|m\.)/, '');
    let id = null;

    if (host === 'youtu.be') {
      id = url.pathname.slice(1).split('/')[0];
    } else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
      if (url.pathname === '/watch') {
        id = url.searchParams.get('v');
      } else {
        const m = url.pathname.match(/^\/(embed|shorts|live)\/([^/?]+)/);
        if (m) id = m[2];
      }
    }
    return id && /^[\w-]{6,}$/.test(id) ? `https://www.youtube.com/embed/${id}` : null;
  } catch {
    return null;
  }
};