export interface Task {
    id: number;
    title: string;
    description: string;
    done: boolean;
}

export interface CreateTaskDTO {
    title: string;
    description: string;
}

export interface UpdateTaskDTO {
    title: string;
    description: string;
    done: boolean;
}
