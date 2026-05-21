import axios from "axios";

// Talks to Spring Boot gateway on port 8080
// Spring Boot forwards everything to Python FastAPI on port 8000
const API = axios.create({
  baseURL: "http://localhost:8080",
  timeout: 60000,
});

export const sendChat = (message, customerName) =>
  API.post("/chat", { message, customer_name: customerName });

export const getMedicines = () => API.get("/medicines/");

export const getOrders = () => API.get("/orders/");

export const getRefillAlerts = () => API.get("/customers/refill-alerts");