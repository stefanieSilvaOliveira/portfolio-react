import React, { useEffect, useRef } from "react";
import ScrollReveal from "scrollreveal";
import { ContainerCard, Card, ContainerTextCard, CardsWrapper} from "./styles";

import ImageWeb from "../../assets/image-web.png";
import ImageDesign from "../../assets/image-design.png";
import ImageMarketing from "../../assets/image-marketing.png";
function CardComponent() {
 const cardsRef = useRef([]);

  useEffect(() => {
    cardsRef.current.forEach((card, index) => {
      ScrollReveal().reveal(card, {
        duration: 1500,
        distance: "120px",
        origin: index % 2 === 0 ? "left" : "right",  // ⭐ alterna esquerda/direita
        easing: "ease-out",
        interval: 200,
        reset: false,
      });
    });
  }, []);

  return (
    <ContainerCard>
        
        <ContainerTextCard>
        <h1>
            Serviços
        </h1>

        <p>
        Sou uma profissional comprometida,dedicada e apaixonada pelo que faço.Em cada projeto,coloco o meu melhor,busco
        sempre soluções criativas e eficientes. Levo a sério cada etapa do meu trabalho,porque acredito que a excelência  está
        nos detalhes e na entrega com próposito.
        </p>
      </ContainerTextCard>

      <CardsWrapper>
      <Card ref={(el) => (cardsRef.current[0] = el)}>
          <img src={ImageWeb} alt="web" />
        </Card>

        <Card ref={(el) => (cardsRef.current[1] = el)}>
          <img src={ImageDesign} alt="design" />
        </Card>

        <Card ref={(el) => (cardsRef.current[2] = el)}>
          <img src={ImageMarketing} alt="marketing" />
        </Card>
      </CardsWrapper>
   
    </ContainerCard>
  );
}

export default CardComponent;
