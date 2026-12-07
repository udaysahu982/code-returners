const YOUTUBE_HOSTS = ['youtube.com', 'm.youtube.com'];

export const getVideoSource = (url) => {
  if (!url) return null;

  try {
    const { hostname, pathname, searchParams } = new URL(url);
    const host = hostname.replace('www.', '');
    const parts = pathname.split('/').filter(Boolean);

    if (YOUTUBE_HOSTS.includes(host)) {
      const id = searchParams.get('v') || parts[1];
      if (id) return { type: 'iframe', src: `https://www.youtube.com/embed/${id}?rel=0` };
    }

    if (host === 'youtu.be' && parts[0]) {
      return { type: 'iframe', src: `https://www.youtube.com/embed/${parts[0]}?rel=0` };
    }

    if (host === 'vimeo.com' && parts[0]) {
      return { type: 'iframe', src: `https://player.vimeo.com/video/${parts[0]}` };
    }

    if (host === 'drive.google.com' && parts[0] === 'file' && parts[2]) {
      return { type: 'iframe', src: `https://drive.google.com/file/d/${parts[2]}/preview` };
    }

    if (/\.(mp4|webm|ogg|mov)$/i.test(pathname)) {
      return { type: 'file', src: url };
    }
  } catch {
    // invalid URL, fall through to plain link
  }

  return { type: 'link', src: url };
};