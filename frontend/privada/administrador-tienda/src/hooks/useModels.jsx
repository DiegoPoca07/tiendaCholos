import { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";

export const useModels = () => {
  const [models, setModels] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchModels = async () => {
    try {
      setLoading(true);
      const response = await axios.get("http://localhost:4000/api/models", { withCredentials: true });
      setModels(response.data);
    } catch (error) {
      console.error("Error al obtener los modelos", error);
      Swal.fire("Error", "No se pudieron obtener los modelos", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchModels();
  }, []);

  const createModel = async (modelData) => {
    try {
      await axios.post("http://localhost:4000/api/models", modelData, { withCredentials: true });
      Swal.fire("Agregado", "Modelo agregado correctamente", "success");
      fetchModels();
      return true;
    } catch (error) {
      console.error("Error al crear modelo", error);
      Swal.fire("Error", "No se pudo crear el modelo", "error");
      return false;
    }
  };

  const updateModel = async (id, modelData) => {
    try {
      await axios.put(`http://localhost:4000/api/models/${id}`, modelData, { withCredentials: true });
      Swal.fire("Actualizado", "Modelo actualizado correctamente", "success");
      fetchModels();
      return true;
    } catch (error) {
      console.error("Error al actualizar modelo", error);
      Swal.fire("Error", "No se pudo actualizar el modelo", "error");
      return false;
    }
  };

  const deleteModel = async (id) => {
    try {
      const result = await Swal.fire({
        title: "¿Estás seguro?",
        text: "¡No podrás revertir esto!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Sí, bórralo",
        cancelButtonText: "Cancelar"
      });

      if (result.isConfirmed) {
        await axios.delete(`http://localhost:4000/api/models/${id}`, { withCredentials: true });
        Swal.fire("¡Borrado!", "El modelo ha sido eliminado.", "success");
        fetchModels();
      }
    } catch (error) {
      console.error("Error al borrar modelo", error);
      Swal.fire("Error", "No se pudo borrar el modelo", "error");
    }
  };

  return { models, loading, createModel, updateModel, deleteModel };
};