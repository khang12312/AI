import React, { useState } from 'react';
import { 
    Container, 
    Typography, 
    Button,
    TextField,
    Box,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    CircularProgress
} from '@mui/material';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import { taskService } from '../services/taskService';
import { TaskItem } from './TaskItem';
import { Task, CreateTaskDTO } from '../types/task';

export const TaskList: React.FC = () => {
    const [open, setOpen] = useState(false);
    const [newTask, setNewTask] = useState<CreateTaskDTO>({ title: '', description: '' });
    const queryClient = useQueryClient();

    const { data: tasks, isLoading } = useQuery('tasks', taskService.getAllTasks);

    const createMutation = useMutation(taskService.createTask, {
        onSuccess: () => {
            queryClient.invalidateQueries('tasks');
            setOpen(false);
            setNewTask({ title: '', description: '' });
        }
    });

    const updateMutation = useMutation(
        ({ id, task }: { id: number; task: Task }) => taskService.updateTask(id, task),
        {
            onSuccess: () => queryClient.invalidateQueries('tasks')
        }
    );

    const deleteMutation = useMutation(taskService.deleteTask, {
        onSuccess: () => queryClient.invalidateQueries('tasks')
    });

    const handleCreate = () => {
        createMutation.mutate(newTask);
    };

    if (isLoading) {
        return <CircularProgress />;
    }

    return (
        <Container maxWidth="md" sx={{ mt: 4 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 4 }}>
                <Typography variant="h4">Tasks</Typography>
                <Button variant="contained" onClick={() => setOpen(true)}>Add Task</Button>
            </Box>

            {tasks?.map((task) => (
                <TaskItem 
                    key={task.id}
                    task={task}
                    onUpdate={(id, updatedTask) => updateMutation.mutate({ id, task: updatedTask })}
                    onDelete={(id) => deleteMutation.mutate(id)}
                />
            ))}

            <Dialog open={open} onClose={() => setOpen(false)}>
                <DialogTitle>Add New Task</DialogTitle>
                <DialogContent>
                    <TextField
                        fullWidth
                        label="Title"
                        value={newTask.title}
                        onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                        sx={{ mb: 2, mt: 2 }}
                    />
                    <TextField
                        fullWidth
                        label="Description"
                        value={newTask.description}
                        onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                        multiline
                        rows={3}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpen(false)}>Cancel</Button>
                    <Button 
                        onClick={handleCreate} 
                        variant="contained"
                        disabled={!newTask.title}
                    >
                        Create
                    </Button>
                </DialogActions>
            </Dialog>
        </Container>
    );
};
