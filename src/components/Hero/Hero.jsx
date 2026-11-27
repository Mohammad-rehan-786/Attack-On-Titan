import React, { useEffect, useRef, useState } from 'react'
import './Hero.css'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const Hero = () => {
  const [isLoaded, setIsLoaded] = useState(false)

  const sectionRef = useRef(null)
  const videoRef = useRef(null)

  const ch1TitleRef = useRef(null)
  const ch1SubRef = useRef(null)

  const ch2TitleRef = useRef(null)
  const ch2SubRef = useRef(null)

  const ch3TitleRef = useRef(null)
  const ch3SubRef = useRef(null)

  const overlayRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    const video = videoRef.current

    if (!section || !video) return

    let videoTrigger = null
    let timeline = null

    const setupHero = () => {
      if (!video.duration || !isFinite(video.duration)) return

      const duration = video.duration

      /*
       * =========================================
       * HERO SCROLL LENGTH
       * =========================================
       */

      const scrollLen = Math.min(
        Math.max(
          duration * 150,
          window.innerHeight * 3
        ),
        window.innerHeight * 8
      )

      section.style.height = `${scrollLen + window.innerHeight}px`

      /*
       * Start video from beginning
       */

      video.pause()

      try {
        video.currentTime = 0
      } catch (error) {
        console.warn('Unable to reset video:', error)
      }

      /*
       * =========================================
       * VIDEO SCROLL SCRUBBING
       * =========================================
       */

      videoTrigger = ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: `+=${scrollLen}`,
        scrub: true,

        onUpdate: (self) => {
          const time = Math.min(
            self.progress * duration,
            Math.max(duration - 0.01, 0)
          )

          if (isFinite(time)) {
            video.currentTime = time
          }
        },
      })

      /*
       * =========================================
       * CINEMATIC TEXT TIMELINE
       * =========================================
       */

      timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: `+=${scrollLen}`,
          scrub: 0.4,
        },

        defaults: {
          ease: 'power3.out',
        },
      })

      /*
       * =========================================
       * CHAPTER 1
       * =========================================
       */

      timeline.fromTo(
        ch1TitleRef.current,
        {
          opacity: 0,
          y: 60,
          filter: 'blur(12px)',
        },
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 0.12,
        },
        0.03
      )

      timeline.fromTo(
        ch1SubRef.current,
        {
          opacity: 0,
          y: 30,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.1,
        },
        0.10
      )

      timeline.to(
        [ch1TitleRef.current, ch1SubRef.current],
        {
          opacity: 0,
          y: -40,
          filter: 'blur(8px)',
          duration: 0.08,
        },
        0.24
      )

      /*
       * =========================================
       * CHAPTER 2
       * =========================================
       */

      timeline.fromTo(
        ch2TitleRef.current,
        {
          opacity: 0,
          letterSpacing: '0.5em',
          filter: 'blur(18px)',
        },
        {
          opacity: 1,
          letterSpacing: '0.2em',
          filter: 'blur(0px)',
          duration: 0.14,
        },
        0.30
      )

      timeline.fromTo(
        ch2SubRef.current,
        {
          opacity: 0,
          x: -40,
        },
        {
          opacity: 1,
          x: 0,
          duration: 0.1,
        },
        0.40
      )

      timeline.to(
        [ch2TitleRef.current, ch2SubRef.current],
        {
          opacity: 0,
          y: -30,
          duration: 0.08,
        },
        0.58
      )

      /*
       * =========================================
       * DARK TRANSITION
       * =========================================
       */

      timeline.fromTo(
        overlayRef.current,
        {
          opacity: 0.55,
        },
        {
          opacity: 0.10,
          duration: 0.15,
        },
        0.62
      )

      /*
       * =========================================
       * CHAPTER 3
       * =========================================
       */

      timeline.fromTo(
        ch3TitleRef.current,
        {
          opacity: 0,
          scale: 1.15,
          filter: 'blur(14px)',
        },
        {
          opacity: 1,
          scale: 1,
          filter: 'blur(0px)',
          duration: 0.16,
        },
        0.68
      )

      timeline.fromTo(
        ch3SubRef.current,
        {
          opacity: 0,
          y: 24,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.12,
        },
        0.80
      )

      /*
       * Refresh ScrollTrigger after setup
       */

      ScrollTrigger.refresh()
    }

    /*
     * =========================================
     * VIDEO LOADING
     * =========================================
     */

    if (video.readyState >= 1) {
      setupHero()
    } else {
      video.addEventListener(
        'loadedmetadata',
        setupHero,
        { once: true }
      )
    }

    /*
     * =========================================
     * CLEANUP
     * =========================================
     *
     * Only Hero's own animations are removed.
     */

    return () => {
      video.removeEventListener(
        'loadedmetadata',
        setupHero
      )

      if (videoTrigger) {
        videoTrigger.kill()
      }

      if (timeline) {
        timeline.scrollTrigger?.kill()
        timeline.kill()
      }
    }
  }, [])

  return (
    <section
      className="hero"
      ref={sectionRef}
    >

      <div className="hero__sticky">

        {/* =====================================
            LOADING SCREEN
        ====================================== */}

        <div
          className={`hero__loader ${
            isLoaded
              ? 'hero__loader--hidden'
              : ''
          }`}
        >

          <div className="hero__loader-content">

            <div className="hero__loader-symbol">
              ⸸
            </div>

            <div className="hero__loader-title">
              ATTACK ON TITAN
            </div>

            <div className="hero__loader-line">
              <span />
            </div>

            <div className="hero__loader-text">
              LOADING THE CHRONICLE
            </div>

          </div>

        </div>

        {/* =====================================
            BACKGROUND VIDEO
        ====================================== */}

        <video
          ref={videoRef}
          className="hero__video"
          src="/video/one.mp4"
          muted
          playsInline
          preload="auto"
          onLoadedData={() => setIsLoaded(true)}
        />

        {/* =====================================
            CINEMATIC OVERLAY
        ====================================== */}

        <div
          className="hero__overlay"
          ref={overlayRef}
        />

        {/* =====================================
            FILM GRAIN
        ====================================== */}

        <div className="hero__grain" />

        {/* =====================================
            CHAPTER 1
        ====================================== */}

        <div className="hero__chapter hero__ch1">

          <div className="hero__eyebrow">

            <span className="hero__rule" />

            <span className="hero__eyebrow-txt">
              Year 845 · Wall Maria
            </span>

            <span className="hero__rule" />

          </div>

          <h1
            className="hero__ch1-title"
            ref={ch1TitleRef}
          >
            Beyond the <em>Walls</em>
            <br />

            <span>
              lies the truth
            </span>
          </h1>

          <p
            className="hero__ch1-sub"
            ref={ch1SubRef}
          >
            Humanity's last refuge — three walls,
            one consuming dread.
          </p>

        </div>

        {/* =====================================
            CHAPTER 2
        ====================================== */}

        <div className="hero__chapter hero__ch2">

          <p
            className="hero__ch2-title"
            ref={ch2TitleRef}
          >
            SHINGEKI NO KYOJIN
          </p>

          <p
            className="hero__ch2-sub"
            ref={ch2SubRef}
          >
            — The day the wall was breached —
          </p>

        </div>

        {/* =====================================
            CHAPTER 3
        ====================================== */}

        <div className="hero__chapter hero__ch3">

          <h2
            className="hero__ch3-title"
            ref={ch3TitleRef}
          >
            ATTACK
            <br />

            <span>
              ON TITAN
            </span>

          </h2>

          <p
            className="hero__ch3-sub"
            ref={ch3SubRef}
          >
            Dedicate your heart. Pledge your life.
          </p>

        </div>

        {/* =====================================
            SCROLL INDICATOR
        ====================================== */}

        <div className="hero__scroll-hint">

          <span />

        </div>

      </div>

    </section>
  )
}

export default Hero