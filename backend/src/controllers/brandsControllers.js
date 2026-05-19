const brandsCon = {};

import brandsModel from "../models/brands.js";

brandsCon.getBrands = async (req, res) => {
    try {
        const brands = await brandsModel.find();
        res.json(brands);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener brands", error });
    }
};

brandsCon.postBrands = async (req, res) => {
    try {
        const { name, countyOrigin, foundationDate, description, idModels } = req.body;
        const nuevaBrands = new brandsModel({ name, countyOrigin, foundationDate, description, idModels });
        await nuevaBrands.save();
        res.json({ message: "brands guardada" });
    } catch (error) {
        res.status(500).json({ message: "Error al crear brand", error });
    }
};

brandsCon.deleteBrands = async (req, res) => {
    try {
        const deleteBrands = await brandsModel.findByIdAndDelete(req.params.id);
        if (!deleteBrands) {
            return res.status(404).json({ message: "brand no encontrada" });
        }
        res.json({ message: "brand eliminada" });
    } catch (error) {
        res.status(500).json({ message: "Error al eliminar brand", error });
    }
};

brandsCon.putBrands = async (req, res) => {
    try {
        const { name, countyOrigin, foundationDate, description, idModels } = req.body;
        await brandsModel.findByIdAndUpdate(
            req.params.id,
            { name, countyOrigin, foundationDate, description, idModels },
            { new: true }
        );
        res.json({ message: "brands actualizado" });
    } catch (error) {
        res.status(500).json({ message: "Error al actualizar brand", error });
    }
};

export default brandsCon;