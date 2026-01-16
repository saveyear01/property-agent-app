import { Agent, CreateAgentPayload } from "@/models/agent.model";
import { randomUUID } from "crypto";

const agentsData: Agent[] = [];

export function getAllAgents(): Agent[] {
    return agentsData;
}

export function getAgentById(id: string): Agent | undefined {
    return agentsData.find((agent) => agent.id === id);
}

export const getAgentIndexById = (id: string): number => {
    const agentIndex = agentsData.findIndex((agent) => agent.id === id);

    return agentIndex;
}

export const getAgentByEmail = (email: string): Agent | undefined => {
    return agentsData.find((agent) => agent.email === email);
}

export const createAgent = (data: CreateAgentPayload): Agent => {
    const newAgent: Agent = {
        id: randomUUID(),
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        mobileNumber: data.mobileNumber,
        createdAt: new Date(),
        updatedAt: new Date()
    };

    agentsData.push(newAgent);
    return newAgent;
};

export const updateAgent = (id: string, data: CreateAgentPayload): Agent => {
    const agentIndex = getAgentIndexById(id);

    if (agentIndex === -1) {
        throw new Error("Agent not found");
    }

    const updatedAgent: Agent = {
        ...agentsData[agentIndex],
        ...data,
        id,
        updatedAt: new Date()
    };

    agentsData[agentIndex] = updatedAgent;
    return updatedAgent;
};

export const deleteAgent = (id: string) => {
    const agentIndex = getAgentIndexById(id);
    
    // Check if agent exists
    if (agentIndex === -1) {
        throw new Error("Agent not found");
    }

    agentsData.splice(agentIndex, 1);
};

