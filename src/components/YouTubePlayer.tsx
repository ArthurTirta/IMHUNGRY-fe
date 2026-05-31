import {
  forwardRef,
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { loadYouTubeIframeApi } from "@/lib/youtube-api";

export type YouTubePlayerHandle = {
  seekTo: (seconds: number) => void;
  play: () => void;
  pause: () => void;
  getCurrentTime: () => number;
};

type Props = {
  videoId: string;
  className?: string;
  onReady?: () => void;
  /** Dipanggil setiap kali state player berubah (1=playing, 2=paused, 0=ended) */
  onStateChange?: (state: number) => void;
};

export const YouTubePlayer = forwardRef<YouTubePlayerHandle, Props>(
  function YouTubePlayer({ videoId, className, onReady, onStateChange }, ref) {
    const containerId = `yt-${useId().replace(/:/g, "")}`;
    const playerRef = useRef<YT.Player | null>(null);
    const readyRef = useRef(false);
    const onReadyRef = useRef(onReady);
    const onStateChangeRef = useRef(onStateChange);
    const [apiError, setApiError] = useState(false);

    useEffect(() => { onReadyRef.current = onReady; }, [onReady]);
    useEffect(() => { onStateChangeRef.current = onStateChange; }, [onStateChange]);

    useImperativeHandle(ref, () => ({
      seekTo(seconds: number) {
        const player = playerRef.current;
        if (!player || !readyRef.current) return;
        const t = Math.max(0, Math.floor(seconds));
        player.seekTo(t, true);
        player.playVideo();
      },
      play() { playerRef.current?.playVideo(); },
      pause() { playerRef.current?.pauseVideo(); },
      getCurrentTime() {
        return playerRef.current?.getCurrentTime() ?? 0;
      },
    }));

    // Mount: load API + buat player
    useEffect(() => {
      let destroyed = false;

      loadYouTubeIframeApi()
        .then(() => {
          if (destroyed || !window.YT?.Player) return;

          playerRef.current = new window.YT.Player(containerId, {
            videoId,
            width: "100%",
            height: "100%",
            playerVars: {
              rel: 0,
              modestbranding: 1,
              playsinline: 1,
            },
            events: {
              onReady: () => {
                if (destroyed) return;
                readyRef.current = true;
                onReadyRef.current?.();
              },
              onStateChange: (e: { data: number }) => {
                if (!destroyed) onStateChangeRef.current?.(e.data);
              },
            },
          });
        })
        .catch(() => setApiError(true));

      return () => {
        destroyed = true;
        readyRef.current = false;
        try {
          playerRef.current?.destroy();
        } catch {
          /* ignore */
        }
        playerRef.current = null;
      };
    }, [containerId]);

    // Ganti video tanpa recreate player
    useEffect(() => {
      const player = playerRef.current;
      if (!player || !readyRef.current || !videoId) return;
      player.loadVideoById(videoId);
    }, [videoId]);

    if (apiError) {
      return (
        <div className={className}>
          <iframe
            src={`https://www.youtube.com/embed/${videoId}`}
            title="YouTube"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full"
          />
        </div>
      );
    }

    return (
      <div className={className}>
        <div id={containerId} className="absolute inset-0 w-full h-full" />
      </div>
    );
  },
);
