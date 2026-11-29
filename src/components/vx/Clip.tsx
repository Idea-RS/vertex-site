import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';
import { ClipSlot } from './primitives';
import { cn } from '@/lib/utils';

/*
 * At most two clips play at once (a phone can have several on screen). A clip asks to play when it comes on screen
 * and stops when it leaves; a clip that asked while two were playing starts when one of them stops.
 */
const playing = new Set<HTMLVideoElement>();
const waiting = new Set<HTMLVideoElement>();
const MAX = 2;
function want(v: HTMLVideoElement) {
  if (playing.has(v)) return;
  if (playing.size < MAX) {
    playing.add(v);
    waiting.delete(v);
    void v.play().catch(() => playing.delete(v));
  } else waiting.add(v);
}
function drop(v: HTMLVideoElement) {
  waiting.delete(v);
  if (!playing.delete(v)) return;
  v.pause();
  const next = waiting.values().next().value as HTMLVideoElement | undefined;
  if (next) want(next);
}

/**
 * A demo clip in its own inset frame. Until a recording exists (DEFERRED 1) it is a ClipSlot. With `src`, the video
 * plays muted and looping only while it is on screen, and shows its poster otherwise (and always, under reduced motion).
 */
export function Clip({ label, src, poster, className }: { label: string; src?: string; poster?: string; className?: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const v = video.current;
    if (!v || reduce) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? want(v) : drop(v)), { threshold: 0.25 });
    io.observe(v);
    return () => { io.disconnect(); drop(v); };
  }, [reduce, src]);
  return (
    <div className={cn('relative overflow-hidden border border-[var(--line)] bg-[var(--paper-3)] shadow-[0_24px_48px_-32px_rgba(20,18,16,0.45)]', className)}>
      {src
        ? <video ref={video} className="size-full object-cover" src={src} poster={poster} muted loop playsInline preload="none" aria-label={label} />
        : <ClipSlot label={label} note="Screen recording from the live demo goes here." />}
    </div>
  );
}
