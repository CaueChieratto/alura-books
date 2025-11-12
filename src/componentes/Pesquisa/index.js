import styled from "styled-components";
import Input from "../Input";
import { useEffect, useState } from "react";
import { getLivros } from "../../servicos/livros";
import livroImg from "../../imagens/livro.png";
import { postFavorito } from "../../servicos/favoritos";

const PesquisaContainer = styled.section`
  color: #fff;
  text-align: center;
  width: 100%;
  padding: 40px 0;
`;

const Titulo = styled.h2`
  color: #fff;
  font-size: 36px;
  text-align: center;
  width: 100%;
  margin: 0;
`;

const Subtitulo = styled.h3`
  font-size: 16px;
  font-weight: 500;
  margin-bottom: 40px;
`;

const ContainerResultado = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const Resultado = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  p {
    width: 200px;
  }
  img {
    width: 100px;
  }
  &:hover {
    border: 1px solid white;
    border-right: none;
    border-left: none;
  }
`;

function Pesquisa() {
  const [livrosPesquisados, setLivrosPesquisados] = useState([]);
  const [livros, setLivros] = useState([]);

  useEffect(() => {
    fetchLivros();
  }, []);

  async function fetchLivros() {
    const livrosDaAPI = await getLivros();
    setLivros(livrosDaAPI);
  }

  async function insertFavorito(id) {
    await postFavorito(id);
    alert(`Livro de id:${id} inserido!`);
  }

  return (
    <PesquisaContainer>
      <Titulo>Já sabe por onde começar?</Titulo>
      <Subtitulo>Encontre seu livro em nossa estante.</Subtitulo>
      <Input
        placeholder="Escreva sua próxima leitura"
        onBlur={(e) => {
          const textoDigitado = e.target.value;
          const resultadoPesquisa = livros.filter((livro) =>
            livro.nome.includes(textoDigitado)
          );
          setLivrosPesquisados(resultadoPesquisa);
        }}
      />

      <ContainerResultado>
        {livrosPesquisados.map((livro) => (
          <Resultado key={livro.id} onClick={() => insertFavorito(livro.id)}>
            <p>{livro.nome}</p>
            <img src={livroImg} alt={livro.nome} />
          </Resultado>
        ))}
      </ContainerResultado>
    </PesquisaContainer>
  );
}

export default Pesquisa;
