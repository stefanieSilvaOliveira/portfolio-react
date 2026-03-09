import React, { useEffect, useRef } from "react";

import ScrollReveal from "scrollreveal";

import { ContainerSection, Title, Description, GridCards, Card } from "./styles";

// import das imagens
import ImageFigma from "../../assets/image-figma.png";
import ImageHtml from "../../assets/image-html.png";
import ImageCss from "../../assets/image-css.png";
import ImageReact from "../../assets/image-react.png";
import ImageTs from "../../assets/image-ts.png";
import ImageJs from "../../assets/image-js.png";
import ImageNode from "../../assets/image-node.png";

const tecnologias = [
  { img: ImageFigma, name: "Figma", percent: "99%" },
  { img: ImageHtml, name: "Html", percent: "99%" },
  { img: ImageCss, name: "CSS", percent: "99%" },
  { img: ImageReact, name: "React", percent: "99%" },
  { img: ImageTs, name: "TypeScript", percent: "99%" },
  { img: ImageJs, name: "JavaScript", percent: "99%" },
  { img: ImageNode, name: "Node.js", percent: "99%" },
];

function SectionTecnologias() {

  const cardsRef = useRef([]);

  useEffect(() => {
    cardsRef.current.forEach((card, index) => {
      ScrollReveal().reveal(card, {
        duration: 2000,
        distance: "40px",
        origin: "bottom",
        easing: "ease-in-out",
        interval: 80,  // velocidade entre um card e outro
        delay: index * 100, // um por um rapidamente
        reset: false,
      });
    });
  }, []);

  return (
    <ContainerSection id="tecnologias">
      <Title>Soft Skills</Title>
      <Description>
        Tenho habilidades especiais em desenvolvimento de software e design de interfaces únicas,
        responsivas e funcionais. Utilizo as tecnologias abaixo para transformar ideias em soluções
        visuais envolventes e intuitivas.
      </Description>

      <GridCards>
  {tecnologias.map((tech, index) => (
    <Card
      key={index}
      ref={(el) => (cardsRef.current[index] = el)} // ⭐ AQUI ESTAVA FALTANDO
    >
      <img src={tech.img} alt={tech.name} />
      <button>{tech.percent}</button>
    </Card>
  ))}
</GridCards>
  </ContainerSection>
  );
}

export default SectionTecnologias;

