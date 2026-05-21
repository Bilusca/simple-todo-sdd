declare module "inertia-node" {
  import { RequestHandler } from "express";

  interface InertiaObject {
    setHeaders(headers: Record<string, string>): this;
    setViewData(data: Record<string, unknown>): this;
    setStatusCode(code: number): this;
    shareProps(props: Record<string, unknown>): this;
    render(page: { component: string; props: Record<string, unknown> }): Promise<void>;
    redirect(url?: string): void;
  }

  function inertia(
    html: (pageData: string, viewData?: Record<string, unknown>) => string,
    version?: string
  ): RequestHandler;

  export = inertia;
}

declare namespace Express {
  interface Request {
    Inertia: import("inertia-node").InertiaObject;
  }
}
