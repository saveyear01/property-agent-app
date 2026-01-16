import { createAgentValidator } from "@/validators/agent.validator";
import agentRoutes from "./agent.routes";
import { Route } from "@/types/routes";


const apiRoutes: Route[] = [
    {
        method: "get",
        path: "/agents",
        handler: agentRoutes.list,
    },
    {
        method: "post",
        path: "/agents",
        middlewares: [createAgentValidator],
        handler: agentRoutes.create,
    },
    {
        method: "put",
        path: "/agents/:id",
        handler: agentRoutes.update,
    }
];

export default apiRoutes