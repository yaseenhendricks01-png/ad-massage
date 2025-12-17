import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import path from "path";

export async function registerRoutes(app: Express): Promise<Server> {
  // Since this is a static website, we don't need any API routes
  // The server will just serve the static files from the build directory

  const httpServer = createServer(app);

  return httpServer;
}
