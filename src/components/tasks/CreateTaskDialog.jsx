import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Checkbox,
  FormControlLabel,
  Stack,
} from "@mui/material";
import { useState } from "react";
import { createTask } from "../../api/taskApi";
import { useProject } from "../../context/ProjectContext";

const days = [
  "MONDAY",
  "TUESDAY",
  "WEDNESDAY",
  "THURSDAY",
  "FRIDAY",
  "SATURDAY",
  "SUNDAY",
];

export default function CreateTaskDialog({ open, onClose }) {
  const [name, setName] = useState("");
  const [emailReminder, setEmailReminder] = useState(false);
  const [schedule, setSchedule] = useState({});
  const { project, load } = useProject();

  const addTime = (day, time) => {
    if (!time) return;
    setSchedule((prev) => ({
      ...prev,
      [day]: [...(prev[day] || []), time],
    }));
  };

  const submit = async () => {
    await createTask({ name, projectId: project?.id, emailReminder, schedule });
    load();
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth>
      <DialogTitle>Create Task</DialogTitle>

      <DialogContent>
        <Stack spacing={2} mt={1}>
          <TextField
            label="Task name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            fullWidth
          />

          {days.map((d) => (
            <TextField
              key={d}
              type="time"
              label={d}
              onBlur={(e) => addTime(d, e.target.value)}
              InputLabelProps={{ shrink: true }}
            />
          ))}

          <FormControlLabel
            control={
              <Checkbox
                checked={emailReminder}
                onChange={(e) => setEmailReminder(e.target.checked)}
              />
            }
            label="Email Reminder"
          />
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={submit}>
          Create
        </Button>
      </DialogActions>
    </Dialog>
  );
}
