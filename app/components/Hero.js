'use client'

import { useEffect, useRef } from 'react'

export default function Hero() {
  const heroRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('fade-in')
          }
        })
      },
      { threshold: 0.1 }
    )

    if (heroRef.current) {
      observer.observe(heroRef.current)
    }

    return () => {
      if (heroRef.current) {
        observer.unobserve(heroRef.current)
      }
    }
  }, [])

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      const headerHeight = 80
      const elementPosition = element.offsetTop - headerHeight
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth',
      })
    }
  }

  return (
    <section id="hero" className="hero" ref={heroRef}>
      <div className="hero-content">
        <div className="hero-text">
          <p className="hero-greeting">안녕하세요</p>
          <h1 className="hero-name">
            <span className="hero-name-line">개발자</span>
            <span className="hero-name-line hero-name-green">J입니다</span>
          </h1>
          <p className="hero-slogan">
            사용자 경험을 중시하며<br />
            지속 가능한 코드를 작성합니다
          </p>
        </div>
        <div className="hero-cta">
          <button
            className="btn btn-primary"
            onClick={() => scrollToSection('projects')}
          >
            프로젝트 보기
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => scrollToSection('contact')}
          >
            연락하기
          </button>
        </div>
        <div className="hero-scroll-indicator">
          <span>Scroll</span>
          <div className="scroll-arrow"></div>
        </div>
      </div>
    </section>
  )
}
