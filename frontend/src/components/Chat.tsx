import React, { useState, useEffect } from 'react';
import {
    Container,
    Typography,
    TextField,
    Button,
    Box,
    Select,
    MenuItem,
    FormControl,
    InputLabel,
    Paper,
    CircularProgress
} from '@mui/material';
import { useQuery, useMutation } from 'react-query';
import { llmService } from '../services/llmService';
import { Model } from '../types/llm';
import ReactMarkdown from 'react-markdown';

export const Chat: React.FC = () => {
    const [selectedModel, setSelectedModel] = useState<string>('');
    const [prompt, setPrompt] = useState('');
    const [response, setResponse] = useState('');

    const { data: models, isLoading: isLoadingModels } = useQuery('models', llmService.getModels);

    const chatMutation = useMutation(llmService.chat, {
        onSuccess: (data) => {
            setResponse(data.response);
        }
    });

    useEffect(() => {
        if (models && models.length > 0 && !selectedModel) {
            setSelectedModel(models[0].name);
        }
    }, [models]);

    const handleSubmit = () => {
        if (prompt && selectedModel) {
            chatMutation.mutate({ model: selectedModel, prompt });
        }
    };

    return (
        <Container maxWidth="md" sx={{ mt: 4 }}>
            <Typography variant="h4" sx={{ mb: 4 }}>AI Chat</Typography>

            <FormControl fullWidth sx={{ mb: 2 }}>
                <InputLabel>Model</InputLabel>
                <Select
                    value={selectedModel}
                    label="Model"
                    onChange={(e) => setSelectedModel(e.target.value)}
                    disabled={isLoadingModels}
                >
                    {models?.map((model: Model) => (
                        <MenuItem key={model.name} value={model.name}>
                            {model.name} ({model.details.parameter_size})
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>

            <TextField
                fullWidth
                multiline
                rows={4}
                label="Your prompt"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                sx={{ mb: 2 }}
            />

            <Button
                fullWidth
                variant="contained"
                onClick={handleSubmit}
                disabled={!prompt || !selectedModel || chatMutation.isLoading}
                sx={{ mb: 4 }}
            >
                {chatMutation.isLoading ? <CircularProgress size={24} /> : 'Send'}
            </Button>

            {response && (
                <Paper sx={{ p: 2 }}>
                    <Typography variant="h6" sx={{ mb: 2 }}>Response:</Typography>
                    <Box sx={{ overflow: 'auto' }}>
                        <ReactMarkdown>{response}</ReactMarkdown>
                    </Box>
                </Paper>
            )}
        </Container>
    );
};
