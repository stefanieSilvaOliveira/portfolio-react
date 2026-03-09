import React,{ useEffect } from "react";
import {ContainerP,TextP, ContainerCards, Card, ButtonArrow} from "./styles";
import ScrollReveal from "scrollreveal";

import ImageClinic from "../../assets/image-clinic.png";
import ImageRestaurant from "../../assets/image-restaurant.png";

import { FiArrowRight } from "react-icons/fi";

function SectionProject(){

  useEffect(() => {
    // Animação para o H1
    ScrollReveal().reveal(".sr-title", {
      duration: 1200,
      distance: "40px",
      origin: "bottom",
      easing: "ease-in-out",
    });

    // Animação para o parágrafo
    ScrollReveal().reveal(".sr-paragraph", {
      duration: 1400,
      distance: "40px",
      origin: "bottom",
      easing: "ease-in-out",
      delay: 200,
    });
  }, []);
    
    const handleTaskClick = () => {
    window.open("https://projects-list-type-866e-q4p6j28hz-stefanies-projects-c6678b06.vercel.app/", "_blank");
  };

  const handleClinicClick = () => {
    window.open("https://projects-clinica-odoltologica.vercel.app/", "_blank");
  };

  const handlePedidoClick = () => {
    window.open("https://projects-react-list-burguer.vercel.app/", "_blank");
  };
    
    return(
        <ContainerP>
            <TextP>
                <h1 className="sr-title">Projetos</h1>

                <p className="sr-paragraph">
                    Sou uma profissional comprometida,dedicada e apaixonada pelo que faço.Em cada projeto,coloco o meu melhor,busco
                    sempre soluções criativas e eficientes. 
                </p>
            </TextP>

             <ContainerCards>
        <Card>
          <h3>Organize Tarefas</h3>
          <img src={ImageRestaurant} alt="task"></img>
          <ButtonArrow onClick={handleTaskClick}>
            <FiArrowRight />
          </ButtonArrow>
        </Card>

        <Card>
          <h3>Clínica Odontológica</h3>
          <img src={ImageClinic} alt="clinic" className="odolto-image"></img>
          <ButtonArrow onClick={handleClinicClick}>
            <FiArrowRight />
          </ButtonArrow>
        </Card>

        <Card>
          <h3>Cadastre Pedido</h3>
          <img src={ImageRestaurant} alt= "restaurant"/>
          <ButtonArrow onClick={handlePedidoClick}>
            <FiArrowRight />
          </ButtonArrow>
        </Card>
      </ContainerCards>
        </ContainerP>
    )
}

export default SectionProject;