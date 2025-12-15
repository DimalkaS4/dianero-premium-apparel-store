import { Hono } from "hono";
import type { Env, isStr } from './core-utils';
import { ProductEntity, OrderEntity } from "./entities";
import { ok, bad, notFound } from './core-utils';
import type { Order } from "@shared/types";
export function userRoutes(app: Hono<{ Bindings: Env }>) {
  // Ensure seed data is present for products
  app.use('/api/products*', async (c, next) => {
    await ProductEntity.ensureSeed(c.env);
    await next();
  });
  // GET all products with pagination and category filter
  app.get('/api/products', async (c) => {
    const cq = c.req.query('cursor');
    const lq = c.req.query('limit');
    const category = c.req.query('category');
    const limit = lq ? Math.max(1, Math.min(100, Number(lq) | 0)) : 20;
    const page = await ProductEntity.list(c.env, cq ?? null, 1000); // Fetch all for client-side filtering
    let filteredItems = page.items;
    if (category === 'men' || category === 'women') {
      filteredItems = page.items.filter(p => p.category === category);
    }
    // Simple pagination on the filtered list
    const startIndex = 0; // For simplicity, always return from start
    const endIndex = Math.min(filteredItems.length, startIndex + limit);
    const items = filteredItems.slice(startIndex, endIndex);
    const next = endIndex < filteredItems.length ? `cursor_placeholder_${endIndex}` : null; // Mock cursor
    return ok(c, { items, next });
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
  // POST to create a new order
  app.post('/api/orders', async (c) => {
    try {
      const body = await c.req.json<Omit<Order, 'id' | 'status'>>();
      if (!body.items || body.items.length === 0 || !body.total) {
        return bad(c, 'Invalid order data. Items and total are required.');
      }
      const newOrder: Order = {
        id: crypto.randomUUID(),
        ...body,
        status: 'paid',
        timestamp: new Date().toISOString(),
      };
      const order = await OrderEntity.create(c.env, newOrder);
      return ok(c, order);
    } catch (error) {
      console.error('Failed to create order:', error);
      return c.json({ success: false, error: 'Failed to process order' }, 500);
    }
  });
}