import React, { useState } from 'react';

interface ProjectVideoProps {
  url: string;
  title: string;
  poster?: string;
}

/** Turns YouTube / Loom / Google Drive share links into embeddable URLs. */
export function getVideoEmbedUrl(url: string): string | null {
  const youtube = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/i
  );
  if (youtube) return `https://www.youtube-nocookie.com/embed/${youtube[1]}?rel=0`;

  const loom = url.match(/loom\.com\/(?:share|embed)\/([\w-]+)/i);
  if (loom) return `https://www.loom.com/embed/${loom[1]}`;

  const drive = url.match(/drive\.google\.com\/file\/d\/([\w-]+)/i);
  if (drive) return `https://drive.google.com/file/d/${drive[1]}/preview`;

  return null;
}

function resolveAssetUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
}

export const ProjectVideo: React.FC<ProjectVideoProps> = ({ url, title, poster }) => {
  const [hasError, setHasError] = useState(false);
  const embedUrl = getVideoEmbedUrl(url);

  // A missing local file simply hides the player instead of showing a broken box
  if (hasError) return null;

  return (
    <div
      data-testid="project-video"
      className="overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-950 aspect-video"
    >
      {embedUrl ? (
        <iframe
          src={embedUrl}
          title={title}
          loading="lazy"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="h-full w-full"
        />
      ) : (
        <video
          src={resolveAssetUrl(url)}
          poster={poster ? resolveAssetUrl(poster) : undefined}
          controls
          playsInline
          preload="metadata"
          onError={() => setHasError(true)}
          className="h-full w-full object-contain"
        >
          {title}
        </video>
      )}
    </div>
  );
};
