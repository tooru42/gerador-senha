import OpcaoCaractere from "@/model/opcaoCaractere"
import idsCaracteres from "@/model/idsCaracteres"

const opcoes: OpcaoCaractere[] = [
    { id: idsCaracteres.NUMEROS, nome: "Números", valor: false },
    { id: idsCaracteres.MAIUSCULAS, nome: "Letras maiúsculas", valor: false },
    { id: idsCaracteres.MINUSCULAS, nome: "Letras minúsculas", valor: false },
    { id: idsCaracteres.ESPECIAIS, nome: "Caracteres especiais", valor: false }
]
export default opcoes