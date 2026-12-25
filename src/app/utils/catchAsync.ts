import { RequestHandler } from "express";

// No route uses a wildcard, so each param is a single string
type Handler = RequestHandler<Record<string, string>>;

const catchAsync = (fn: Handler): Handler => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch((err) => next(err));
  };
};

export default catchAsync;
