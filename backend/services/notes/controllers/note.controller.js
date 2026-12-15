
const Note = require("../models/note.model");

// Add Note
const addNote = async (req, res) => {
    try {
        const { content} = req.body;

        if (!content) {
            return res.status(400).json({
                success: false,
                message: "Content is required"
            });
        }

        const note = await Note.create({
            content,
            user:req.userId
        });

        return res.status(201).json({
            success: true,
            message: "Note added successfully",
            note
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Get All Notes
const getNotes = async (req, res) => {
    try {
      

        const notes = await Note.find({ user:req.userId }).sort({
            createdAt: -1
        });

        return res.status(200).json({
            success: true,
            totalNotes: notes.length,
            notes
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Edit Note
const editNote = async (req, res) => {
    try {
        const { id } = req.params;
        const { content } = req.body;

        if (!content) {
            return res.status(400).json({
                success: false,
                message: "Content is required"
            });
        }

        const note = await Note.findById(id);

        if (!note) {
            return res.status(404).json({
                success: false,
                message: "Note not found"
            });
        }

        if(note.user.toString() !== req.userId.toString()){
            return res.status(404).json({
                success: false,
                message: "Can't edit other user notes."
            });
        }

         note.content = content;

         await note.save();

        
        return res.status(200).json({
            success: true,
            message: "Note updated successfully",
            note
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Delete Note
const deleteNote = async (req, res) => {
    try {
        const { id } = req.params;

        const note = await Note.findById(id);

        if (!note) {
            return res.status(404).json({
                success: false,
                message: "Note not found"
            });
        }
        

        if(note.user.toString() !== req.userId.toString()){
            return res.status(404).json({
                success: false,
                message: "Can't delete other user notes."
            });
        }

        await Note.deleteOne({_id:id});

        return res.status(200).json({
            success: true,
            message: "Note deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    addNote,
    getNotes,
    editNote,
    deleteNote
};
