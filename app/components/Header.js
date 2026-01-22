'use client'

import { useState, useEffect } from 'react'

const menuItems = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')

  useEffect(() => {
    const handleScroll = () => {
      const sections = menuItems.map((item) => item.id)
      const scrollPosition = window.scrollY + 100

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i])
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i])
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleMenuClick = () => {
    setIsMenuOpen(!isMenuOpen)
    if (!isMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
  }

  const handleLinkClick = (id) => {
    setIsMenuOpen(false)
    document.body.style.overflow = 'unset'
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
    <header className="header">
      <div className="header-container">
        <div className="header-logo">
          <a href="#hero" onClick={(e) => { e.preventDefault(); handleLinkClick('hero') }}>
            NJ
          </a>
        </div>
        <nav className={`header-nav ${isMenuOpen ? 'header-nav-open' : ''}`}>
          <ul className="header-menu">
            {menuItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={activeSection === item.id ? 'active' : ''}
                  onClick={(e) => {
                    e.preventDefault()
                    handleLinkClick(item.id)
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <button
          className="header-toggle"
          onClick={handleMenuClick}
          aria-label="메뉴 토글"
          aria-expanded={isMenuOpen}
        >
          <span className={`header-toggle-line ${isMenuOpen ? 'open' : ''}`}></span>
          <span className={`header-toggle-line ${isMenuOpen ? 'open' : ''}`}></span>
          <span className={`header-toggle-line ${isMenuOpen ? 'open' : ''}`}></span>
        </button>
      </div>
    </header>
  )
}
