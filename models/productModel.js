import { Schema, model } from "mongoose";

const productsSchema = new Schema({
  productTitle: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  Price: {
    type: Number,
    required: true,
  }
});

const Product = model("Product", productsSchema);
export default Product;