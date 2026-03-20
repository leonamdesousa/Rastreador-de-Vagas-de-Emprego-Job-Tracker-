import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { useEffect, useState } from 'react'

import './App.css'
import Home from './Pages/Home'
import NovaVaga from './Pages/NovaVaga'
import DetalhesVaga from './Pages/DetalhesVaga'

function App() {
  const [vagas, setVagas] = useState(() => {
    //Alex - Salva no LocalStorage
    const vagasSalvas = localStorage.getItem('job-tracker-vagas')
    
    //Alex - Se tiver vaga predefinida, usa elas
    if (vagasSalvas) {
      return JSON.parse(vagasSalvas)
    }
    //Alex - Se não tiver
    return [
      {id: 1, empresa: "Mercado", cargo:"Vendedor", status:"entrevista", anotacoes:""},
      {id: 2, empresa: "Iteam", cargo:"Professor", status:"aprovada", anotacoes:""},
      {id: 3, empresa: "Google", cargo:"Desenvolvedor", status:"rejeitada", anotacoes:""},
    ]
})
  //Alex - Quando mexe na vaga, salva no LocalStorage
  useEffect (() => {
    localStorage.setItem('job-tracker-vagas', JSON.stringify(vagas))
  }, [vagas])
  //Alex - atualiza as anotações
  const atualizaAnotacoes = (id, novasAnotacoes) => {
    setVagas(vagas.map(vaga =>
      vaga.id === id ? {...vaga, anotacoes: novasAnotacoes} : vaga
    ))
  }
  const deletarVaga = (id) => {
    setVagas(vagas.filter(vaga => vaga.id !== id))
  } 
  
  return (
    <BrowserRouter>
      <Routes>
        {/* Passa a vaga como prop para o home exibir no dahsboadr*/}
        <Route path='/' element={<Home vagas={vagas}/>}></Route>
        <Route path='/nova-vaga' element={<NovaVaga/>}></Route>
        <Route path='/vaga/:id' element={<DetalhesVaga vagas={vagas} onDelete={deletarVaga} onUpdateAnotacoes={atualizaAnotacoes} />} 
            />
      </Routes>
    </BrowserRouter>
  )
}

export default App
