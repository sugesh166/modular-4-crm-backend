const mongoose = require('mongoose');


const interactionSchema = new mongoose.Schema({
customerId: {
type: mongoose.Schema.Types.ObjectId,
ref: 'Customer'
},
type: String,
notes: String,
date: { type: Date, default: Date.now }
});


module.exports = mongoose.model('Interaction', interactionSchema);