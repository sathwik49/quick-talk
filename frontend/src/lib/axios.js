import axios from "axios";
import { baseURL } from "./baseURL";

export const axiosInstance = axios.create({
  baseURL: baseURL,
  withCredentials: true,
});
