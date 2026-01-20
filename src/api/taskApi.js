import api from "./customAxios";

export const getTaskOccurrences = async (date, projectId) => {
  const res = await api.get("/task-instances/daily", {
    params: { date, projectId },
  });
  return res.data;
};

export const createTask = async (task) => {
  const res = await api.post("/api/tasks", task);
  return res.data;
};

export const getTasksByDate = async (date) => {
  const res = await api.get("/api/tasks/occurrences", {
    params: { date },
  });
  return res.data;
};

export const completeTask = async (id) => {
  await api.put(`/task-instances/${id}/complete`);
};

export const undoTask = async (id) => {
  await api.put(`/task-instances/${id}/undo`);
};

export const getDailyTaskInstances = async (date) => {
  const res = await api.get("/task-instances/daily", {
    params: { date },
  });
  return res.data;
};
