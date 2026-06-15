import React, { useState } from 'react';
import MediaUploader from './MediaUploader';

// A YouTube video can't have an arbitrary frame grabbed (the iframe is
// cross-origin, so canvas capture is blocked). But YouTube auto-generates a
// handful of fixed frames we *can* offer: the chosen thumbnail plus three
// frames at roughly 25% / 50% / 75% through the video. All are 16:9.
const isRawVideo = (v) => v && /\.(mp4|webm|ogg)|data:video/i.test(v);

const ytFrameOptions = (videoId) => [
  { key: '', label: 'Auto', url: '' },
  { key: 'maxresdefault', label: 'HD', url: `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg` },
  { key: 'mq1', label: '25%', url: `https://img.youtube.com/vi/${videoId}/mq1.jpg` },
  { key: 'mq2', label: '50%', url: `https://img.youtube.com/vi/${videoId}/mq2.jpg` },
  { key: 'mq3', label: '75%', url: `https://img.youtube.com/vi/${videoId}/mq3.jpg` },
];

const VideoThumbnailPicker = ({ videoId, customCover, onChange, native }) => {
  // Track frame URLs that 404 (e.g. maxresdefault on SD uploads) so we can hide them.
  const [hidden, setHidden] = useState({});

  const raw = isRawVideo(videoId);
  const canOfferFrames = videoId && !raw;
  const options = canOfferFrames ? ytFrameOptions(videoId) : [];

  return (
    <div className="form-group glass-panel" style={{ padding: '1rem', marginTop: '1rem' }}>
      <label style={{ color: '#fff', fontSize: '1.1rem', marginBottom: '0.25rem', display: 'block', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem' }}>
        Video Thumbnail
      </label>

      {native && (
        <p style={{ fontSize: '0.78rem', color: '#fbbf24', margin: '0.5rem 0 0' }}>
          ⚠ This video is set to native embed, so it shows YouTube's own player and these thumbnails are ignored. Turn off the native toggle to use them.
        </p>
      )}

      {canOfferFrames && (
        <>
          <p style={{ fontSize: '0.8rem', color: '#9ca3af', margin: '0.6rem 0' }}>
            Pick a frame from the video, or set a fully custom image below.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
            {options.map((opt) => {
              if (opt.key && hidden[opt.key]) return null;
              const isSelected = opt.key === ''
                ? !customCover
                : customCover === opt.url;
              return (
                <button
                  key={opt.key || 'auto'}
                  type="button"
                  onClick={() => onChange(opt.url)}
                  title={opt.label}
                  style={{
                    position: 'relative',
                    width: '108px',
                    height: '61px',
                    borderRadius: '8px',
                    overflow: 'hidden',
                    padding: 0,
                    cursor: 'pointer',
                    background: '#000',
                    border: isSelected ? '2px solid #22c55e' : '2px solid rgba(255,255,255,0.12)',
                    boxShadow: isSelected ? '0 0 0 2px rgba(34,197,94,0.25)' : 'none',
                  }}
                >
                  {opt.key === '' ? (
                    <span style={{ display: 'flex', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center', color: '#9ca3af', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      Auto
                    </span>
                  ) : (
                    <img
                      src={opt.url}
                      alt={opt.label}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                      onError={() => setHidden((h) => ({ ...h, [opt.key]: true }))}
                    />
                  )}
                  <span style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'rgba(0,0,0,0.6)', color: '#fff', fontSize: '0.65rem', textAlign: 'center', padding: '1px 0' }}>
                    {opt.label}
                  </span>
                </button>
              );
            })}
          </div>
          <p style={{ fontSize: '0.72rem', color: '#6b7280', margin: '0.6rem 0 0' }}>
            "Auto" uses the best available thumbnail automatically. "HD" only appears for videos that have a high-res thumbnail.
          </p>
        </>
      )}

      {!canOfferFrames && (
        <p style={{ fontSize: '0.8rem', color: '#9ca3af', margin: '0.6rem 0' }}>
          Frame selection is only available for YouTube videos. Set a custom cover image below.
        </p>
      )}

      {/* Fully custom cover: paste a URL or upload an image. */}
      <div style={{ marginTop: '0.75rem' }}>
        <label style={{ display: 'block', color: '#d1d5db', fontSize: '0.85rem', marginBottom: '0.25rem' }}>
          Custom cover image (optional)
        </label>
        <MediaUploader currentUrl={customCover || ''} onAddMedia={(url) => onChange(url)} />
      </div>
    </div>
  );
};

export default VideoThumbnailPicker;
