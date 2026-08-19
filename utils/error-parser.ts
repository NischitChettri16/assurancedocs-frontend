import axios from "axios";

export const getErrorMessage = (
  error: any
): string => {

  const data =
    error?.response?.data;

  if (!data) {
    return "Something went wrong";
  }

  if (typeof data === "string") {
    return data;
  }

  if (data.message) {
    return data.message;
  }

  const firstKey =
    Object.keys(data)[0];

  if (
    firstKey &&
    Array.isArray(data[firstKey])
  ) {
    return data[firstKey][0];
  }

  return "Something went wrong";
};