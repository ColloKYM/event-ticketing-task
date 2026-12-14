import database from "../Db/database.js";
const tickets = database.tickets
const users = database.users
const events = database.events


// check event capacity (Bonus requirement)
const exceedsCapacity = (event, requestedQty, excludeTicketId = null) => {
  const currentlyBooked = tickets.filter
    (
      (t) =>
        t.eventId === event.id &&
        t.status === "booked" &&
        t.id !== excludeTicketId
    )
    .reduce((sum, t) => sum + t.quantity, 0);

  return currentlyBooked + requestedQty > event.capacity;
};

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


//Add/create a ticket
export const addTicket = (req, res) => {
  const { userId, eventId, quantity, status } = req.body;

  //Validate required fields
  if (!userId || !eventId || !quantity) {
    return res.status(400).json({
      message: "All fields are required",
    });
  }

  const ticketStatus = status || "booked";
  if (ticketStatus !== "booked" && ticketStatus !== "cancelled") {
    return res.status(400).json({
      message: "status must be either 'booked' or 'cancelled'",
    });
  }

  //Validate that userId and eventId exist
  const userExists = users.find((u) => u.id === Number(userId));
  if (!userExists) {
    return res.status(400).json({ message: `User with id ${userId} does not exist` });
  }

  const event = events.find((e) => e.id === Number(eventId));
  if (!event) {
    return res.status(400).json({ message: `Event with id ${eventId} does not exist` });
  }

  //Check event capacity if status is "booked"
  if (ticketStatus === "booked" && exceedsCapacity(event, Number(quantity))) {
    return res.status(400).json({
      message: `Booking rejected: exceeds capacity (${event.capacity}) for ${event.title}`,
    });
  }

  const nextId = tickets.length
    ? Math.max(...tickets.map((t) => t.id)) + 1
    : 1;

  const newTicket = {
    id: nextId,
    userId: Number(userId),
    eventId: Number(eventId),
    quantity: Number(quantity),
    status: ticketStatus,
  };

  tickets.push(newTicket);
  res.status(201).json(newTicket);
};



//delete an ticket
export const deleteTicket = (req, res) => {
    //ticket from the request params
    const ticketId = req.params.id

    const ticketIndex = tickets.findIndex((ticket) => ticket.id === Number(ticketId)) //returns index of the ticket
     // Check if the event exists
    if (eventIndex === -1) {
        return res.status(404).json({ message: "Event not found" });
    }
    const deletedticket = tickets.splice(ticketIndex, 1)

    return res.json({
        message: "ticket deleted Successfully",
        ticket: deletedticket[0]
    })
}

//Update a ticket
const updateTicket = (req, res) => {
  const { id } = req.params

  const ticket = tickets.find((t) => t.id === Number(id));

  if (!ticket) {
    return res.status(404).json({ message: "Ticket not found" });
  }

  const { newUserId, newEventId, newQuantity, newStatus } = req.body;
    if (newStatus !== "booked" && newStatus !== "cancelled") {
    return res.status(400).json({
      message: "status must be either 'booked' or 'cancelled'",
    });
  }


  if (newUserId) {
        ticket.userId = newUserId;
    }

    if (newEventId) {
        ticket.eventId =newEventId;
    }

     if (newQuantity) {
        ticket.quantity = newQuantity;
    }

    if (newStatus) {
        ticket.status = newStatus;
    }


  const userExists = users.find((u) => u.id === Number(userId));
  if (!userExists) {
    return res.status(400).json({ message: `User with id ${userId} does not exist` });
  }

  const event = store.events.find((e) => e.id === Number(eventId));
  if (!event) {
    return res.status(400).json({ message: `Event with id ${eventId} does not exist` });
  }

  // Check capacity excluding this ticket's old quantity
  if (newStatus === "booked" && exceedsCapacity(event, Number(quantity), id)) {
    return res.status(400).json({
      message: `Update rejected: exceeds capacity (${event.capacity}) for ${event.title}`,
    });
  }

  ticket.userId = Number(userId);
  ticket.eventId = Number(eventId);
  ticket.quantity = Number(quantity);
  ticket.status = status;

  res.status(200).json(ticket);
};