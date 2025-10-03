import { TrendingUp, DollarSign, Calendar, PieChart } from 'lucide-react';
import { ExpenseSummary } from '@/shared/types';

interface ExpenseSummaryProps {
  summary: ExpenseSummary | null;
  loading?: boolean;
}

export default function ExpenseSummaryComponent({ summary, loading }: ExpenseSummaryProps) {
  if (loading || !summary) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6">
            <div className="animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-4" />
              <div className="h-8 bg-gray-200 rounded w-1/2" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const formatMonth = (monthString: string) => {
    const [year, month] = monthString.split('-');
    return new Date(parseInt(year), parseInt(month) - 1).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
    });
  };

  const topCategories = Object.entries(summary.spentByCategory)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3);

  const recentMonths = Object.entries(summary.spentByMonth)
    .sort(([a], [b]) => b.localeCompare(a))
    .slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 text-white rounded-2xl shadow-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <DollarSign className="w-8 h-8 opacity-80" />
            <span className="text-emerald-100 text-sm font-medium">Total Spent</span>
          </div>
          <div className="text-3xl font-bold">{formatCurrency(summary.totalSpent)}</div>
        </div>

        <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-2xl shadow-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <Calendar className="w-8 h-8 opacity-80" />
            <span className="text-blue-100 text-sm font-medium">Total Expenses</span>
          </div>
          <div className="text-3xl font-bold">{summary.expenseCount}</div>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-2xl shadow-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <PieChart className="w-8 h-8 opacity-80" />
            <span className="text-purple-100 text-sm font-medium">Categories</span>
          </div>
          <div className="text-3xl font-bold">{Object.keys(summary.spentByCategory).length}</div>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-2xl shadow-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <TrendingUp className="w-8 h-8 opacity-80" />
            <span className="text-orange-100 text-sm font-medium">Avg per Expense</span>
          </div>
          <div className="text-3xl font-bold">
            {formatCurrency(summary.expenseCount > 0 ? summary.totalSpent / summary.expenseCount : 0)}
          </div>
        </div>
      </div>

      {/* Detailed Breakdowns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Categories */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <PieChart className="w-5 h-5 text-purple-600" />
            Top Categories
          </h3>
          {topCategories.length > 0 ? (
            <div className="space-y-4">
              {topCategories.map(([category, amount], index) => {
                const percentage = (amount / summary.totalSpent) * 100;
                const colors = ['bg-purple-500', 'bg-blue-500', 'bg-emerald-500'];
                return (
                  <div key={category} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-gray-900">{category}</span>
                      <span className="text-gray-600">{formatCurrency(amount)}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${colors[index]}`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <div className="text-sm text-gray-500">{percentage.toFixed(1)}% of total</div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-gray-500">No expenses yet</p>
          )}
        </div>

        {/* Recent Months */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-blue-600" />
            Recent Months
          </h3>
          {recentMonths.length > 0 ? (
            <div className="space-y-4">
              {recentMonths.map(([month, amount]) => (
                <div key={month} className="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
                  <span className="font-medium text-gray-900">{formatMonth(month)}</span>
                  <span className="text-lg font-semibold text-gray-900">{formatCurrency(amount)}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">No expenses yet</p>
          )}
        </div>
      </div>
    </div>
  );
}
