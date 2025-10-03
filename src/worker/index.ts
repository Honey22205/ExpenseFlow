import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { cors } from "hono/cors";
import { CreateExpenseSchema, type ExpenseSummary } from "../shared/types";

const app = new Hono<{ Bindings: Env }>();

// Enable CORS for local development
app.use("/*", cors());

// Add expense
app.post("/api/expenses", zValidator("json", CreateExpenseSchema), async (c) => {
  try {
    const expense = c.req.valid("json");
    
    const result = await c.env.DB.prepare(`
      INSERT INTO expenses (amount, expense_date, note, category, created_at, updated_at)
      VALUES (?, ?, ?, ?, datetime('now'), datetime('now'))
    `).bind(expense.amount, expense.expense_date, expense.note || null, expense.category).run();

    if (!result.success) {
      return c.json({ error: "Failed to create expense" }, 500);
    }

    const newExpense = await c.env.DB.prepare(`
      SELECT * FROM expenses WHERE id = ?
    `).bind(result.meta.last_row_id).first();

    return c.json(newExpense, 201);
  } catch (error) {
    console.error("Error creating expense:", error);
    return c.json({ error: "Internal server error" }, 500);
  }
});

// Get all expenses with optional filters
app.get("/api/expenses", async (c) => {
  try {
    const startDate = c.req.query("startDate");
    const endDate = c.req.query("endDate");
    const category = c.req.query("category");

    let query = "SELECT * FROM expenses WHERE 1=1";
    const params: any[] = [];

    if (startDate) {
      query += " AND expense_date >= ?";
      params.push(startDate);
    }

    if (endDate) {
      query += " AND expense_date <= ?";
      params.push(endDate);
    }

    if (category && category !== "all") {
      query += " AND category = ?";
      params.push(category);
    }

    query += " ORDER BY expense_date DESC, created_at DESC";

    const stmt = c.env.DB.prepare(query);
    const result = await stmt.bind(...params).all();

    return c.json(result.results);
  } catch (error) {
    console.error("Error fetching expenses:", error);
    return c.json({ error: "Failed to fetch expenses" }, 500);
  }
});

// Update expense by ID
app.put("/api/expenses/:id", zValidator("json", CreateExpenseSchema), async (c) => {
  try {
    const id = parseInt(c.req.param("id"));
    const expense = c.req.valid("json");

    if (isNaN(id)) {
      return c.json({ error: "Invalid expense ID" }, 400);
    }

    const result = await c.env.DB.prepare(`
      UPDATE expenses 
      SET amount = ?, expense_date = ?, note = ?, category = ?, updated_at = datetime('now')
      WHERE id = ?
    `).bind(expense.amount, expense.expense_date, expense.note || null, expense.category, id).run();

    if (!result.success) {
      return c.json({ error: "Failed to update expense" }, 500);
    }

    if (result.meta.changes === 0) {
      return c.json({ error: "Expense not found" }, 404);
    }

    const updatedExpense = await c.env.DB.prepare(`
      SELECT * FROM expenses WHERE id = ?
    `).bind(id).first();

    return c.json(updatedExpense);
  } catch (error) {
    console.error("Error updating expense:", error);
    return c.json({ error: "Internal server error" }, 500);
  }
});

// Delete expense by ID
app.delete("/api/expenses/:id", async (c) => {
  try {
    const id = parseInt(c.req.param("id"));

    if (isNaN(id)) {
      return c.json({ error: "Invalid expense ID" }, 400);
    }

    const result = await c.env.DB.prepare(`
      DELETE FROM expenses WHERE id = ?
    `).bind(id).run();

    if (!result.success) {
      return c.json({ error: "Failed to delete expense" }, 500);
    }

    if (result.meta.changes === 0) {
      return c.json({ error: "Expense not found" }, 404);
    }

    return c.json({ message: "Expense deleted successfully" });
  } catch (error) {
    console.error("Error deleting expense:", error);
    return c.json({ error: "Internal server error" }, 500);
  }
});

// Get expense summary
app.get("/api/summary", async (c) => {
  try {
    // Get total spent
    const totalResult = await c.env.DB.prepare(`
      SELECT COALESCE(SUM(amount), 0) as total FROM expenses
    `).first() as any;

    // Get spending by category
    const categoryResult = await c.env.DB.prepare(`
      SELECT category, SUM(amount) as total 
      FROM expenses 
      GROUP BY category 
      ORDER BY total DESC
    `).all();

    // Get spending by month
    const monthResult = await c.env.DB.prepare(`
      SELECT strftime('%Y-%m', expense_date) as month, SUM(amount) as total 
      FROM expenses 
      GROUP BY strftime('%Y-%m', expense_date)
      ORDER BY month DESC
    `).all();

    // Get expense count
    const countResult = await c.env.DB.prepare(`
      SELECT COUNT(*) as count FROM expenses
    `).first() as any;

    const spentByCategory: Record<string, number> = {};
    categoryResult.results.forEach((row: any) => {
      spentByCategory[row.category] = row.total;
    });

    const spentByMonth: Record<string, number> = {};
    monthResult.results.forEach((row: any) => {
      spentByMonth[row.month] = row.total;
    });

    const summary: ExpenseSummary = {
      totalSpent: totalResult?.total || 0,
      spentByCategory,
      spentByMonth,
      expenseCount: countResult?.count || 0,
    };

    return c.json(summary);
  } catch (error) {
    console.error("Error generating summary:", error);
    return c.json({ error: "Failed to generate summary" }, 500);
  }
});

// Get unique categories
app.get("/api/categories", async (c) => {
  try {
    const result = await c.env.DB.prepare(`
      SELECT DISTINCT category FROM expenses ORDER BY category
    `).all();

    const categories = result.results.map((row: any) => row.category);
    return c.json(categories);
  } catch (error) {
    console.error("Error fetching categories:", error);
    return c.json({ error: "Failed to fetch categories" }, 500);
  }
});

export default app;
