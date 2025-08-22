
const UserModel = require('../models/adminModel')

// localhost:800/admin/addUser, method=get
const addUser = async function (req, res) {

  if (req.method === 'POST') {

    const newUser = new UserModel({
      userName: req.fields.unm,
      password: req.fields.pwd,
      emailId: req.fields.mailId
    })
    let user = await newUser.save()
    if (user) {
      res.json({ msg: "Record Added Successfully....", user })
    }

  } else
    res.render('adminViews/addUser', { msg: null })

}

//http://localhost:8000/admin/showUser
const showUser = async function (req, res) {

  const userData = await UserModel.find();

  res.status(200).json(userData)
}

const editUser = async function (req, res) {

  if (req.method === 'PATCH') {

    const updUser = await UserModel.findByIdAndUpdate(req.params.id, {
      password: req.fields.pwd, emailId: req.fields.mailId
    }, { new: true })

    if (updUser)
      res.json({ userData: updUser, msg: "User Updated Successfully..." })
    else
      res.json({ msg: "User Updation Failed.." })
  }
  else {
    const userData = await UserModel.findOne({ _id: req.params.id });
    if (userData)
      res.status(200).json({ userData, msg: null })
    else
      res.status(500).json({ msg: "User Not Found...." })
  }
}


const deleteUser = async function (req, res) {

  const user = await UserModel.findByIdAndDelete(req.params.id);
  if (user)
    res.json({ user, msg: 'User Data Deleted...' })
}


module.exports = { addUser, showUser, editUser, deleteUser }