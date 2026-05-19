import "./Card.css";

function Card({ titulo, descricao, destaque }) {
  return (
    <div className={destaque ? "destaque" : "card"}>
      <h3>{titulo}</h3>
      <p>{descricao}</p>
    </div>
  )
}

export default Card;