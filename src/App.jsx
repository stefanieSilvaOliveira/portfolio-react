import React from "react";

import Nav from "./componets/Nav";
import Header from "./componets/Header";
import SectionTecnologias from "./componets/SectionTecnologias";
import CardComponent from "./componets/Card";
import SectionProject from "./componets/SectionProject";
import Footer from "./componets/Footer";
function App(){
    return(
        <>
        <Nav/>
        <Header/>
        <SectionTecnologias/>
        <CardComponent/>
        <SectionProject/>
        <Footer/>
        </>
    )
}


export default App;