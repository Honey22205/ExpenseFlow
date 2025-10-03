import z from "zod";

// Expense schema for validation
export const ExpenseSchema = z.object({
  id: z.number().optional(),
  amount: z.number().positive("Amount must be greater than 0"),
  expense_date: z.string().refine((date) => !isNaN(Date.parse(date)), "Invalid date format"),
  note: z.string().optional(),
  category: z.string().min(1, "Category is required"),
  created_at: z.string().optional(),
  updated_at: z.string().optional(),
});

export const CreateExpenseSchema = ExpenseSchema.omit({ id: true, created_at: true, updated_at: true });
export const UpdateExpenseSchema = ExpenseSchema.partial().required({ id: true });

export type Expense = z.infer<typeof ExpenseSchema>;
export type CreateExpense = z.infer<typeof CreateExpenseSchema>;
export type UpdateExpense = z.infer<typeof UpdateExpenseSchema>;

// Summary types
export interface ExpenseSummary {
  totalSpent: number;
  spentByCategory: Record<string, number>;
  spentByMonth: Record<string, number>;
  expenseCount: number;
}

// Filter types
export interface ExpenseFilters {
  startDate?: string;
  endDate?: string;
  category?: string;
}
