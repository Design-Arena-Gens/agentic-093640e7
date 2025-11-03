'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import styles from './BrandCarousel.module.css'

interface Brand {
  id: number
  name: string
  logo: string
  description: string
  url: string
}

interface BrandCarouselProps {
  brands: Brand[]
  autoScroll?: boolean
  autoScrollInterval?: number
  itemsPerView?: {
    mobile: number
    tablet: number
    desktop: number
  }
}

export default function BrandCarousel({
  brands,
  autoScroll = true,
  autoScrollInterval = 3000,
  itemsPerView = { mobile: 2, tablet: 3, desktop: 5 }
}: BrandCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedBrand, setSelectedBrand] = useState<number | null>(null)
  const [isPaused, setIsPaused] = useState(false)
  const [visibleItems, setVisibleItems] = useState(itemsPerView.desktop)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const carouselRef = useRef<HTMLDivElement>(null)
  const touchStartX = useRef(0)
  const touchEndX = useRef(0)

  // Responsive items per view
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth
      if (width < 640) {
        setVisibleItems(itemsPerView.mobile)
      } else if (width < 1024) {
        setVisibleItems(itemsPerView.tablet)
      } else {
        setVisibleItems(itemsPerView.desktop)
      }
    }

    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [itemsPerView])

  const maxIndex = Math.max(0, brands.length - visibleItems)

  const scrollToIndex = useCallback((index: number) => {
    const clampedIndex = Math.max(0, Math.min(index, maxIndex))
    setCurrentIndex(clampedIndex)
  }, [maxIndex])

  const handlePrevious = useCallback(() => {
    if (isTransitioning) return
    setIsTransitioning(true)
    scrollToIndex(currentIndex - 1)
    setTimeout(() => setIsTransitioning(false), 500)
  }, [currentIndex, scrollToIndex, isTransitioning])

  const handleNext = useCallback(() => {
    if (isTransitioning) return
    setIsTransitioning(true)
    scrollToIndex(currentIndex + 1)
    setTimeout(() => setIsTransitioning(false), 500)
  }, [currentIndex, scrollToIndex, isTransitioning])

  // Auto-scroll functionality
  useEffect(() => {
    if (!autoScroll || isPaused || brands.length <= visibleItems) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        const next = prev + 1
        return next > maxIndex ? 0 : next
      })
    }, autoScrollInterval)

    return () => clearInterval(interval)
  }, [autoScroll, isPaused, autoScrollInterval, maxIndex, brands.length, visibleItems])

  // Touch handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX
  }

  const handleTouchEnd = () => {
    const difference = touchStartX.current - touchEndX.current
    if (Math.abs(difference) > 50) {
      if (difference > 0) {
        handleNext()
      } else {
        handlePrevious()
      }
    }
  }

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent, brandId: number) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      setSelectedBrand(selectedBrand === brandId ? null : brandId)
    } else if (e.key === 'Escape') {
      setSelectedBrand(null)
    }
  }

  const handleGlobalKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      handlePrevious()
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      handleNext()
    }
  }, [handlePrevious, handleNext])

  useEffect(() => {
    window.addEventListener('keydown', handleGlobalKeyDown)
    return () => window.removeEventListener('keydown', handleGlobalKeyDown)
  }, [handleGlobalKeyDown])

  const translateX = -(currentIndex * (100 / visibleItems))

  return (
    <div
      className={styles.carouselContainer}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <div
        className={styles.carousel}
        ref={carouselRef}
        role="region"
        aria-label="Brand showcase carousel"
        aria-live="polite"
      >
        {currentIndex > 0 && (
          <button
            className={`${styles.navButton} ${styles.navButtonLeft}`}
            onClick={handlePrevious}
            aria-label="Previous brands"
            disabled={isTransitioning}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
          </button>
        )}

        <div className={styles.carouselTrack}>
          <div
            className={styles.carouselInner}
            style={{
              transform: `translateX(${translateX}%)`,
              gridTemplateColumns: `repeat(${brands.length}, ${100 / visibleItems}%)`
            }}
          >
            {brands.map((brand, index) => (
              <div
                key={brand.id}
                className={styles.brandCard}
                style={{ animationDelay: `${index * 0.1}s` }}
                role="article"
                aria-label={`${brand.name}: ${brand.description}`}
              >
                <button
                  className={styles.brandButton}
                  onClick={() => setSelectedBrand(selectedBrand === brand.id ? null : brand.id)}
                  onKeyDown={(e) => handleKeyDown(e, brand.id)}
                  aria-expanded={selectedBrand === brand.id}
                  aria-controls={`brand-description-${brand.id}`}
                  tabIndex={0}
                >
                  <div className={styles.logoWrapper}>
                    <img
                      src={brand.logo}
                      alt={`${brand.name} logo`}
                      className={styles.brandLogo}
                      loading="lazy"
                    />
                  </div>
                  <div className={styles.brandName}>{brand.name}</div>
                </button>

                {selectedBrand === brand.id && (
                  <div
                    id={`brand-description-${brand.id}`}
                    className={styles.brandDescription}
                    role="tooltip"
                  >
                    <p>{brand.description}</p>
                    <a
                      href={brand.url}
                      className={styles.brandLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Learn more →
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {currentIndex < maxIndex && (
          <button
            className={`${styles.navButton} ${styles.navButtonRight}`}
            onClick={handleNext}
            aria-label="Next brands"
            disabled={isTransitioning}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </button>
        )}
      </div>

      <div className={styles.indicators} role="tablist" aria-label="Carousel position indicators">
        {Array.from({ length: maxIndex + 1 }).map((_, index) => (
          <button
            key={index}
            className={`${styles.indicator} ${index === currentIndex ? styles.indicatorActive : ''}`}
            onClick={() => scrollToIndex(index)}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === currentIndex ? 'true' : 'false'}
            role="tab"
            tabIndex={index === currentIndex ? 0 : -1}
          />
        ))}
      </div>

      {isPaused && (
        <div className={styles.pausedIndicator} aria-live="polite" aria-atomic="true">
          Auto-scroll paused
        </div>
      )}
    </div>
  )
}
