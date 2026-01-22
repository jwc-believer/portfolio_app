'use client'

import { useEffect, useRef } from 'react'

const experiences = [
  {
    id: 1,
    company: 'Tech Company',
    position: 'Frontend Developer',
    period: '2023.01 - 현재',
    description: 'React와 Next.js를 활용한 웹 애플리케이션 개발 및 유지보수를 담당했습니다.',
    achievements: [
      '사용자 경험 개선을 통한 전환율 30% 향상',
      '코드 리뷰 프로세스 도입으로 버그율 40% 감소',
      '성능 최적화를 통한 페이지 로딩 속도 50% 개선',
    ],
  },
  {
    id: 2,
    company: 'Startup Inc',
    position: 'Junior Developer',
    period: '2021.06 - 2022.12',
    description: '신규 서비스 개발 및 기존 시스템 개선 작업을 수행했습니다.',
    achievements: [
      '신규 기능 개발 및 배포',
      '팀 내 기술 공유 세션 주도',
    ],
  },
]

export default function Experience() {
  const experienceRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const items = entry.target.querySelectorAll('.experience-item')
            items.forEach((item, index) => {
              setTimeout(() => {
                item.classList.add('fade-in-up')
              }, index * 150)
            })
          }
        })
      },
      { threshold: 0.1 }
    )

    if (experienceRef.current) {
      observer.observe(experienceRef.current)
    }

    return () => {
      if (experienceRef.current) {
        observer.unobserve(experienceRef.current)
      }
    }
  }, [])

  return (
    <section id="experience" className="experience">
      <div className="container">
        <h2 className="section-title">Experience</h2>
        <div className="experience-timeline" ref={experienceRef}>
          {experiences.map((exp) => (
            <div key={exp.id} className="experience-item">
              <div className="experience-marker"></div>
              <div className="experience-content">
                <div className="experience-header">
                  <h3 className="experience-company">{exp.company}</h3>
                  <span className="experience-period">{exp.period}</span>
                </div>
                <h4 className="experience-position">{exp.position}</h4>
                <p className="experience-description">{exp.description}</p>
                <ul className="experience-achievements">
                  {exp.achievements.map((achievement, index) => (
                    <li key={index}>{achievement}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
