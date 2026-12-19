"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/cn";

const heroVideoSrc = "/images/abitim/hero/home-hero-living.mp4";

type NetworkInformationLike = { saveData?: boolean };

function getMotionQuery() {
  return window.matchMedia("(prefers-reduced-motion: reduce)");
}

function subscribeToMotionPreference(onChange: () => void) {
  const query = getMotionQuery();
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function canPlayFilm() {
  const connection = (
    navigator as Navigator & { connection?: NetworkInformationLike }
  ).connection;
  return !getMotionQuery().matches && !connection?.saveData;
}

function canPlayFilmOnServer() {
  return false;
}

/**
 * Living-photograph layer over the hero still. Mounted only after hydration
 * when motion is welcome and data-saving is off, so reduced-motion visitors
 * never download the film and the poster image stays the LCP element. Fades
 * in once frames are actually playing; on error it unmounts back to the still.
 */
export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const allowed = useSyncExternalStore(
    subscribeToMotionPreference,
    canPlayFilm,
    canPlayFilmOnServer,
  );
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const active = allowed && !failed;

  useEffect(() => {
    if (!active) return;
    const video = videoRef.current;
    if (!video) return;
    const motionQuery = getMotionQuery();

    const play = () => {
      if (motionQuery.matches || document.hidden) return;
      video.muted = true;
      void video.play().catch(() => {});
    };

    play();

    const onMotionChange = () => {
      if (motionQuery.matches) {
        video.pause();
        setPlaying(false);
      } else {
        play();
      }
    };
    const onVisibilityChange = () => {
      if (document.hidden) video.pause();
      else play();
    };

    motionQuery.addEventListener("change", onMotionChange);
    document.addEventListener("visibilitychange", onVisibilityChange);

    const observer =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(
            ([entry]) => {
              if (entry.isIntersecting) play();
              else video.pause();
            },
            { threshold: 0.01 },
          );
    observer?.observe(video);

    return () => {
      motionQuery.removeEventListener("change", onMotionChange);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      observer?.disconnect();
    };
  }, [active]);

  if (!active) return null;

  return (
    <video
      ref={videoRef}
      aria-hidden="true"
      tabIndex={-1}
      muted
      loop
      autoPlay
      playsInline
      preload="auto"
      disablePictureInPicture
      onPlaying={() => setPlaying(true)}
      onError={() => setFailed(true)}
      className={cn(
        "pointer-events-none absolute inset-0 size-full object-cover object-[55%_50%] transition-opacity duration-700 ease-out-soft md:object-[50%_58%] lg:object-[50%_62%]",
        playing ? "opacity-100" : "opacity-0",
      )}
      data-hero-video={playing ? "playing" : "loading"}
    >
      <source src={heroVideoSrc} type="video/mp4" />
    </video>
  );
}
