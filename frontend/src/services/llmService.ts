import axios from 'axios';
import { ChatRequest, ChatResponse, Model } from '../types/llm';

const API_URL = 'http://localhost:8080';

export const llmService = {
    getModels: async (): Promise<Model[]> => {
        const response = await axios.get(`${API_URL}/llm/models`);
        return response.data.models;
    },

    chat: async (request: ChatRequest): Promise<ChatResponse> => {
        const response = await axios.post(`${API_URL}/llm/chat`, request);
        return response.data;
    }
};
