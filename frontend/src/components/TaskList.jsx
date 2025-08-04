import { useState } from 'react';
import { api } from '../services/api';
import {
    Card,
    List,
    ListItem,
    ListItemText,
    IconButton,
    TextField,
    Button,
    Box,
    Typography,
    Divider,
    CircularProgress,
    ListItemIcon,
    Checkbox
} from '@mui/material';
import { Delete, Edit, Save, Cancel, Add } from '@mui/icons-material';
import { useQuery, useMutation, useQueryClient } from 'react-query';

export function TaskList() {
    const [newTask, setNewTask] = useState('');
    const [editingTask, setEditingTask] = useState(null);
    const queryClient = useQueryClient();

    const { data: tasks = [], isLoading, error } = useQuery('tasks', api.getTasks, {
        onError: (error) => {
            console.error('Failed to fetch tasks:', error);
        }
    });

    const createTaskMutation = useMutation(
        api.createTask,
        {
            onSuccess: () => {
                queryClient.invalidateQueries('tasks');
                setNewTask('');
            },
            onError: (error) => {
                console.error('Failed to create task:', error);
            }
        }
    );

    const updateTaskMutation = useMutation(
        ({ id, title }) => api.updateTask(id, title),
        {
            onSuccess: () => {
                queryClient.invalidateQueries('tasks');
                setEditingTask(null);
            },
            onError: (error) => {
                console.error('Failed to update task:', error);
            }
        }
    );

    const deleteTaskMutation = useMutation(
        api.deleteTask,
        {
            onSuccess: () => {
                queryClient.invalidateQueries('tasks');
            },
            onError: (error) => {
                console.error('Failed to delete task:', error);
            }
        }
    );

    if (isLoading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <Card sx={{ p: 3 }}>
                <Typography variant="h6" sx={{ mb: 2, color: '#1e293b', fontWeight: 600 }}>
                    Add New Task
                </Typography>
                <Box sx={{ display: 'flex', gap: 1 }}>
                    <TextField
                        fullWidth
                        value={newTask}
                        onChange={(e) => setNewTask(e.target.value)}
                        placeholder="What needs to be done?"
                        sx={{
                            '& .MuiOutlinedInput-root': {
                                backgroundColor: '#f8fafc'
                            }
                        }}
                    />
                    <Button
                        variant="contained"
                        onClick={() => createTaskMutation.mutate(newTask)}
                        disabled={!newTask.trim()}
                        sx={{ 
                            px: 3,
                            '&.Mui-disabled': {
                                backgroundColor: '#94a3b8',
                                color: 'white'
                            }
                        }}
                    >
                        <Add />
                    </Button>
                </Box>
            </Card>

            <Card>
                <List sx={{ p: 0 }}>
                    {tasks.map((task, index) => (
                        <Box key={task.id}>
                            {index > 0 && <Divider />}
                            <ListItem
                                sx={{
                                    py: 2,
                                    '&:hover .task-actions': {
                                        opacity: 1
                                    }
                                }}
                            >
                                <ListItemIcon>
                                    <Checkbox 
                                        edge="start"
                                        sx={{ color: '#94a3b8' }}
                                    />
                                </ListItemIcon>
                                {editingTask?.id === task.id ? (
                                    <Box sx={{ display: 'flex', flex: 1, gap: 1 }}>
                                        <TextField
                                            fullWidth
                                            autoFocus
                                            value={editingTask.title}
                                            onChange={(e) =>
                                                setEditingTask({
                                                    ...editingTask,
                                                    title: e.target.value
                                                })
                                            }
                                            sx={{
                                                '& .MuiOutlinedInput-root': {
                                                    backgroundColor: '#f8fafc'
                                                }
                                            }}
                                        />
                                        <IconButton
                                            color="primary"
                                            onClick={() =>
                                                updateTaskMutation.mutate({
                                                    id: task.id,
                                                    title: editingTask.title
                                                })
                                            }
                                        >
                                            <Save />
                                        </IconButton>
                                        <IconButton 
                                            color="error"
                                            onClick={() => setEditingTask(null)}
                                        >
                                            <Cancel />
                                        </IconButton>
                                    </Box>
                                ) : (
                                    <>
                                        <ListItemText 
                                            primary={task.title}
                                            sx={{ 
                                                '& .MuiTypography-root': { 
                                                    color: '#1e293b' 
                                                } 
                                            }}
                                        />
                                        <Box 
                                            className="task-actions"
                                            sx={{ 
                                                opacity: 0, 
                                                transition: 'opacity 0.2s',
                                                display: 'flex',
                                                gap: 1
                                            }}
                                        >
                                            <IconButton
                                                size="small"
                                                onClick={() =>
                                                    setEditingTask({
                                                        id: task.id,
                                                        title: task.title
                                                    })
                                                }
                                                sx={{ color: '#64748b' }}
                                            >
                                                <Edit fontSize="small" />
                                            </IconButton>
                                            <IconButton
                                                size="small"
                                                onClick={() =>
                                                    deleteTaskMutation.mutate(task.id)
                                                }
                                                sx={{ color: '#64748b' }}
                                            >
                                                <Delete fontSize="small" />
                                            </IconButton>
                                        </Box>
                                    </>
                                )}
                            </ListItem>
                        </Box>
                    ))}
                    {tasks.length === 0 && (
                        <ListItem sx={{ py: 4 }}>
                            <ListItemText 
                                primary="No tasks yet"
                                sx={{ 
                                    textAlign: 'center',
                                    color: '#64748b'
                                }}
                            />
                        </ListItem>
                    )}
                </List>
            </Card>
        </Box>
    );
}
