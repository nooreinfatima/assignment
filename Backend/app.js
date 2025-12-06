import express from 'express';
import cors from "cors";
import axios from 'axios';
import fs, { readFile } from "fs/promises";
import './dbConnect.js'
import RegistrationModel from './modles/RegistrationModel.js'


const app=express();
app.use(cors());
app.use(express.json());
const PORT=5000;


app.get("/", (req, res) => {
  res.send("Hello!");
});
app.get("/Registration", async (req,res)=>{
  try{
    const bookings=await RegistrationModel.find();
    res.json(bookings);
  }catch (error){
    console.log(error);
    res.status(500).json({error:"Server error"});
  }
});

app.post('/Registration', async (req,res)=>{
 try {
  console.log(req.body);
  const registrationForm = new RegistrationModel(req.body);
  const savedBooking=await registrationForm.save();

  console.log('[POST]/Registration saved: ', savedBooking);
  
  res.json(savedBooking);
 } catch(error){
  console.error('[POST] /Registration error:', error);
  res.status(500).json({ error: "Failed to save booking" });
 }
});


app.put('/ticket/:id', async (req, res) => {
  try {
    const body = { ...req.body };
    if (body.ref === "") delete body.ref;

    console.log('[PUT] /ticket/:id', req.params.id, 'payload:', body);

    const updatedTicket = await RegistrationModel.findByIdAndUpdate(
      req.params.id,
      body,
      { new: true, runValidators: true }
    );

    if (!updatedTicket) {
      console.log('[PUT] /ticket/:id not found:', req.params.id);
      return res.status(404).json({ error: "Ticket not found" });
    }
    console.log('[PUT] /ticket/:id updated:', updatedTicket);
    res.json(updatedTicket);
  } catch (err) {
    console.error("[PUT] /ticket/:id error:", err);
    if (err.name === 'ValidationError') {
      return res.status(400).json({ error: err.message });
    }
    if (err.code === 11000) {
      const field = Object.keys(err.keyPattern || {})[0] || 'field';
      return res.status(400).json({error: `Duplicate ${field}. Please use a different ${field}.` });
    }
    res.status(500).json({ error: "Failed to update ticket" });
  }
});

app.delete("/ticket/:id", async (req, res) => {
  try {
    console.log('[DELETE] /ticket/:id', req.params.id);
    const deletedTicket = await RegistrationModel.findByIdAndDelete(req.params.id);

    if (!deletedTicket) {
      console.log('[DELETE] /ticket/:id not found:', req.params.id);
      return res.status(404).json({ error: "Ticket not found" });
    }

    console.log('[DELETE] /ticket/:id deleted:', deletedTicket);
    res.json({ message: "Ticket deleted ✅" });
  } catch (err) {
    console.error("[DELETE] /ticket/:id error:", err);
    res.status(500).json({ error: "Failed to delete ticket" });
  }
});

app.listen(PORT, ()=>{
    console.log(`Server is running ${PORT} ✅`);
})
