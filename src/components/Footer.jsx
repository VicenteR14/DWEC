function Footer() {
  const anyo = new Date().getFullYear()
  return (
    <footer className="footer">
      <p>© {anyo} - Aplicación creada con React</p>
    </footer>
  )
}
export default Footer;