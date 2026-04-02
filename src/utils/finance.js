export function formatRupees(n) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);
}

export function shortRupees(n) {
  if (n >= 100000) return "₹" + (n / 100000).toFixed(1) + "L";
  if (n >= 1000) return "₹" + (n / 1000).toFixed(1) + "K";
  return "₹" + n;
}

export function formatDate(str) {
  const d = new Date(str + "T00:00:00");
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

export function getMonthKey(dateStr) {
  return dateStr.slice(0, 7);
}

export function getMonthLabel(key) {
  const [y, m] = key.split("-");
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  return months[parseInt(m) - 1] + " " + y;
}

export function calcSummary(transactions) {
  const income = transactions.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const expenses = transactions.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  return { income, expenses, balance: income - expenses };
}

export function getMonthlyData(transactions) {
  const map = {};
  for (const t of transactions) {
    const key = getMonthKey(t.date);
    if (!map[key]) map[key] = { key, label: getMonthLabel(key), income: 0, expenses: 0 };
    if (t.type === "income") map[key].income += t.amount;
    else map[key].expenses += t.amount;
  }
  return Object.values(map).sort((a, b) => a.key.localeCompare(b.key));
}

export function getCategoryTotals(transactions) {
  const map = {};
  for (const t of transactions.filter(t => t.type === "expense")) {
    map[t.category] = (map[t.category] || 0) + t.amount;
  }
  return Object.entries(map)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
}

export function getUniqueMonths(transactions) {
  const keys = [...new Set(transactions.map(t => getMonthKey(t.date)))].sort();
  return keys;
}

export function newId() {
  return "tx_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6);
}
