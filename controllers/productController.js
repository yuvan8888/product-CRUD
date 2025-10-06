import Product from "../models/productModel";

export const getAllProduct = async (req, res) => {
  try {
    const notes = await Product.find({});
    return res.json(Product);
  } catch (error) {
    console.log(error);
  }
};

export const createproduct = async (req, res) => {
  try {
    const { productTitle, description, Price } = req.body;

    await Notes.create({ productTitle, description, Price });

    console.log(productTitle, description, Price);

    return res.json({ messsage: "Done" });
  } catch (error) {
    console.log(error);
  }
};

export const editproduct = async (req, res) => {
  try {
    const {  productTitle, description, Price } = req.body;
    const { id } = req.params;
    const editNotes = await Notes.findById(id);
    editNotes.productTitle = productTitle;
    editNotes.description = description;
    editNotes.Price = Price;
    
    await editproduct.save();
    return res.json({ message: "product edited successfully" });
  } catch (error) {
    console.log(error);
  }
};

export const deleteproduct = async (req, res) => {
  try {
    const { id } = req.params;
    const editproduct = await Product.deleteOne({ _id: id });

    return res.json({ message: "Product deleted successfully" });
  } catch (error) {
    console.log(error);
  }
};