import { getAllAgents, createAgent } from '@/services/agent.service';
import { Request, Response } from 'express';
import { validationResult } from 'express-validator';



const list = (req: Request, res: Response) => {
    const agents = getAllAgents();

    res.status(200).json({
        message: "List of all agents",
        data: agents
    });
    
}


const create = (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ message: "Validation errors", data: errors.array() });
    }
    
    try {
        const agent = createAgent(req.body);
        res.status(201).json({ message: "Agent created", data: agent });
    } catch (err) {
        res.status(500).json({ message: "Failed to create agent", data: null });
    }
}

export default {
    list,
    create
}