import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    name: {type: String, require: true},
    image: {type: String, require: true},
    price: {type: Number, require: true},
},
{
    timestamps: true  //createdAt, updatedAt
});

const productModel = mongoose.model('Product', productSchema);

export default productModel;