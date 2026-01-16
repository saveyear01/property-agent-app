import { Agent, CreateAgentPayload } from "@/models/agent.model";
import { randomUUID } from "crypto";

const agentsData: Agent[] = [];

export function getAllAgents(): Agent[] {
    return agentsData;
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