import api from "./axios";

export const createGroup = (data) => {
    return api.post("/groups", data);
};

export const joinGroup = (data) => {
    return api.post("/groups/join", data);
};

export const getGroups = () => {
    return api.get("/groups");
};

export const getGroupDetails = (groupId) => {
    return api.get(`/groups/${groupId}`);
};

export const getGroupMembers = (groupId) => {
    return api.get(`/groups/${groupId}/members`);
};

