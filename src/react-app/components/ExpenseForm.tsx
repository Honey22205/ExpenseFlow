import { useState, useEffect } from 'react';
import { Plus, Edit3, X } from 'lucide-react';
import { CreateExpense, Expense } from '@/shared/types';

interface ExpenseFormProps {
  onSubmit: (expense: CreateExpense) => Promise<boolean>;
  editingExpense?: Expense | null;
  onCancel?: () => void;
}

export default function ExpenseForm({ onSubmit, editingExpense, onCancel }: ExpenseFormProps) {
  const [formData, setFormData] = useState<CreateExpense>({
    amount: 0,
    expense_date: new Date().toISOString().split('T')[0],
    note: '',
    category: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (editingExpense) {
      setFormData({
        amount: editingExpense.amount,
        expense_date: editingExpense.expense_date,
        note: editingExpense.note || '',
        category: editingExpense.category,
      });
    } else {
      setFormData({
        amount: 0,
        expense_date: new Date().toISOString().split('T')[0],
        note: '',
        category: '',
      });
    }
    setErrors({});
  }, [editingExpense]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (formData.amount <= 0) {
      newErrors.amount = 'Amount must be greater than 0';
    }
    
    if (!formData.category.trim()) {
      newErrors.category = 'Category is required';
    }
    
    if (!formData.expense_date) {
      newErrors.expense_date = 'Date is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    const success = await onSubmit(formData);
    setIsSubmitting(false);
    
    if (success && !editingExpense) {
      // Reset form only when adding new expense
      setFormData({
        amount: 0,
        expense_date: new Date().toISOString().split('T')[0],
        note: '',
        category: '',
      });
    }
  };

  const categories = [
    'Food', 'Transportation', 'Entertainment', 'Shopping', 
    'Utilities', 'Health', 'Education', 'Travel', 'Other'
  ];

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          {editingExpense ? (
            <Edit3 className="w-6 h-6 text-blue-600" />
          ) : (
            <Plus className="w-6 h-6 text-emerald-600" />
          )}
          <h2 className="text-2xl font-bold text-gray-900">
            {editingExpense ? 'Edit Expense' : 'Add New Expense'}
          </h2>
        </div>
        {editingExpense && onCancel && (
          <button
            onClick={onCancel}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-xl transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Amount */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Amount *
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 text-lg font-medium">
                $
              </span>
              <input
                type="number"
                step="0.01"
                value={formData.amount || ''}
                onChange={(e) => setFormData({ ...formData, amount: parseFloat(e.target.value) || 0 })}
                className={`w-full pl-8 pr-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                  errors.amount ? 'border-red-300' : 'border-gray-200'
                }`}
                placeholder="0.00"
              />
            </div>
            {errors.amount && (
              <p className="mt-1 text-sm text-red-600">{errors.amount}</p>
            )}
          </div>

          {/* Date */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Date *
            </label>
            <input
              type="date"
              value={formData.expense_date}
              onChange={(e) => setFormData({ ...formData, expense_date: e.target.value })}
              className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                errors.expense_date ? 'border-red-300' : 'border-gray-200'
              }`}
            />
            {errors.expense_date && (
              <p className="mt-1 text-sm text-red-600">{errors.expense_date}</p>
            )}
          </div>
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Category *
          </label>
          <select
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
              errors.category ? 'border-red-300' : 'border-gray-200'
            }`}
          >
            <option value="">Select a category</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          {errors.category && (
            <p className="mt-1 text-sm text-red-600">{errors.category}</p>
          )}
        </div>

        {/* Note */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Note
          </label>
          <textarea
            value={formData.note}
            onChange={(e) => setFormData({ ...formData, note: e.target.value })}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none"
            rows={3}
            placeholder="Add a note about this expense..."
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className={`w-full py-4 px-6 rounded-xl font-semibold text-white transition-all transform hover:scale-[1.02] ${
            editingExpense
              ? 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800'
              : 'bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800'
          } ${isSubmitting ? 'opacity-50 cursor-not-allowed' : 'shadow-lg hover:shadow-xl'}`}
        >
          {isSubmitting ? (
            <div className="flex items-center justify-center gap-2">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              {editingExpense ? 'Updating...' : 'Adding...'}
            </div>
          ) : (
            editingExpense ? 'Update Expense' : 'Add Expense'
          )}
        </button>
      </form>
    </div>
  );
}
