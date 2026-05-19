import React, { useState } from "react";
import { FaTrash, FaEdit } from "react-icons/fa"; // Iconos para editar y eliminar
import AgregarModels from "../../pages/AgregarModels";

const ModelsTable = ({ models, loading, onEdit, onDelete }) => {
  // Estado para controlar la página actual del paginador
  const [page, setPage] = useState(0);

  // Estado para controlar cuántas filas se muestran por página
  const [rowsPerPage, setRowsPerPage] = useState(5);

  // Total de páginas disponibles según la cantidad de datos
  const totalPages = Math.ceil(models.length / rowsPerPage);

  // Avanza una página (si no es la última)
  const handleNext = () => {
    if (page < totalPages - 1) setPage(page + 1);
  };

  // Retrocede una página (si no es la primera)
  const handlePrev = () => {
    if (page > 0) setPage(page - 1);
  };

  // Cambia el número de filas por página
  const handleChangeRowsPerPage = (e) => {
    setRowsPerPage(parseInt(e.target.value)); // Convierte a número entero
    setPage(0); // Reinicia a la primera página al cambiar el tamaño
  };

  // Extrae los modelos visibles en la página actual
  const currentData = models.slice(page * rowsPerPage, (page + 1) * rowsPerPage);

  if (loading) {
    return <div className="text-center p-6 text-gray-500">Cargando modelos...</div>;
  }

  return (
    <div className="bg-white shadow-md rounded-md p-6 pt-6 relative z-10">
      {/* Título principal de la tabla */}
      <h2 className="text-lg font-semibold text-gray-800 mb-4 text-left">Modelos Registrados</h2>

      {/* Contenedor para permitir scroll horizontal en pantallas pequeñas */}
      <div className="overflow-x-auto rounded">
        <table className="w-full text-sm text-left text-gray-800 border-collapse">
          {/* Encabezado de la tabla */}
          <thead className="bg-gray-100 text-xs uppercase text-gray-600 border-b">
            <tr>
              <th className="p-3"><input type="checkbox" /></th>
              <th className="p-3">Actions</th>
              <th className="p-3">Model</th>
              <th className="p-3">Categoría</th>
              <th className="p-3">Created</th>
            </tr>
          </thead>

          {/* Cuerpo de la tabla con los modelos actuales */}
          <tbody>
            {currentData.length > 0 ? (
              currentData.map((m) => (
                <tr key={m._id} className="border-b hover:bg-gray-50">
                  <td className="p-3"><input type="checkbox" /></td>
                  <td className="p-3 flex gap-2">
                    {/* Botón de editar */}
                    <button onClick={() => onEdit(m)} className="text-blue-500 hover:text-blue-700">
                      <FaEdit />
                    </button>
                    {/* Botón de eliminar */}
                    <button onClick={() => onDelete(m._id)} className="text-red-500 hover:text-red-700">
                      <FaTrash />
                    </button>
                  </td>
                  <td className="p-3">{m.name}</td>
                  <td className="p-3">{m.category}</td>
                  <td className="p-3">{new Date(m.createdAt).toLocaleDateString()}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="p-4 text-center text-gray-500">No hay modelos registrados</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Controles de paginación: selector de filas y botones de navegación */}
      <div className="flex justify-between items-center mt-4 text-sm text-gray-600">
        {/* Selector de filas por página */}
        <div className="flex items-center gap-1">
          Rows:
          <select
            value={rowsPerPage}
            onChange={handleChangeRowsPerPage}
            className="border rounded px-1 py-0.5 ml-1"
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={15}>15</option>
          </select>
        </div>

        {/* Rango actual de elementos visibles (ej. 6–10 de 20) */}
        <div>
          {page * rowsPerPage + 1}-{Math.min((page + 1) * rowsPerPage, models.length)} of {models.length}
        </div>

        {/* Botones de paginación (primero, anterior, siguiente, último) */}
        <div className="space-x-2">
          <button onClick={() => setPage(0)} disabled={page === 0}>⏮️</button>
          <button onClick={handlePrev} disabled={page === 0}>◀️</button>
          <button onClick={handleNext} disabled={(page + 1) >= totalPages}>▶️</button>
          <button onClick={() => setPage(totalPages - 1)} disabled={(page + 1) >= totalPages}>⏭️</button>
        </div>
      </div>
    </div>
  );
};

export default ModelsTable;
