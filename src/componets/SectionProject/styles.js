import styled from "styled-components";

export const ContainerP = styled.section`
  width: 100%;
  background-color: #1b1b2f;
  color: #fff;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 80px 20px;
  cursor: pointer;
`;

export const TextP = styled.div`
  text-align: center;
  max-width: 800px;
  margin-bottom: 60px;

  h1 {
    font-size: 2.2rem;
    margin-bottom: 20px;
  }

  p {
    font-size: 1.1rem;
    line-height: 1.6;
  }
`;

export const ContainerCards = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 40px;
`;

export const Card = styled.div`
  position: relative;
  background-color: #151523;
  width: 280px;
  height: 260px;
  border-radius: 20px;
  box-shadow: 0px 0px 10px rgba(255, 255, 255, 0.05);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  transition: 0.3s ease;
  cursor: pointer;

  img {
    width: 100px;
    height: auto;
    margin-top: 50px;
    margin-bottom: 15px;
  }

  h3 {
    font-size: 1.1rem;
    font-weight: 500;
    color: #ffffff;
  }

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0px 0px 15px rgba(255, 255, 255, 0.1);
  }
`;

export const ButtonArrow = styled.button`
  position: absolute;
  bottom: 15px;
  right: 15px;
  background-color: #ff6542;
  border: none;
  border-radius: 50%;
  width: 45px;
  height: 45px;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.3rem;
  cursor: pointer;
  transition: 0.3s;

  &:hover {
    background-color: #e54b2b;
    transform: scale(1.05);
  }
`;
