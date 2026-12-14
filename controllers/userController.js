import database from "../Db/database.js";
const users = database.users

//get all users
export const getAllUsers = (req, res) => {
    return res.status(200).json(users)
}

//get user by id
export const getUserById = (req, res) => {
    const { id } = req.params
    const user = users.find((u) => u.id === Number(id))
    if (!user) {
        return res.status(404).json({ error: "User not found!!" })
    }
    return res.status(200).json(user)
}

//add new user
export const addUser = (req, res) => {
    const { name, email } = req.body;
    if (!name || !email) {
        return res.status(400).json({ error: "All the fields are required!!!" })
    }

    const newUser = {
        id: users.length + 1,
        name,
        email
    }

    users.push(newUser);

    return res.status(201).json({
        message: "User was added successfully!!",
        users
    })

}

//update a user
export const updateUser = (req, res) => {
    const { id } = req.params
    const user = users.find((u) => u.id === Number(id))

    if (!user) {
        return res.status(404).json({ error: "User not found" })
    }

    const { newName, newEmail } = req.body


    if (newName) {
        user.name = newName;
    }

    if (newEmail) {
        user.email = newEmail;
    }

    return res.status(200).json(users)
}

//delete a user
export const deleteUser = (req, res) => {
    //user from the request params
    const userId = req.params.id

    const userIndex = users.findIndex((user) => user.id === Number(userId)) //returns index of the user
    // Check if the user exists
    if (eventIndex === -1) {
        return res.status(404).json({ message: "User not found" });
    }
    const deletedUser = users.splice(userIndex, 1)

    return res.json({
        message: "User deleted Successfully",
        user: deletedUser[0]
    })
}