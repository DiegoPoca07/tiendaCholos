const salesController = {};
import salesModel from "../models/Sales.js";

salesController.getSales = async (req, res) => {
    try {
        const saleDetails = await salesModel.find();
        res.json(saleDetails);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener sales", error });
    }
};

salesController.creatSales = async (req, res) => {
    try {
        const { paymentMethod, date, addres, idSaleDetail, total, state } = req.body;
        const newSales = new salesModel({ paymentMethod, date, addres, idSaleDetail, total, state });
        await newSales.save();
        res.json({ message: "sale saved" });
    } catch (error) {
        res.status(500).json({ message: "Error al crear sale", error });
    }
};

export default salesController;