export type IApiResponse<T> = {
  code: string;
  status: number;
  message: string;
  data: T;
};

export type IApiErrorResponse = {
  code: string;
  status: number;
  message: string | string[];
  data: null;
};
