import { NextFunction as ExpressNextFunction, Response as ExpressResponse, Request as ExpressRequest } from "express";

type Method = 'get' | 'post' | 'put' | 'delete' | 'patch';

export type Handler = (req: Request, res: Response) => any;

export type Next = ExpressNextFunction;

export type Response<ResBody = any> = ExpressResponse<ResBody>;

export type Request<ReqBody = any> = ExpressRequest<any, any, ReqBody>;

export type Route = {
  method: Method;
  path: string | RegExp;
  handler: Handler;
};