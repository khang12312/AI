import { useState } from 'react';
import { api } from '../services/api';
import {
    Box,
    TextField,
    Button,
    Paper,
    Typography,
    CircularProgress,
    Card,
    Avatar
} from '@mui/material';
import { Send } from '@mui/icons-material';
import { BrainCircuit, User } from 'lucide-react';
import { useMutation } from 'react-query';

export function Chat() {
    const [response, setResponse] = useState('');
    const [input, setInput] = useState('');

    const sendMessageMutation = useMutation(
        api.sendMessage,
        {
            onSuccess: (data) => {
                setResponse(data.response);
            }
        }
    );

    const handleSend = () => {
        if (!input.trim()) return;
        sendMessageMutation.mutate(input);
        setInput('');
    };

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <Card sx={{ p: 3 }}>
                <Typography variant="h6" sx={{ mb: 2, color: '#1e293b', fontWeight: 600 }}>
                    Ask AI Assistant
                </Typography>
                <Box sx={{ display: 'flex', gap: 1 }}>
                    <TextField
                        fullWidth
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Ask anything..."
                        onKeyPress={(e) => {
                            if (e.key === 'Enter' && !e.shiftKey) {
                                e.preventDefault();
                                handleSend();
                            }
                        }}
                        sx={{
                            '& .MuiOutlinedInput-root': {
                                backgroundColor: '#f8fafc'
                            }
                        }}
                    />
                    <Button
                        variant="contained"
                        onClick={handleSend}
                        disabled={!input.trim() || sendMessageMutation.isLoading}
                        sx={{ 
                            px: 3,
                            '&.Mui-disabled': {
                                backgroundColor: '#94a3b8',
                                color: 'white'
                            }
                        }}
                    >
                        {sendMessageMutation.isLoading ? (
                            <CircularProgress size={24} color="inherit" />
                        ) : (
                            <Send />
                        )}
                    </Button>
                </Box>
            </Card>

            {(response || sendMessageMutation.isLoading) && (
                <Card sx={{ p: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                        <Avatar sx={{ bgcolor: '#2563eb' }}>
                            <BrainCircuit size={20} />
                        </Avatar>
                        <Box sx={{ flex: 1 }}>
                            <Typography 
                                variant="subtitle2" 
                                sx={{ mb: 1, color: '#64748b' }}
                            >
                                AI Assistant
                            </Typography>
                            {sendMessageMutation.isLoading ? (
                                <Box sx={{ display: 'flex', gap: 1, color: '#64748b' }}>
                                    <CircularProgress size={16} />
                                    <Typography>Thinking...</Typography>
                                </Box>
                            ) : (
                                <Typography sx={{ color: '#1e293b', lineHeight: 1.7 }}>
                                    {response}
                                </Typography>
                            )}
                        </Box>
                    </Box>
                </Card>
            )}
        </Box>
    );
}
