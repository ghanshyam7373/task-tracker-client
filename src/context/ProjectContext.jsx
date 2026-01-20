import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getTaskOccurrences } from "../api/taskApi";

const ProjectContext = createContext(null);

export function ProjectProvider({ children }) {
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const totalTasks = useMemo(() => tasks?.length, [tasks]);

  const completedTasks = useMemo(
    () => tasks?.filter((task) => task.completed === true).length ?? 0,
    [tasks],
  );

  const completion =
    totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const load = async () => {
    if (!project) return;
    const data = await getTaskOccurrences(date, project.id);
    setTasks(data);
  };

  useEffect(() => {
    load();
  }, [date, project]);

  return (
    <ProjectContext.Provider
      value={{
        project,
        setProject,
        tasks,
        setTasks,
        date,
        setDate,
        load,
        totalTasks,
        completedTasks,
        completion,
      }}
    >
      {children}
    </ProjectContext.Provider>
  );
}

export const useProject = () => useContext(ProjectContext);
