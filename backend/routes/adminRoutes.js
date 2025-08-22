
const express = require('express')
const router = express.Router()
const { addUser, showUser, editUser, deleteUser } = require('../controllers/adminController')


// localhost:8000/admin/addUser
router.get('/addUser', addUser)

// For Post request, localhost:8000/admin/addUser
router.post('/addUser', addUser)

// localhost:8000/admin/showUser
router.get('/showUser', showUser)

// localhost:8000/admin/editUser
router.get('/editUser/:id', editUser)

router.patch('/editUser/:id', editUser)

// localhost:8000/admin/deleteUser
router.delete('/deleteUser/:id', deleteUser)


module.exports = router