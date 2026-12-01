function TabelaPessoas({ pessoas, onEditar, onExcluir }) {
  // As colunas de ação só aparecem quando as funções são enviadas
  const mostrarAcoes = onEditar && onExcluir;

  if (pessoas.length === 0) {
    return <p className="vazio">Nenhum registro encontrado.</p>;
  }

  return (
    <table className="tabela">
      <thead>
        <tr>
          <th>ID</th>
          <th>Nome</th>
          <th>Idade</th>
          <th>CPF</th>
          {mostrarAcoes && <th>Ações</th>}
        </tr>
      </thead>
      <tbody>
        {pessoas.map((pessoa) => (
          <tr key={pessoa.id}>
            <td>{pessoa.id}</td>
            <td>{pessoa.nome}</td>
            <td>{pessoa.idade}</td>
            <td>{pessoa.cpf}</td>
            {mostrarAcoes && (
              <td>
                <div className="acoes">
                  <button className="btn btn-editar" onClick={() => onEditar(pessoa)}>
                    Editar
                  </button>
                  <button className="btn btn-excluir" onClick={() => onExcluir(pessoa.id)}>
                    Excluir
                  </button>
                </div>
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default TabelaPessoas;