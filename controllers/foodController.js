import foodModel from "../models/foodModel.js";
import fs from 'fs'

const listFood = async (req, res) => {
  try {
    const foods = await foodModel.find({});
    res.json({ success: true, data: foods });
  } catch (error) {
    console.log("🔥 Error in listFood:", error);
    res.json({ success: false, message: error.message });
  }
};


// add food
const addFood = async (req, res) => {
  try {
    console.log("🧾 Body:", req.body);
    console.log("📸 File:", req.file);

    let image_filename = `${req.file.filename}`;

    const food = new foodModel({
      name: req.body.name,
      description: req.body.description,
      price: req.body.price,
      category: req.body.category,
      image: image_filename,
    });

    await food.save();
    res.json({ success: true, message: "Food Added" });
  } catch (error) {
    console.log("🔥 Error in addFood:", error);
    res.json({ success: false, message: error.message });
  }
};


// delete food
const removeFood = async (req, res) => {
    try {

        const food = await foodModel.findById(req.body.id);
        fs.unlink(`uploads/${food.image}`, () => { })

        await foodModel.findByIdAndDelete(req.body.id)
        res.json({ success: true, message: "Food Removed" })

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" })
    }

}

export { listFood, addFood, removeFood }