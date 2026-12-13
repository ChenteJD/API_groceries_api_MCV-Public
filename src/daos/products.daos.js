import Product from "../models/product.model.js";
const productsDAOs={};
productsDAOs.getAll = async()=>{
    const products=await Product.find();
    return products;
};


productsDAOs.insertOne = async(productData)=>{
    const product=new Product(productData);
    await product.save(); //usar el const new product = await Product.create(product); igualmente es valido
    return product;
};

productsDAOs.getOne = async(barcode)=>{
    const product = await Product.findOne({ barcode: barcode }); 
    return product;
};

productsDAOs.updateOne = async(barcode,produc)=>{
    const updatedProduct = await Product.findOneAndUpdate(
        { barcode: barcode },
        produc);
        return updatedProduct;
};

productsDAOs.deleteOne = async(barcode)=>{
    const deletedProduct = await Product.findOneAndDelete({ barcode: barcode });
    return deletedProduct;
};
export default productsDAOs;