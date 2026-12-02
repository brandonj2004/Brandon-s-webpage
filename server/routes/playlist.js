
const express = require("express")
const Playlist = require("../models/playlist")
const router = express.Router()

// Create a new playlist
router.post("/createPlaylist", async (req, res) => {
    try {
        const { user_id, playlist_name, description } = req.body

        if (!user_id || !playlist_name) {
            return res.status(400).send({
                message: "User ID and playlist name are required."
            })
        }

        const playlist = await Playlist.createPlaylist(
            user_id,
            playlist_name,
            description || null
        )

        res.status(201).send(playlist)
    } catch (err) {
        res.status(500).send({ message: err.message })
    }
})

// Retrieve a playlist by ID
router.get("/:id", async (req, res) => {
    try {
        const playlist_id = req.params.id

        if (!/^\d+$/.test(playlist_id) || Number(playlist_id) < 1) {
            return res.status(400).send({
                message: "A valid playlist ID is required."
            })
        }

        const playlist = await Playlist.getPlaylistById(playlist_id)

        if (!playlist) {
            return res.status(404).send({
                message: "Playlist not found."
            })
        }

        res.status(200).send(playlist)
    } catch (err) {
        res.status(500).send({ message: err.message })
    }
})

module.exports = router
