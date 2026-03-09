import React, { useEffect, useRef } from "react";

import ScrollReveal from "scrollreveal";

import {ContainerH,ContainerText} from "./styles";

import { FiCheck } from "react-icons/fi";

import ImagePerfil from "../../assets/image-perfil.png";
function Header(){
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const imageRef = useRef(null); 
  
   useEffect(() => {
    // Anima o container inteiro vindo de baixo
    ScrollReveal().reveal(containerRef.current, {
      duration: 1200,
      distance: "60px",
      origin: "bottom",
      easing: "ease-in-out",
      reset: false,
    });

      // Anima o texto vindo da esquerda
    ScrollReveal().reveal(textRef.current, {
      duration: 1200,
      distance: "50px",
      origin: "left",
      delay: 200,
      reset: false,
    });

        // Anima a imagem vindo da direita
    ScrollReveal().reveal(imageRef.current, {
      duration: 1200,
      distance: "50px",
      origin: "right",
      delay: 300,
      reset: false,
    });
  }, []);
  
       return(
        <ContainerH ref={containerRef}>
         
         <ContainerText ref={textRef}>
         <h1> STEFANIE</h1>

         <h2>SOU DESENVOLVEDORA FRONT END |  MARKETING!</h2>

         <p>Consigo transformar suas ideias em projetos reais trazendo
          sempre o resultado que você espera.</p>

          <button>
           
           Curriculo
        <FiCheck size={16} style={{ marginLeft: "5px" }}/>
          </button>
          </ContainerText>

          <div className="Image-Perfil">
            <img src={ImagePerfil} alt="perfil" />
          </div>
        </ContainerH>   
        )
}

export default Header;