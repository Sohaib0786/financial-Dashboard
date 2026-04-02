export const CATEGORIES = [
  "Housing", "Food", "Transport", "Healthcare",
  "Entertainment", "Shopping", "Utilities", "Education",
  "Travel", "Salary", "Freelance", "Investment", "Other"
];

export const CATEGORY_COLORS = {
  "Housing": "#3b82f6",
  "Food": "#f97316",
  "Transport": "#8b5cf6",
  "Healthcare": "#10b981",
  "Entertainment": "#ec4899",
  "Shopping": "#f59e0b",
  "Utilities": "#06b6d4",
  "Education": "#84cc16",
  "Travel": "#ef4444",
  "Salary": "#22c55e",
  "Freelance": "#14b8a6",
  "Investment": "#6366f1",
  "Other": "#6b7280",
};

let counter = 1;
const id = () => `txn_${counter++}`;
const d = (y, m, day) => new Date(y, m - 1, day).toISOString().split('T')[0];

export const INITIAL_TRANSACTIONS = [
  // January
  { id: id(), date: d(2025,1,1),  description: "Monthly Salary",     category: "Salary",        type: "income",  amount: 75000 },
  { id: id(), date: d(2025,1,3),  description: "House Rent",          category: "Housing",       type: "expense", amount: 18000 },
  { id: id(), date: d(2025,1,5),  description: "Grocery Shopping",    category: "Food",          type: "expense", amount: 3500 },
  { id: id(), date: d(2025,1,8),  description: "Cab Rides",           category: "Transport",     type: "expense", amount: 800 },
  { id: id(), date: d(2025,1,10), description: "Netflix",             category: "Entertainment", type: "expense", amount: 649 },
  { id: id(), date: d(2025,1,12), description: "Freelance Work",      category: "Freelance",     type: "income",  amount: 12000 },
  { id: id(), date: d(2025,1,15), description: "Restaurant",          category: "Food",          type: "expense", amount: 1200 },
  { id: id(), date: d(2025,1,18), description: "Electricity Bill",    category: "Utilities",     type: "expense", amount: 1500 },
  { id: id(), date: d(2025,1,20), description: "Online Shopping",     category: "Shopping",      type: "expense", amount: 3200 },
  { id: id(), date: d(2025,1,25), description: "Mutual Fund SIP",     category: "Investment",    type: "expense", amount: 5000 },
  // February
  { id: id(), date: d(2025,2,1),  description: "Monthly Salary",     category: "Salary",        type: "income",  amount: 75000 },
  { id: id(), date: d(2025,2,2),  description: "House Rent",         category: "Housing",       type: "expense", amount: 18000 },
  { id: id(), date: d(2025,2,5),  description: "Food Delivery",      category: "Food",          type: "expense", amount: 900 },
  { id: id(), date: d(2025,2,8),  description: "Metro Pass",         category: "Transport",     type: "expense", amount: 800 },
  { id: id(), date: d(2025,2,12), description: "Freelance Work",     category: "Freelance",     type: "income",  amount: 18000 },
  { id: id(), date: d(2025,2,14), description: "Valentine Dinner",   category: "Food",          type: "expense", amount: 2800 },
  { id: id(), date: d(2025,2,18), description: "Internet Bill",      category: "Utilities",     type: "expense", amount: 1200 },
  { id: id(), date: d(2025,2,20), description: "Clothes",            category: "Shopping",      type: "expense", amount: 4500 },
  { id: id(), date: d(2025,2,22), description: "Doctor Visit",       category: "Healthcare",    type: "expense", amount: 800 },
  { id: id(), date: d(2025,2,25), description: "Mutual Fund SIP",    category: "Investment",    type: "expense", amount: 5000 },
  // March
  { id: id(), date: d(2025,3,1),  description: "Monthly Salary",     category: "Salary",        type: "income",  amount: 75000 },
  { id: id(), date: d(2025,3,3),  description: "House Rent",         category: "Housing",       type: "expense", amount: 18000 },
  { id: id(), date: d(2025,3,6),  description: "Grocery Shopping",   category: "Food",          type: "expense", amount: 2800 },
  { id: id(), date: d(2025,3,10), description: "Freelance Work",     category: "Freelance",     type: "income",  amount: 15000 },
  { id: id(), date: d(2025,3,12), description: "Movie Tickets",      category: "Entertainment", type: "expense", amount: 700 },
  { id: id(), date: d(2025,3,16), description: "Electricity Bill",   category: "Utilities",     type: "expense", amount: 1800 },
  { id: id(), date: d(2025,3,18), description: "Amazon Order",       category: "Shopping",      type: "expense", amount: 6500 },
  { id: id(), date: d(2025,3,22), description: "Dividend",           category: "Investment",    type: "income",  amount: 2000 },
  { id: id(), date: d(2025,3,25), description: "Mutual Fund SIP",    category: "Investment",    type: "expense", amount: 5000 },
  { id: id(), date: d(2025,3,28), description: "Goa Trip",           category: "Travel",        type: "expense", amount: 12000 },
  // April
  { id: id(), date: d(2025,4,1),  description: "Monthly Salary",     category: "Salary",        type: "income",  amount: 80000 },
  { id: id(), date: d(2025,4,2),  description: "House Rent",         category: "Housing",       type: "expense", amount: 18000 },
  { id: id(), date: d(2025,4,5),  description: "Food Delivery",      category: "Food",          type: "expense", amount: 1500 },
  { id: id(), date: d(2025,4,8),  description: "Petrol",             category: "Transport",     type: "expense", amount: 2500 },
  { id: id(), date: d(2025,4,10), description: "Freelance Work",     category: "Freelance",     type: "income",  amount: 20000 },
  { id: id(), date: d(2025,4,14), description: "Grocery Shopping",   category: "Food",          type: "expense", amount: 3000 },
  { id: id(), date: d(2025,4,18), description: "Utilities",          category: "Utilities",     type: "expense", amount: 1400 },
  { id: id(), date: d(2025,4,20), description: "Shopping",           category: "Shopping",      type: "expense", amount: 5500 },
  { id: id(), date: d(2025,4,25), description: "Mutual Fund SIP",    category: "Investment",    type: "expense", amount: 5000 },
  // May
  { id: id(), date: d(2025,5,1),  description: "Monthly Salary",     category: "Salary",        type: "income",  amount: 80000 },
  { id: id(), date: d(2025,5,2),  description: "House Rent",         category: "Housing",       type: "expense", amount: 18000 },
  { id: id(), date: d(2025,5,5),  description: "Food & Dining",      category: "Food",          type: "expense", amount: 2200 },
  { id: id(), date: d(2025,5,8),  description: "Freelance Work",     category: "Freelance",     type: "income",  amount: 25000 },
  { id: id(), date: d(2025,5,12), description: "OTT Subscriptions",  category: "Entertainment", type: "expense", amount: 1200 },
  { id: id(), date: d(2025,5,15), description: "Electricity Bill",   category: "Utilities",     type: "expense", amount: 2000 },
  { id: id(), date: d(2025,5,18), description: "Summer Shopping",    category: "Shopping",      type: "expense", amount: 8000 },
  { id: id(), date: d(2025,5,22), description: "Dividend",           category: "Investment",    type: "income",  amount: 3000 },
  { id: id(), date: d(2025,5,25), description: "Mutual Fund SIP",    category: "Investment",    type: "expense", amount: 5000 },
  { id: id(), date: d(2025,5,28), description: "Shimla Trip",        category: "Travel",        type: "expense", amount: 15000 },
  // June
  { id: id(), date: d(2025,6,1),  description: "Monthly Salary",     category: "Salary",        type: "income",  amount: 80000 },
  { id: id(), date: d(2025,6,2),  description: "House Rent",         category: "Housing",       type: "expense", amount: 18000 },
  { id: id(), date: d(2025,6,5),  description: "Grocery Shopping",   category: "Food",          type: "expense", amount: 3100 },
  { id: id(), date: d(2025,6,8),  description: "Freelance Work",     category: "Freelance",     type: "income",  amount: 18000 },
  { id: id(), date: d(2025,6,12), description: "Petrol",             category: "Transport",     type: "expense", amount: 2800 },
  { id: id(), date: d(2025,6,16), description: "Internet Bill",      category: "Utilities",     type: "expense", amount: 1200 },
  { id: id(), date: d(2025,6,20), description: "Online Shopping",    category: "Shopping",      type: "expense", amount: 4200 },
  { id: id(), date: d(2025,6,22), description: "Health Insurance",   category: "Healthcare",    type: "expense", amount: 6000 },
  { id: id(), date: d(2025,6,25), description: "Mutual Fund SIP",    category: "Investment",    type: "expense", amount: 5000 },
];
