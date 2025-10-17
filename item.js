import express from 'express';
import Item from '../models/item.js';
import {backupJSON} from '../utils/backup.js';

const router = express.Router();
// Create
router.post('/', async (req, res) => {
    try {
        const {id, name} = req.body;
        if (!id || !name?.trim()) return res.status(409).json({error: 'ID and name are required'});
        if (await Item.findOne({id})) return res.status(409).json({error: 'duplicate ID'});
        await backupJSON(); //snapshot before write
        const create = await Item.create({id, name: name.trim()});
        res.status(201).json(create);
        } catch (e)
        { res.status(500).json({error: e.message}); }
    });
    // Read (all or by id, with optional filtering & sorting)
    router.get('/', async (req, res) => {
        try {
            const {id, name, sort} = req.query;
            const filter = {};
            if (id) filter.id = id;
            if (name) filter.name = new RegExp(name, 'i');

            let q= Item.find(filter);
            if (sort === 'name') q=q.sort({name:1});
            if (sort === '-id') q=q.sort({id:-1});
            const items = await q.lean();
            res.json(items);
        } catch (e) 
        { res.status(500).json({error: e.message}); }
    });
    //Update
    router.put('/:id', async (req, res) => {
        try{
            const {id} = req.params;
            const {name} = req.body;
            if (!name?.trim()) return res.status(409).json({error: 'name is required'});
        const existing = await
        item.findOne({id});
        if (!existing) return res.status(404).json({error: 'not found'});
        await backupJSON(); 
        existing.name = name.trim();
        await existing.save();
        res.json(existing);
        } catch (e)
        { res.status(500).json({error: e.message}); }
    });
// Delete
router.delete('/:id', async (req, res) => {
    try {
        const {id} = req.params;
        const existing = await 
        Item.findOne({ id});
        if (!existing) return res.status(404).json({error: 'not found'});
        await backupJSON();
        await existing.deleteOne();
        res.json({message: 'deleted' , id});
    } catch (e)
    { res.status(500).json({error: e.message}); }
});
export default router;
