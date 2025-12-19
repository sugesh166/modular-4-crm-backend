const mongoose = require('mongoose');


const leadSchema = new mongoose.Schema({
name: String,
email: String,
status: { type: String, default: 'New' },
source: String
}, { timestamps: true });


module.exports = mongoose.model('Lead', leadSchema);