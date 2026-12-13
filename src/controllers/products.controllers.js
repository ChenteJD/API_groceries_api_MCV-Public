const productsControllers = {};
import ProductDAOs from '../daos/products.daos.js';
productsControllers.getAll = (req, res) => {
    //Aqui se piden los datos al DAO
    ProductDAOs.getAll()
    .then((products) => {
        //Aquie se envian los datos al cliente
        res.json({
            data: products
        });
    })
    .catch((error) => {
        res.json({
            message: "Ocurrio un error",
            error: error
        });
    });
   
};

productsControllers.insertOne = (req, res) => {
    //Aqui se piden los datos al DAO
    ProductDAOs.insertOne(req.body)
    .then((product) => {
        //Aquie se envian los datos al cliente
        res.status(201).json({
            message:"product created successfully",
            data: product
        });
    })
    .catch((error) => {
        res.json({
            message: "Ocurrio un error",
            error: error
        });
    });
   
};

productsControllers.getOne = (req, res) => {
    //Aqui se piden los datos al DAO
    ProductDAOs.getOne(req.params.barcode)
    .then((product) => {
        //Aquie se envian los datos al cliente
        if(product!=null){
            res.json({data:product});
        }else
            res.status(404).json({
                data:{message:"Product not found"}
            });
    })
    .catch((error) => {
        res.json({
            message: "Ocurrio un error",
            error: error
        });
    });
};

productsControllers.updateOne = (req, res) => {
    //Aqui se piden los datos al DAO
    console.log("Updating product with barcode:", req.params.barcode);
    console.log("Update data:", req.body);
    ProductDAOs.updateOne(req.params.barcode, req.body) 
    .then((product) => {
        //Aquie se envian los datos al cliente
        if(product!=null){
            res.json({
                message:"Product updated successfully",
                data:product
            });
        }else
            res.status(404).json({
                data:{message:"Product not found"}
            });
    })
    .catch((error) => {
        res.json({
            message: "Ocurrio un error",
            error: error
        });
    });
};  

productsControllers.deleteOne = (req, res) => {
    //Aqui se piden los datos al DAO
    ProductDAOs.deleteOne(req.params.barcode)   
    .then((product) => {
        //Aquie se envian los datos al cliente
        if(product!=null){
            res.json({
                message:"Product deleted successfully",
                data:product
            });
        }else
            res.status(404).json({
                data:{message:"Product not found"}
            });
    })
    .catch((error) => {
        res.json({
            message: "Ocurrio un error",
            error: error
        });
    });
};  

export default productsControllers;