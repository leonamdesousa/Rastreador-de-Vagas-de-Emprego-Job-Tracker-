import { Link } from 'react-router-dom';


// thauan - vagas ja filtardas,  o filtro ativo e a função para mudar o filtro
function ListaVagas({ vagas, filtro, setFiltro}){

    // Aplicando a lógica de filtro antes do map
    const vagasExibidas = filtro === "todas" 
        ? vagas 
        : vagas.filter(v => v.status === filtro);

    return(
        <div>
            <h2>Vagas</h2>
            {/* esses botoes servem parar filtrar as vagas */}
            <div>
                <button onClick={() => setFiltro("todas")}>Todas</button>
                <button onClick={() => setFiltro("entrevista")}>Entrevistas</button>
                <button onClick={() => setFiltro("aprovada")}>Aprovadas</button>
                <button onClick={() =>setFiltro ("rejeitada")}>Rejeitadas</button>
            </div>
      
           
    {/* Essa parte vai percorrer o arrey de vagas e vai exibir um card para cada */}
   {/*Nova versão com usso do .map() um pouco diferente */}
            {vagasExibidas.map(vaga => (
                <div key={vaga.id} style={{ border: '1px solid #ccc', margin: '10px', padding: '10px' }}>
                    <Link to={`/vaga/${vaga.id}`}>
                        <h3>{vaga.empresa}</h3>
                    </Link>
                    <p>{vaga.cargo}</p>
                    <span>{vaga.status}</span>
                </div>
            ))}
        </div>
    );
}

/* 
    {vagas.map(vaga => (
     <div key={vaga.id}>
        <h3>{vaga.empresa}</h3>
        <p>{vaga.cargo}</p>
        <span>{vaga.status}</span>
     </div>
))}

  </div>
 )    

}  */

export default ListaVagas
