import express from "express";
import { getAllEvents, getEventById, addEvent, updateEvent, deleteEvent } from "../controllers/eventsController.js";
const route = express.Router();

//create the endpoints

route.get("/all-events", getAllEvents);
route.get("/:id", getEventById);
route.post("/add-event", addEvent);
route.put("/update/:id", updateEvent);
route.delete("/delete/:id", deleteEvent);



export default route