import styled from "styled-components";

export const ContainerCard = styled.section`
  width: 100%;
  background-color: #1b1b2f;
  padding: 80px 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  color: #fff;
`;

export const ContainerTextCard = styled.div`
  text-align: center;
  max-width: 800px;
  margin-bottom: 60px;

  h1 {
    font-size: 2.5rem;
    margin-bottom: 20px;
    font-weight: 700;
  }

  p {
    font-size: 1rem;
    line-height: 1.6;
    color: #ccc;
  }
`;

export const CardsWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: stretch;
  gap: 40px;
  flex-wrap: wrap;
  max-width: 1200px;
  padding: 0 20px;
`;

export const Card = styled.div`
  background-color: #1b1b2f;
  border-radius: 16px;
  padding: 20px;
  width: 320px;
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  img {
    width: 100%;
    border-radius: 12px;
    margin-bottom: 15px;
  }

  h2 {
    font-size: 1.2rem;
    margin-top: 10px;
    color: #fff;
  }

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0px 4px 20px rgba(255, 255, 255, 0.1);
  }

  @media (max-width: 768px) {
    width: 100%;
  }
`;








