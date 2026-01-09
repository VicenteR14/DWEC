import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/Header.jsx';
import Profile from './components/Profile.jsx';
import Skill from './components/Skill.jsx';
import Footer from './components/Footer.jsx';

function App() {
  const [count, setCount] = useState(0)

  const skills = ["Javascript", "jQuery", "Vue", "Angular", "React", "Node.js"]
  const [showSkills, setShowSkills] = useState(false);

  return (
    <div>
      <Header />

      <Profile
        nombre="Ana"
        edad={28}
        profesion="Desarrolladora web"
      />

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
