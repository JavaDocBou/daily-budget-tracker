import { useState, useEffect } from 'react';
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  Calendar,
  ShoppingCart,
  Utensils,
  Home,
  Car,
  Heart,
  Wifi,
  Phone,
  Zap,
  Film,
  Dumbbell,
  Coffee,
  ShoppingBag,
  Plus,
  Edit2,
  Trash2,
  Euro,
} from 'lucide-react';
import { useTranslation } from './hooks/useTranslation';

const CATEGORY_ICONS = {
  groceries: { icon: ShoppingCart, color: 'text-green-500', bg: 'bg-green-100' },
  restaurants: { icon: Utensils, color: 'text-orange-500', bg: 'bg-orange-100' },
  housing: { icon: Home, color: 'text-blue-500', bg: 'bg-blue-100' },
  transportation: { icon: Car, color: 'text-purple-500', bg: 'bg-purple-100' },
  healthcare: { icon: Heart, color: 'text-red-500', bg: 'bg-red-100' },
  internet: { icon: Wifi, color: 'text-cyan-500', bg: 'bg-cyan-100' },
  phone: { icon: Phone, color: 'text-indigo-500', bg: 'bg-indigo-100' },
  utilities: { icon: Zap, color: 'text-yellow-500', bg: 'bg-yellow-100' },
  entertainment: { icon: Film, color: 'text-pink-500', bg: 'bg-pink-100' },
  sports: { icon: Dumbbell, color: 'text-teal-500', bg: 'bg-teal-100' },
  coffee: { icon: Coffee, color: 'text-amber-500', bg: 'bg-amber-100' },
  shopping: { icon: ShoppingBag, color: 'text-fuchsia-500', bg: 'bg-fuchsia-100' },
};

function DailyBudgetTracker() {
  const { t } = useTranslation();
  
  const [monthlySalary, setMonthlySalary] = useState(
    () => parseFloat(localStorage.getItem('monthlySalary')) || 0
  );
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem('expenses');
    return saved ? JSON.parse(saved) : [];
  });
  const [isAddingExpense, setIsAddingExpense] = useState(false);
  const [isEditingSalary, setIsEditingSalary] = useState(false);
  const [newExpense, setNewExpense] = useState({
    category: 'groceries',
    amount: '',
    description: '',
    date: new Date().toISOString().split('T')[0],
  });

  useEffect(() => {
    localStorage.setItem('monthlySalary', monthlySalary);
  }, [monthlySalary]);

  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses));
  }, [expenses]);

  const totalExpenses = expenses.reduce((sum, exp) => sum + parseFloat(exp.amount || 0), 0);
  const remainingBalance = monthlySalary - totalExpenses;

  const today = new Date();
  const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
  const dayOfMonth = today.getDate();
  const daysRemaining = daysInMonth - dayOfMonth + 1;
  
  const dailyBudget = daysRemaining > 0 ? remainingBalance / daysRemaining : 0;

  const handleAddExpense = () => {
    if (newExpense.amount && parseFloat(newExpense.amount) > 0) {
      setExpenses([...expenses, { ...newExpense, id: Date.now() }]);
      setNewExpense({
        category: 'groceries',
        amount: '',
        description: '',
        date: new Date().toISOString().split('T')[0],
      });
      setIsAddingExpense(false);
    }
  };

  const handleDeleteExpense = (id) => {
    setExpenses(expenses.filter((exp) => exp.id !== id));
  };

  const getCategoryIcon = (category) => {
    const config = CATEGORY_ICONS[category] || CATEGORY_ICONS.shopping;
    const Icon = config.icon;
    return { Icon, ...config };
  };

  const formatCurrency = (amount) => {
    return `${amount.toFixed(2)} €`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-2">
            <Wallet className="w-10 h-10 text-indigo-600" />
            <h1 className="text-4xl font-bold text-gray-800">{t('app.title')}</h1>
          </div>
          <p className="text-gray-600">{t('app.subtitle')}</p>
        </div>

        {/* Monthly Salary Card */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-indigo-100 p-3 rounded-xl">
                <Euro className="w-6 h-6 text-indigo-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">{t('salary.title')}</p>
                {isEditingSalary ? (
                  <div className="flex gap-2 items-center">
                    <input
                      type="number"
                      value={monthlySalary}
                      onChange={(e) => setMonthlySalary(parseFloat(e.target.value) || 0)}
                      className="text-2xl font-bold text-gray-800 border-b-2 border-indigo-500 focus:outline-none w-40"
                    />
                    <button
                      onClick={() => setIsEditingSalary(false)}
                      className="px-3 py-1 bg-indigo-600 text-white rounded-lg text-sm hover:bg-indigo-700"
                    >
                      {t('salary.save')}
                    </button>
                  </div>
                ) : (
                  <p className="text-3xl font-bold text-gray-800">
                    {formatCurrency(monthlySalary)}
                  </p>
                )}
              </div>
            </div>
            {!isEditingSalary && (
              <button
                onClick={() => setIsEditingSalary(true)}
                className="p-2 hover:bg-gray-100 rounded-lg transition"
              >
                <Edit2 className="w-5 h-5 text-gray-600" />
              </button>
            )}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-6">
          {/* Total Expenses */}
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-red-100 p-3 rounded-xl">
                <TrendingDown className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">{t('stats.totalExpenses')}</p>
                <p className="text-2xl font-bold text-red-600">{formatCurrency(totalExpenses)}</p>
              </div>
            </div>
          </div>

          {/* Remaining Balance */}
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className={`${remainingBalance >= 0 ? 'bg-green-100' : 'bg-red-100'} p-3 rounded-xl`}>
                <TrendingUp className={`w-6 h-6 ${remainingBalance >= 0 ? 'text-green-600' : 'text-red-600'}`} />
              </div>
              <div>
                <p className="text-sm text-gray-600">{t('stats.remainingBalance')}</p>
                <p className={`text-2xl font-bold ${remainingBalance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {formatCurrency(remainingBalance)}
                </p>
              </div>
            </div>
          </div>

          {/* Daily Budget */}
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-blue-100 p-3 rounded-xl">
                <Calendar className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">{t('stats.dailyBudget')}</p>
                <p className="text-2xl font-bold text-blue-600">
                  {formatCurrency(dailyBudget >= 0 ? dailyBudget : 0)}
                </p>
                <p className="text-xs text-gray-500">{daysRemaining} {t('stats.daysLeft')}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Daily Spending Hint */}
        <div className={`rounded-2xl shadow-xl p-6 mb-6 ${dailyBudget > 0 ? 'bg-gradient-to-r from-green-400 to-blue-500' : 'bg-gradient-to-r from-red-400 to-orange-500'}`}>
          <div className="text-white">
            <h2 className="text-2xl font-bold mb-2">{t('hints.title')}</h2>
            {dailyBudget > 0 ? (
              <p className="text-lg">
                {t('hints.canSpend')} <span className="font-bold">{formatCurrency(dailyBudget)}</span> {t('hints.today')} {t('hints.toStayOnBudget')}
              </p>
            ) : remainingBalance > 0 ? (
              <p className="text-lg">
                {t('hints.stretchRemaining')} <span className="font-bold">{formatCurrency(remainingBalance)}</span> {t('hints.carefully')} {t('hints.forNext')} {daysRemaining} {t('hints.nextDays')}
              </p>
            ) : (
              <p className="text-lg">
                {t('hints.exceeded')} <span className="font-bold">{formatCurrency(Math.abs(remainingBalance))}</span>. {t('hints.cutBack')}
              </p>
            )}
          </div>
        </div>

        {/* Add Expense Button */}
        <div className="mb-6">
          <button
            onClick={() => setIsAddingExpense(true)}
            className="w-full bg-indigo-600 text-white py-4 rounded-2xl shadow-xl hover:bg-indigo-700 transition flex items-center justify-center gap-2 font-semibold"
          >
            <Plus className="w-5 h-5" />
            {t('expenses.addNew')}
          </button>
        </div>

        {/* Add Expense Form */}
        {isAddingExpense && (
          <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">{t('expenses.addTitle')}</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">{t('expenses.category')}</label>
                <select
                  value={newExpense.category}
                  onChange={(e) => setNewExpense({ ...newExpense, category: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                >
                  {Object.keys(CATEGORY_ICONS).map((cat) => (
                    <option key={cat} value={cat}>
                      {t(`categories.${cat}`)}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">{t('expenses.amount')}</label>
                <input
                  type="number"
                  step="0.01"
                  value={newExpense.amount}
                  onChange={(e) => setNewExpense({ ...newExpense, amount: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="0.00"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">{t('expenses.date')}</label>
                <input
                  type="date"
                  value={newExpense.date}
                  onChange={(e) => setNewExpense({ ...newExpense, date: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">{t('expenses.description')}</label>
                <input
                  type="text"
                  value={newExpense.description}
                  onChange={(e) => setNewExpense({ ...newExpense, description: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder={t('expenses.descriptionPlaceholder')}
                />
              </div>
            </div>
            <div className="flex gap-3 mt-4">
              <button
                onClick={handleAddExpense}
                className="flex-1 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition font-semibold"
              >
                {t('expenses.add')}
              </button>
              <button
                onClick={() => setIsAddingExpense(false)}
                className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300 transition font-semibold"
              >
                {t('expenses.cancel')}
              </button>
            </div>
          </div>
        )}

        {/* Expenses List */}
        <div className="bg-white rounded-2xl shadow-xl p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">{t('expenses.recent')}</h3>
          {expenses.length === 0 ? (
            <p className="text-center text-gray-500 py-8">{t('expenses.noExpenses')}</p>
          ) : (
            <div className="space-y-3">
              {expenses
                .sort((a, b) => new Date(b.date) - new Date(a.date))
                .map((expense) => {
                  const { Icon, color, bg } = getCategoryIcon(expense.category);
                  return (
                    <div
                      key={expense.id}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:shadow-md transition"
                    >
                      <div className="flex items-center gap-4">
                        <div className={`${bg} p-3 rounded-xl`}>
                          <Icon className={`w-5 h-5 ${color}`} />
                        </div>
                        <div>
                          <p className="font-semibold text-gray-800">
                            {t(`categories.${expense.category}`)}
                          </p>
                          {expense.description && (
                            <p className="text-sm text-gray-600">{expense.description}</p>
                          )}
                          <p className="text-xs text-gray-500">{new Date(expense.date).toLocaleDateString('fr-FR')}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <p className="text-lg font-bold text-gray-800">{formatCurrency(parseFloat(expense.amount))}</p>
                        <button
                          onClick={() => handleDeleteExpense(expense.id)}
                          className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default DailyBudgetTracker;