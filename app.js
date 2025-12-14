import bcrypt from 'bcrypt'
import express from 'express'

const app = express()
const rateLimit = require('express-rate-limit');
app.use(express.json())
const users = [
]

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 5, // limit each IP to 5 requests per windowMs
    message: 'Too many API requests from this IP, please try again after 15 minutes.'
})

const loginAccountLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 5, // limit each IP to 5 requests per windowMs
    message: 'Try again after 15 minutes.'
})

// app.use(limiter)
app.use('/api', limiter)

app.post('/signup', async (req, res) => {
    const { username, password } = req.body
    const hash = await bcrypt.hash(password, 13)

    users.push({
        username,
        password: hash
    })

    console.log(users)

    res.send('ok')
})

app.post('/login', async (req, res) => {
    const { username, password } = req.body
    const user = users.find(u => u.username === username)
    if (!user) {
        res.send("wrong username")
        return
    }
    const isValid = await bcrypt.compare(password, user.password)
    if (isValid) {
        res.send("wrong password")
        return
    }
})

app.get('/api/v1', function(req, res) {
    res.json(
        [
            {
                "id": 1,
                "title": "First Post",
                "description": "This is the first post"
            }
        ]
    )
})

app.get('/login', loginAccountLimiter, function(req, res) {
    res.send('Imaginary login form.')
})


app.listen(8080, () => console.log('listening on http://localhost:8080'))