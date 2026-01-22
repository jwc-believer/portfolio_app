'use client'

import { useEffect, useRef } from 'react'

const projects = [
  {
    id: 1,
    title: '포트폴리오 웹사이트',
    description: 'Next.js를 활용한 모던한 포트폴리오 웹사이트입니다. 반응형 디자인과 부드러운 애니메이션을 적용했습니다.',
    technologies: ['Next.js', 'React', 'CSS'],
    links: {
      demo: '#',
      github: '#',
    },
  },
  {
    id: 2,
    title: 'E-Commerce 플랫폼',
    description: '사용자 친화적인 인터페이스와 안정적인 결제 시스템을 갖춘 전자상거래 플랫폼입니다.',
    technologies: ['React', 'Node.js', 'MongoDB'],
    links: {
      demo: '#',
      github: '#',
    },
  },
  {
    id: 3,
    title: 'Task Management 앱',
    description: '팀 협업을 위한 태스크 관리 애플리케이션입니다. 실시간 업데이트와 직관적인 UI를 제공합니다.',
    technologies: ['React', 'Firebase', 'TypeScript'],
    links: {
      demo: '#',
      github: '#',
    },
  },
]

export default function Projects() {
  const projectsRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.project-card')
            cards.forEach((card, index) => {
              setTimeout(() => {
                card.classList.add('fade-in-up')
              }, index * 100)
            })
          }
        })
      },
      { threshold: 0.1 }
    )

    if (projectsRef.current) {
      observer.observe(projectsRef.current)
    }

    return () => {
      if (projectsRef.current) {
        observer.unobserve(projectsRef.current)
      }
    }
  }, [])

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        <div className="projects-grid" ref={projectsRef}>
          {projects.map((project) => (
            <article key={project.id} className="project-card">
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-technologies">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="project-links">
                  <a
                    href={project.links.demo}
                    className="project-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    데모 보기
                  </a>
                  <a
                    href={project.links.github}
                    className="project-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
