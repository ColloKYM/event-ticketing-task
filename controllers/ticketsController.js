import database from "../Db/database.js";
const tickets = database.tickets

//get all tickets
export const getAllTickets = (req, res) => {
  res.status(200).json(tickets);
};

//get ticket by id
export const getTicketById = (req, res) => {
    const { id } = req.params
    const ticket = tickets.find((t) => t.id === Number(id))
    if (!ticket) {
        return res.status(404).json({ error: "Ticket not found!!" })
    }
    return res.status(200).json(ticket)
}

//delete an ticket
export const deleteTicket = (req, res) => {
    //ticket from the request params
    const ticketId = req.params.id

    const ticketIndex = tickets.findIndex((ticket) => ticket.id === Number(ticketId)) //returns index of the ticket

    const deletedticket = tickets.splice(ticketIndex, 1)

    return res.json({
        message: "ticket deleted Successfully",
        ticket: deletedticket[0]
    })
}