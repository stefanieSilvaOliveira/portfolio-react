import styled from "styled-components";

export const ContainerF = styled.section`
  display: flex;
  justify-content: center;
  align-items: flex-start;
  flex-wrap: wrap;
  width: 100%;
  padding: 60px 20px;
  background-color: #0a0a0a;
  gap: 40px;

  img {
    width: 120px;
    height: auto;
  }

  ul {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  ul li::marker {
    color: #FF6F49;
    font-size: 1.2rem;
  }

  li {
    color: #FFF;
    font-size: 1.2rem;
    font-weight: 300;
  }

  h1 {
    color: #fff;
    font-size: 1.5rem;
    font-weight: 400;
    margin-bottom: 16px;
  }

  input {
    padding: 10px 12px;
    width: 250px;
    border: 1px solid #ccc;
    border-radius: 8px;
  }

  .input-name {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .input-name input::placeholder {
    color: #8a8a8a;
    font-size: 16px;
    font-weight: 400;
    opacity: 1;
  }
  
  @media (max-width: 480px) {
    padding: 40px 15px;

    h1 {
      font-size: 1.3rem;
    }

    li {
      font-size: 1rem;
    }

    img {
      width: 90px;
    }
  }
`;

export const Icons = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 15px;

  a {
    color: #FF6F49;
    cursor: pointer;
    transition: color 0.3s ease;
  }

  a:hover {
    color: #fff;
  }
`;

export const ContainerIcons = styled.div`
  display: flex;
  justify-content: flex-start;
  align-items: center;
  margin-top: 20px;
  gap: 20px;

  @media (max-width: 768px) {
    justify-content: center;
  }
`;