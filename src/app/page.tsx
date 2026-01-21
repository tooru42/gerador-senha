"use client"
import { useEffect, useState } from "react"
import opcoes from "@/data/opcoesCaracteres"
import Checkbox from "@/components/Checkbox"
import Senha from "@/model/senha"
import ExibeSenha from "@/components/ExibeSenha"
import ForcaSenha from "@/components/ForcaSenha"

export default function Home() {
  const [tamanho, setTamanho] = useState<number>(8)
  const [tipoCaracteres, setTipoCaracteres] = useState(opcoes)
  const [senha, setSenha] = useState("")
  const [forcaSenha, setForcaSenha] = useState(1)

  const lidarComMudanca = (indice: number) => {
    const aux = [...tipoCaracteres]
    aux[indice].valor = !aux[indice].valor
    setTipoCaracteres([...aux])
  }

  const gerarSenha = () => {
    const novaSenha = Senha.gerarSenha(tamanho, tipoCaracteres)
    setSenha(novaSenha)
  }

  useEffect(() => {
    setForcaSenha(Senha.calcularForca(tamanho, tipoCaracteres))
  }, [tamanho, tipoCaracteres])

  return (
    <main className="flex flex-col items-center justify-center h-full">
      <h1 className="text-4xl text-gray-200 mb-4 text-center font-bold">Gerador de Senhas</h1>
      <div className="w-3/12 bg-slate-700 text-gray-200 rounded-md p-8">
        <div className="fle gap-3 text-2xl flex-col">
          <label className="flex justify-between">
            <span>Tamanho da Senha:</span>
            <span className="text-blue-500">{tamanho}</span>
          </label>
          <input
            type="range"
            min={5}
            max={30}
            value={tamanho}
            onChange={(e) => setTamanho(+e.target.value)}
            className="w-full"
          />
        </div>

        <div className="flex flex-col my-3">
          {tipoCaracteres.map((opcao, i) => {
            return <Checkbox key={opcao.id} id={opcao.id} texto={opcao.nome} selecionado={opcao.valor} lidaComMudanca={() => lidarComMudanca(i)}></Checkbox>
          })}
        </div>
        <ForcaSenha forca={forcaSenha}></ForcaSenha>
        <button className="text-white bg-blue-500 text-lg font-bold w-full rounded p-2 mt-3" onClick={gerarSenha}>Gerar Senha</button>
        <ExibeSenha senha={senha}></ExibeSenha>
      </div>
    </main>
  )
}
