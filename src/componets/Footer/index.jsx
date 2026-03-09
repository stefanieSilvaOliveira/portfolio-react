import React, { useEffect } from "react";
import ScrollReveal from "scrollreveal";

import { ContainerF,Icons,ContainerIcons} from "./styles";

import { FaInstagram, FaGithub, FaLinkedin } from "react-icons/fa";


import ImageLogoFooter from "../../assets/image.png";

function Footer() {
useEffect(() => {
    ScrollReveal().reveal(".footer-item", {
      duration: 1000,
      distance: "20px",
      origin: "bottom",
      opacity: 0,
      easing: "ease-in-out",
      interval: 150, // anima cada parte com delay automático
    });
  }, []);

  return (
    <ContainerF className="footer-item">
      <img src={ImageLogoFooter} alt="logo-footer" />

      <ul>
        <h1>Navegação</h1>
        <li>Home</li>
        <li>Serviços</li>
        <li>Projetos</li>
        <li>Contatos</li>
      </ul>

      <ul>
        <h1 className="title-ul">Contatos</h1>
        <li>(11) 99142-8151</li>
        <li>stefaniesilvadeoliveira@yahoo.com.br</li>
      </ul>

      {/* 🔥 AGORA OS ÍCONES ESTÃO DENTRO DA DIV COM O INPUT */}
      <div className="input-name">
        <h1>Qualquer outra informação</h1>

        <input type="email" placeholder="Email" />

        <ContainerIcons>
          <Icons>
            <a href="#" aria-label="Instagram">
              <FaInstagram size={28} />
            </a>

            <a href="#" aria-label="GitHub">
              <FaGithub size={28} />
            </a>

            <a href="#" aria-label="LinkedIn">
              <FaLinkedin size={28} />
            </a>
          </Icons>
        </ContainerIcons>
      </div>
    </ContainerF>
  );
}

export default Footer;
