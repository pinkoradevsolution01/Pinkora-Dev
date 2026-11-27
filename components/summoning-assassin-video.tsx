'use client';

import { motion, useTransform, type MotionValue } from 'framer-motion';
import { useCallback, useEffect, useRef } from 'react';

type SummoningAssassinVideoProps = {
  progress: MotionValue<number>;
  stuntProgress: MotionValue<number>;
  reduced: boolean;
};

export function SummoningAssassinVideo({ progress, stuntProgress, reduced }: SummoningAssassinVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressRef = useRef(0);
  const hasEnteredStuntRef = useRef(false);
  const hasFinishedStuntRef = useRef(false);
  const pauseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const clipProgress = useTransform(progress, [.51, .83], [0, 1]);
  const opacity = useTransform(progress, [.49, .53, .83, .87], [0, 1, 1, 0]);

  const seekToProgress = useCallback((value: number) => {
    const video = videoRef.current;
    if (!video || !Number.isFinite(video.duration) || video.duration <= 0) return;

    const target = Math.min(Math.max(value, 0) * video.duration, Math.max(video.duration - .025, 0));
    if (Math.abs(video.currentTime - target) > .008) video.currentTime = target;
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reduced) return;

    video.pause();
    video.load();
    progressRef.current = progress.get();

    const updateStuntProgress = () => {
      if (Number.isFinite(video.duration) && video.duration > 0) {
        stuntProgress.set(Math.min(video.currentTime / video.duration, 1));
      }
    };

    // Native playback prevents Chromium from holding on a single decoded seek frame.
    const syncToScroll = () => {
      seekToProgress(clipProgress.get());
      if (progressRef.current >= .51 && progressRef.current <= .83) void video.play().catch(() => undefined);
    };
    video.addEventListener('loadedmetadata', syncToScroll);
    video.addEventListener('loadeddata', syncToScroll);
    video.addEventListener('canplay', syncToScroll);
    video.addEventListener('durationchange', syncToScroll);
    video.addEventListener('timeupdate', updateStuntProgress);
    video.addEventListener('seeked', updateStuntProgress);
    const markStuntFinished = () => {
      hasFinishedStuntRef.current = true;
      stuntProgress.set(1);
    };
    video.addEventListener('ended', markStuntFinished);
    let previousProgress = progress.get();
    const unsubscribe = progress.on('change', (value) => {
      const isInStuntWindow = value >= .51 && value <= .83;
      const delta = value - previousProgress;
      progressRef.current = value;
      previousProgress = value;

      if (!isInStuntWindow) {
        video.pause();
        if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);

        // Leaving below the stunt resets it for a deliberate new downward pass.
        // Leaving after the slash must preserve the finished smoke split and never replay.
        if (value < .49) {
          stuntProgress.set(0);
          hasEnteredStuntRef.current = false;
          hasFinishedStuntRef.current = false;
        }
        return;
      }

      if (hasFinishedStuntRef.current) return;

      if (!hasEnteredStuntRef.current) {
        hasEnteredStuntRef.current = true;
        seekToProgress(clipProgress.get());
        void video.play().catch(() => undefined);
      } else if (delta < 0) {
        // Upward scrolling pauses the scene and restores its matching frame.
        video.pause();
        seekToProgress(clipProgress.get());
      } else if (delta > 0 && video.paused) {
        // Only a downward scroll resumes the stunt.
        void video.play().catch(() => undefined);
      }

      // Once the visitor stops scrolling, stop the clip at its current frame.
      if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);
      pauseTimerRef.current = setTimeout(() => video.pause(), 220);
    });

    return () => {
      if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);
      video.pause();
      video.removeEventListener('loadedmetadata', syncToScroll);
      video.removeEventListener('loadeddata', syncToScroll);
      video.removeEventListener('canplay', syncToScroll);
      video.removeEventListener('durationchange', syncToScroll);
      video.removeEventListener('timeupdate', updateStuntProgress);
      video.removeEventListener('seeked', updateStuntProgress);
      video.removeEventListener('ended', markStuntFinished);
      unsubscribe();
    };
  }, [clipProgress, progress, reduced, seekToProgress, stuntProgress]);

  if (reduced) return null;

  return (
    <motion.figure className="manga-assassin-video" style={{ opacity }} aria-hidden="true">
      <video ref={videoRef} muted playsInline preload="auto" disablePictureInPicture>
        <source src="/videos/summoning-assassin-slash.mp4" type="video/mp4" />
      </video>
    </motion.figure>
  );
}
