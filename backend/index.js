

const express = require('express')
const formidable = require('express-formidable')
const db = require('./dbConn')
const adminModel = require('./models/adminModel')

const jwt = require("jsonwebtoken");
const { verifyToken, SECRET_KEY } = require('./middleware/auth')

const app = express()
const cors = require('cors')

const HOST = 'localhost' // 127.0.0.1
const PORT = 8000

app.set('view engine', 'ejs')
app.use(express.static('public'))
app.use(formidable())
app.use(cors())

const adminRoutes = require('./routes/adminRoutes')
// http://localhost:8000/admin
app.use('/admin', verifyToken, adminRoutes)

const userRoutes = require('./routes/userRoutes')
// http://localhost:8000/user
app.use('/user', userRoutes)


// For Login
app.get('/login', (req, res) => {
  res.render('login', { msg: null })
})

// For Login
app.post('/login', async (req, res) => {

  const user = await adminModel.findOne({ emailId: req.fields.mailId })
  console.log(user);
  console.log(user.password === req.fields.pwd);

  if (user) {
    if (user && (user.password === req.fields.pwd)) {

      const token = jwt.sign(
        { id: user._id, email: user.emailId },
        SECRET_KEY,
        { expiresIn: "1h" }
      );
      res.json({ success: true, message: "", user, token })
    }
  }
  else {
    res.json({ success: false, message: "Invalid User ID" })
  }
})




// http://localhost:8000
app.get('/', (req, res) => {
  // res.send("<h1>Application Default Page </h1>")
  let name = 'Sachin'
  let msg = "<font size='4' face='chiller'>Hello</font>"

  let isValid = true
  res.render('default', { name, msg, isValid })
})

// http://localhost:8000/home
app.get('/home', (req, res) => {

  let fruitNames = ["Apple", "Mango", "Banana", "PineApple"]

  let userData = { uid: 1001, unm: 'Virat', gender: 'Male' }

  res.render('home', { fruitNames, userData })
})








app.get('/about', (req, res) => {
  res.send("<h1 align='center'>Application About Page </h1>")
})

// http://localhost:8000
app.post('/', (req, res) => {
  res.send("Post Request Handler...")
})

app.listen(PORT, HOST, (err) => {

  if (err)
    console.log(err);
  else
    console.log(`Server running at http://${HOST}:${PORT} `);

})
