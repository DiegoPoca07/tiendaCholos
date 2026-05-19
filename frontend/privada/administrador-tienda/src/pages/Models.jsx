import React, { useState } from "react";
import ModelsTable from "../components/modelsComponents/ModelsTable";
import AgregarModels from "./AgregarModels";
import { useModels } from "../hooks/useModels";

// Componente principal que muestra la tabla de modelos y un botón para agregar nuevos modelos
const Models = () => {
  const { models, loading, createModel, updateModel, deleteModel } = useModels();

  // Estado para controlar la visibilidad del modal de agregar modelos
  const [showModal, setShowModal] = useState(false);
  const [modelToEdit, setModelToEdit] = useState(null);

  const handleOpenAddModal = () => {
    setModelToEdit(null);
    setShowModal(true);
  };

  const handleOpenEditModal = (model) => {
    setModelToEdit(model);
    setShowModal(true);
  };

  return (
    <div className="relative max-w-6xl mx-auto px-4 mt-20">
      {/* Botón flotante para abrir el formulario de agregar modelo */}
      <div className="absolute -top-14 left-6 z-20">
        <button
          onClick={handleOpenAddModal}
          className="bg-black hover:bg-gray-800 text-white font-bold w-10 h-10 rounded-full text-2xl flex items-center justify-center shadow-md transition-transform hover:scale-110"
          title="Agregar modelo"
        >
          +
        </button>
      </div>

      {/* Componente que muestra la tabla de modelos existentes */}
      <ModelsTable 
        models={models} 
        loading={loading} 
        onEdit={handleOpenEditModal} 
        onDelete={deleteModel} 
      />

      {/* Modal para agregar un nuevo modelo, visible solo si showModal es true */}
      {showModal && (
        <AgregarModels 
          onClose={() => setShowModal(false)} 
          createModel={createModel} 
          updateModel={updateModel} 
          modelToEdit={modelToEdit} 
        />
      )}
    </div>
  );
};

export default Models;
