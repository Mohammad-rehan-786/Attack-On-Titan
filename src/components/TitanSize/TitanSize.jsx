import React, { useEffect, useRef, useState } from 'react'
import './TitanSize.css'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { TITANS } from '../../data/titans'

gsap.registerPlugin(ScrollTrigger)

export default function TitanSize() {
  const sectionRef = useRef(null)
  const stickyRef = useRef(null)

  const titanRefs = useRef([])
  const labelRefs = useRef([])
  const lineRefs = useRef([])

  const headerRef = useRef(null)
  const fogRef = useRef(null)

  const [activeTitan, setActiveTitan] = useState(null)

  useEffect(() => {
    const section = sectionRef.current
    const sticky = stickyRef.current

    if (!section || !sticky) return

    const scrollLen = window.innerHeight * 4.8

    section.style.height =
      `${scrollLen + window.innerHeight}px`

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: `+=${scrollLen}`,
        scrub: 0.35,
        pin: sticky,
        pinSpacing: false,
      },
    })

    /* =========================================
       HEADER
    ========================================= */

    if (headerRef.current) {
      timeline.fromTo(
        headerRef.current,
        {
          opacity: 0,
          y: -30,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.3,
          ease: 'power3.out',
        },
        0
      )
    }

    /* =========================================
       TITAN ENTRANCE
    ========================================= */

    TITANS.forEach((_, i) => {
      const titan = titanRefs.current[i]
      const label = labelRefs.current[i]
      const line = lineRefs.current[i]

      if (!titan) return

      const start =
        0.10 + i * 0.12

      timeline.fromTo(
        titan,
        {
          yPercent: 110,
          opacity: 0,
          filter: 'blur(4px)',
        },
        {
          yPercent: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 0.15,
          ease: 'power3.out',
        },
        start
      )

      const elements = [
        label,
        line,
      ].filter(Boolean)

      if (elements.length) {
        timeline.fromTo(
          elements,
          {
            opacity: 0,
            y: 10,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.08,
            ease: 'power2.out',
          },
          start + 0.11
        )
      }
    })

    /* =========================================
       FOG
    ========================================= */

    if (fogRef.current) {
      timeline.fromTo(
        fogRef.current,
        {
          opacity: 0.9,
        },
        {
          opacity: 0.15,
          duration: 0.7,
          ease: 'power2.out',
        },
        0
      )
    }

    ScrollTrigger.refresh()

    return () => {
      timeline.scrollTrigger?.kill()
      timeline.kill()
    }
  }, [])

  /* =========================================
     TITAN CLICK
  ========================================= */

  const handleTitanClick = (id) => {
    setActiveTitan(
      previous =>
        previous === id ? null : id
    )
  }

  return (
    <section
      className="ts-section"
      ref={sectionRef}
      id="titans"
    >

      <div
        className="ts-sticky"
        ref={stickyRef}
      >

        {/* SKY */}
        <div className="ts-sky" />

        {/* GROUND */}
        <div className="ts-ground" />

        {/* FOG */}
        <div
          className="ts-fog"
          ref={fogRef}
        />

        {/* =====================================
            HEADER
        ====================================== */}

        <div
          className="ts-header"
          ref={headerRef}
        >

          <span className="ts-header-rule" />

          <div>

            <p className="ts-header-eyebrow">
              Scale of Terror
            </p>

            <h2 className="ts-header-title">
              Titan Size Comparison
            </h2>

          </div>

          <span className="ts-header-rule" />

        </div>

        {/* =====================================
            TITAN STAGE
        ====================================== */}

        <div className="ts-stage">

          {TITANS.map((titan, i) => {

            const isActive =
              activeTitan === titan.id

            return (
              <div
                key={titan.id}
                className={`ts-titan-slot ${
                  isActive
                    ? 'ts-titan-slot--active'
                    : ''
                }`}
                style={{
                  '--color': titan.color,
                }}
                onClick={() =>
                  handleTitanClick(titan.id)
                }
              >

                {/* TITAN */}
                <div
                  className="ts-figure"
                  ref={(el) => {
                    titanRefs.current[i] = el
                  }}
                >

                  <img
                    src={titan.img}
                    alt={`${titan.name} - ${titan.height}`}
                    className="ts-figure-img"
                    draggable={false}
                    style={{
                      height:
                        `${titan.imgH}vh`,
                      width:
                        `${titan.imgW}vh`,
                    }}
                  />

                </div>

                {/* MEASUREMENT */}
                <div
                  className="ts-measure-line"
                  ref={(el) => {
                    lineRefs.current[i] = el
                  }}
                  style={{
                    height:
                      `${titan.imgH}vh`,
                  }}
                />

                {/* LABEL */}
                <div
                  className="ts-label"
                  ref={(el) => {
                    labelRefs.current[i] = el
                  }}
                >

                  <span className="ts-label-height">
                    {titan.height}
                  </span>

                  <span className="ts-label-name">
                    {titan.name}
                  </span>

                  <span className="ts-label-desc">
                    {titan.desc}
                  </span>

                </div>

                {/* ACTIVE INDICATOR */}
                <span className="ts-active-indicator" />

              </div>
            )
          })}

        </div>

        {/* =====================================
            ACTIVE TITAN INFO
        ====================================== */}

        <div
          className={`ts-focus-panel ${
            activeTitan
              ? 'ts-focus-panel--visible'
              : ''
          }`}
        >

          {activeTitan && (() => {

            const titan =
              TITANS.find(
                item =>
                  item.id === activeTitan
              )

            if (!titan) return null

            return (
              <>
                <span
                  className="ts-focus-line"
                  style={{
                    background:
                      titan.color,
                  }}
                />

                <div className="ts-focus-content">

                  <span
                    className="ts-focus-height"
                    style={{
                      color:
                        titan.color,
                    }}
                  >
                    {titan.height}
                  </span>

                  <h3 className="ts-focus-name">
                    {titan.name}
                  </h3>

                  <p className="ts-focus-desc">
                    {titan.desc}
                  </p>

                </div>

                <span className="ts-focus-close">
                  CLICK TO CLOSE
                </span>

              </>
            )
          })()}

        </div>

        {/* =====================================
            WALL MARIA
        ====================================== */}

        <div className="ts-wall-line">

          <span className="ts-wall-label">
            Wall Maria · 50 m
          </span>

        </div>

        {/* GRAIN */}
        <div className="ts-grain" />

      </div>

    </section>
  )
}