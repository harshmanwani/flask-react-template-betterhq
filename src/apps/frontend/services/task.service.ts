import { AxiosResponse } from 'axios';

import APIService from 'frontend/services/api.service';
import {
  CreateTaskRequest,
  Task,
  TaskPaginationResult,
  UpdateTaskRequest,
} from 'frontend/types/task';
import { getAccessTokenFromStorage } from 'frontend/utils/storage-util';

export default class TaskService extends APIService {
  private getAuthHeaders() {
    const accessToken = getAccessTokenFromStorage();
    if (!accessToken) {
      throw new Error('No access token found. Please login first.');
    }
    return {
      Authorization: `Bearer ${accessToken.token}`,
    };
  }

  async getTasks(
    accountId: string,
    page = 1,
    size = 10,
  ): Promise<TaskPaginationResult> {
    const response: AxiosResponse<TaskPaginationResult> =
      await this.apiClient.get(
        `/accounts/${accountId}/tasks?page=${page}&size=${size}`,
        { headers: this.getAuthHeaders() },
      );
    return response.data;
  }

  async getTask(accountId: string, taskId: string): Promise<Task> {
    const response: AxiosResponse<Task> = await this.apiClient.get(
      `/accounts/${accountId}/tasks/${taskId}`,
      { headers: this.getAuthHeaders() },
    );
    return response.data;
  }

  async createTask(
    accountId: string,
    taskData: CreateTaskRequest,
  ): Promise<Task> {
    const response: AxiosResponse<Task> = await this.apiClient.post(
      `/accounts/${accountId}/tasks`,
      taskData,
      { headers: this.getAuthHeaders() },
    );
    return response.data;
  }

  async updateTask(
    accountId: string,
    taskId: string,
    taskData: UpdateTaskRequest,
  ): Promise<Task> {
    const response: AxiosResponse<Task> = await this.apiClient.patch(
      `/accounts/${accountId}/tasks/${taskId}`,
      taskData,
      { headers: this.getAuthHeaders() },
    );
    return response.data;
  }

  async deleteTask(accountId: string, taskId: string): Promise<void> {
    await this.apiClient.delete(`/accounts/${accountId}/tasks/${taskId}`, {
      headers: this.getAuthHeaders(),
    });
  }
}
