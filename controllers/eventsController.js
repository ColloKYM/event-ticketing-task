import database from "../Db/database.js";
const events = database.events

//get all events
export const getAllEvents = (req, res) => {
    res.status(200).json(events);
};

//get event by id
export const getEventById = (req, res) => {
    const { id } = req.params
    const event = events.find((e) => e.id === Number(id))
    if (!event) {
        return res.status(404).json({ error: "Event not found!!" })
    }
    return res.status(200).json(event)
}

//add new event
export const addEvent = (req, res) => {
    const { title, venue, date, price, capacity } = req.body;
    if (!title || !venue || !date || !price || !capacity) {
        return res.status(400).json({ error: "All the fields are required!!!" })
    }

    const newEvent = {
        id: events.length + 1,
        title,
        venue,
        date,
        price,
        capacity
    }

    events.push(newEvent);

    return res.status(201).json({
        message: "Event was added successfully!!",
        events
    })

}

//update an event
export const updateEvent = (req, res) => {
    const { id } = req.params
    const event = events.find((e) => e.id === Number(id))

    if (!event) {
        return res.status(404).json({ error: "Event not found" })
    }

    const { newTitle, newVenue, newDate, newPrice, newCapacity } = req.body


    if (newTitle) {
        event.title = newTitle;
    }
    if (newVenue) {
        event.venue = newVenue;
    }
    if (newDate) {
        event.date = newDate;
    }
    if (newPrice) {
        event.price = newPrice;
    }
    if (newCapacity) {
        event.capacity = newCapacity;
    }

    return res.status(200).json(events)
}

//delete an event
export const deleteEvent = (req, res) => {
    //event from the request params
    const eventId = req.params.id

    const eventIndex = events.findIndex((event) => event.id === Number(eventId)) //returns index of the event
    // Check if the event exists
    if (eventIndex === -1) {
        return res.status(404).json({ message: "Event not found" });
    }
    const deletedEvent = events.splice(eventIndex, 1)

    return res.json({
        message: "Event deleted Successfully",
        event: deletedEvent[0]
    })
}