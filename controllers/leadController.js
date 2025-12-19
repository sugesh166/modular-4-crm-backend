const Lead = require('../models/lead');


exports.createLead = async (req, res) => {
const lead = await Lead.create(req.body);
res.status(201).json(lead);
};


exports.getLeads = async (req, res) => {
const leads = await Lead.find();
res.json(leads);
};