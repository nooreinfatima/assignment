import mongoose from "mongoose"
const RegistrationSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  ticket: { type: Number, required: true },
  payment: { type: String },
  card: { type: String, required: true },
  pin: { type: String, required: true },
  ref: { type: String, default: "" },
});

const registrationModel = mongoose.model(
  "registrationForm",
  RegistrationSchema,
  "registration"
);
export default registrationModel;
