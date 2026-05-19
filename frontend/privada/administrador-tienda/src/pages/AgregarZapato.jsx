import React, { useRef, useState, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { useNavigate, useLocation, useParams } from "react-router-dom";
import Swal from "sweetalert2";
import axios from "axios";

export default function AgregarProducto({ refreshZapato }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();
  const isEditing = Boolean(id);
  const fileInputRef = useRef(null);
  const [imagenPreview, setImagenPreview] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [brands, setBrands] = useState([]);
  const [models, setModels] = useState([]);

  const shoeToEdit = location.state?.shoe;

  const [zapato, setZapato] = useState({
    name: shoeToEdit?.name || "",
    description: shoeToEdit?.description || "",
    price: shoeToEdit?.price || "",
    size: shoeToEdit?.size ? shoeToEdit.size.join(",") : "",
    idModel: shoeToEdit?.idModel?._id || shoeToEdit?.idModel || "",
    idBrand: shoeToEdit?.idBrand?._id || shoeToEdit?.idBrand || "",
    stock: shoeToEdit?.stock || "",
    gender: shoeToEdit?.gender || "Unisex",
    releaseDate: shoeToEdit?.releaseDate ? new Date(shoeToEdit.releaseDate).toISOString().split("T")[0] : new Date().toISOString().split("T")[0],
    colors: shoeToEdit?.colors || "",
    images: null,
    sale: shoeToEdit?.sale || "",
  });

  useEffect(() => {
    if (isEditing && shoeToEdit?.images) {
      setImagenPreview(shoeToEdit.images);
    }
    const fetchData = async () => {
  try {
    const [brandRes, modelRes] = await Promise.all([
      axios.get("http://localhost:4000/api/brands", {
        withCredentials: true,
      }),
      axios.get("http://localhost:4000/api/models", {
        withCredentials: true,
      }),
    ]);
    setBrands(brandRes.data);
    setModels(modelRes.data);
  } catch (error) {
    console.error("Error al cargar marcas o modelos:", error);
  }
};

    fetchData();
  }, []);

  const handleImageClick = () => fileInputRef.current.click();

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setZapato({ ...zapato, images: file });
      setImagenPreview(URL.createObjectURL(file));
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setZapato((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  setIsSubmitting(true);

  const formData = new FormData();

  for (const key in zapato) {
    if (key === "size") {
      const sizes = zapato.size
        .split(",")
        .map((s) => parseFloat(s.trim()))
        .filter((n) => !isNaN(n));
      sizes.forEach((size) => formData.append("size[]", size));
    } else if (key === "images" && zapato[key]) {
      formData.append("images", zapato[key]);
    } else if (zapato[key] !== "" && zapato[key] !== null) {
      formData.append(key, zapato[key]);
    }
  }

    try {
      if (isEditing) {
        await axios.put(`http://localhost:4000/api/shoes/${id}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
          withCredentials: true,
        });
        Swal.fire("¡Producto actualizado!", "", "success");
        navigate("/products");
      } else {
        await axios.post("http://localhost:4000/api/shoes", formData, {
          headers: { "Content-Type": "multipart/form-data" },
          withCredentials: true,
        });

        Swal.fire("¡Producto agregado!", "", "success");

        setZapato({
          name: "",
          description: "",
          price: "",
          size: "",
          idModel: "",
          idBrand: "",
          stock: "",
          gender: "",
          releaseDate: new Date().toISOString().split("T")[0],
          colors: "",
          images: null,
          sale: "",
        });
        setImagenPreview(null);
        if (refreshZapato) refreshZapato();
        navigate("/products");
      }
    } catch (error) {
    console.error("Error al enviar producto:", error);
    Swal.fire("Error", "No se pudo agregar el producto", "error");
  } finally {
    setIsSubmitting(false);
  }
};


  const handleVolver = () => navigate("/products");

  return (
    <div className="bg-gray-100 min-h-screen w-full p-4">
      <div className="flex items-center mb-6">
        <button
          onClick={handleVolver}
          className="flex items-center text-gray-600 hover:text-gray-800"
          type="button"
        >
          <ChevronDown className="transform rotate-90" size={20} />
          <span className="ml-1 text-sm">Volver al menú principal</span>
        </button>
      </div>

      <div className="mb-6">
        <h2 className="text-xl font-medium">{isEditing ? "Editar producto" : "Agregar un nuevo producto"}</h2>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-3 gap-4">
        <div
          onClick={handleImageClick}
          className="border-2 border-dashed border-gray-300 rounded w-24 h-24 flex flex-col items-center justify-center cursor-pointer"
        >
          {imagenPreview ? (
            <img src={imagenPreview} alt="Vista previa" className="w-full h-full object-cover" />
          ) : (
            <span className="text-xs mt-1 text-center">Suba imagen</span>
          )}
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            onChange={handleImageChange}
            className="hidden"
          />
        </div>

        <input
          name="name"
          value={zapato.name}
          onChange={handleInputChange}
          placeholder="Nombre"
          className="border p-2 rounded"
          required
        />

        <textarea
          name="description"
          value={zapato.description}
          onChange={handleInputChange}
          placeholder="Descripción"
          className="border p-2 rounded col-span-2"
          required
        />

        <input
          name="colors"
          value={zapato.colors}
          onChange={handleInputChange}
          placeholder="Color"
          className="border p-2 rounded"
          required
        />

        <input
          name="price"
          value={zapato.price}
          onChange={handleInputChange}
          placeholder="Precio"
          type="number"
          className="border p-2 rounded"
          required
        />

        <input
          name="stock"
          value={zapato.stock}
          onChange={handleInputChange}
          placeholder="Stock"
          type="number"
          className="border p-2 rounded"
          required
        />

        <select
          name="gender"
          value={zapato.gender}
          onChange={handleInputChange}
          className="border p-2 rounded"
          required
        >
          <option value="">Selecciona el género</option>
            <option value="hombre">
              Hombre
            </option>
            <option value="mujer">
              Mujer
            </option>
            <option value="unisex">
              Unisex
            </option>
        </select>

        <select
          name="idBrand"
          value={zapato.idBrand}
          onChange={handleInputChange}
          className="border p-2 rounded"
          required
        >
          <option value="">Selecciona una marca</option>
          {brands.map((brand) => (
            <option key={brand._id} value={brand._id}>
              {brand.name}
            </option>
          ))}
        </select>

        <input
          name="sale"
          value={zapato.sale}
          onChange={handleInputChange}
          type="number"
          placeholder="Descuento %"
          className="border p-2 rounded"
        />

        <select
          name="idModel"
          value={zapato.idModel}
          onChange={handleInputChange}
          className="border p-2 rounded"
          required
        >
          <option value="">Selecciona un modelo</option>
          {models.map((model) => (
            <option key={model._id} value={model._id}>
              {model.name}
            </option>
          ))}
        </select>

        <input
  name="size"
  value={zapato.size}
  onChange={handleInputChange}
  placeholder="Tallas (ej: 38,39,40)"
  className="border p-2 rounded"
  required
/>


        <button
          type="submit"
          className="bg-teal-500 text-white rounded py-2 px-4 col-span-1 hover:bg-teal-600"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Guardando..." : "Guardar información"}
        </button>
      </form>
    </div>
  );
}