import Entry from "../models/entry.model.js"; 

export const createEntry = async (req, res) => {
    
    const { date, content } = req.body;

    try {
        // Validate Entry Data
        if (!date || !content) {
            return res.status(400).json({ message: "Missing Fields" });
        }

        // Create New Entry
        const newEntry = await Entry.create({
            userId: req.userId,
            date,
            content
        });

        res.status(201).json({ message: "Entry created successfully"});
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Internal server error"});
    }
};

// Get Entries for a User
export const getEntries = async (req, res) => {
    try {
        const entries = await Entry.find({ userId: req.userId }).sort({ date: -1 });
        res.status(200).json(entries);
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Internal server error" });
    }
};

// Update Entry
export const updateEntry = async (req, res) => {
    const { id } = req.params;
    const { date, content } = req.body;

    try {

        console.log(req.userId)
        console.log(req.body)

        // 1. Find the entry
        const entry = await Entry.findOne({ _id: id, userId: req.userId });
        if (!entry) {
            return res.status(404).json({ message: "Entry not found" });
        }

        // 2. Update content
        entry.date = date;
        entry.content = content;
        await entry.save();

        res.status(201).json({ message: "Entry updated successfully", entry });
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Internal server error" });
    }
};

// Delete Entry
export const deleteEntry = async (req, res) => {
    const { id } = req.params;

    try {
        // 1. Find the entry
        const entry = await Entry.findOne({ _id: id, userId: req.userId });
        if (!entry) {
            return res.status(404).json({ message: "Entry not found" });
        }

        // 2. Delete the entry
        await entry.deleteOne();
        res.status(200).json({ message: "Entry deleted successfully" });
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Internal server error" });
    }
};