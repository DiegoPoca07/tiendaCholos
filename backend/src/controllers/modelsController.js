const modelsController = {};
import modelsModel from "../models/models.js";

modelsController.getmodels = async (req, res) => {
    try {
        const models = await modelsModel.find();
        res.json(models);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener models", error });
    }
};

modelsController.createmodels = async (req, res) => {
    try {
        const { name, category } = req.body;
        const newmodels = new modelsModel({ name, category });
        await newmodels.save();
        res.json({ message: "model save" });
    } catch (error) {
        res.status(500).json({ message: "Error al crear model", error });
    }
};

modelsController.deletemodels = async (req, res) => {
    try {
        const deletemodels = await modelsModel.findByIdAndDelete(req.params.id);
        if (!deletemodels) {
            return res.status(404).json({ message: "model dont find" });
        }
        res.json({ message: "model deleted" });
    } catch (error) {
        res.status(500).json({ message: "Error al eliminar model", error });
    }
};

modelsController.updatemodels = async (req, res) => {
    try {
        const { name, category } = req.body;
        await modelsModel.findByIdAndUpdate(
            req.params.id,
            { name, category },
            { new: true }
        );
        res.json({ message: "model update" });
    } catch (error) {
        res.status(500).json({ message: "Error al actualizar model", error });
    }
};

export default modelsController;