import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

import {
  Button,
  FormControl,
  H2,
  Input,
  VerticalStackLayout,
} from 'frontend/components';
import { useAccountContext } from 'frontend/contexts';
import CommentService from 'frontend/services/comment.service';
import TaskService from 'frontend/services/task.service';
import { ButtonKind, ButtonType } from 'frontend/types/button';
import { Comment } from 'frontend/types/comment';
import { Task as TaskType } from 'frontend/types/task';

const TasksPage: React.FC = () => {
  const { accountDetails } = useAccountContext();
  const [tasks, setTasks] = useState<TaskType[]>([]);
  const [selectedTask, setSelectedTask] = useState<TaskType | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [showCommentForm, setShowCommentForm] = useState(false);
  const [editingTask, setEditingTask] = useState<TaskType | null>(null);
  const [editingComment, setEditingComment] = useState<Comment | null>(null);

  const [taskForm, setTaskForm] = useState({
    title: '',
    description: '',
  });

  const [commentForm, setCommentForm] = useState({
    content: '',
  });

  const taskService = new TaskService();
  const commentService = new CommentService();

  useEffect(() => {
    if (accountDetails?.id) {
      loadTasks();
    }
  }, [accountDetails?.id]);

  useEffect(() => {
    if (selectedTask?.id && accountDetails?.id) {
      loadComments();
    }
  }, [selectedTask?.id, accountDetails?.id]);

  const loadTasks = async () => {
    if (!accountDetails?.id) return;

    try {
      setIsLoading(true);
      const result = await taskService.getTasks(accountDetails.id);
      setTasks(result.items);
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to load tasks');
    } finally {
      setIsLoading(false);
    }
  };

  const loadComments = async () => {
    if (!selectedTask?.id || !accountDetails?.id) return;

    try {
      const result = await commentService.getComments(
        accountDetails.id,
        selectedTask.id,
      );
      setComments(result.items);
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to load comments');
    }
  };

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!accountDetails?.id) return;

    try {
      await taskService.createTask(accountDetails.id, taskForm);
      toast.success('Task created successfully');
      setTaskForm({ title: '', description: '' });
      setShowTaskForm(false);
      loadTasks();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to create task');
    }
  };

  const handleUpdateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!accountDetails?.id || !editingTask?.id) return;

    try {
      await taskService.updateTask(accountDetails.id, editingTask.id, taskForm);
      toast.success('Task updated successfully');
      setTaskForm({ title: '', description: '' });
      setEditingTask(null);
      setShowTaskForm(false);
      loadTasks();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to update task');
    }
  };

  const handleDeleteTask = async (taskId: string) => {
    if (!accountDetails?.id) return;

    try {
      await taskService.deleteTask(accountDetails.id, taskId);
      toast.success('Task deleted successfully');
      loadTasks();
      if (selectedTask?.id === taskId) {
        setSelectedTask(null);
        setComments([]);
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to delete task');
    }
  };

  const handleCreateComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!accountDetails?.id || !selectedTask?.id) return;

    try {
      await commentService.createComment(
        accountDetails.id,
        selectedTask.id,
        commentForm,
      );
      toast.success('Comment added successfully');
      setCommentForm({ content: '' });
      setShowCommentForm(false);
      loadComments();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to create comment');
    }
  };

  const handleUpdateComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!accountDetails?.id || !selectedTask?.id || !editingComment?.id) return;

    try {
      await commentService.updateComment(
        accountDetails.id,
        selectedTask.id,
        editingComment.id,
        commentForm,
      );
      toast.success('Comment updated successfully');
      setCommentForm({ content: '' });
      setEditingComment(null);
      setShowCommentForm(false);
      loadComments();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to update comment');
    }
  };

  const handleDeleteComment = async (commentId: string) => {
    if (!accountDetails?.id || !selectedTask?.id) return;

    try {
      await commentService.deleteComment(
        accountDetails.id,
        selectedTask.id,
        commentId,
      );
      toast.success('Comment deleted successfully');
      loadComments();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to delete comment');
    }
  };

  const openTaskForm = (task?: TaskType) => {
    if (task) {
      setEditingTask(task);
      setTaskForm({ title: task.title, description: task.description });
    } else {
      setEditingTask(null);
      setTaskForm({ title: '', description: '' });
    }
    setShowTaskForm(true);
  };

  const openCommentForm = (comment?: Comment) => {
    if (comment) {
      setEditingComment(comment);
      setCommentForm({ content: comment.content });
    } else {
      setEditingComment(null);
      setCommentForm({ content: '' });
    }
    setShowCommentForm(true);
  };

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <H2>Task Management</H2>
        <Button onClick={() => openTaskForm()}>Create Task</Button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Tasks List */}
        <div className="rounded-lg border border-stroke bg-white p-6">
          <h3 className="mb-4 text-lg font-semibold">Tasks</h3>
          {isLoading ? (
            <div className="text-center">Loading tasks...</div>
          ) : tasks.length === 0 ? (
            <div className="text-center text-gray-500">No tasks found</div>
          ) : (
            <VerticalStackLayout gap={3}>
              {tasks.map((task) => (
                <div
                  key={task.id}
                  className={`cursor-pointer rounded-lg border p-4 transition-colors ${
                    selectedTask?.id === task.id
                      ? 'border-primary bg-primary/5'
                      : 'border-stroke hover:border-primary/50'
                  }`}
                  onClick={() => setSelectedTask(task)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="font-medium">{task.title}</h4>
                      <p className="mt-1 text-sm text-gray-600">
                        {task.description}
                      </p>
                    </div>
                    <div className="ml-2 flex gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          openTaskForm(task);
                        }}
                        className="text-sm text-primary hover:text-primary/80"
                      >
                        Edit
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteTask(task.id);
                        }}
                        className="text-sm text-red-500 hover:text-red-700"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </VerticalStackLayout>
          )}
        </div>

        {/* Task Details & Comments */}
        <div className="rounded-lg border border-stroke bg-white p-6">
          {selectedTask ? (
            <>
              <div className="mb-4 flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-semibold">
                    {selectedTask.title}
                  </h3>
                  <p className="mt-1 text-gray-600">
                    {selectedTask.description}
                  </p>
                </div>
                <Button
                  onClick={() => openCommentForm()}
                  kind={ButtonKind.SECONDARY}
                >
                  Add Comment
                </Button>
              </div>

              <div className="space-y-3">
                <h4 className="font-medium">Comments ({comments.length})</h4>
                {comments.length === 0 ? (
                  <div className="text-center text-gray-500">
                    No comments yet
                  </div>
                ) : (
                  <VerticalStackLayout gap={3}>
                    {comments.map((comment) => (
                      <div
                        key={comment.id}
                        className="rounded-lg border border-stroke p-3"
                      >
                        <div className="flex items-start justify-between">
                          <p className="flex-1 text-sm">{comment.content}</p>
                          <div className="ml-2 flex gap-2">
                            <button
                              onClick={() => openCommentForm(comment)}
                              className="text-xs text-primary hover:text-primary/80"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDeleteComment(comment.id)}
                              className="text-xs text-red-500 hover:text-red-700"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </VerticalStackLayout>
                )}
              </div>
            </>
          ) : (
            <div className="text-center text-gray-500">
              Select a task to view details and comments
            </div>
          )}
        </div>
      </div>

      {/* Task Form Modal */}
      {showTaskForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="w-full max-w-md rounded-lg bg-white p-6">
            <h3 className="mb-4 text-lg font-semibold">
              {editingTask ? 'Edit Task' : 'Create Task'}
            </h3>
            <form onSubmit={editingTask ? handleUpdateTask : handleCreateTask}>
              <VerticalStackLayout gap={4}>
                <FormControl label="Title">
                  <Input
                    value={taskForm.title}
                    onChange={(e) =>
                      setTaskForm({ ...taskForm, title: e.target.value })
                    }
                    placeholder="Enter task title"
                    required
                  />
                </FormControl>
                <FormControl label="Description">
                  <textarea
                    value={taskForm.description}
                    onChange={(e) =>
                      setTaskForm({ ...taskForm, description: e.target.value })
                    }
                    placeholder="Enter task description"
                    className="w-full rounded-lg border border-stroke bg-white p-4 outline-none focus:border-primary"
                    rows={3}
                    required
                  />
                </FormControl>
                <div className="flex gap-3">
                  <Button type={ButtonType.SUBMIT}>
                    {editingTask ? 'Update' : 'Create'}
                  </Button>
                  <Button
                    type={ButtonType.BUTTON}
                    kind={ButtonKind.SECONDARY}
                    onClick={() => {
                      setShowTaskForm(false);
                      setEditingTask(null);
                      setTaskForm({ title: '', description: '' });
                    }}
                  >
                    Cancel
                  </Button>
                </div>
              </VerticalStackLayout>
            </form>
          </div>
        </div>
      )}

      {/* Comment Form Modal */}
      {showCommentForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="w-full max-w-md rounded-lg bg-white p-6">
            <h3 className="mb-4 text-lg font-semibold">
              {editingComment ? 'Edit Comment' : 'Add Comment'}
            </h3>
            <form
              onSubmit={
                editingComment ? handleUpdateComment : handleCreateComment
              }
            >
              <VerticalStackLayout gap={4}>
                <FormControl label="Comment">
                  <textarea
                    value={commentForm.content}
                    onChange={(e) =>
                      setCommentForm({ content: e.target.value })
                    }
                    placeholder="Enter your comment"
                    className="w-full rounded-lg border border-stroke bg-white p-4 outline-none focus:border-primary"
                    rows={3}
                    required
                  />
                </FormControl>
                <div className="flex gap-3">
                  <Button type={ButtonType.SUBMIT}>
                    {editingComment ? 'Update' : 'Add'}
                  </Button>
                  <Button
                    type={ButtonType.BUTTON}
                    kind={ButtonKind.SECONDARY}
                    onClick={() => {
                      setShowCommentForm(false);
                      setEditingComment(null);
                      setCommentForm({ content: '' });
                    }}
                  >
                    Cancel
                  </Button>
                </div>
              </VerticalStackLayout>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TasksPage;
