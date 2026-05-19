const saleDetailsController = {};
import saleDetailsModel from "../models/SaleDetails.js";

saleDetailsController.getSaleDetails = async (req, res) => {
    try {
        const saleDetails = await saleDetailsModel.find().populate('products.idProduct');
        res.json(saleDetails);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener sale details", error });
    }
};

saleDetailsController.addOrUpdateSaleDetails = async (req, res) => {
    try {
        const idCustomer = req.user.id;
        const { idProduct, quantity, subtotal } = req.body;

        if (!idProduct || !quantity || !subtotal) {
            return res.status(400).json({ message: "Faltan datos necesarios" });
        }

        let cart = await saleDetailsModel.findOne({ idCustomer, state: "pending" });

        if (!cart) {
            const newCart = new saleDetailsModel({
                idCustomer,
                products: [{ idProduct, quantity, subtotal }],
                total: subtotal,
                state: "pending",
            });
            await newCart.save();
            return res.status(201).json({ message: "Carrito creado", cart: newCart });
        } else {
            const productIndex = cart.products.findIndex(p => p.idProduct.toString() === idProduct);
            if (productIndex > -1) {
                cart.products[productIndex].quantity += quantity;
                cart.products[productIndex].subtotal += subtotal;
            } else {
                cart.products.push({ idProduct, quantity, subtotal });
            }
            cart.total = cart.products.reduce((acc, p) => acc + p.subtotal, 0);
            await cart.save();
            return res.status(200).json({ message: "Carrito actualizado", cart });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error del servidor" });
    }
};

saleDetailsController.creatSaleDetails = async (req, res) => {
    try {
        const { idCustomer, products, total, state } = req.body;
        const newDetails = new saleDetailsModel({ idCustomer, products, total, state });
        await newDetails.save();
        res.json({ message: "sale Details saved" });
    } catch (error) {
        res.status(500).json({ message: "Error al crear sale detail", error });
    }
};

saleDetailsController.deleteSaleDetails = async (req, res) => {
    try {
        const deleteDetails = await saleDetailsModel.findByIdAndDelete(req.params.id);
        if (!deleteDetails) {
            return res.status(404).json({ message: "Details Not Found :(" });
        }
        res.json({ message: "Details Deleted!" });
    } catch (error) {
        res.status(500).json({ message: "Error al eliminar sale detail", error });
    }
};

saleDetailsController.updateSaleDetails = async (req, res) => {
    try {
        const { idCustomer, products, total } = req.body;
        await saleDetailsModel.findByIdAndUpdate(
            req.params.id,
            { idCustomer, products, total },
            { new: true }
        );
        res.json({ message: "Details updated" });
    } catch (error) {
        res.status(500).json({ message: "Error al actualizar sale detail", error });
    }
};

export default saleDetailsController;