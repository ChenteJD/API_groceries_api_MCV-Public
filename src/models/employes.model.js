import {model,Schema} from 'mongoose';

const employeeSchema=new Schema({
     employee_id:{
        type:String,
        required:true,
        unique:true
    },
    name:{
        type:String,
        required:true
    },
    lastname:String,
    address:String,
    phone_number:Number,
    birthday:String,
    salary:Number,
    sex:String,
    email:String,
    active:Boolean
},
{
  versionKey:false,
  timestamps:true
});

export default model('employee',employeeSchema);