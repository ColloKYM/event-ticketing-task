import express from "express";
import { getAllTickets, getTicketById, addTicket, updateTicket, deleteTicket } from "../controllers/ticketsController.js";
const route = express.Router();

//create the endpoints

route.get("/all-events", getAllTickets);
route.get("/:id", getTicketById);
route.post("/add-ticketr", addTicket);
route.put("/update/:id", updateTicket);
route.delete("/delete/:id", deleteTicket);



export default route