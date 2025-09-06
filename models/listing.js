const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const listingSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    description: String,
    image: {
        filename: {
            type: String,
            set: (v) => v === "" 
            ? "https://i.pinimg.com/originals/56/dd/e4/56dde41aee17e96425987f751a9269ce.jpg"
            : v, 
            default: "listingimage"
        },
        url: {
            type: String,
            default: "https://i.pinimg.com/originals/56/dd/e4/56dde41aee17e96425987f751a9269ce.jpg"
        }
    },
    price: Number,
    location: String,
    country: String,
});

const Listing = mongoose.model("Listing", listingSchema);

module.exports = Listing;

