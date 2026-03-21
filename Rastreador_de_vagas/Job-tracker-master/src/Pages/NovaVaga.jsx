import { Link } from "react-router-dom"

import FormVaga from "../components/FormVaga"

function NovaVaga({adicionarVaga}) {
    return(
        <>
            <h1>Cadastre uma nova vaga</h1>
            <Link to="/">Página inicial</Link>

            <FormVaga adicionarVaga={adicionarVaga}/>
        </>
    )
}

export default NovaVaga