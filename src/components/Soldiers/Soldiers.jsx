import React, { useEffect, useRef, useState } from 'react'
import './Soldiers.css'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const SOLDIERS = [
  {
    id: 'eren',
    number: '01',
    name: 'Eren Yeager',
    role: 'Scout Regiment',
    rank: 'Soldier',
    color: '#9b1a1a',
    symbol: '進',
    description:
      'A determined soldier driven by an uncompromising desire for freedom.',
  },
  {
    id: 'mikasa',
    number: '02',
    name: 'Mikasa Ackerman',
    role: 'Scout Regiment',
    rank: 'Elite Soldier',
    color: '#c4a450',
    symbol: '翼',
    description:
      'An exceptionally skilled fighter whose resolve remains unwavering on the battlefield.',
  },
  {
    id: 'armin',
    number: '03',
    name: 'Armin Arlert',
    role: 'Scout Regiment',
    rank: 'Strategist',
    color: '#71859c',
    symbol: '策',
    description:
      'A tactical thinker whose observations can turn impossible situations around.',
  },
  {
    id: 'levi',
    number: '04',
    name: 'Levi Ackerman',
    role: 'Special Operations Squad',
    rank: 'Captain',
    color: '#d4cfc4',
    symbol: '兵',
    description:
      'A highly disciplined soldier known for precision, speed and battlefield control.',
  },
]

export default function Soldiers() {
  const sectionRef = useRef(null)
  const headerRef = useRef(null)
  const cardsRef = useRef([])

  const [activeSoldier, setActiveSoldier] = useState(null)

  useEffect(() => {
    const section = sectionRef.current

    if (!section) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        {
          opacity: 0,
          y: 60,
          filter: 'blur(10px)',
        },
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            once: true,
          },
        }
      )

      cardsRef.current.forEach((card, index) => {
        if (!card) return

        gsap.fromTo(
          card,
          {
            opacity: 0,
            y: 80,
            rotateX: 8,
          },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 0.75,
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

  const selected = SOLDIERS.find(
    soldier => soldier.id === activeSoldier
  )

  return (
    <section
      className="soldiers"
      id="soldiers"
      ref={sectionRef}
    >
      <div className="soldiers__background" />
      <div className="soldiers__grid" />
      <div className="soldiers__glow" />

      {/* HEADER */}
      <header
        className="soldiers__header"
        ref={headerRef}
      >
        <div className="soldiers__eyebrow">
          <span />
          THE HUMAN FRONT
          <span />
        </div>

        <h2 className="soldiers__title">
          THE <em>SOLDIERS</em>
        </h2>

        <p className="soldiers__subtitle">
          They stood between humanity and extinction.
          <br />
          They dedicated their hearts.
        </p>
      </header>

      {/* CARDS */}
      <div className="soldiers__cards">
        {SOLDIERS.map((soldier, index) => {
          const active = activeSoldier === soldier.id

          return (
            <article
              key={soldier.id}
              ref={element => {
                cardsRef.current[index] = element
              }}
              className={`soldier-card ${
                active ? 'soldier-card--active' : ''
              }`}
              style={{
                '--soldier-color': soldier.color,
              }}
              onClick={() =>
                setActiveSoldier(
                  active ? null : soldier.id
                )
              }
            >
              <div className="soldier-card__top">
                <span className="soldier-card__number">
                  {soldier.number}
                </span>

                <span className="soldier-card__rank">
                  {soldier.rank}
                </span>
              </div>

              <div className="soldier-card__symbol">
                {soldier.symbol}
              </div>

              <div className="soldier-card__body">
                <span className="soldier-card__role">
                  {soldier.role}
                </span>

                <h3 className="soldier-card__name">
                  {soldier.name}
                </h3>

                <p className="soldier-card__description">
                  {soldier.description}
                </p>
              </div>

              <div className="soldier-card__bottom">
                <span>
                  VIEW PROFILE
                </span>

                <span className="soldier-card__arrow">
                  →
                </span>
              </div>

              <div className="soldier-card__corner soldier-card__corner--tl" />
              <div className="soldier-card__corner soldier-card__corner--tr" />
              <div className="soldier-card__corner soldier-card__corner--bl" />
              <div className="soldier-card__corner soldier-card__corner--br" />
            </article>
          )
        })}
      </div>

      {/* PROFILE PANEL */}
      <div
        className={`soldiers__profile ${
          selected
            ? 'soldiers__profile--visible'
            : ''
        }`}
      >
        {selected && (
          <>
            <div
              className="soldiers__profile-line"
              style={{
                background: selected.color,
              }}
            />

            <div>
              <span
                className="soldiers__profile-role"
                style={{
                  color: selected.color,
                }}
              >
                {selected.role}
              </span>

              <h3>
                {selected.name}
              </h3>

              <p>
                {selected.description}
              </p>
            </div>

            <button
              className="soldiers__profile-close"
              onClick={event => {
                event.stopPropagation()
                setActiveSoldier(null)
              }}
            >
              CLOSE
            </button>
          </>
        )}
      </div>

      {/* BOTTOM STATEMENT */}
      <div className="soldiers__statement">
        <span className="soldiers__statement-line" />

        <p>
          Dedicate your heart.
        </p>

        <span>
          SHINZOU WO SASAGEYO
        </span>
      </div>
    </section>
  )
}