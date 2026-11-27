import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Watch.css'

gsap.registerPlugin(ScrollTrigger)

const Watch = () => {
  const sectionRef = useRef(null)
  const videoRef = useRef(null)
  const modalRef = useRef(null)
  const modalContentRef = useRef(null)

  const [videoOpen, setVideoOpen] = useState(false)

  /* ---------------------------------------------
     OPEN VIDEO MODAL
  --------------------------------------------- */
  const openVideo = () => {
    setVideoOpen(true)
  }

  /* ---------------------------------------------
     CLOSE VIDEO MODAL
  --------------------------------------------- */
  const closeVideo = () => {
    if (videoRef.current) {
      videoRef.current.pause()
      videoRef.current.currentTime = 0
    }

    setVideoOpen(false)
  }

  /* ---------------------------------------------
     ESC KEY
  --------------------------------------------- */
  useEffect(() => {
    if (!videoOpen) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeVideo()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [videoOpen])

  /* ---------------------------------------------
     BODY SCROLL LOCK
  --------------------------------------------- */
  useEffect(() => {
    if (!videoOpen) {
      document.body.style.overflow = ''
      return
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [videoOpen])

  /* ---------------------------------------------
     MODAL ANIMATION
  --------------------------------------------- */
  useEffect(() => {
    if (!videoOpen) return

    const modal = modalRef.current
    const content = modalContentRef.current

    if (!modal || !content) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (prefersReducedMotion) {
      gsap.set(modal, { autoAlpha: 1 })
      gsap.set(content, { autoAlpha: 1, y: 0, scale: 1 })
      return
    }

    gsap.fromTo(
      modal,
      {
        autoAlpha: 0,
      },
      {
        autoAlpha: 1,
        duration: 0.45,
        ease: 'power2.out',
      }
    )

    gsap.fromTo(
      content,
      {
        autoAlpha: 0,
        y: 35,
        scale: 0.96,
      },
      {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        duration: 0.65,
        delay: 0.05,
        ease: 'power3.out',
      }
    )
  }, [videoOpen])

  /* ---------------------------------------------
     MAIN GSAP ANIMATION
  --------------------------------------------- */
  useEffect(() => {
    const section = sectionRef.current

    if (!section) return

    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches

      if (prefersReducedMotion) {
        gsap.set(
          [
            '.watch-eyebrow',
            '.watch-title__line',
            '.watch-subtitle',
            '.watch-play',
            '.watch-cta',
            '.watch-details',
            '.watch-quote',
          ],
          {
            autoAlpha: 1,
            clearProps: 'transform',
          }
        )

        return
      }

      /* -----------------------------------------
         INITIAL STATES
      ----------------------------------------- */

      gsap.set('.watch-eyebrow', {
        autoAlpha: 0,
        y: 20,
      })

      gsap.set('.watch-title__line', {
        autoAlpha: 0,
        y: 70,
        rotateX: -35,
        transformOrigin: 'center bottom',
      })

      gsap.set('.watch-subtitle', {
        autoAlpha: 0,
        y: 25,
      })

      gsap.set('.watch-play', {
        autoAlpha: 0,
        scale: 0.55,
      })

      gsap.set('.watch-cta', {
        autoAlpha: 0,
        y: 25,
      })

      gsap.set('.watch-details', {
        autoAlpha: 0,
        y: 15,
      })

      gsap.set('.watch-quote', {
        autoAlpha: 0,
        y: 20,
      })

      /* -----------------------------------------
         SECTION TIMELINE
      ----------------------------------------- */

      const intro = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 72%',
          once: true,
        },
      })

      intro
        .to('.watch-eyebrow', {
          autoAlpha: 1,
          y: 0,
          duration: 0.7,
          ease: 'power3.out',
        })
        .to(
          '.watch-title__line',
          {
            autoAlpha: 1,
            y: 0,
            rotateX: 0,
            duration: 1,
            stagger: 0.14,
            ease: 'power4.out',
          },
          '-=0.35'
        )
        .to(
          '.watch-subtitle',
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
          },
          '-=0.45'
        )
        .to(
          '.watch-play',
          {
            autoAlpha: 1,
            scale: 1,
            duration: 0.9,
            ease: 'back.out(1.7)',
          },
          '-=0.4'
        )
        .to(
          '.watch-cta',
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
          },
          '-=0.45'
        )
        .to(
          '.watch-details',
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.6,
            ease: 'power2.out',
          },
          '-=0.35'
        )
        .to(
          '.watch-quote',
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
          },
          '-=0.25'
        )

      /* -----------------------------------------
         BACKGROUND PARALLAX
      ----------------------------------------- */

      gsap.to('.watch-background', {
        yPercent: 8,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5,
        },
      })

      /* -----------------------------------------
         FOG MOVEMENT
      ----------------------------------------- */

      gsap.to('.watch-fog--one', {
        xPercent: 10,
        yPercent: -5,
        duration: 16,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      gsap.to('.watch-fog--two', {
        xPercent: -12,
        yPercent: 5,
        duration: 20,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      /* -----------------------------------------
         GOLD LIGHT MOVEMENT
      ----------------------------------------- */

      gsap.to('.watch-light-line', {
        xPercent: 100,
        duration: 5,
        repeat: -1,
        ease: 'power1.inOut',
        yoyo: true,
      })

      /* -----------------------------------------
         PLAY BUTTON RING
      ----------------------------------------- */

      gsap.to('.watch-play-ring', {
        rotation: 360,
        duration: 18,
        repeat: -1,
        ease: 'none',
      })

      /* -----------------------------------------
         SUBTLE PLAY BUTTON BREATHING
      ----------------------------------------- */

      gsap.to('.watch-play', {
        boxShadow:
          '0 0 0 1px rgba(191, 151, 67, 0.15), 0 0 55px rgba(121, 25, 27, 0.22)',
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
    }, section)

    return () => ctx.revert()
  }, [])

  /* ---------------------------------------------
     OUTSIDE CLICK
  --------------------------------------------- */
  const handleModalClick = (event) => {
    if (event.target === modalRef.current) {
      closeVideo()
    }
  }

  return (
    <section
      id="watch"
      className="watch-section"
      ref={sectionRef}
      aria-label="Watch Attack on Titan"
    >
      {/* =========================================
          BACKGROUND
      ========================================= */}
      <div className="watch-background" aria-hidden="true">
        <div className="watch-grid" />
        <div className="watch-glow watch-glow--red" />
        <div className="watch-glow watch-glow--gold" />

        <div className="watch-fog watch-fog--one" />
        <div className="watch-fog watch-fog--two" />

        <div className="watch-grain" />
        <div className="watch-vignette" />

        <div className="watch-light-line" />
      </div>

      {/* =========================================
          DECORATIVE FRAME
      ========================================= */}
      <div className="watch-frame" aria-hidden="true">
        <span className="watch-frame__corner watch-frame__corner--tl" />
        <span className="watch-frame__corner watch-frame__corner--tr" />
        <span className="watch-frame__corner watch-frame__corner--bl" />
        <span className="watch-frame__corner watch-frame__corner--br" />

        <span className="watch-frame__line watch-frame__line--top" />
        <span className="watch-frame__line watch-frame__line--bottom" />
      </div>

      {/* =========================================
          MAIN CONTENT
      ========================================= */}
      <div className="watch-container">
        <div className="watch-header">
          <div className="watch-eyebrow">
            <span className="watch-eyebrow__line" />
            <span>THE FINAL CHAPTER</span>
            <span className="watch-eyebrow__line" />
          </div>

          <div className="watch-title" aria-label="Attack on Titan">
            <span className="watch-title__line watch-title__line--attack">
              ATTACK
            </span>

            <span className="watch-title__separator">
              <span />
              <small>SHINZEKI NO KYOJIN</small>
              <span />
            </span>

            <span className="watch-title__line watch-title__line--titan">
              ON TITAN
            </span>
          </div>

          <p className="watch-subtitle">
            THE WORLD BEYOND THE WALLS AWAITS.
          </p>

          {/* =====================================
              PLAY BUTTON
          ===================================== */}
          <button
            type="button"
            className="watch-play"
            onClick={openVideo}
            aria-label="Play Attack on Titan video"
          >
            <span className="watch-play-ring" aria-hidden="true" />

            <span className="watch-play-ring watch-play-ring--inner">
              <span />
            </span>

            <span className="watch-play-icon" aria-hidden="true">
              ▶
            </span>

            <span className="watch-play-pulse" aria-hidden="true" />
          </button>

          {/* =====================================
              CTA
          ===================================== */}
          <button
            type="button"
            className="watch-cta"
            onClick={openVideo}
            aria-label="Watch Attack on Titan now"
          >
            <span className="watch-cta__label">WATCH NOW</span>

            <span className="watch-cta__arrow" aria-hidden="true">
              →
            </span>
          </button>

          {/* =====================================
              MILITARY DETAILS
          ===================================== */}
          <div className="watch-details">
            <div className="watch-details__item">
              <span className="watch-details__label">ARCHIVE</span>
              <span className="watch-details__value">001 / FINAL</span>
            </div>

            <div className="watch-details__divider" />

            <div className="watch-details__item">
              <span className="watch-details__label">COORDINATES</span>
              <span className="watch-details__value">50° 18′ 12″ N</span>
            </div>

            <div className="watch-details__divider" />

            <div className="watch-details__item">
              <span className="watch-details__label">STATUS</span>
              <span className="watch-details__value">DEDICATED</span>
            </div>
          </div>
        </div>

        {/* =========================================
            SIDE DETAILS
        ========================================= */}
        <div className="watch-side-label watch-side-label--left">
          <span>WALL MARIA</span>
          <span className="watch-side-label__line" />
          <span>SHIGANSHINA</span>
        </div>

        <div className="watch-side-label watch-side-label--right">
          <span>SCOUT REGIMENT</span>
          <span className="watch-side-label__line" />
          <span>EST. 0845</span>
        </div>

        {/* =========================================
            BOTTOM QUOTE
        ========================================= */}
        <div className="watch-quote">
          <span className="watch-quote__line" />

          <div className="watch-quote__content">
            <p className="watch-quote__main">DEDICATE YOUR HEART.</p>
            <p className="watch-quote__sub">SHINZO WO SASAGEYO</p>
          </div>

          <span className="watch-quote__line" />
        </div>
      </div>

      {/* =========================================
          VIDEO MODAL
      ========================================= */}
      {videoOpen && (
        <div
          className="watch-modal"
          ref={modalRef}
          onMouseDown={handleModalClick}
          role="dialog"
          aria-modal="true"
          aria-label="Attack on Titan video"
        >
          <div
            className="watch-modal__content"
            ref={modalContentRef}
          >
            <div className="watch-modal__top">
              <div className="watch-modal__archive">
                <span className="watch-modal__dot" />
                <span>ARCHIVE 001</span>
              </div>

              <button
                type="button"
                className="watch-modal__close"
                onClick={closeVideo}
                aria-label="Close video"
              >
                <span />
                <span />
              </button>
            </div>

            <div className="watch-modal__video-wrap">
              <video
                ref={videoRef}
                className="watch-modal__video"
                controls
                playsInline
                preload="metadata"
              >
                <source src="/video/one.mp4" type="video/mp4" />
                Your browser does not support the video element.
              </video>
            </div>

            <div className="watch-modal__bottom">
              <span>SHINZEKI NO KYOJIN</span>
              <span>THE FINAL CHAPTER</span>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default Watch