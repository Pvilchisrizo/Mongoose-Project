const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  availability: { type: [String], required: true },
  certifications: { type: [String], default: [] },
  email: { type: String, required: true, unique: true },
  phone: String,
  //phone is optional so doesnt need required or unique
  dateJoined: { type: Date, required: true },
});

const mongooseModel = mongoose.model("Employee", employeeSchema);
module.exports = mongooseModel;

//Schema is the blue print

// const e = {
//   firstName: "Anne",
//   lastName: "Boleyn",
//   availability: ["monday", "tuesday"],
//   certifications: [],
//   email: "anaboleu=yn@abc.com",
//   dateJoined: 1781033193508,
// };
