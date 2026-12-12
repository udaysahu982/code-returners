export const API_BASE = 'http://localhost:8080/api/chapter';

// Link to the PDF of a section item (opens in browser, or downloads)
export const pdfUrl = (id, download = false) =>
  `${API_BASE}/sectionItem/${id}/pdf${download ? '?download=true' : ''}`;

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
