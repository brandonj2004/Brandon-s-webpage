
const db = require("./db_connect")
const bcrypt = require("bcrypt")

// Register a new user
function register(username, email, password) {
    return new Promise(async (resolve, reject) => {
        try {
            const hashedPassword = await bcrypt.hash(password, 10)

            const sql = "INSERT INTO Users (username, email, password) VALUES (?, ?, ?)"

            db.query(sql, [username, email, hashedPassword], function(err, result) {
                if (err) {
                    reject(err)
                } else {
                    resolve({
                        user_id: result.insertId,
                        username: username,
                        email: email
                    })
                }
            })
        } catch (err) {
            reject(err)
        }
    })
}

// Login an existing user
function login(username, password) {
    return new Promise((resolve, reject) => {
        const sql = "SELECT * FROM Users WHERE username = ?"

        db.query(sql, [username], async function(err, results) {
            if (err) {
                reject(err)
                return
            }

            if (results.length === 0) {
                resolve(null)
                return
            }

            try {
                const user = results[0]
                const passwordMatches = await bcrypt.compare(password, user.password)

                if (passwordMatches) {
                    resolve({
                        user_id: user.user_id,
                        username: user.username,
                        email: user.email
                    })
                } else {
                    resolve(null)
                }
            } catch (err) {
                reject(err)
            }
        })
    })
}

module.exports = { register, login }
