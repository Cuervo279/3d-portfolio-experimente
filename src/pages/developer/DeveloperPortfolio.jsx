import { useRef, useState } from "react";

import "../../styles/DeveloperPortfolio.css";
import "../../components/css/Header.css";

import CuervoLogo from "../../components/js/CuervoLogo";
import BrFlag from "../../assets/brazilFlag.svg";
import UsFlag from "../../assets/usaFlag.svg";
import ThemeToggle from "../../components/js/ThemeToggle";
import translations from '../../components/js/Translation.js';

import { Canvas } from '@react-three/fiber'
import Model from "../../components/effects/Model";
import { Environment } from '@react-three/drei'

function DeveloperPortfolio() {
  const menuButtonRef = useRef(null);
  const menuOverlayRef = useRef(null);


  const [lang, setLang] = useState("en");

  const handleLangToggle = () => {
    setLang(lang === "en" ? "pt" : "en");
  };

  const handleMenuClick = () => {
    menuButtonRef.current?.classList.toggle("active");
    menuOverlayRef.current?.classList.toggle("active");
  };


  return (
    <>
      <header className="header">
        <div className="header-wrapper">

          <a className="header-logo active" href="/">
            <span className="name">LEONARDO</span>
            <span className="last-name" data-alt="CUERVO.">SILVA.</span>
          </a>

          <div className="header-components">

            {/* Botão de tema */}
            <ThemeToggle id="theme"/>

            {/* Botão de idioma */}
            <div 
              className="header-btn lang-btn"
              id="flag"
              onClick={handleLangToggle}
            >

                <img 
                    src={lang === "en" ? BrFlag : UsFlag} 
                    alt="flag" 
                    width="22"
                />
            </div>
          </div>
          <CuervoLogo className="inner-icon" />





        </div>
      </header>
      <main>
        <Canvas style={{ background: '#00000005' }} camera={{ position: [0, 0, 5] }}>
          <directionalLight intensity={1} position={[0, 0,0 ]} />
          <Environment preset="city" />

          {/* Instâncias do modelo com posições diferentes */}
          <Model position={[0, 0, 0]} />

        </Canvas>
      </main>
      
    


    </>
  );
}

export default DeveloperPortfolio;
