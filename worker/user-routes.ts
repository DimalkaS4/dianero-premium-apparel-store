import { Hono } from "hono";
import type { Env } from './core-utils';
import { ProductEntity } from "./entities";
import { ok, bad, notFound } from './core-utils';
export function userRoutes(app: Hono<{ Bindings: Env }>) {
  // Ensure seed data is present
  app.use('/api/products*', async (c, next) => {
    await ProductEntity.ensureSeed(c.env);
    await next();
  });
  // GET all products with pagination
  app.get('/api/products', async (c) => {
    const cq = c.req.query('cursor');
    const lq = c.req.query('limit');
    const limit = lq ? Math.max(1, Math.min(100, Number(lq) | 0)) : 20;
    const page = await ProductEntity.list(c.env, cq ?? null, limit);
    return ok(c, page);
  });
  // GET a single product by ID
  app.get('/api/products/:id', async (c) => {
    const { id } = c.req.param();
    if (!id) return bad(c, 'ID is required');
    const product = new ProductEntity(c.env, id);
    if (!(await product.exists())) {
      return notFound(c, 'Product not found');
    }
    return ok(c, await product.getState());
  });
}