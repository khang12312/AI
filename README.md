# AI Task Assistant

[![Go Version](https://img.shields.io/badge/Go-1.16+-blue.svg)](https://golang.org/)
[![React](https://img.shields.io/badge/React-18+-blue.svg)](https://reactjs.org/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

A sophisticated full-stack application that seamlessly integrates task management with AI-powered chat capabilities. Built with modern technologies and best practices, this application provides an intuitive interface for managing tasks while leveraging the power of AI for enhanced productivity.

## 🚀 Features

### Task Management
- **Complete CRUD Operations**: Create, read, update, and delete tasks with ease
- **Modern UI/UX**: Clean and intuitive interface built with Material-UI
- **Real-time Updates**: Instant synchronization using React Query
- **Responsive Design**: Optimized for desktop and mobile devices

### AI Chat Integration
- **Ollama LLM Integration**: Powered by state-of-the-art language models
- **Real-time Communication**: Instant chat interface with streaming responses
- **Context-Aware**: AI assistant understands your tasks and provides relevant help
- **Seamless Experience**: Integrated workflow between task management and AI assistance

## 🛠️ Technology Stack

### Backend
- **Go** - High-performance backend language
- **Gin Web Framework** - Fast HTTP web framework
- **Ollama Integration** - Local LLM integration
- **RESTful API** - Clean and documented API endpoints

### Frontend
- **React 18+** - Modern React with hooks and concurrent features
- **Material-UI (MUI)** - Professional component library
- **React Query** - Powerful data synchronization
- **TypeScript** - Type-safe development
- **Responsive Design** - Mobile-first approach

## 📋 Prerequisites

Before running this application, ensure you have the following installed:

- **Go 1.16+** - [Download Go](https://golang.org/dl/)
- **Node.js 14+** - [Download Node.js](https://nodejs.org/)
- **Ollama** - [Install Ollama](https://ollama.ai/) for local LLM support
- **Git** - For cloning the repository

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone <repository-url>
cd Go-Practice
```

### 2. Backend Setup
```bash
cd backend
go mod tidy
go run main.go
```
The backend server will start on `http://localhost:8080`

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
The frontend will be available at `http://localhost:3000`

### 4. Ollama Setup
Ensure Ollama is running with your preferred model:
```bash
ollama serve
ollama pull llama2  # or your preferred model
```

## 📚 API Documentation

### Task Endpoints

| Method | Endpoint | Description | Parameters |
|--------|----------|-------------|------------|
| GET | `/tasks` | Retrieve all tasks | None |
| POST | `/tasks` | Create a new task | `title`, `description`, `completed` |
| PUT | `/tasks/:id` | Update an existing task | `id` (path), task data (body) |
| DELETE | `/tasks/:id` | Delete a task | `id` (path) |

### Chat Endpoints
| Method | Endpoint | Description | Parameters |
|--------|----------|-------------|------------|
| POST | `/llm/chat` | Send message to AI assistant | `message`, `model` (optional) |
| GET | `/llm/models` | Get available AI models | None |

## 🏗️ Project Structure

```
Go-Practice/
├── backend/
│   ├── main.go              # Application entry point
│   ├── handlers/            # HTTP request handlers
│   ├── models/              # Data models
│   ├── routes/              # API route definitions
│   └── go.mod               # Go module dependencies
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── pages/           # Page components
│   │   ├── services/        # API service functions
│   │   └── App.tsx          # Main App component
│   ├── package.json         # Node.js dependencies
│   └── public/              # Static assets
└── README.md                # Project documentation
```

## 🧪 Testing

### Backend Tests
```bash
cd backend
go test ./...
```

### Frontend Tests
```bash
cd frontend
npm test
```

## 🚀 Deployment

### Production Build
```bash
# Frontend
cd frontend
npm run build

# Backend
cd backend
go build -o app main.go
```

### Docker Support
```bash
# Build and run with Docker
docker-compose up --build
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

### Development Guidelines
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Irfan Khan**
- 🐙 GitHub: [@khang12312](https://github.com/khang12312)
- 📧 Email: [khangdevelopers@gmail.com](mailto:khangdevelopers@gmail.com)
- 📱 WhatsApp: [+923433791141](https://wa.me/923433791141)
- 💼 LinkedIn: [Irfan Khan](https://linkedin.com/in/irfankhan)

## 🙏 Acknowledgments

- [Ollama](https://ollama.ai/) for providing excellent local LLM capabilities
- [Material-UI](https://mui.com/) for the beautiful React components
- [Gin Framework](https://gin-gonic.com/) for the fast and reliable Go web framework
- The open-source community for continuous inspiration and support

## 📊 Project Status

![GitHub last commit](https://img.shields.io/github/last-commit/username/Go-Practice)
![GitHub issues](https://img.shields.io/github/issues/username/Go-Practice)
![GitHub pull requests](https://img.shields.io/github/issues-pr/username/Go-Practice)

---

<div align="center">
  <p>Made with ❤️ by Irfan Khan</p>
  <p>⭐ Star this repository if you found it helpful!</p>
</div>
