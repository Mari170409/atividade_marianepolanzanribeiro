import Button from "../Button/Button";
import "./Header.css";

function Header() {
  function entrarSistema() {
    alert("Você entrou no sistema");
  }

  return (
    <header className="cabecalho">
      <h2>TechConnect</h2>

      <nav>
        <a href="#">Início</a>
        <a href="#">Nossos Serviços</a>
        <a href="#">Entre em Contato</a>
      </nav>

      <Button
        texto="Entrar"
        acao={entrarSistema}
        classe="btn-entrar"
      />
    </header>
  )
}

export default Header;