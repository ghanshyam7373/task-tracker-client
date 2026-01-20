import api from "./customAxios";

export const getProjects = async () => {
  const res = await api.get("/api/projects");
  return res.data;
};

export const createProject = async (project) => {
  const res = await api.post("/api/projects", project);
  return res.data;
};
