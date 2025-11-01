const Data = require('../models/Data');

exports.createData = async (req, res) => {
    try {
        const newData = new Data({
            name: req.body.name,
            value: req.body.value
        });
        await newData.save();
        res.status(200).json({ message: 'Data created successfully', data: newData });

    } catch (error) {
        console.error('Error creating data:', error);
        res.status(500).json({ message: 'Failed to create data', error: error.message });
    }
};

exports.getAllData = async (req, res) => {
    try {
        const data = await Data.find({});
        res.status(200).json({ message: 'Data fetched successfully', count: data.length, data });
    } catch (error) {
        console.error('Error fetching data:', error);
        res.status(500).json({ message: 'Failed to fetch data', error: error.message });
    }
};

exports.getDataById = async (req, res) => {
    try {
        const { id } = req.params;
        const data = await Data.findById(id);

        if (!data) {
            return res.status(404).json({ message: 'Data not found.' });
        }

        res.status(200).json({ message: 'Data fetched successfully', data });
    } catch (error) {
        console.error('Error fetching data by ID:', error);
        res.status(500).json({ message: 'Failed to fetch data', error: error.message });
    }
};