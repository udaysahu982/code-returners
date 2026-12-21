import React from 'react';
import { getYouTubeEmbedUrl } from '../../instructor/EditCourse/media';

/**
 * url   : uploaded video (Cloudinary link, or a local preview URL)
 * ytUrl : YouTube link (any normal YouTube URL)
 * Renders whichever of the two exist. Renders nothing if both are empty.
 */
const VideoPlayer = ({ url, ytUrl, title = 'Lesson', label, ytLabel }) => {
  const embed = getYouTubeEmbedUrl(ytUrl);
  if (!url && !embed) return null;

  return (
    <div className="mt-4 space-y-4">
      {url && (
        <div>
          {label && <p className="mb-1 text-xs font-medium text-slate-500">{label}</p>}
          <video
            key={url}
            src={url}
            controls
            preload="metadata"
            className="w-full rounded-lg bg-black"
          />
        </div>
      )}

      {embed && (
        <div>
          {ytLabel && <p className="mb-1 text-xs font-medium text-slate-500">{ytLabel}</p>}
          <div className="aspect-video w-full overflow-hidden rounded-lg bg-black">
            <iframe
              src={embed}
              title={`${title} (YouTube)`}
              className="h-full w-full"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default VideoPlayer;
