// Auto-detect any png logo in assets (avoid missing file errors)
const images = import.meta.glob('../assets/*.png', { eager: true, import: 'default' })
const logo = Object.values(images)[0]

const Footer = ({ brand, groups }) => {
  return (
    <footer className="footer">
      <div>
        <div className="footer-logo">
          <img src={logo} alt="Caro Sublimados" />
        </div>
        <strong>{brand.name}</strong>
        <p>Productos personalizados y sublimación para toda ocasión.</p>
      </div>
      {groups.map((group) => (
        <div key={group.title}>
          <h4>{group.title}</h4>
          {group.links.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>
      ))}
    </footer>
  )
}

export default Footer
