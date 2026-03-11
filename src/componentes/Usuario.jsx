function Usuario() {
  return (
    <div>
      <h2>Lista de Usuarios</h2>
      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Correo</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td colSpan="3">Aún no hay usuarios registrados</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default Usuario;
