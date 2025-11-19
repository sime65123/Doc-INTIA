/**
 * Centralized API client for the INTIA platform.
 * The goal is to keep App.jsx lean and make HTTP concerns reusable.
 */
import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

export const http = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

export const fetchBranches = () => http.get("/branches/").then((res) => res.data);
export const fetchClients = () => http.get("/clients/").then((res) => res.data);
export const fetchPolicies = () => http.get("/policies/").then((res) => res.data);
export const fetchDashboard = () => http.get("/policies/dashboard/").then((res) => res.data);

export const createClient = (payload) => http.post("/clients/", payload).then((res) => res.data);
export const updateClient = (id, payload) => http.put(`/clients/${id}/`, payload).then((res) => res.data);
export const deleteClient = (id) => http.delete(`/clients/${id}/`);

export const createPolicy = (payload) => http.post("/policies/", payload).then((res) => res.data);
export const updatePolicy = (id, payload) => http.put(`/policies/${id}/`, payload).then((res) => res.data);
export const deletePolicy = (id) => http.delete(`/policies/${id}/`);

