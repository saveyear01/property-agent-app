import agentRoutes from "./agent.routes";
import { Route } from "@/types/routes";


const apiRoutes: Route[] = [
    {
        method: "get",
        path: "/agents",
        handler: agentRoutes.list,
    },
];

export default apiRoutes