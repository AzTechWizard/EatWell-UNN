import React, { useState, useEffect } from 'react';
import { Wallet, PiggyBank, TrendingUp, TrendingDown, Plus, Trash2, AlertCircle, CheckCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Progress } from '../components/ui/progress';
import { Badge } from '../components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { restaurants } from '../data/mockData';

const STORAGE_KEY = 'eatwell_budget_data';

const defaultBudgetData = {
  monthlyBudget: 12000,
  expenses: [],
  currentMonth: new Date().getMonth(),
  currentYear: new Date().getFullYear(),
};

export default function BudgetPlanner() {
  const [budgetData, setBudgetData] = useState(() => {
    // Initialize from localStorage on first render
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const now = new Date();
        // Reset if different month
        if (parsed.currentMonth !== now.getMonth() || parsed.currentYear !== now.getFullYear()) {
          return {
            ...defaultBudgetData,
            monthlyBudget: parsed.monthlyBudget,
            currentMonth: now.getMonth(),
            currentYear: now.getFullYear(),
          };
        }
        return parsed;
      } catch (e) {
        return defaultBudgetData;
      }
    }
    return defaultBudgetData;
  });
  const [newBudget, setNewBudget] = useState('');
  const [newExpense, setNewExpense] = useState({ amount: '', description: '', date: new Date().toISOString().split('T')[0] });
  const [isAddingExpense, setIsAddingExpense] = useState(false);

  // Save to localStorage whenever budgetData changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(budgetData));
  }, [budgetData]);

  const totalSpent = budgetData.expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const remaining = budgetData.monthlyBudget - totalSpent;
  const dailyBudget = Math.round(budgetData.monthlyBudget / 30);
  const daysLeft = 30 - new Date().getDate();
  const suggestedDaily = daysLeft > 0 ? Math.round(remaining / daysLeft) : 0;
  const progressPercent = Math.min((totalSpent / budgetData.monthlyBudget) * 100, 100);
  const isOverBudget = remaining < 0;

  // Group expenses by week
  const getWeekNumber = (date) => {
    const d = new Date(date);
    return Math.ceil(d.getDate() / 7);
  };

  const weeklyExpenses = budgetData.expenses.reduce((acc, exp) => {
    const week = getWeekNumber(exp.date);
    acc[week] = (acc[week] || 0) + exp.amount;
    return acc;
  }, {});

  const updateBudget = () => {
    const amount = parseInt(newBudget);
    if (amount && amount > 0) {
      setBudgetData(prev => ({ ...prev, monthlyBudget: amount }));
      setNewBudget('');
    }
  };

  const addExpense = () => {
    const amount = parseInt(newExpense.amount);
    if (amount && amount > 0 && newExpense.description) {
      setBudgetData(prev => ({
        ...prev,
        expenses: [...prev.expenses, {
          id: Date.now(),
          amount,
          description: newExpense.description,
          date: newExpense.date,
        }],
      }));
      setNewExpense({ amount: '', description: '', date: new Date().toISOString().split('T')[0] });
      setIsAddingExpense(false);
    }
  };

  const deleteExpense = (id) => {
    setBudgetData(prev => ({
      ...prev,
      expenses: prev.expenses.filter(exp => exp.id !== id),
    }));
  };

  // Get affordable suggestions based on remaining budget
  const affordableSuggestions = restaurants
    .filter(r => r.type !== 'grocery' && r.avgPrice <= suggestedDaily)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-paper" data-testid="budget-page">
      {/* Header */}
      <div className="bg-gradient-to-br from-teal-500/10 via-white to-primary/5 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-teal-500 rounded-xl flex items-center justify-center">
              <Wallet className="w-6 h-6 text-white" />
            </div>
            <Badge className="bg-teal-500/10 text-teal-600 border-0">
              Track Spending
            </Badge>
          </div>
          <h1 className="font-poppins text-3xl md:text-4xl font-bold text-secondary mb-3">
            Budget Planner
          </h1>
          <p className="text-textMuted max-w-2xl">
            Track your monthly food budget and get personalized meal suggestions.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Budget Card */}
          <div className="lg:col-span-2 space-y-6">
            {/* Budget Overview */}
            <Card className="border-gray-100" data-testid="budget-overview">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="font-poppins">Monthly Budget</CardTitle>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm" className="rounded-full">
                        Edit Budget
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Set Monthly Budget</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4 pt-4">
                        <div>
                          <Label>Monthly Budget (₽)</Label>
                          <Input
                            type="number"
                            placeholder="12000"
                            value={newBudget}
                            onChange={(e) => setNewBudget(e.target.value)}
                            className="mt-2"
                          />
                        </div>
                        <Button onClick={updateBudget} className="w-full bg-primary hover:bg-primary/90">
                          Save Budget
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent>
                <div className="mb-6">
                  <div className="flex items-end justify-between mb-2">
                    <div>
                      <p className="text-sm text-textMuted">Spent this month</p>
                      <p className="font-poppins text-3xl font-bold text-secondary">{totalSpent.toLocaleString()}₽</p>
                    </div>
                    <p className="text-sm text-textMuted">of {budgetData.monthlyBudget.toLocaleString()}₽</p>
                  </div>
                  <Progress 
                    value={progressPercent} 
                    className={`h-3 ${isOverBudget ? 'bg-red-100' : 'bg-gray-100'}`}
                  />
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4">
                  <div className={`p-4 rounded-xl ${isOverBudget ? 'bg-red-50' : 'bg-primary/10'}`}>
                    <div className="flex items-center gap-2 mb-1">
                      {isOverBudget ? (
                        <TrendingDown className="w-4 h-4 text-red-500" />
                      ) : (
                        <TrendingUp className="w-4 h-4 text-primary" />
                      )}
                      <span className="text-xs text-textMuted">Remaining</span>
                    </div>
                    <p className={`font-poppins text-xl font-bold ${isOverBudget ? 'text-red-500' : 'text-primary'}`}>
                      {remaining.toLocaleString()}₽
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-blue-50">
                    <div className="flex items-center gap-2 mb-1">
                      <Wallet className="w-4 h-4 text-blue-500" />
                      <span className="text-xs text-textMuted">Daily Budget</span>
                    </div>
                    <p className="font-poppins text-xl font-bold text-blue-600">{dailyBudget}₽</p>
                  </div>
                  <div className="p-4 rounded-xl bg-purple-50">
                    <div className="flex items-center gap-2 mb-1">
                      <PiggyBank className="w-4 h-4 text-purple-500" />
                      <span className="text-xs text-textMuted">Suggested/Day</span>
                    </div>
                    <p className="font-poppins text-xl font-bold text-purple-600">{suggestedDaily}₽</p>
                  </div>
                </div>

                {/* Warning */}
                {isOverBudget && (
                  <div className="mt-4 flex items-center gap-2 p-3 bg-red-50 rounded-lg text-red-700">
                    <AlertCircle className="w-5 h-5" />
                    <span className="text-sm">You've exceeded your monthly budget!</span>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Weekly Breakdown */}
            <Card className="border-gray-100">
              <CardHeader>
                <CardTitle className="font-poppins">Weekly Breakdown</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[1, 2, 3, 4].map(week => {
                    const weekSpent = weeklyExpenses[week] || 0;
                    const weekBudget = Math.round(budgetData.monthlyBudget / 4);
                    const weekPercent = Math.min((weekSpent / weekBudget) * 100, 100);
                    const weekOver = weekSpent > weekBudget;
                    
                    return (
                      <div key={week} className="flex items-center gap-4">
                        <span className="text-sm text-textMuted w-16">Week {week}</span>
                        <div className="flex-1">
                          <Progress value={weekPercent} className="h-2" />
                        </div>
                        <span className={`text-sm font-medium w-24 text-right ${weekOver ? 'text-red-500' : 'text-secondary'}`}>
                          {weekSpent.toLocaleString()}₽
                        </span>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Expenses List */}
            <Card className="border-gray-100">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="font-poppins">Recent Expenses</CardTitle>
                  <Dialog open={isAddingExpense} onOpenChange={setIsAddingExpense}>
                    <DialogTrigger asChild>
                      <Button size="sm" className="rounded-full bg-primary hover:bg-primary/90" data-testid="add-expense-btn">
                        <Plus className="w-4 h-4 mr-1" />
                        Add Expense
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Add Food Expense</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4 pt-4">
                        <div>
                          <Label>Amount (₽)</Label>
                          <Input
                            type="number"
                            placeholder="200"
                            value={newExpense.amount}
                            onChange={(e) => setNewExpense(prev => ({ ...prev, amount: e.target.value }))}
                            className="mt-2"
                            data-testid="expense-amount-input"
                          />
                        </div>
                        <div>
                          <Label>Description</Label>
                          <Input
                            type="text"
                            placeholder="Lunch at cafeteria"
                            value={newExpense.description}
                            onChange={(e) => setNewExpense(prev => ({ ...prev, description: e.target.value }))}
                            className="mt-2"
                            data-testid="expense-description-input"
                          />
                        </div>
                        <div>
                          <Label>Date</Label>
                          <Input
                            type="date"
                            value={newExpense.date}
                            onChange={(e) => setNewExpense(prev => ({ ...prev, date: e.target.value }))}
                            className="mt-2"
                          />
                        </div>
                        <Button onClick={addExpense} className="w-full bg-primary hover:bg-primary/90" data-testid="save-expense-btn">
                          Add Expense
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent>
                {budgetData.expenses.length > 0 ? (
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {budgetData.expenses.slice().reverse().map(expense => (
                      <div 
                        key={expense.id}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg group"
                        data-testid={`expense-item-${expense.id}`}
                      >
                        <div>
                          <p className="font-medium text-secondary">{expense.description}</p>
                          <p className="text-xs text-textMuted">{expense.date}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-semibold text-primary">{expense.amount}₽</span>
                          <Button 
                            variant="ghost" 
                            size="icon"
                            className="opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8 text-red-500 hover:text-red-600 hover:bg-red-50"
                            onClick={() => deleteExpense(expense.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-textMuted">
                    <PiggyBank className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p>No expenses recorded yet</p>
                    <p className="text-sm">Start tracking your food spending!</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Suggestions */}
            <Card className="border-gray-100 bg-primary/5">
              <CardHeader>
                <CardTitle className="font-poppins text-lg">
                  <CheckCircle className="w-5 h-5 inline mr-2 text-primary" />
                  Within Your Budget
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-textMuted mb-4">
                  Based on your daily budget of {suggestedDaily}₽
                </p>
                <div className="space-y-3">
                  {affordableSuggestions.map(place => (
                    <div key={place.id} className="flex items-center gap-3 p-2 bg-white rounded-lg">
                      <img src={place.image} alt={place.name} className="w-10 h-10 rounded-lg object-cover" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-secondary truncate">{place.name}</p>
                        <p className="text-xs text-primary">{place.avgPrice}₽ avg</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Tips */}
            <Card className="border-gray-100">
              <CardHeader>
                <CardTitle className="font-poppins text-lg">Budget Tips</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-sm text-textMuted">
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    Eat at campus cafeterias for cheapest meals
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    Cook at home 3-4 times a week
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    Look for student discounts
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    Buy groceries in bulk
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
