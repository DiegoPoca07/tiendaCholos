const adminCon = {};

import bcryptjs from "bcryptjs";
import adminsMOdel from "../models/admins.js";

adminCon.getAdmins = async (req, res) => {
    try {
        const admins = await adminsMOdel.find();
        res.json(admins);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener admins", error });
    }
};

adminCon.postAdmins = async (req, res) => {
    try {
        const { name, password, email, mail, age, phone, lastName } = req.body;
        const emailValue = email || mail;
        if (!emailValue) {
            return res.status(400).json({ message: "El correo es obligatorio" });
        }
        const exists = await adminsMOdel.findOne({ email: emailValue });
        if (exists) {
            return res.status(400).json({ message: "Este correo ya esta registrado" });
        }
        const passwordHash = await bcryptjs.hash(password, 10);
        const adminsNuevos = new adminsMOdel({
            name,
            password: passwordHash,
            email: emailValue,
            phone,
            age,
            lastName
        });
        await adminsNuevos.save();
        res.json({ message: "admin agregado" });
    } catch (error) {
        res.status(500).json({ message: "Error al crear admin", error });
    }
};

adminCon.deleteAdmins = async (req, res) => {
    try {
        const deletadmins = await adminsMOdel.findByIdAndDelete(req.params.id);
        if (!deletadmins) {
            return res.status(404).json({ message: "admin no encontrado" });
        }
        res.json({ message: "admin eliminado" });
    } catch (error) {
        res.status(500).json({ message: "Error al eliminar admin", error });
    }
};

adminCon.putAdmins = async (req, res) => {
    try {
        const { name, password, email, mail, age, phone, lastName } = req.body;
        const emailValue = email || mail;
        const updateFields = { name, phone, age, lastName };
        if (emailValue) updateFields.email = emailValue;
        if (password) updateFields.password = await bcryptjs.hash(password, 10);
        await adminsMOdel.findByIdAndUpdate(req.params.id, updateFields, { new: true });
        res.json({ message: "admin actualizado" });
    } catch (error) {
        res.status(500).json({ message: "Error al actualizar admin", error });
    }
};

export default adminCon;