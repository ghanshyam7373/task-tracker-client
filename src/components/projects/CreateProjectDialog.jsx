import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Stack,
} from "@mui/material";
import { useState } from "react";
import { createProject } from "../../api/projectApi";
import { DatePicker } from "@mui/x-date-pickers";
import dayjs from "dayjs";

export default function CreateProjectDialog({ open, onClose }) {
  const [name, setName] = useState("");
  const [startDate, setStartDate] = useState(dayjs());
  const [endDate, setEndDate] = useState(dayjs());
  const [description, setDescription] = useState("");

  const submit = async (e) => {
    e.preventDefault();

    if (!name || !startDate || !endDate) {
      alert("All fields required");
      return;
    }
    console.log({ startDate, endDate });

    await createProject({
      name,
      startDate,
      endDate,
      description,
    });

    // onCreated();
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth>
      <DialogTitle>Create Project</DialogTitle>

      <DialogContent>
        <Stack spacing={2} mt={1}>
          <TextField
            label="Project name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            fullWidth
          />
          <TextField
            label="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            fullWidth
          />
          <DatePicker
            value={startDate}
            onChange={(newDate) => setStartDate(newDate)}
          />

          <DatePicker
            value={endDate}
            onChange={(newDate) => setEndDate(newDate)}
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
