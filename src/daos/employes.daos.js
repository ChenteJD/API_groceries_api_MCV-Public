import Employes from "../models/employes.model.js";
const employesDAOs={};
employesDAOs.getAll = async()=>{
    const employes=await Employes.find();
    return employes;
};

employesDAOs.insertOne = async(employeeData)=>{
    const employe=new Employes(employeeData);
    await employe.save(); //usar el const new customer = await customer.create(customer); igualmente es valido
    return employe;
};

employesDAOs.getOne = async(barcode)=>{
    const employe = await Employes.findOne({ employee_id: barcode}); 
    return employe;
};

employesDAOs.updateOne = async(employee_id, employeeData)=>{
    const updatedEmploye = await Employes.findOneAndUpdate(
        { employee_id: employee_id },
        employeeData);
        return updatedEmploye;
};

employesDAOs.deleteOne = async(employee_id)=>{
    const deletedEmploye = await Employes.findOneAndDelete({ employee_id: employee_id });
    return deletedEmploye;
};


export default employesDAOs;