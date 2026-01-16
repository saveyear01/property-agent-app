import { getAllAgents, createAgent, updateAgent, getAgentById, deleteAgent, getAgentByEmail } from '@/services/agent.service';
import { Request, Response } from 'express';
import { validationResult } from 'express-validator';



const list = (req: Request, res: Response) => {
    const agents = getAllAgents();

    res.status(200).json({
        message: "List of all agents",
        data: agents
    });
    
}

const retrieve = (req: Request, res: Response) => {
    try {
        const agent = getAgentById(req.params.id as string);
        
        // Check if agent exists
        if (!agent) {
            return res.status(404).json({ message: "Agent not found", data: null });
        }

        res.status(200).json({ message: "Agent retrieved", data: agent });
    } catch (err: any) {
        res.status(500).json({ message: err.message || "Failed to retrieve agent", data: null });
    }
}


const create = (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ message: "Validation errors", data: errors.array() });
    }
    
    try {
        // Check if agent with email already exists
        const existingAgent = getAgentByEmail(req.body.email);
        
        // If agent with email already exists, update it
        // Otherwise, create a new agent
        const agent = existingAgent ? updateAgent(existingAgent.id, req.body) : createAgent(req.body);

        res.status(201).json({ message: `Agent ${existingAgent ? "updated" : "created"}`, data: agent });
    } catch (err: any) {
        res.status(500).json({ message: err.message || "Failed to create agent", data: null });
    }
}

const update = (req: Request, res: Response) => {
    try {
        const agent = updateAgent(req.params.id as string, req.body);
        res.status(200).json({ message: "Agent updated", data: agent });
    } catch (err: any) {
        res.status(500).json({ message: err.message || "Failed to update agent", data: null });
    }
}

const destroy = (req: Request, res: Response) => {
    try {
        deleteAgent(req.params.id as string);
        res.status(200).json({ message: "Agent deleted", data: null });
    } catch (err: any) {
        res.status(500).json({ message: err.message || "Failed to delete agent", data: null });
    }
}

export default {
    list,
    create,
    update,
    retrieve,
    destroy
}