import express from "express";
import { getAllTickets, getTicketById, deleteTicket, addTicket } from "../controllers/ticketsController.js";
const route = express.Router();

//create the endpoints

route.get("/all-tickets", getAllTickets);
route.get("/:id", getTicketById);
route.delete("/delete/:id", deleteTicket);
route.post("/add-ticket", addTicket)

/*
route.post("/add-ticket", addTicket);
route.put("/update/:id", updateTicket);

*/


export default route