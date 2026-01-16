import { Agent } from "@/models/agent.model";

const agentsData: Agent[] = [];

export function getAllAgents(): Agent[] {
    return agentsData;
}
