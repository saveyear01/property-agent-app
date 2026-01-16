import { Express } from 'express';
import apiRoutes from "./api";

const BASE_PATH = '/api';

function routes(app: Express): void {
    apiRoutes.forEach((route) => {
        const { method, path, middlewares = [], handler } = route;
        app[method](BASE_PATH + path, ...middlewares, handler);
    });
}

export default routes;
