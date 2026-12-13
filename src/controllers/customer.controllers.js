const customersControllers = {};
import customerDAOs from '../daos/customer.daos.js';
customersControllers.getAll = (req, res) => {
    //Aqui se piden los datos al DAO
    customerDAOs.getAll()
    .then((customers) => {
        //Aquie se envian los datos al cliente
        res.json({
            data: customers
        });
    })
    .catch((error) => {
        res.json({
            message: "Ocurrio un error",
            error: error
        });
    });
   
};

customersControllers.insertOne = (req, res) => {
    //Aqui se piden los datos al DAO
    customerDAOs.insertOne(req.body)
    .then((customer) => {
        //Aquie se envian los datos al cliente
        res.status(201).json({
            message:"customer created successfully",
            data: customer
        });
    })
    .catch((error) => {
        res.json({
            message: "Ocurrio un error",
            error: error
        });
    });
   
};

customersControllers.getOne = (req, res) => {
    //Aqui se piden los datos al DAO
    customerDAOs.getOne(req.params.id)
    .then((customer) => {
        //Aquie se envian los datos al cliente
        if(customer!=null){
            res.json({data:customer});
        }else
            res.status(404).json({
                data:{message:"Customer not found"}
            });
    })
    .catch((error) => {
        res.json({
            message: "Ocurrio un error",
            error: error
        });
    });
};

customersControllers.updateOne = (req, res) => {
    //Aqui se piden los datos al DAO
    customerDAOs.updateOne(req.params.id, req.body) 
    .then((customer) => {
        //Aquie se envian los datos al cliente
        if(customer!=null){
            res.json({
                message:"Customer updated successfully",
                data:customer
            });
        }else
            res.status(404).json({
                data:{message:"Customer not found"}
            });
    })
    .catch((error) => {
        res.json({
            message: "Ocurrio un error",
            error: error
        });
    });
};  

customersControllers.deleteOne = (req, res) => {
    //Aqui se piden los datos al DAO
    customerDAOs.deleteOne(req.params.id)   
    .then((customer) => {
        //Aquie se envian los datos al cliente
        if(customer!=null){
            res.json({
                message:"Customer deleted successfully",
                data:customer
            });
        }else
            res.status(404).json({
                data:{message:"Customer not found"}
            });
    })
    .catch((error) => {
        res.json({
            message: "Ocurrio un error",
            error: error
        });
    });
};  

export default customersControllers;