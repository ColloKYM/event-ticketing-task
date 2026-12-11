import express from 'express'
import chalk from 'chalk'
import userRoutes from "./routes/usersRoutes.js"
import eventRoutes from "./routes/eventsRoutes.js"
import ticketRoutes from "./routes/ticketsRoutes.js"

const app = express(); 

app.use(express.json())

app.use("/events", eventRoutes)
app.use("/users", userRoutes)
app.use("/tickets", ticketRoutes)

//health
app.get("/health", (req, res) => {
    res.json({ message: "Event Ticketing System API is running" })
})


app.listen(3001, () => {
    console.log(chalk.green('server is running on http://localhost:3001'))
})
