import api from "./axios";

export const createExpense = (data) => {
    return api.post("/expenses", data);
};

export const getExpenses = (groupId) => {
    return api.get(`/expenses/group/${groupId}`);
};

export const getBalances = (groupId) => {
    return api.get(`/expenses/balances/${groupId}`);
};

export const getGroupExpenses = (groupId) => {
    return api.get( `/expenses/group/${groupId}`);
};

export const deleteExpense=(expenseId)=>{
    return api.delete(`/expenses/${expenseId}`);
};

