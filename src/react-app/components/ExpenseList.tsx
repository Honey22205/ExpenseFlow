import { useState } from 'react';
import { Edit2, Trash2, Calendar, FileText, DollarSign } from 'lucide-react';
import { Expense } from '@/shared/types';

interface ExpenseListProps {
  expenses: Expense[];
  onEdit: (expense: Expense) => void;
  onDelete: (id: number) => void;
  loading?: boolean;
}

export default function ExpenseList({ expenses, onEdit, onDelete, loading }: ExpenseListProps) {
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const handleDelete = async (id: number) => {
    setDeletingId(id);
    await onDelete(id);
    setDeletingId(null);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      Food: 'bg-orange-100 text-orange-800 border-orange-200',
      Transportation: 'bg-blue-100 text-blue-800 border-blue-200',
      Entertainment: 'bg-purple-100 text-purple-800 border-purple-200',
      Shopping: 'bg-pink-100 text-pink-800 border-pink-200',
      Utilities: 'bg-green-100 text-green-800 border-green-200',
      Health: 'bg-red-100 text-red-800 border-red-200',
      Education: 'bg-indigo-100 text-indigo-800 border-indigo-200',
      Travel: 'bg-cyan-100 text-cyan-800 border-cyan-200',
      Other: 'bg-gray-100 text-gray-800 border-gray-200',
    };
    return colors[category] || colors.Other;
  };

  if (loading) {
    return (
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
        <div className="animate-pulse space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-20 bg-gray-100 rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  if (expenses.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-12 text-center">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <DollarSign className="w-8 h-8 text-gray-400" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">No expenses found</h3>
        <p className="text-gray-500">Start tracking your expenses by adding your first entry above.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      <div className="p-6 border-b border-gray-100">
        <h2 className="text-2xl font-bold text-gray-900">Recent Expenses</h2>
        <p className="text-gray-500 mt-1">{expenses.length} expense{expenses.length !== 1 ? 's' : ''} found</p>
      </div>
      
      <div className="divide-y divide-gray-50">
        {expenses.map((expense) => (
          <div
            key={expense.id}
            className="p-6 hover:bg-gray-50 transition-colors group"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl font-bold text-gray-900">
                    {formatAmount(expense.amount)}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getCategoryColor(expense.category)}`}>
                    {expense.category}
                  </span>
                </div>
                
                <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{formatDate(expense.expense_date)}</span>
                  </div>
                  {expense.note && (
                    <div className="flex items-start gap-1">
                      <FileText className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <span className="truncate">{expense.note}</span>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="flex items-center gap-2 ml-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => onEdit(expense)}
                  className="p-2 text-blue-600 hover:bg-blue-50 rounded-xl transition-colors"
                  title="Edit expense"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(expense.id!)}
                  disabled={deletingId === expense.id}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-xl transition-colors disabled:opacity-50"
                  title="Delete expense"
                >
                  {deletingId === expense.id ? (
                    <div className="w-4 h-4 border-2 border-red-600 border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <Trash2 className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
