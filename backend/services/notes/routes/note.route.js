const { addNote, deleteNote, editNote, getNotes } = require("../controllers/note.controller")
const protect = require("../middleware/auth.middleware")

const router = require("express").Router()

router.post("/",protect,addNote)
router.delete("/:id", protect, deleteNote)
router.put("/:id",protect, editNote)
router.get("/", protect, getNotes)
    
module.exports = router

