import styled from "styled-components";

export const ContainerSection = styled.section`
  background-color: #1b1b2f;
  color: #fff;
  text-align: center;
  padding: 80px 20px;
  margin-top: 100px;
`;

export const Title = styled.h2`
  font-size: 2rem;
  margin-bottom: 10px;
  color: #ffffff;
`;

export const Description = styled.p`
  max-width: 800px;
  margin: 0 auto 60px;
  color: #d9d9d9;
  font-size: 1rem;
  line-height: 1.6;
`;

export const GridCards = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 40px;
  justify-content: center; /* centraliza o conteúdo */
  max-width: 1000px;
  margin: 0 auto;

  /* Centraliza a segunda linha (3 cards) */
  & > div:nth-child(5) {
    grid-column-start: 1; /* começa na segunda coluna, empurrando os 3 para o centro */
  }

  /* Responsivo */
  @media (max-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
    & > div:nth-child(5) {
      grid-column-start: auto;
    }
  }

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

export const Card = styled.div`
  background-color: transparent;
  border: 2px solid #ff5c33;
  border-radius: 12px;
  width: 200px;
  height: 180px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  transition: 0.3s ease;
  position: relative;

  img {
    width: 60px;
    margin-bottom: 25px;
  }

  button {
    background-color: #ff5c33;
    color: #fff;
    border: none;
    border-radius: 20px;
    padding: 6px 30px;
    cursor: pointer;
    font-weight: bold;
    position: absolute;
    bottom: 15px;
    transition: 0.3s ease;
  }

  &:hover {
    transform: translateY(-8px);
    border-color: #ff7b59;

    button {
      background-color: #ff7b59;
    }
  }
`;

