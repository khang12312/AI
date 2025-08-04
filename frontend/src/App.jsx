import { useState } from 'react';
import { 
    Container,
    AppBar,
    Toolbar,
    Typography,
    Tabs,
    Tab,
    Box,
    ThemeProvider,
    createTheme,
    CssBaseline
} from '@mui/material';
import { QueryClient, QueryClientProvider } from 'react-query';
import { TaskList } from './components/TaskList';
import { Chat } from './components/Chat';
import { BrainCircuit } from 'lucide-react';

const theme = createTheme({
    palette: {
        mode: 'light',
        primary: {
            main: '#2563eb',
        },
        background: {
            default: '#f8fafc',
            paper: '#ffffff'
        }
    },
    shape: {
        borderRadius: 12
    },
    components: {
        MuiAppBar: {
            styleOverrides: {
                root: {
                    backgroundColor: 'white',
                    color: '#1e293b',
                    boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.1)'
                }
            }
        }
    }
});

const queryClient = new QueryClient();

function App() {
    const [currentTab, setCurrentTab] = useState(0);

    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <QueryClientProvider client={queryClient}>
                <Box sx={{ 
                    flexGrow: 1,
                    minHeight: '100vh',
                    backgroundColor: 'background.default'
                }}>
                    <AppBar position="static">
                        <Toolbar sx={{ gap: 2 }}>
                            <BrainCircuit size={24} color="#2563eb" />
                            <Typography variant="h6" sx={{ fontWeight: 600 }}>
                                AI Task Assistant
                            </Typography>
                        </Toolbar>
                        <Tabs 
                            value={currentTab} 
                            onChange={(_, newValue) => setCurrentTab(newValue)}
                            centered
                            sx={{
                                '& .MuiTab-root': {
                                    minWidth: 120,
                                    fontWeight: 500
                                },
                                '& .Mui-selected': {
                                    color: '#2563eb !important'
                                }
                            }}
                        >
                            <Tab label="Tasks" />
                            <Tab label="AI Chat" />
                        </Tabs>
                    </AppBar>

                    <Container maxWidth="md" sx={{ py: 4 }}>
                        {currentTab === 0 ? <TaskList /> : <Chat />}
                    </Container>
                </Box>
            </QueryClientProvider>
        </ThemeProvider>
    );
}

export default App;
