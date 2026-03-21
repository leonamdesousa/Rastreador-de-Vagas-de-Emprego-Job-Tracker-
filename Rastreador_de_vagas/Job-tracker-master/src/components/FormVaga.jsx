import { useContext, useState } from 'react'; 
import { useNavigate } from 'react-router-dom';
import { VagasContext } from '../contexts/VagaContext';


function FormVaga()  {
    const {adicionarVaga} = useContext(VagasContext)
    const [empresa, setEmpresa] = useState('');
    const [cargo, setCargo] = useState('');
    const [status, setStatus] = useState('enviada');
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        adicionarVaga({ empresa, cargo, status });
        navigate('/'); // Volta para a home após cadastrar
    };

    // const { novaEmpresa}
    // ultilisando o e.target : Leonam
    return(
        <form onSubmit={handleSubmit}>
            <div>
                 <label>
                    Nome Empresa
                    <input type="text" value={empresa} onChange={(e) => setEmpresa(e.target.value)} required />
                 </label>
            </div>

            <div>
                 <label>
                    Cargo
                    <input type="text" value={cargo} onChange={(e) => setCargo(e.target.value)} required />
                 </label>
            </div>

            <div>
                 <label>
                    Status
                    <select value={status} onChange={(e) => setStatus(e.target.value)}>
                        <option value="enviada">Enviada</option>
                        <option value="entrevista">Entrevista</option>
                        <option value="aprovada">Aprovada</option>
                        <option value="rejeitada">Rejeitada</option>
                    </select>
                 </label>
            </div>

            <button type="submit">Cadastrar vaga</button>
        </form>
    )
}
//     return(

//             <form>
//                 <div>
//                      <label>
//                         Nome Empresa
//                         <input type="text" 
//                         name="novaEmpresa"  
//                         />
//                      </label>
//                 </div>

//                 <div>
//                      <label>
//                         Cargo
//                         <input type="text" 
//                         name="novaEmpresa"  
//                         />
//                      </label>
//                 </div>

//                 <div>
//                      <label>
//                         Status
//                         <input type="text" 
//                         name="novaEmpresa"  
//                         />
//                      </label>
//                 </div>

//                 <button type="submit">Cadastrar vaga</button>
//             </form>
//     )
// }

export default FormVaga