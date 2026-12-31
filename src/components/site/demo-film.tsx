"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { film } from "@/lib/home";

const asks = (query: string) => window.matchMedia(query).matches;

/**
 * The film shown once a demo request has arrived: how the platform is used with each offer. It is mounted while the request
 * leaves, so it loads meanwhile, and opens over the page. At its end the subscription page opens; « Fermer » stays here.
 * Never rendered on the server: it only exists after the visitor has sent the form.
 */
export function DemoFilm({ open, to, onClose, children }: { open: boolean; to: string; onClose: () => void; children: ReactNode }) {
  const router = useRouter();
  const box = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const head = useRef<HTMLHeadingElement>(null);
  const line = useRef<HTMLElement>(null);
  // A phone held upright gets the upright film; the choice holds for the whole showing.
  const [tall] = useState(() => asks("(max-width: 47.99rem) and (orientation: portrait)"));
  const [still] = useState(() => asks("(prefers-reduced-motion: reduce)"));
  const [held, setHeld] = useState(still);
  const [muted, setMuted] = useState(false);
  const [failed, setFailed] = useState(false);
  const cut = tall ? film.tall : film.wide;

  const play = useCallback(async () => {
    const shown = video.current;
    if (!shown) return;
    try {
      await shown.play();
    } catch (error) {
      if (!(error instanceof DOMException) || error.name !== "NotAllowedError") return;
      // The browser refuses the sound here: the film starts without it, « Activer le son » gives it back.
      shown.muted = true;
      await shown.play().catch(() => setHeld(true));
    }
  }, []);

  useEffect(() => {
    const dialog = box.current;
    const shown = video.current;
    if (!open || !dialog || !shown) return;
    dialog.showModal();
    head.current?.focus();
    shown.currentTime = 0;
    if (!still) void play();
    // Another tab in front: the film waits, the page never changes behind the visitor's back.
    let waiting = false;
    const away = () => {
      if (document.hidden) {
        waiting = !shown.paused;
        shown.pause();
      } else if (waiting) void play();
    };
    document.addEventListener("visibilitychange", away);
    return () => {
      document.removeEventListener("visibilitychange", away);
      shown.pause();
      dialog.close();
    };
  }, [open, play, still]);

  const toggle = () => (video.current?.paused ? void play() : video.current?.pause());

  return (
    <dialog
      className="film"
      ref={box}
      data-tall={tall}
      aria-labelledby="film-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <header className="film-head">
        <h2 className="headline" id="film-title" ref={head} tabIndex={-1}>
          {film.title}
        </h2>
        <div>
          {children}
          <p>{film.lead}</p>
        </div>
        <button type="button" className="quiet" onClick={onClose}>
          Fermer
        </button>
      </header>
      <div className="film-frame">
        <video
          ref={video}
          src={cut.src}
          width={cut.width}
          height={cut.height}
          poster={still ? cut.poster : undefined}
          preload="auto"
          playsInline
          disablePictureInPicture
          aria-label={film.label}
          onClick={toggle}
          onPlay={() => setHeld(false)}
          onPause={(event) => setHeld(!event.currentTarget.ended)}
          onVolumeChange={(event) => setMuted(event.currentTarget.muted)}
          onTimeUpdate={({ currentTarget: at }) => {
            if (line.current && at.duration) line.current.style.transform = `scaleX(${at.currentTime / at.duration})`;
          }}
          onError={() => setFailed(true)}
          onEnded={() => router.push(to)}
        />
        {failed ? (
          <p className="film-failed">{film.failed}</p>
        ) : (
          held && (
            <button type="button" className="film-start" onClick={toggle}>
              Lire la vidéo
            </button>
          )
        )}
        <i className="film-line" aria-hidden="true">
          <b ref={line} />
        </i>
      </div>
      <footer className="film-foot">
        {!failed && (
          <div className="film-keys">
            <button type="button" className="quiet" onClick={toggle}>
              {held ? "Lire" : "Pause"}
            </button>
            <button
              type="button"
              className="quiet"
              onClick={() => {
                if (video.current) video.current.muted = !muted;
              }}
            >
              {muted ? "Activer le son" : "Couper le son"}
            </button>
          </div>
        )}
        <Link className="action" href={to}>
          Souscrire
        </Link>
        {/* The licence of the music asks for this line wherever the film is shown. */}
        <p className="film-credit">
          Musique&nbsp;:{" "}
          <a href="https://www.scottbuckley.com.au/library/artemis/" target="_blank" rel="noopener noreferrer">
            «&nbsp;Artemis&nbsp;» de Scott Buckley
          </a>
          , sous licence{" "}
          <a href="https://creativecommons.org/licenses/by/4.0/deed.fr" target="_blank" rel="noopener noreferrer">
            CC BY 4.0
          </a>
        </p>
      </footer>
    </dialog>
  );
}
