const Interaction = require('../models/interaction');


exports.addInteraction = async (req, res) => {
const interaction = await Interaction.create(req.body);
res.status(201).json(interaction);
};


exports.getInteractions = async (req, res) => {
const interactions = await Interaction.find().populate('customerId');
res.json(interactions);
};