import { Checkbox, Chip, Box, Typography } from "@mui/material";
import EmailIcon from "@mui/icons-material/Email";

export default function TaskItem({ task, onToggle }) {
  return (
    <Box
      display="flex"
      alignItems="center"
      p={1}
      mb={1}
      borderRadius={2}
      bgcolor="#f9fafb"
    >
      <Checkbox checked={task.completed} onChange={onToggle} />
      <Box flex={1}>
        <Typography>{task.name}</Typography>
        <Chip size="small" label={task.scheduledTime} />
      </Box>
      {task.emailReminder && <EmailIcon fontSize="small" />}
    </Box>
  );
}
