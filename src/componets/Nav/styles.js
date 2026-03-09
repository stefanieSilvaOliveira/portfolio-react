import styled from "styled-components";

export const ContainerN = styled.nav`
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 20px 50px;
        background-color: #fff;
        box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        border-radius: 300px;
        width: 1311px;
        height: 90px;
        margin: 0 auto;


        h2{
            font-size: 20px; 
            font-weight: bold;
            cursor: pointer;
        }

        button{
            display: flex;
            align-items: center;
            justify-content: center;
            width: 110px;
            height: 50px;
            border-radius: 40px;
            border: none; 
            color: #fff;
            font-size: 15px;
            font-weight: 500;
            cursor: pointer;
        }

        .button-menu{
          background-color: #FF6F49;  
        }

   @media (max-width: 768px) {
    width: 90%;
    height: auto;
    padding: 15px 20px;
    border-radius: 20px;
    background-color:  #1b1b2f;

    h2 {
      font-size: 18px;
      display: none;
    }

    button {
      width: 90px;
      height: 40px;
      font-size: 14px;
    }

    img{
      height: 30px;
      width: 30px;
    }
  }
`;

export const Logo = styled.div`
         img{
            height: 50px;
            width: 50px;
            cursor: pointer;
         }


   @media (max-width: 768px) {
    img{
      height: 40px;
      width: 40px;
    }
  }

`;



