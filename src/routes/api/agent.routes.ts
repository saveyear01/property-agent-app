import { getAllAgents } from '@/services/agent.service';
import { Response, Request } from '@/types/routes';

const list = (req: Request, res: Response) => {
    const agents = getAllAgents();

    res.status(200).json({
        message: "List of all agents",
        data: agents
    });
}

export default {
    list
}