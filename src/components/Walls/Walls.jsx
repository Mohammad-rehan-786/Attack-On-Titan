import React, { useEffect, useRef, useState } from 'react'
import './Walls.css'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const WALLS = [
  {
    id: 'maria',
    number: '01',
    name: 'Wall Maria',
    height: '50 m',
    location: 'OUTER WALL',
    description:
      'The outermost wall and humanity’s first line of defense against the Titans.',
    symbol: 'M',
  },
  {
    id: 'rose',
    number: '02',
    name: 'Wall Rose',
    height: '45 m',
    location: 'MIDDLE WALL',
    description:
      'The second great wall protecting humanity after the fall of Wall Maria.',
    symbol: 'R',
  },
  {
    id: 'sina',
    number: '03',
    name: 'Wall Sina',
    height: '50 m',
    location: 'INNER WALL',
    description:
      'The innermost wall surrounding the central territories of Paradis.',
    symbol: 'S',
  },
]

export default function Walls() {
  const sectionRef = useRef(null)
  const titleRef = useRef(null)
  const cardsRef = useRef([])
  const lineRef = useRef(null)

  const [activeWall, setActiveWall] = useState('maria')

  useEffect(() => {
    const section = sectionRef.current

    if (!section) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        {
          opacity: 0,
          y: 50,
          filter: 'blur(10px)',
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
          },
        }
      )

      gsap.fromTo(
        cardsRef.current,
        {
          opacity: 0,
          y: 80,
        },
        {
          opacity: 1,
          y: 0,
          stagger: 0.18,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 65%',
          },
        }
      )

      gsap.fromTo(
        lineRef.current,
        {
          scaleX: 0,
        },
        {
          scaleX: 1,
          duration: 1.5,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
          },
        }
      )
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section
      className="walls-section"
      id="walls"
      ref={sectionRef}
    >
      <div className="walls-bg" />
      <div className="walls-grid" />
      <div className="walls-grain" />

      <div className="walls-container">

        {/* HEADER */}
        <div className="walls-header" ref={titleRef}>
          <div className="walls-eyebrow">
            <span />
            THE THREE WALLS
            <span />
          </div>

          <h2 className="walls-title">
            <span>THE</span> WALLS
          </h2>

          <p className="walls-subtitle">
            Three walls. One civilization.
            <br />
            The last sanctuary of humanity.
          </p>
        </div>

        {/* WALL VISUAL */}
        <div className="walls-visual">
          <div className="walls-horizon" />

          <div className="wall-shadow" />

          <div className="wall-city">
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>

          <div className="wall-structure">
            <div className="wall-top" />

            <div className="wall-body">
              <div className="wall-brick wall-brick-1" />
              <div className="wall-brick wall-brick-2" />
              <div className="wall-brick wall-brick-3" />
            </div>

            <div className="wall-glow" />
          </div>

          <div className="wall-titan-silhouette">
            <div className="titan-head" />
            <div className="titan-body" />
            <div className="titan-arm titan-arm-left" />
            <div className="titan-arm titan-arm-right" />
          </div>
        </div>

        {/* DIVIDER */}
        <div
          className="walls-divider"
          ref={lineRef}
        />

        {/* WALL CARDS */}
        <div className="walls-cards">
          {WALLS.map((wall, index) => {
            const active = activeWall === wall.id

            return (
              <article
                key={wall.id}
                ref={(el) => {
                  cardsRef.current[index] = el
                }}
                className={`wall-card ${
                  active ? 'wall-card--active' : ''
                }`}
                onClick={() => setActiveWall(wall.id)}
              >
                <div className="wall-card-number">
                  {wall.number}
                </div>

                <div className="wall-card-symbol">
                  {wall.symbol}
                </div>

                <div className="wall-card-content">

                  <span className="wall-card-location">
                    {wall.location}
                  </span>

                  <h3>{wall.name}</h3>

                  <div className="wall-card-height">
                    <strong>{wall.height}</strong>
                    <span>HEIGHT</span>
                  </div>

                  <p>{wall.description}</p>

                  <span className="wall-card-line" />
                </div>

                <div className="wall-card-arrow">
                  →
                </div>
              </article>
            )
          })}
        </div>

        {/* ACTIVE INFO */}
        <div className="walls-info">
          {(() => {
            const wall = WALLS.find(
              item => item.id === activeWall
            )

            return (
              <>
                <span className="walls-info-label">
                  CURRENTLY VIEWING
                </span>

                <span className="walls-info-name">
                  {wall?.name}
                </span>

                <span className="walls-info-height">
                  {wall?.height}
                </span>
              </>
            )
          })()}
        </div>

      </div>
    </section>
  )
}