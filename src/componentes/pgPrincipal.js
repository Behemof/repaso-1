import React from "react";
import "../estilo/diseno.css"

function PgPrincipal (props){

    return (
      <div className="container-principal">

        <img className="imagen" src={require(`../imagen/${props.imagen}.jpg`)} alt="imagen 1"/>

        <div className="texto-container"> 

          <p className="nombre"> {props.nombre} de {props.pais} </p>
          <p className="cargo"> {props.cargo}   </p>
          <p className="texto">{props.texto} </p>

        </div>

      </div>
      
    )

}

export default PgPrincipal ;