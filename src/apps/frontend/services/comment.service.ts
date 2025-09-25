import { AxiosResponse } from 'axios';

import APIService from 'frontend/services/api.service';
import {
  Comment,
  CommentPaginationResult,
  CreateCommentRequest,
  UpdateCommentRequest,
} from 'frontend/types/comment';
import { getAccessTokenFromStorage } from 'frontend/utils/storage-util';

export default class CommentService extends APIService {
  private getAuthHeaders() {
    const accessToken = getAccessTokenFromStorage();
    if (!accessToken) {
      throw new Error('No access token found. Please login first.');
    }
    return {
      Authorization: `Bearer ${accessToken.token}`,
    };
  }

  async getComments(
    accountId: string,
    taskId: string,
    page = 1,
    size = 10,
  ): Promise<CommentPaginationResult> {
    const response: AxiosResponse<CommentPaginationResult> =
      await this.apiClient.get(
        `/accounts/${accountId}/tasks/${taskId}/comments?page=${page}&size=${size}`,
        { headers: this.getAuthHeaders() },
      );
    return response.data;
  }

  async getComment(
    accountId: string,
    taskId: string,
    commentId: string,
  ): Promise<Comment> {
    const response: AxiosResponse<Comment> = await this.apiClient.get(
      `/accounts/${accountId}/tasks/${taskId}/comments/${commentId}`,
      { headers: this.getAuthHeaders() },
    );
    return response.data;
  }

  async createComment(
    accountId: string,
    taskId: string,
    commentData: CreateCommentRequest,
  ): Promise<Comment> {
    const response: AxiosResponse<Comment> = await this.apiClient.post(
      `/accounts/${accountId}/tasks/${taskId}/comments`,
      commentData,
      { headers: this.getAuthHeaders() },
    );
    return response.data;
  }

  async updateComment(
    accountId: string,
    taskId: string,
    commentId: string,
    commentData: UpdateCommentRequest,
  ): Promise<Comment> {
    const response: AxiosResponse<Comment> = await this.apiClient.patch(
      `/accounts/${accountId}/tasks/${taskId}/comments/${commentId}`,
      commentData,
      { headers: this.getAuthHeaders() },
    );
    return response.data;
  }

  async deleteComment(
    accountId: string,
    taskId: string,
    commentId: string,
  ): Promise<void> {
    await this.apiClient.delete(
      `/accounts/${accountId}/tasks/${taskId}/comments/${commentId}`,
      {
        headers: this.getAuthHeaders(),
      },
    );
  }
}
