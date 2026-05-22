import { Request, Response, NextFunction } from "express";
import { renderHtml } from "../views/root.html";

const ASSET_VERSION = "1";

export interface InertiaObject {
  render(page: { component: string; props: Record<string, unknown> }): void;
  redirect(url?: string): void;
}

declare global {
  namespace Express {
    interface Request {
      Inertia: InertiaObject;
    }
  }
}

export function inertiaMiddleware(req: Request, res: Response, next: NextFunction): void {
  // Version mismatch — force full reload
  if (
    req.headers["x-inertia"] &&
    req.headers["x-inertia-version"] &&
    req.headers["x-inertia-version"] !== ASSET_VERSION
  ) {
    res.setHeader("X-Inertia-Location", req.url);
    res.status(409).end();
    return;
  }

  req.Inertia = {
    render({ component, props }) {
      const page = {
        component,
        props,
        url: req.originalUrl,
        version: ASSET_VERSION,
      };

      if (req.headers["x-inertia"]) {
        res
          .setHeader("Content-Type", "application/json")
          .setHeader("X-Inertia", "true")
          .setHeader("Vary", "Accept")
          .status(200)
          .json(page);
        return;
      }

      res
        .setHeader("Content-Type", "text/html")
        .status(200)
        .send(renderHtml(JSON.stringify(page)));
    },

    redirect(url = req.headers["referer"] as string | undefined ?? "/") {
      const status = ["PUT", "PATCH", "DELETE"].includes(req.method) ? 303 : 302;
      res.redirect(status, url);
    },
  };

  next();
}
