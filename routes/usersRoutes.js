import express from "express";
import { getAllUsers,
  getUserById,
  addUser,
  updateUser,
  deleteUser } from "../controllers/userController.js";
const route = express.Router();

//create the endpoints

route.get("/all-users", getAllUsers);
route.get("/:id", getUserById);
route.post("/add-user", addUser);
route.put("/update/:id", updateUser);
route.delete("/delete/:id", deleteUser);



export default route