import React, { useEffect, useRef, useState } from 'react'
import './Chronicle.css'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const EVENTS = [
  {
    id: 'origin',
    number: '01',
    year: '743',
    title: 'THE ORIGIN',
    description:
      "Humanity's history within the walls begins with the mysterious origin of the civilization that would eventually become the foundation of the world we know.",
  },
  {
    id: 'fall',
    number: '02',
    year: '845',
    title: 'THE FALL OF WALL MARIA',
    description:
      'The Colossal Titan and Armored Titan appear at Shiganshina, beginning the catastrophic breach that changes humanity forever.',
  },
  {
    id: 'return',
    number: '03',
    year: '850',
    title: 'THE RETURN',
    description:
      'After years of conflict and sacrifice, the Survey Corps begins the operation to reclaim what was lost.',
  },
  {
    id: 'truth',
    number: '04',
    year: '850',
    title: 'THE TRUTH',
    description:
      "The basement beneath the Jaeger family home reveals a world far beyond the walls and changes humanity's understanding of its own history.",
  },
]

export default function Chronicle() {
  const sectionRef = useRef(null)
  const headerRef = useRef(null)
  const backgroundRef = useRef(null)
  const timelineRef = useRef(null)
  const lineRef = useRef(null)

  const eventRefs = useRef([])
  const nodeRefs = useRef([])
  const yearRefs = useRef([])

  const [activeEvent, setActiveEvent] = useState(null)

  useEffect(() => {
    const section = sectionRef.current

    if (!section) return

    const ctx = gsap.context(() => {
      /* -----------------------------------------
         HEADER REVEAL
      ----------------------------------------- */

      gsap.fromTo(
        headerRef.current,
        {
          opacity: 0,
          y: 60,
          filter: 'blur(12px)',
        },
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            once: true,
          },
        }
      )

      /* -----------------------------------------
         TIMELINE LINE
      ----------------------------------------- */

      gsap.fromTo(
        lineRef.current,
        {
          scaleY: 0,
          transformOrigin: 'top center',
        },
        {
          scaleY: 1,
          duration: 2,
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 75%',
            end: 'bottom 70%',
            scrub: 1,
          },
        }
      )

      /* -----------------------------------------
         EVENT CARDS
      ----------------------------------------- */

      eventRefs.current.forEach((event, index) => {
        if (!event) return

        const direction = index % 2 === 0 ? -80 : 80

        gsap.fromTo(
          event,
          {
            opacity: 0,
            x: direction,
            y: 30,
            filter: 'blur(8px)',
          },
          {
            opacity: 1,
            x: 0,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: event,
              start: 'top 82%',
              once: true,
            },
          }
        )
      })

      /* -----------------------------------------
         YEAR ANIMATION
      ----------------------------------------- */

      yearRefs.current.forEach((year, index) => {
        if (!year) return

        gsap.fromTo(
          year,
          {
            opacity: 0,
            scale: 0.7,
            y: 20,
          },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.7,
            delay: index * 0.05,
            ease: 'back.out(1.5)',
            scrollTrigger: {
              trigger: year,
              start: 'top 85%',
              once: true,
            },
          }
        )
      })

      /* -----------------------------------------
         NODES
      ----------------------------------------- */

      nodeRefs.current.forEach((node, index) => {
        if (!node) return

        gsap.fromTo(
          node,
          {
            scale: 0,
            opacity: 0,
          },
          {
            scale: 1,
            opacity: 1,
            duration: 0.6,
            delay: index * 0.12,
            ease: 'back.out(2)',
            scrollTrigger: {
              trigger: node,
              start: 'top 85%',
              once: true,
            },
          }
        )
      })

      /* -----------------------------------------
         BACKGROUND PARALLAX
      ----------------------------------------- */

      if (backgroundRef.current) {
        gsap.to(backgroundRef.current, {
          yPercent: 12,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5,
          },
        })
      }
    }, section)

    return () => {
      ctx.revert()
    }
  }, [])

  const handleEventClick = (id) => {
    setActiveEvent((previous) => (
      previous === id ? null : id
    ))
  }

  return (
    <section
      id="chronicle"
      className="chronicle-section"
      ref={sectionRef}
    >
      {/* Background */}
      <div
        className="chronicle-background"
        ref={backgroundRef}
      />

      <div className="chronicle-grid" />
      <div className="chronicle-vignette" />
      <div className="chronicle-fog chronicle-fog--one" />
      <div className="chronicle-fog chronicle-fog--two" />
      <div className="chronicle-grain" />

      <div className="chronicle-container">

        {/* HEADER */}
        <header
          className="chronicle-header"
          ref={headerRef}
        >
          <div className="chronicle-eyebrow">
            <span className="chronicle-eyebrow-line" />
            <span>THE CHRONICLE</span>
            <span className="chronicle-eyebrow-line" />
          </div>

          <div className="chronicle-header-number">
            08 / 50
          </div>

          <h2 className="chronicle-title">
            <span>THE HISTORY</span>
            <strong>OF HUMANITY</strong>
          </h2>

          <p className="chronicle-subtitle">
            Every wall has a story.
            <br />
            Every sacrifice left a mark.
          </p>

          <div className="chronicle-header-rule">
            <span />
          </div>
        </header>

        {/* TIMELINE */}
        <div
          className="chronicle-timeline"
          ref={timelineRef}
        >
          <div
            className="chronicle-line"
            ref={lineRef}
          />

          {EVENTS.map((event, index) => {
            const isActive = activeEvent === event.id
            const isLeft = index % 2 === 0

            return (
              <article
                key={event.id}
                className={`chronicle-event ${
                  isLeft
                    ? 'chronicle-event--left'
                    : 'chronicle-event--right'
                } ${
                  isActive
                    ? 'chronicle-event--active'
                    : ''
                }`}
                ref={(element) => {
                  eventRefs.current[index] = element
                }}
                onClick={() => handleEventClick(event.id)}
              >
                {/* Year */}
                <div
                  className="chronicle-year"
                  ref={(element) => {
                    yearRefs.current[index] = element
                  }}
                >
                  {event.year}
                </div>

                {/* Node */}
                <div
                  className="chronicle-node-wrapper"
                  ref={(element) => {
                    nodeRefs.current[index] = element
                  }}
                >
                  <span className="chronicle-node" />
                  <span className="chronicle-node-ring" />
                </div>

                {/* Card */}
                <div className="chronicle-card">

                  <div className="chronicle-card-top">
                    <span className="chronicle-card-number">
                      {event.number}
                    </span>

                    <span className="chronicle-card-category">
                      HISTORICAL RECORD
                    </span>
                  </div>

                  <div className="chronicle-card-divider" />

                  <h3 className="chronicle-card-title">
                    {event.title}
                  </h3>

                  <p className="chronicle-card-description">
                    {event.description}
                  </p>

                  <div className="chronicle-card-footer">
                    <span className="chronicle-card-mark">
                      ⸸
                    </span>

                    <span>
                      CLICK TO {isActive ? 'CLOSE' : 'EXPLORE'}
                    </span>

                    <span className="chronicle-card-arrow">
                      →
                    </span>
                  </div>

                  <span className="chronicle-card-corner chronicle-card-corner--tl" />
                  <span className="chronicle-card-corner chronicle-card-corner--tr" />
                  <span className="chronicle-card-corner chronicle-card-corner--bl" />
                  <span className="chronicle-card-corner chronicle-card-corner--br" />

                </div>
              </article>
            )
          })}
        </div>

        {/* FOOTER STATEMENT */}
        <div className="chronicle-footer">
          <div className="chronicle-footer-symbol">
            ⸸
          </div>

          <p className="chronicle-footer-text">
            THOSE WHO CANNOT REMEMBER THE PAST
            <br />
            ARE CONDEMNED TO REPEAT IT.
          </p>

          <span className="chronicle-footer-line" />
        </div>

      </div>
    </section>
  )
}