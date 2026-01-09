export default function Contact({email, telf, show}){
  return (
    show &&
    <>
      <h3>Contacto</h3>
      <p>Email: {email} <br />
        Telefono: {telf}</p>
    </>
  )
}