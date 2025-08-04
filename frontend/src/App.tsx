import React, { useState } from 'react';
import { 
    Container,
    AppBar,
    Toolbar,
    Typography,
    Tabs,
    Tab,
    Box
} from '@mui/material';
import { QueryClient, QueryClientProvider } from 'react-query';
import { TaskList } from './components/TaskList';
import { Chat } from './components/Chat';

const queryClient = new QueryClient();

function App() {
    const [currentTab, setCurrentTab] = useState(0);

    return (
        <QueryClientProvider client={queryClient}>
            <Box sx={{ flexGrow: 1 }}>
                <AppBar position="static">
                    <Toolbar>
                        <Typography variant="h6">
                            Go Task Manager + LLM
                        </Typography>
                    </Toolbar>
                    <Tabs 
                        value={currentTab} 
                        onChange={(_, newValue) => setCurrentTab(newValue)}
                        centered
                    >
                        <Tab label="Tasks" />
                        <Tab label="AI Chat" />
                    </Tabs>
                </AppBar>

                <Container>
                    {currentTab === 0 ? <TaskList /> : <Chat />}
                </Container>
            </Box>
        </QueryClientProvider>
    );
}

export default App;
