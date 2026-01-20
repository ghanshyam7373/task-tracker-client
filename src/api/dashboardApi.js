import api from "./customAxios";

/**
 * Fetch dashboard analytics for a single project
 */
export const getProjectDashboard = async (projectId) => {
  const res = await api.get(`/api/dashboard/project/${projectId}`);
  return res.data;
};
