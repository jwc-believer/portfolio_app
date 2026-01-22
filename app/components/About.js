'use client'

import { useEffect, useRef } from 'react'

export default function About() {
  const aboutRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up')
          }
        })
      },
      { threshold: 0.2 }
    )

    if (aboutRef.current) {
      observer.observe(aboutRef.current)
    }

    return () => {
      if (aboutRef.current) {
        observer.unobserve(aboutRef.current)
      }
    }
  }, [])

  const strengths = ['문제 해결', '협업', '학습 능력', '사용자 중심']

  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content" ref={aboutRef}>
          <div className="about-image">
            <div className="about-image-placeholder">
              <span>NJ</span>
            </div>
          </div>
          <div className="about-text">
            <p className="about-description">
              사용자 경험을 최우선으로 생각하며, 깔끔하고 유지보수하기 쉬운 코드를 작성하는 것을 지향합니다.
              새로운 기술을 배우고 적용하는 것을 즐기며, 팀과의 협업을 통해 더 나은 결과를 만들어갑니다.
            </p>
            <div className="about-strengths">
              <h3 className="about-strengths-title">핵심 강점</h3>
              <ul className="about-strengths-list">
                {strengths.map((strength, index) => (
                  <li key={index} className="strength-tag">
                    {strength}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
