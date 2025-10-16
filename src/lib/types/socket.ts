export type ISocketResponse<T> = {
  status: number;
  message: string;
  data: T;
};
