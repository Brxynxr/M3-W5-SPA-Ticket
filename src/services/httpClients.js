import axios from "https://cdn.skypack.dev/axios";
import { API_CONFIG } from "../config/api.js";

// Centralized HTTP client
// All app requests pass through here — single place to change baseURL, headers, etc.

const authClient = axios.create({
  baseURL: API_CONFIG.AUTH_URL,
});

const dataClient = axios.create({
  baseURL: API_CONFIG.DATA_URL,
});

// Centralized error handling
const handleError = (error) => {
  const msg =
    error.response?.data?.message ||
    error.message ||
    "Connection error with server";
  throw new Error(msg);
};

export const httpClient = {
  // --- Servidor de autenticación (puerto 3001) ---
  async authGet(endpoint) {
    try {
      const res = await authClient.get(endpoint);
      return res.data;
    } catch (e) {
      handleError(e);
    }
  },

  async authPost(endpoint, body) {
    try {
      const res = await authClient.post(endpoint, body);
      return res.data;
    } catch (e) {
      handleError(e);
    }
  },

  // --- Servidor de datos (puerto 3002) ---
  async dataGet(endpoint) {
    try {
      const res = await dataClient.get(endpoint);
      return res.data;
    } catch (e) {
      handleError(e);
    }
  },

  async dataPost(endpoint, body) {
    try {
      const res = await dataClient.post(endpoint, body);
      return res.data;
    } catch (e) {
      handleError(e);
    }
  },

  async dataPatch(endpoint, body) {
    try {
      const res = await dataClient.patch(endpoint, body);
      return res.data;
    } catch (e) {
      handleError(e);
    }
  },

  async dataDelete(endpoint) {
    try {
      await dataClient.delete(endpoint);
      return { success: true };
    } catch (e) {
      handleError(e);
    }
  },
};
