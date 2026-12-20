import api from "./axios";

export const getTransactions = (page = 0, size = 200) =>
  api.get(`/transactions?page=${page}&size=${size}`);

export const createTransaction = (data) =>
  api.post("/transactions", data);

export const updateTransaction = (id, data) =>
  api.put(`/transactions/${id}`, data);

export const deleteTransaction = (id) =>
  api.delete(`/transactions/${id}`);

export const deleteTransactionsByRange = ({ fromDate, toDate, password }) =>
  api.post("/transactions/delete-by-range", { fromDate, toDate, password });

export const deleteAllTransactions = (password) =>
  api.post("/transactions/delete-all", { password });
