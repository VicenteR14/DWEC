import{ useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/Header.jsx';
import Profile from './components/Profile.jsx';
import Skill from './components/Skill.jsx';
import Footer from './components/Footer.jsx';
import Contact from './components/Contact.jsx';

function App() {
  const [count, setCount] = useState(0)

  const skills = ["Javascript", "jQuery", "Vue", "Angular", "React", "Node.js"]
  const [showSkills, setShowSkills] = useState(false);
  const [showContact, setShowContact] = useState(false);



  return (
    <div>
      <Header />

      <Profile
        nombre="Ana"
        edad={28}
        profesion="Desarrolladora web"
      />
      <button onClick={() => setShowContact(!showContact)}>
        {showContact ? "Ocultar contacto" : "Mostrar contacto"}
      </button>

      <Contact email="ana@email.com" telf="600 123 456" show={showContact} />
      <ul>
        <Skill text={"JavaScript"} />
        <Skill text={"Angular"} />
      </ul>
      <button onClick={() => setShowSkills(!showSkills)}>
        {showSkills ? "Ocultar skills" : "Mostrar skills"}
      </button>

      <Skill array={skills} show={showSkills} />

      <Footer />
    </div>
  )
}

export default App
