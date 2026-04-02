import { createContext, useContext, useReducer, useEffect } from "react";
import { INITIAL_TRANSACTIONS } from "../data/transactions";

const AppContext = createContext();

function getInitialState() {
  try {
    const saved = localStorage.getItem("fin_transactions");
    const dark = localStorage.getItem("fin_dark") === "true";
    return {
      transactions: saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS,
      darkMode: dark,
      role: "admin",
      page: "dashboard",
      search: "",
      filterType: "all",
      filterCategory: "all",
      filterMonth: "all",
      sortBy: "date",
      sortDir: "desc",
      showModal: false,
      editTx: null,
    };
  } catch {
    return {
      transactions: INITIAL_TRANSACTIONS,
      darkMode: false,
      role: "admin",
      page: "dashboard",
      search: "",
      filterType: "all",
      filterCategory: "all",
      filterMonth: "all",
      sortBy: "date",
      sortDir: "desc",
      showModal: false,
      editTx: null,
    };
  }
}

function reducer(state, action) {
  switch (action.type) {
    case "SET_PAGE": return { ...state, page: action.val };
    case "SET_ROLE": return { ...state, role: action.val };
    case "TOGGLE_DARK": return { ...state, darkMode: !state.darkMode };
    case "SET_SEARCH": return { ...state, search: action.val };
    case "SET_FILTER_TYPE": return { ...state, filterType: action.val };
    case "SET_FILTER_CAT": return { ...state, filterCategory: action.val };
    case "SET_FILTER_MONTH": return { ...state, filterMonth: action.val };
    case "CLEAR_FILTERS": return { ...state, search: "", filterType: "all", filterCategory: "all", filterMonth: "all" };
    case "SET_SORT":
      return {
        ...state,
        sortBy: action.val,
        sortDir: state.sortBy === action.val && state.sortDir === "desc" ? "asc" : "desc",
      };
    case "OPEN_MODAL": return { ...state, showModal: true, editTx: action.val || null };
    case "CLOSE_MODAL": return { ...state, showModal: false, editTx: null };
    case "ADD_TX":
      return { ...state, transactions: [action.val, ...state.transactions], showModal: false };
    case "UPDATE_TX":
      return {
        ...state,
        transactions: state.transactions.map(t => t.id === action.val.id ? action.val : t),
        showModal: false,
        editTx: null,
      };
    case "DELETE_TX":
      return { ...state, transactions: state.transactions.filter(t => t.id !== action.val) };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, null, getInitialState);

  useEffect(() => {
    localStorage.setItem("fin_transactions", JSON.stringify(state.transactions));
  }, [state.transactions]);

  useEffect(() => {
    localStorage.setItem("fin_dark", state.darkMode);
    if (state.darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [state.darkMode]);

  function getFiltered() {
    let list = [...state.transactions];

    if (state.search) {
      const q = state.search.toLowerCase();
      list = list.filter(t =>
        t.description.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
      );
    }
    if (state.filterType !== "all") list = list.filter(t => t.type === state.filterType);
    if (state.filterCategory !== "all") list = list.filter(t => t.category === state.filterCategory);
    if (state.filterMonth !== "all") list = list.filter(t => t.date.startsWith(state.filterMonth));

    list.sort((a, b) => {
      let av = a[state.sortBy];
      let bv = b[state.sortBy];
      if (state.sortBy === "amount") { av = +av; bv = +bv; }
      if (av < bv) return state.sortDir === "asc" ? -1 : 1;
      if (av > bv) return state.sortDir === "asc" ? 1 : -1;
      return 0;
    });

    return list;
  }

  return (
    <AppContext.Provider value={{ state, dispatch, getFiltered }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
