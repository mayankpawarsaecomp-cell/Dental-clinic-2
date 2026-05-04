const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const nodemailer = require("nodemailer");

require("./db");

const Appointment = require("./models/Appointment");

const app = express();

app.use(cors());
app.use(bodyParser.json());

/* EMAIL TRANSPORTER */
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "sakthidentalclinic05@gmail.com",      // your gmail
    pass: "toxi dxkb feuq djds"         // gmail app password
  }
});

/* Test route */
app.get("/", (req, res) => {
  res.send("Dental Clinic Server Running");
});


/* Get Booked Times */
app.get("/booked-times/:date", async (req, res) => {

  try {

    const selectedDate = req.params.date;

    const appointments = await Appointment.find({ date: selectedDate });

    const bookedTimes = appointments.map(a => a.time);

    res.json(bookedTimes);

  } catch (error) {

    res.json([]);

  }

});


/* Book Appointment */
app.post("/book-appointment", async (req, res) => {

  try {

    const { name, phone, email, treatment, doctor, date, time } = req.body;

    /* Phone validation */
    if (!/^[0-9]{10}$/.test(phone)) {
      return res.json({ message: "Phone number must be 10 digits" });
    }

    /* Email validation */
    if (!email) {
      return res.json({ message: "Email is required" });
    }

    /* Check if time already booked */
    const existingAppointment = await Appointment.findOne({
      date: date,
      time: time
    });

    if (existingAppointment) {
      return res.json({
        message: "This time slot is already booked. Please choose another time."
      });
    }

    /* Save appointment */
    const newAppointment = new Appointment({
      name,
      phone,
      email,
      treatment,
      doctor,
      date,
      time
    });

    await newAppointment.save();


    /* SEND EMAIL CONFIRMATION */
    const mailOptions = {
      from: "yourgmail@gmail.com",
      to: email,
      subject: "Dental Appointment Confirmation",
      text: `
Hello ${name},

Your appointment has been successfully booked.

Doctor: ${doctor}
Treatment: ${treatment}
Date: ${date}
Time: ${time}

Location:
Sakthi Dental Clinic
B2/8, SBM Layout, Anthivadi,
Hosur, Tamil Nadu 635109

Thank you for choosing Sakthi Dental Clinic.
      `
    };

    await transporter.sendMail(mailOptions);


    res.json({
      message: "Appointment Booked Successfully. Confirmation email sent."
    });

  } catch (error) {

    console.log(error);

    res.json({
      message: "Error booking appointment"
    });

  }

});


/* Get all appointments (Admin Dashboard) */
app.get("/appointments", async (req, res) => {

  try {

    const appointments = await Appointment.find().sort({ date: 1 });

    res.json(appointments);

  } catch (error) {

    res.json([]);

  }

});


/* Delete Appointment */
app.delete("/delete-appointment/:id", async (req, res) => {

  try {

    const id = req.params.id;

    await Appointment.findByIdAndDelete(id);

    res.json({ message: "Appointment Deleted" });

  } catch (error) {

    res.json({ message: "Error deleting appointment" });

  }

});


/* Start Server */
app.listen(3000, () => {
  console.log("Server running on port 3000");
});