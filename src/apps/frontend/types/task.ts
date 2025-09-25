export interface Task {
  id: string;
  account_id: string;
  title: string;
  description: string;
}

export interface CreateTaskRequest {
  title: string;
  description: string;
}

export interface UpdateTaskRequest {
  title: string;
  description: string;
}

export interface TaskPaginationResult {
  items: Task[];
  pagination_params: {
    offset: number;
    page: number;
    size: number;
  };
  total_count: number;
  total_pages: number;
}
