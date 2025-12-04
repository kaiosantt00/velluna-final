import './CardProduto'
//import vela_default from "../assets/"
import { formatosService } from "../services/formatosSevices"
import type { CardProdutoProps } from '../types/CardProdutoProps'
export default function CardProduto( {nome, descricao, preco, imagem, id, peso}: CardProdutoProps) {
    return (
        <div key={id} className="card_produto">
            <img src={(imagem.length > 0) ? `http://localhost:5173/produto/${imagem}` : vela_default} alt={"imagem do produto" + descricao}  />
            <h2>{nome}</h2>
            <p>{(descricao.length > 0) ? descricao : "Descrição não informada"}</p>
            <div>
            <span>{formatosService.PrecoBR(preco)} / </span>
            <span> {(peso != null) ? formatosService.PesoEmKg(peso) : "qtde não informada"}</span>

            </div>
        </div>
    )
}
