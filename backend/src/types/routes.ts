import { NextFunction, Response, Request } from "express";

type Method = 'get' | 'post' | 'put' | 'delete' | 'patch';

export type Handler = (req: Request, res: Response) => any;

export type Next = NextFunction;

export type Route = {
  method: Method;
  path: string | RegExp;
  middlewares?: any[];
  handler: Handler;
};