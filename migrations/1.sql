
CREATE TABLE expenses (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  amount REAL NOT NULL,
  expense_date DATE NOT NULL,
  note TEXT,
  category TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_expenses_date ON expenses(expense_date);
CREATE INDEX idx_expenses_category ON expenses(category);

INSERT INTO expenses (amount, expense_date, note, category) VALUES
(45.50, '2024-10-01', 'Grocery shopping at Whole Foods', 'Food'),
(12.99, '2024-10-01', 'Netflix subscription', 'Entertainment'),
(85.00, '2024-10-02', 'Gas for the car', 'Transportation'),
(125.00, '2024-10-02', 'Dinner at Italian restaurant', 'Food'),
(25.00, '2024-10-03', 'Coffee and pastries', 'Food'),
(300.00, '2024-09-28', 'Monthly gym membership', 'Health'),
(55.75, '2024-09-30', 'Phone bill', 'Utilities'),
(120.00, '2024-09-29', 'Clothing shopping', 'Shopping'),
(18.50, '2024-10-03', 'Movie tickets', 'Entertainment'),
(67.25, '2024-10-01', 'Electricity bill', 'Utilities');
