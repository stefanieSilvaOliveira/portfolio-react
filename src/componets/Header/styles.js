import styled from "styled-components";

export const ContainerH = styled.header`
  width: 100%;
  padding: 20px 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;

  img{
    width: 350px;
    height: auto;
    margin-right: 100px;
    margin-top: 60px;
    cursor: pointer;
  }

  .Image-Perfil{
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
  }

  @media (max-width: 480px) {
    flex-direction: column;

    img{
      width: 200px;
      margin-top: 20px;
      margin-right: 0;
      order: 1; 
    }
  }
`;

export const ContainerText = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  margin-left: 100px;

  h1{
    color: #FFF;
    font-size: 42px;
    font-weight: bold;
    margin-bottom: 20px;
    cursor: pointer;
  }

  h2{
    color: #FFF;
    font-size: 20px;
    font-weight: bold;
    margin-bottom: 10px;
    cursor: pointer;
  }

  p{
    color: #fff;
    width: 500px;
    margin-top: 10px;
    font-size: 16px; 
    cursor: pointer;
  }

  button{
    width: 130px;
    height: 45px;
    margin-top: 30px;
    border-radius: 50px;
    background-color: #FF6F49;
    color: #FFF;
    font-size: 15px;
    font-weight: bold;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
  }

  @media (max-width: 480px) {
    h1 {
      font-size: 26px;
    }

    h2 {
      font-size: 18px;
    }

    p {
      font-size: 15px;
      width: 100%;
    }
  }
`;