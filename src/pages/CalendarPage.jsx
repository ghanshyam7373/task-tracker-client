import { useState } from "react";
import { completeTask, undoTask } from "../api/taskApi";
import TaskList from "../components/tasks/TaskList";
import { TextField, Grid } from "@mui/material";
import { useProject } from "../context/ProjectContext";
import DashboardPanel from "../components/dashboard/DashboardPanel";

export default function CalendarPage() {
  const [isChanged, setIsChanged] = useState(false);
  const { tasks, date, setDate, load } = useProject();

  console.log({ tasks, isChanged });

  return (
    <>
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <TextField
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            sx={{ mb: 2 }}
          />

          <TaskList
            tasks={tasks}
            setIsChanged={setIsChanged}
            onToggle={(t) =>
              t.completed
                ? undoTask(t.id).then(load)
                : completeTask(t.id).then(load)
            }
          />
        </Grid>

        <Grid item xs={12} md={4}>
          <DashboardPanel />
        </Grid>
      </Grid>
    </>
  );
}
