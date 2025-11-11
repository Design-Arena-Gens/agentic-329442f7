'use client'

import { useEffect, useRef, useState } from 'react'
import styles from './page.module.css'

export default function Home() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [currentScene, setCurrentScene] = useState(0)
  const [showText, setShowText] = useState(false)

  const scenes = [
    {
      title: "Innovation",
      subtitle: "Begins with imagination",
      delay: 1000
    },
    {
      title: "iPhone 15 Pro",
      subtitle: "Titanium. So strong. So light. So Pro.",
      delay: 4000
    },
    {
      title: "A17 Pro chip",
      subtitle: "A monster win for gaming",
      delay: 8000
    },
    {
      title: "Think Different",
      subtitle: "The future is here",
      delay: 12000
    }
  ]

  useEffect(() => {
    const timers = scenes.map((scene, index) => {
      return setTimeout(() => {
        setShowText(false)
        setTimeout(() => {
          setCurrentScene(index)
          setShowText(true)
        }, 300)
      }, scene.delay)
    })

    return () => timers.forEach(timer => clearTimeout(timer))
  }, [])

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(err => {
        console.log('Autoplay prevented:', err)
      })
    }
  }, [])

  return (
    <main className={styles.main}>
      <div className={styles.videoContainer}>
        <video
          ref={videoRef}
          className={styles.video}
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="/video.mp4" type="video/mp4" />
        </video>
        <div className={styles.overlay} />
      </div>

      <div className={styles.content}>
        <div className={`${styles.textContainer} ${showText ? styles.show : ''}`}>
          <h1 className={styles.title}>{scenes[currentScene].title}</h1>
          <p className={styles.subtitle}>{scenes[currentScene].subtitle}</p>
        </div>

        <div className={styles.productShowcase}>
          <div className={styles.productCard}>
            <div className={styles.productImage}>
              <div className={styles.iphone}>
                <div className={styles.dynamicIsland} />
                <div className={styles.screen} />
              </div>
            </div>
            <h2 className={styles.productName}>iPhone 15 Pro</h2>
            <p className={styles.productPrice}>From $999</p>
            <button className={styles.buyButton}>Buy</button>
          </div>
        </div>

        <div className={styles.features}>
          <div className={styles.feature}>
            <div className={styles.featureIcon}>
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                <path d="M20 5L25 15L35 17L27.5 24L29 35L20 30L11 35L12.5 24L5 17L15 15L20 5Z" fill="currentColor"/>
              </svg>
            </div>
            <h3>Titanium Design</h3>
            <p>Aerospace-grade titanium. Lighter. Stronger. More Pro.</p>
          </div>

          <div className={styles.feature}>
            <div className={styles.featureIcon}>
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                <rect x="8" y="8" width="24" height="24" rx="4" fill="currentColor"/>
              </svg>
            </div>
            <h3>A17 Pro Chip</h3>
            <p>The most powerful chip in a smartphone. Desktop-class gaming.</p>
          </div>

          <div className={styles.feature}>
            <div className={styles.featureIcon}>
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                <circle cx="20" cy="20" r="14" stroke="currentColor" strokeWidth="3" fill="none"/>
                <circle cx="20" cy="20" r="6" fill="currentColor"/>
              </svg>
            </div>
            <h3>Pro Camera System</h3>
            <p>48MP Main camera. Next-generation portraits with Focus and Depth Control.</p>
          </div>
        </div>

        <div className={styles.cta}>
          <h2 className={styles.ctaTitle}>Experience the Pro difference</h2>
          <div className={styles.ctaButtons}>
            <button className={styles.primaryButton}>Learn more</button>
            <button className={styles.secondaryButton}>Watch the film</button>
          </div>
        </div>

        <footer className={styles.footer}>
          <div className={styles.logo}>
            <svg width="20" height="24" viewBox="0 0 20 24" fill="currentColor">
              <path d="M18.327 14.203c-.026-2.875 2.349-4.266 2.453-4.335-1.336-1.954-3.415-2.222-4.155-2.251-1.769-.179-3.452 1.042-4.349 1.042-.897 0-2.284-1.015-3.753-.988-1.932.028-3.713 1.122-4.709 2.851-2.006 3.478-.513 8.632 1.442 11.455.955 1.382 2.095 2.934 3.591 2.879 1.47-.058 2.024-.952 3.798-.952 1.774 0 2.273.952 3.798.923 1.569-.026 2.555-1.392 3.51-2.774 1.105-1.597 1.56-3.143 1.586-3.222-.035-.015-3.04-1.167-3.069-4.628z"/>
              <path d="M14.97 3.254c.794-.962 1.33-2.297 1.184-3.627-1.145.046-2.532.762-3.352 1.724-.734.85-1.377 2.206-1.205 3.508 1.275.098 2.577-.648 3.373-1.605z"/>
            </svg>
          </div>
          <p className={styles.footerText}>© 2024 Apple Inc. All rights reserved. | This is a demo ad</p>
        </footer>
      </div>
    </main>
  )
}
