import { IconCopy } from "@tabler/icons-react"
import { useState } from "react"

interface ExibeSenhaProps {
    senha: string
}

export default function (props: ExibeSenhaProps) {
    const [mostraAviso, setMostraAviso] = useState(false)

    const copiar = ()=>{
        navigator.clipboard.writeText(props.senha)
        setMostraAviso(true)
        setTimeout(()=>{
            setMostraAviso(false)
        },2000)
    }

    return (
        <div className="mt-3">
            {props.senha.trim() !== "" ? (
                <div>
                    <span className="font-bold text-lg">Senha Gerada: </span>
                    <div className="p-2 border bg-gray-100 rounded text-slate-800 flex justify-between">
                        {props.senha}
                        <IconCopy className="hover:text-blue-500 cursor-pointer" onClick={copiar}></IconCopy>
                    </div>
                </div>
            ) : ""}

            {mostraAviso && <p className="mt-2 text-blue-500 text-center">Senha copiada para a área de transferência!</p>}
        </div>
    )
}