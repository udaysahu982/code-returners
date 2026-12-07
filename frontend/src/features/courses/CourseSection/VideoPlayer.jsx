import React from 'react';
import { getVideoSource } from './getVideoSource';

const frame = 'mt-4 aspect-video w-full overflow-hidden rounded-xl bg-black shadow';

const VideoPlayer = ({ url, title }) => {
  const source = getVideoSource(url);
  if (!source) return null;

  if (source.type === 'iframe') {
    return (
      <div className={frame}>
        <iframe
          src={source.src}
          title={title || 'Lesson video'}
          className="h-full w-full"
          allow="encrypted-media; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  if (source.type === 'file') {
    return (
      <div className={frame}>
        <video
          src={source.src}
          controls
          preload="metadata"
          controlsList="nodownload"
          className="h-full w-full"
        />
      </div>
    );
  }

  return (
    <a
      href={source.src}
      target="_blank"
      rel="noreferrer"
      className="mt-4 inline-block rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
    >
      ▶ Watch video
    </a>
  );
};

export default VideoPlayer;