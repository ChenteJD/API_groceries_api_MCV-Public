import Customer from "../models/customer.model.js";

const customersDAOs={};

customersDAOs.getAll = async()=>{
    const customers=await Customer.find();
    return customers;
};

customersDAOs.insertOne = async(customerData)=>{
    const customer=new Customer(customerData);
    await customer.save(); //usar el const new customer = await customer.create(customer); igualmente es valido
    return customer;
};

customersDAOs.getOne = async(barcode)=>{
    console.log("Hola");
    const customer = await Customer.findOne({ customer_id: barcode}); 
    return customer;
};

customersDAOs.updateOne = async(customer_id,customerData)=>{
    const updatedCustomer = await Customer.findOneAndUpdate(
        { customer_id: customer_id },
        customerData);
        return updatedCustomer;
};

customersDAOs.deleteOne = async(customer_id)=>{
    const deletedCustomer = await Customer.findOneAndDelete({ customer_id: customer_id });
    return deletedCustomer;
};


export default customersDAOs;