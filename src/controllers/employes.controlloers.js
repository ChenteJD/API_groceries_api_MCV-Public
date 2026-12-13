const employesControllers = {};
import employesDAOs from '../daos/employes.daos.js';
employesControllers.getAll = (req, res) => {
    //Aqui se piden los datos al DAO
    employesDAOs.getAll()
    .then((employes) => {
        //Aquie se envian los datos al cliente
        res.json({
            data: employes
        });
    })
    .catch((error) => {
        res.json({
            message: "Ocurrio un error",
            error: error
        });
    });
   
};

employesControllers.insertOne = (req, res) => {
    //Aqui se piden los datos al DAO
    employesDAOs.insertOne(req.body)
    .then((employe) => {
        //Aquie se envian los datos al cliente
        res.status(201).json({
            message:"employe created successfully",
            data: employe
        });
    })
    .catch((error) => {
        res.json({
            message: "Ocurrio un error",
            error: error
        });
    });
   
};

employesControllers.getOne = (req, res) => {
    //Aqui se piden los datos al DAO
    employesDAOs.getOne(req.params.id)
    .then((employe) => {
        //Aquie se envian los datos al cliente
        if(employe!=null){
            res.json({data:employe});
        }else
            res.status(404).json({
                data:{message:"Employe not found"}
            });
    })
    .catch((error) => {
        res.json({
            message: "Ocurrio un error",
            error: error
        });
    });
};

employesControllers.updateOne = (req, res) => {
    //Aqui se piden los datos al DAO
    employesDAOs.updateOne(req.params.id, req.body) 
    .then((employe) => {
        //Aquie se envian los datos al cliente
        if(employe!=null){
            res.json({
                message:"Employe updated successfully",
                data:employe
            });
        }else
            res.status(404).json({
                data:{message:"Employe not found"}
            });
    })
    .catch((error) => {
        res.json({
            message: "Ocurrio un error",
            error: error
        });
    });
};  

employesControllers.deleteOne = (req, res) => {
    //Aqui se piden los datos al DAO
    employesDAOs.deleteOne(req.params.id)   
    .then((employe) => {
        //Aquie se envian los datos al cliente
        if(employe!=null){
            res.json({
                message:"Employe deleted successfully",
                data:employe
            });
        }else
            res.status(404).json({
                data:{message:"Employe not found"}
            });
    })
    .catch((error) => {
        res.json({
            message: "Ocurrio un error",
            error: error
        });
    });
};  

export default employesControllers;