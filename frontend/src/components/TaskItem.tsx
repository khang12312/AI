import React, { useState } from 'react';
import { 
    Card, 
    CardContent, 
    Typography, 
    Button, 
    Checkbox,
    IconButton,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField
} from '@mui/material';
import { Delete as DeleteIcon, Edit as EditIcon } from '@mui/icons-material';
import { Task } from '../types/task';

interface TaskItemProps {
    task: Task;
    onUpdate: (id: number, task: Task) => void;
    onDelete: (id: number) => void;
}

export const TaskItem: React.FC<TaskItemProps> = ({ task, onUpdate, onDelete }) => {
    const [open, setOpen] = useState(false);
    const [editedTask, setEditedTask] = useState(task);

    const handleToggle = () => {
        onUpdate(task.id, { ...task, done: !task.done });
    };

    const handleSave = () => {
        onUpdate(task.id, editedTask);
        setOpen(false);
    };

    return (
        <>
            <Card sx={{ mb: 2 }}>
                <CardContent sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                        <Checkbox checked={task.done} onChange={handleToggle} />
                        <div>
                            <Typography variant="h6" sx={{ textDecoration: task.done ? 'line-through' : 'none' }}>
                                {task.title}
                            </Typography>
                            <Typography color="textSecondary">{task.description}</Typography>
                        </div>
                    </div>
                    <div>
                        <IconButton onClick={() => setOpen(true)}>
                            <EditIcon />
                        </IconButton>
                        <IconButton onClick={() => onDelete(task.id)}>
                            <DeleteIcon />
                        </IconButton>
                    </div>
                </CardContent>
            </Card>

            <Dialog open={open} onClose={() => setOpen(false)}>
                <DialogTitle>Edit Task</DialogTitle>
                <DialogContent>
                    <TextField
                        fullWidth
                        label="Title"
                        value={editedTask.title}
                        onChange={(e) => setEditedTask({ ...editedTask, title: e.target.value })}
                        sx={{ mb: 2, mt: 2 }}
                    />
                    <TextField
                        fullWidth
                        label="Description"
                        value={editedTask.description}
                        onChange={(e) => setEditedTask({ ...editedTask, description: e.target.value })}
                        multiline
                        rows={3}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpen(false)}>Cancel</Button>
                    <Button onClick={handleSave} variant="contained">Save</Button>
                </DialogActions>
            </Dialog>
        </>
    );
};
