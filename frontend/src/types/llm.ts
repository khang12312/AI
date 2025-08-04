export interface ChatRequest {
    model: string;
    prompt: string;
}

export interface ChatResponse {
    response: string;
}

export interface Model {
    name: string;
    details: {
        parameter_size: string;
        family: string;
    };
}
