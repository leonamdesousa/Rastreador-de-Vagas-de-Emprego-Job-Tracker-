import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './Pages/Home'
import NovaVaga from './Pages/NovaVaga'
import DetalhesVaga from './Pages/DetalhesVaga'
import { VagasProvider } from './contexts/VagaContext'

function App() {
  // Leoanm: Carrega as vagas do localStorage ou usa o padrão se estiver vazio
//   const [vagas, setVagas] = useState(() =>{// Thauan - Adicionei um objeto para armazenar as vagas de emprego, com alguns dados de exemplo
//     const salvas = localStorage.getItem('job-tracker-vagas');
//     return salvas ? JSON.parse(salvas) : [
//     {id: 1, empresa: "Mercado", cargo:"Vendedor", status:"entrevista"},
//     {id: 2, empresa: "Iteam", cargo:"Professor", status:"aprovada"},
//     {id: 3, empresa: "Google", cargo:"Desenvolvedor", status:"rejeitada"},
//     ];
// });
// // Leonam : Salva no localStorage sempre que o array de vagas mudar
//   useEffect(() => {
//     localStorage.setItem('job-tracker-vagas', JSON.stringify(vagas));
//   }, [vagas]);

//   // Leonam : Função para adicionar nova vaga
//   const adicionarVaga = (novaVaga) => {
//     setVagas([...vagas, { ...novaVaga, id: Date.now() }]);
//   };
  return (
    <VagasProvider>
      <BrowserRouter>
        <Routes>
          {/* Passa a vaga como prop para o home exibir no dahsboadr*/}
          <Route path='/' element={<Home/>}></Route>
          <Route path='/nova-vaga' element={<NovaVaga/>}></Route>
          <Route path='/vaga/:id' element={<DetalhesVaga/>}></Route>
        </Routes>
      </BrowserRouter>
    </VagasProvider>
  )
}

export default App
