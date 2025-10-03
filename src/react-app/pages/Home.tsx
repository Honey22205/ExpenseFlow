import { useState, useEffect } from 'react';
import { Wallet, AlertCircle } from 'lucide-react';
import ExpenseForm from '@/react-app/components/ExpenseForm';
import ExpenseList from '@/react-app/components/ExpenseList';
import ExpenseFilters from '@/react-app/components/ExpenseFilters';
import ExpenseSummary from '@/react-app/components/ExpenseSummary';
import { useExpenses, useSummary } from '@/react-app/hooks/useExpenses';
import { Expense, ExpenseFilters as FilterType } from '@/shared/types';

export default function Home() {
  const [filters, setFilters] = useState<FilterType>({});
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [error, setError] = useState<string | null>(null);

  const { 
    expenses, 
    loading: expensesLoading, 
    error: expensesError, 
    addExpense, 
    updateExpense, 
    deleteExpense 
  } = useExpenses(filters);

  const { summary, loading: summaryLoading, refetch: refetchSummary } = useSummary();

  // Clear error after 5 seconds
  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => setError(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [error]);

  const handleAddExpense = async (expense: any) => {
    const success = await addExpense(expense);
    if (success) {
      refetchSummary();
      setError(null);
    } else {
      setError('Failed to add expense. Please try again.');
    }
    return success;
  };

  const handleUpdateExpense = async (expense: any) => {
    if (!editingExpense?.id) return false;
    
    const success = await updateExpense(editingExpense.id, expense);
    if (success) {
      setEditingExpense(null);
      refetchSummary();
      setError(null);
    } else {
      setError('Failed to update expense. Please try again.');
    }
    return success;
  };

  const handleDeleteExpense = async (id: number) => {
    const success = await deleteExpense(id);
    if (success) {
      refetchSummary();
      setError(null);
    } else {
      setError('Failed to delete expense. Please try again.');
    }
    return success;
  };

  const handleEditExpense = (expense: Expense) => {
    setEditingExpense(expense);
    // Scroll to form
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingExpense(null);
  };

  // Use Google Fonts
  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-blue-600 rounded-xl flex items-center justify-center">
              <Wallet className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                ExpenseFlow
              </h1>
              <p className="text-gray-600 text-sm">Smart personal expense tracking made simple</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Error Alert */}
        {(error || expensesError) && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-2xl p-4 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-red-900">Error</h3>
              <p className="text-red-700 text-sm">{error || expensesError}</p>
            </div>
          </div>
        )}

        {/* Summary Section */}
        <div className="mb-8">
          <ExpenseSummary summary={summary} loading={summaryLoading} />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Left Column - Form and Filters */}
          <div className="xl:col-span-1 space-y-6">
            <ExpenseForm
              onSubmit={editingExpense ? handleUpdateExpense : handleAddExpense}
              editingExpense={editingExpense}
              onCancel={handleCancelEdit}
            />
            <ExpenseFilters filters={filters} onChange={setFilters} />
          </div>

          {/* Right Column - Expense List */}
          <div className="xl:col-span-2">
            <ExpenseList
              expenses={expenses}
              onEdit={handleEditExpense}
              onDelete={handleDeleteExpense}
              loading={expensesLoading}
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white/50 backdrop-blur-sm border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-gray-600 text-sm">
            <p>© 2024 ExpenseFlow. Built with modern web technologies.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
