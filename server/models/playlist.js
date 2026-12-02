
const db = require("./db_connect")

// Create a new playlist
function createPlaylist(user_id, playlist_name, description) {
    return new Promise((resolve, reject) => {
        const sql = "INSERT INTO Playlists (user_id, playlist_name, description) VALUES (?, ?, ?)"

        db.query(sql, [user_id, playlist_name, description], function(err, result) {
            if (err) {
                reject(err)
            } else {
                resolve({
                    playlist_id: result.insertId,
                    user_id: user_id,
                    playlist_name: playlist_name,
                    description: description
                })
            }
        })
    })
}

// Retrieve a playlist by its ID
function getPlaylistById(playlist_id) {
    return new Promise((resolve, reject) => {
        const sql = "SELECT * FROM Playlists WHERE playlist_id = ?"

        db.query(sql, [playlist_id], function(err, results) {
            if (err) {
                reject(err)
            } else if (results.length === 0) {
                resolve(null)
            } else {
                resolve(results[0])
            }
        })
    })
}

module.exports = { createPlaylist, getPlaylistById }
