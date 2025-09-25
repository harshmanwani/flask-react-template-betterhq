export interface Comment {
  id: string;
  task_id: string;
  account_id: string;
  content: string;
}

export interface CreateCommentRequest {
  content: string;
}

export interface UpdateCommentRequest {
  content: string;
}

export interface CommentPaginationResult {
  items: Comment[];
  pagination_params: {
    offset: number;
    page: number;
    size: number;
  };
  total_count: number;
  total_pages: number;
}
