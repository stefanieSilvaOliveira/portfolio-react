import React from "react";
import ImageLogo from "../../assets/image-logo.png";
import {ContainerN,Logo} from "./styles.js";

import { FiMenu } from 'react-icons/fi';

function Nav(){
    return(
        <ContainerN>
            <Logo>
            <img src={ImageLogo} alt= "logo"/>
            </Logo>

            <h2>Developer Web & Marketing</h2>

            <button className="button-menu"> 
                Menu
                 <FiMenu size={20} style={{ marginLeft: "8px" }} /> {/* ícone à esquerda */}
            </button>
        </ContainerN>
    )
}

export default Nav;
