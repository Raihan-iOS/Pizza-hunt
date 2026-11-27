import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react"
import { asset } from "@/lib/asset"

const VIDEO_SRC = asset("/hero/hero.mp4")
const AUDIO_SRC = asset("/hero/soundtrack.mp3")
const POSTER_SRC = asset("/hero/poster.jpg")

const PRELOAD_URLS = [
  POSTER_SRC,
  AUDIO_SRC,
  VIDEO_SRC,
  asset("/menu/menu-pepperoni.jpg"),
  asset("/menu/menu-garden.jpg"),
  asset("/menu/menu-bbq.jpg"),
  asset("/menu/menu-margherita.jpg"),
]

type ExperienceContextValue = {
  entered: boolean
  loading: boolean
  progress: number
  soundOn: boolean
  hasVideo: boolean
  videoRef: React.RefObject<HTMLVideoElement | null>
  audioRef: React.RefObject<HTMLAudioElement | null>
  enterExperience: () => void
  toggleSound: () => void
  setSoundOn: (on: boolean) => void
}

const ExperienceContext = createContext<ExperienceContextValue | null>(null)

async function preloadAsset(url: string) {
  if (url.endsWith(".mp3") || url.endsWith(".mp4") || url.endsWith(".webm")) {
    const res = await fetch(url)
    if (!res.ok) throw new Error(`Failed ${url}`)
    await res.blob()
    return
  }
  await new Promise<void>((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve()
    img.onerror = () => reject(new Error(`Failed ${url}`))
    img.src = url
  })
}

export function ExperienceProvider({ children }: { children: ReactNode }) {
  const [entered, setEntered] = useState(false)
  const [loading, setLoading] = useState(true)
  const [progress, setProgress] = useState(0)
  const [soundOn, setSoundOn] = useState(true)
  const [hasVideo, setHasVideo] = useState(false)
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    let cancelled = false
    let done = 0

    const tick = () => {
      done += 1
      if (!cancelled) {
        setProgress(Math.round((done / PRELOAD_URLS.length) * 100))
      }
    }

    ;(async () => {
      for (const url of PRELOAD_URLS) {
        try {
          await preloadAsset(url)
          if (url === VIDEO_SRC && !cancelled) setHasVideo(true)
        } catch {
          /* keep going — poster/audio may still work */
        } finally {
          tick()
        }
      }
      if (!cancelled) {
        setProgress(100)
        setLoading(false)
      }
    })()

    return () => {
      cancelled = true
    }
  }, [])

  const syncPlayback = useCallback(async (playSound: boolean) => {
    const video = videoRef.current
    const audio = audioRef.current

    if (video) {
      video.muted = true
      video.loop = true
      try {
        await video.play()
      } catch {
        /* ignore until gesture */
      }
    }

    if (!audio) return

    if (playSound) {
      audio.volume = 0.35
      audio.loop = true
      try {
        await audio.play()
      } catch {
        /* browsers may still block — user can toggle */
      }
    } else {
      audio.pause()
    }
  }, [])

  const enterExperience = useCallback(() => {
    setEntered(true)
    setSoundOn(true)
    // Play in the same user-gesture turn
    void syncPlayback(true)
    // Retry shortly after paint when video node mounts
    window.setTimeout(() => {
      void syncPlayback(true)
    }, 120)
  }, [syncPlayback])

  const toggleSound = useCallback(() => {
    setSoundOn((prev) => {
      const next = !prev
      void syncPlayback(next)
      return next
    })
  }, [syncPlayback])

  useEffect(() => {
    if (!entered) return
    void syncPlayback(soundOn)
  }, [entered, soundOn, hasVideo, syncPlayback])

  const value = useMemo(
    () => ({
      entered,
      loading,
      progress,
      soundOn,
      hasVideo,
      videoRef,
      audioRef,
      enterExperience,
      toggleSound,
      setSoundOn,
    }),
    [entered, loading, progress, soundOn, hasVideo, enterExperience, toggleSound]
  )

  return (
    <ExperienceContext.Provider value={value}>{children}</ExperienceContext.Provider>
  )
}

export function useExperience() {
  const ctx = useContext(ExperienceContext)
  if (!ctx) throw new Error("useExperience must be used within ExperienceProvider")
  return ctx
}
