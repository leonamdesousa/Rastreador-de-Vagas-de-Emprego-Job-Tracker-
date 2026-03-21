import { Link, useParams } from "react-router-dom"
import { useVagas } from "../contexts/VagaContext";



function DetalhesVaga() {
    const { id } = useParams();
    const { vagas } = useVagas();

    const vaga = vagas.find(v => v.id === Number(id))

    if(!vaga) {
        return <p>Vaga não encontrada</p>
    }
    
    return(
        <>
            <h1>Detalhes da Vaga</h1>
            <Link to="/">Home</Link>
            
            <div>
                <h1>{vaga.empresa}</h1>
                <p><strong>Cargo:</strong>{vaga.cargo}</p>
                <p><strong>Status:</strong>{vaga.status}</p>
            </div>

        </>
    )
}

export default DetalhesVaga