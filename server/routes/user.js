
const express = require("express")
const User = require("../models/user")
const router = express.Router()

// Register a new user
router.post("/register", async (req, res) => {
    try {
        const { username, email, password } = req.body

        if (!username || !email || !password) {
            return res.status(400).send({
                message: "Username, email, and password are required."
            })
        }

        const user = await User.register(username, email, password)

        res.status(201).send(user)
    } catch (err) {
        if (err.code === "ER_DUP_ENTRY") {
            return res.status(409).send({
                message: "Username or email already exists."
            })
        }

        res.status(500).send({ message: err.message })
    }
})

// Login an existing user
router.post("/login", async (req, res) => {
    try {
        const { username, password } = req.body

        if (!username || !password) {
            return res.status(400).send({
                message: "Username and password are required."
            })
        }

        const user = await User.login(username, password)

        if (!user) {
            return res.status(401).send({
                message: "Invalid username or password."
            })
        }

        res.status(200).send(user)
    } catch (err) {
        res.status(500).send({ message: err.message })
    }
})

module.exports = router
