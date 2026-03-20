import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";

function DetalheVagas({ vagas, onDelete, onUpdateAnotacoes }) {
    const { id } = useParams()
    const navigate = useNavigate()
    const vagaID = Number(id)
    const vaga = vagas.find(v => v.id === vagaID)
    const [anotacoes, setAnotacoes] = useState(vaga?.anotacoes || '')
    const [editando, setEditando] = useState(false)

    if (!vaga) {
        return (
            <div>
                <h1>Vaga não encontrada</h1>
                <p>Vaga não cadastrada</p>
                <Link to='/'>Voltar para o início</Link>
            </div>
        )
    }
    //Alex - Cor do Status
    const getClasseStatus = () => {
        if (vaga.status === 'entrevista') return 'badge-entrevista'
        if (vaga.status === 'aprovada') return 'badge-aprovada'
        return 'badge-rejeitada'
    }
    //Alex - Nome Status
    const getNomeStatus = () => {
        if (vaga.status === 'entrevista') return 'Entrevista'
        if (vaga.status === 'aprovada') return 'Aprovada'
        return 'Rejeitada'
    }

    const HandleExcluir = () => {
        //Alex - valida se quer excluir
        const erase = window.confirm(`Tem certeza que quer apagar a vaga da ${vaga.empresa}?`)

        if (erase) {
            onDelete(vaga.id)
            navigate('/')
        }
    }

    return (
        <div className="pagina-detalhe">
            <Link to="/" className="btn-volta">Voltar</Link>
            <div className="card-detalhe">
                <h1>{vaga.empresa}</h1>
                <p><strong>Cargo:</strong> {vaga.cargo}</p>
                <p>
                    <strong>Status:</strong>{' '}
                    <span className={`badge ${getClasseStatus()}`}>
                        {getNomeStatus()}
                    </span>
                </p>

                <div style={{ marginTop: '30px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <strong>Minhas Anotações</strong>
                        {!editando && (
                            <button onClick={() => setEditando(true)}>Editar</button>
                        )}
                    </div>
                    {/*anotacoes*/}
                    {editando ? (
                        <div>
                            <textarea
                                value={anotacoes}
                                onChange={(e) => setAnotacoes(e.target.value)}
                                placeholder="Escreva aqui o que você pensa sobre essa vaga..."
                                rows={5}
                                style={{ width: '100%', marginTop: '10px', padding: '8px' }}
                            />
                            <button onClick={() => {onUpdateAnotacoes(vaga.id, anotacoes), setEditando(false)}}>
                                Salvar
                            </button>
                        </div>
                    ) : (
                        <p style={{
                            background: '#f5f5f5',
                            padding: '15px',
                            borderRadius: '10px',
                            minHeight: '80px'
                        }}>
                            {anotacoes || 'Nenhuma anotação ainda. Clique em "Editar" para adicionar!'}
                        </p>
                    )}
                </div>  
                <button onClick={HandleExcluir} style = {{background: '#dc3535', color:'white', padding: '10px 20px', border: 'none', borderRadius: '8px', cursor:'pointer', marginTop: '20px'}}>
                    Excluir Vaga
                </button>
            </div>  
        </div>  
    )
}

export default DetalheVagas