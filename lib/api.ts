import axios, { type AxiosRequestConfig } from "axios";

export enum methods {
  get = "get",
  post = "post",
  delete = "delete",
  patch = "patch",
  put = "put",
}

const baseUrl = "https://www.themealdb.com/api/json/v1/1/";

export const api = async (
  method: methods,
  url: string,
  data?: any,
  config?: AxiosRequestConfig,
) => {
  try {
    let response: any;
    if (method === methods.get) {
      response = await axios[method](baseUrl + url, config);
    } else {
      response = await axios[method](baseUrl + url, data, config);
    }

    return response.data;
  } catch (error: any) {
    if (error.response) {
      const { status, data, success } = error.response;
      return {
        success,
        status,
        message: data?.message || "Request failed",
        data,
      };
    } else {
      return {
        success: false,
        status: 0,
        message: "Network error or no response received",
      };
    }
  }
};
