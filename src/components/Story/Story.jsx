import React, { useEffect, useRef } from 'react'
import './Story.css'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const STORY_POINTS = [
  {
    number: '01',
    year: 'YEAR 743',
    title: 'THE ORIGIN',
    text: 'For generations, humanity lived under the shadow of the Titans. The truth of their origin remained buried beneath centuries of forgotten history.',
  },
  {
    number: '02',
    year: 'YEAR 743 — 845',
    title: 'THE WALLS',
    text: 'Humanity retreated behind three enormous walls — Maria, Rose and Sina — believing these stone barriers could protect what remained of civilization.',
  },
  {
    number: '03',
    year: 'YEAR 845',
    title: 'THE FALL',
    text: 'The Colossal Titan appeared without warning. Wall Maria was breached, and the illusion of safety that humanity had built for a century collapsed in a single day.',
  },
  {
    number: '04',
    year: 'YEAR 850',
    title: 'THE TRUTH',
    text: 'Beyond the walls waited a world far larger than anyone imagined. The struggle was no longer simply humanity against Titans — it was a fight for the truth itself.',
  },
]

export default function Story() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const introRef = useRef(null)
  const cardsRef = useRef([])

  useEffect(() => {
    const section = sectionRef.current

    if (!section) return

    const ctx = gsap.context(() => {

      /* =====================================
         SECTION HEADING
      ====================================== */

      gsap.fromTo(
        headingRef.current,
        {
          opacity: 0,
          y: 70,
          filter: 'blur(12px)',
        },
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 1,
          ease: 'power3.out',

          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            once: true,
          },
        }
      )


      /* =====================================
         INTRO
      ====================================== */

      gsap.fromTo(
        introRef.current,
        {
          opacity: 0,
          y: 35,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          delay: 0.15,
          ease: 'power3.out',

          scrollTrigger: {
            trigger: introRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      )


      /* =====================================
         STORY CARDS
      ====================================== */

      cardsRef.current.forEach((card, index) => {

        if (!card) return

        gsap.fromTo(
          card,
          {
            opacity: 0,
            y: 70,
            filter: 'blur(8px)',
          },
          {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.8,
            delay: index * 0.08,
            ease: 'power3.out',

            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              once: true,
            },
          }
        )

      })

    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section
      className="story"
      id="story"
      ref={sectionRef}
    >

      {/* =====================================
          BACKGROUND
      ====================================== */}

      <div className="story__background" />

      <div className="story__grid" />

      <div className="story__fog" />

      {/* =====================================
          HEADER
      ====================================== */}

      <header
        className="story__header"
        ref={headingRef}
      >

        <div className="story__eyebrow">

          <span className="story__line" />

          <span>
            The World Beyond
          </span>

          <span className="story__line" />

        </div>

        <h2 className="story__title">
          THE <em>STORY</em>
        </h2>

        <p
          className="story__intro"
          ref={introRef}
        >
          A civilization surrounded by walls.
          <br />
          A world filled with Titans.
          <br />
          And a truth buried beneath history.
        </p>

      </header>


      {/* =====================================
          STORY TIMELINE
      ====================================== */}

      <div className="story__timeline">

        <div className="story__timeline-line" />

        {STORY_POINTS.map((point, index) => (

          <article
            className="story__item"
            key={point.number}
            ref={(element) => {
              cardsRef.current[index] = element
            }}
          >

            {/* Number */}

            <div className="story__number">

              <span>
                {point.number}
              </span>

            </div>


            {/* Content */}

            <div className="story__content">

              <span className="story__year">
                {point.year}
              </span>

              <h3 className="story__item-title">
                {point.title}
              </h3>

              <p className="story__item-text">
                {point.text}
              </p>

            </div>


            {/* Decorative marker */}

            <div className="story__marker">
              <span />
            </div>

          </article>

        ))}

      </div>


      {/* =====================================
          FOOTER STATEMENT
      ====================================== */}

      <div className="story__statement">

        <span className="story__statement-line" />

        <p>
          “If we don't fight,
          we can't win.”
        </p>

        <span className="story__statement-credit">
          — THE FIGHT FOR HUMANITY
        </span>

      </div>

    </section>
  )
}