export interface IPaginatedListByOffset<T> {
  items: T[];
  pagination: {
    page: number;
    totalPage: number;
  };
}

export interface IPaginatedListByKeyset<T> {
  items: T[];
  pagination: {
    nextCursor?: string;
  };
}
