const router = require("express").Router()
const {login,register,getUser,logout} = require('../controllers/auth.controller')
const protect = require("../middleware/auth.middleware")


router.post("/register", register);
router.post("/login", login)
router.get("/user", protect, getUser)
router.get("/logout", logout)
    
module.exports = router

