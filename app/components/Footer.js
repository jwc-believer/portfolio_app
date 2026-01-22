export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-container">
        <p className="footer-message">함께 성장하며 가치를 만들어갑니다</p>
        <div className="footer-social">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            LinkedIn
          </a>
          <a
            href="mailto:contact@example.com"
            aria-label="Email"
          >
            Email
          </a>
        </div>
        <p className="footer-copyright">
          © {currentYear} NJ Portfolio. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
