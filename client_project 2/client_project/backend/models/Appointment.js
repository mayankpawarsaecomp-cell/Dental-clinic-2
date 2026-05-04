const mongoose = require("mongoose");

const AppointmentSchema = new mongoose.Schema({

name:{
type:String,
required:true
},

phone:{
type:String,
required:true
},

email:{
type:String,
required:true
},

treatment:{
type:String,
required:true
},

doctor:{
type:String,
required:true
},

date:{
type:String,
required:true
},

time:{
type:String,
required:true
}

});

module.exports = mongoose.model("Appointment", AppointmentSchema);