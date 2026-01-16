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
        method: "get",
        path: "/agents/:id",
        handler: agentRoutes.retrieve,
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
    },
    {
        method: "delete",
        path: "/agents/:id",
        handler: agentRoutes.destroy,
    }
];

export default apiRoutes