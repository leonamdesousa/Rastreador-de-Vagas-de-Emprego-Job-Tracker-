import { createContext, useContext, useEffect, useState } from "react";

export const VagasContext = createContext()
export const useVagas = () => useContext(VagasContext)

export function VagasProvider({children}) {
    const [vagas, setVagas] = useState(() => {
        const salvas = localStorage.getItem('job-tracker-vagas');
        return salvas ? JSON.parse(salvas) : [
        {id: 1, empresa: "Mercado", cargo:"Vendedor", status:"entrevista"},
        {id: 2, empresa: "Iteam", cargo:"Professor", status:"aprovada"},
        {id: 3, empresa: "Google", cargo:"Desenvolvedor", status:"rejeitada"},
        ];
    })

    useEffect(() => {
        localStorage.setItem('job-tracker-vagas', JSON.stringify(vagas));
      }, [vagas]);
    
      // Leonam : Função para adicionar nova vaga
      const adicionarVaga = (novaVaga) => {
        setVagas([...vagas, { ...novaVaga, id: Date.now() }]);
      };

    return (
        <VagasContext.Provider value={{vagas, adicionarVaga}}>
            {children}
        </VagasContext.Provider>

    )
}
