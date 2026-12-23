interface VideoEmbedProps {
  videoId: string;
  title: string;
  className?: string;
}

/** Privacy-enhanced YouTube embed that loads lazily. */
export function VideoEmbed({ videoId, title, className }: VideoEmbedProps) {
  return (
    <div className={`aspect-video w-full overflow-hidden rounded-[2px] bg-[#0D0D0E] ${className ?? ''}`}>
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${videoId}`}
        title={title}
        allow='accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
        referrerPolicy='strict-origin-when-cross-origin'
        allowFullScreen
        loading='lazy'
        className='h-full w-full border-0'
      />
    </div>
  );
}
