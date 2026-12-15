const { Schema, model } = require("mongoose");

const noteSchema = new Schema({
    content: {
        type: String,
        required: true
    },
    user:{
        type:String,
        required:true
    }
  
},{timestamps:true});

const Note = model("Note", noteSchema)

module.exports = Note