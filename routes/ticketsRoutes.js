import express from "express";
import { getAllTickets, getTicketById, deleteTicket } from "../controllers/ticketsController.js";
const route = express.Router();

//create the endpoints

route.get("/all-events", getAllTickets);
route.get("/:id", getTicketById);
route.delete("/delete/:id", deleteTicket);

/*
route.post("/add-ticketr", addTicket);
route.put("/update/:id", updateTicket);

*/


export default route