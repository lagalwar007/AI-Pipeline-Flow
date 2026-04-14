# Pipeline Flow AI

A visual no-code pipeline builder that empowers users to create complex data processing workflows through an intuitive drag-and-drop interface. Build, validate, and execute pipelines with ease using a modern React frontend and robust FastAPI backend.

## 🚀 Features

- **Visual Pipeline Creation**: Drag-and-drop nodes to build workflows on an interactive canvas
- **DAG Validation**: Automatic detection and prevention of cycles in pipeline graphs
- **Pipeline Management**: Save, load, and manage multiple pipelines
- **Real-time Execution**: Execute pipelines and view detailed execution logs
- **Node Types**: Support for Input, LLM, Text, Output, Conditional, and Loop nodes
- **Internationalization**: Multi-language support (English and Spanish)
- **Responsive Design**: Clean, modern UI with dark/light theme support
- **State Management**: Efficient client-side state handling with Zustand

## 🛠 Tech Stack

### Frontend

- **React 19** - Modern React with latest features
- **Vite** - Fast build tool and development server
- **ReactFlow** - Powerful library for creating node-based UIs
- **TailwindCSS** - Utility-first CSS framework
- **Zustand** - Lightweight state management
- **i18next** - Internationalization framework
- **Lucide React** - Beautiful icon library

### Backend

- **FastAPI** - High-performance web framework for building APIs
- **Python** - Core programming language
- **Pydantic** - Data validation and serialization
- **Uvicorn** - ASGI server for FastAPI

## 🏗 Architecture

The application follows a client-server architecture:

- **Frontend**: Single-page application built with React, handling all user interactions and pipeline visualization
- **Backend**: RESTful API server handling pipeline validation, storage, and execution logic
- **Communication**: HTTP requests with JSON payloads
- **Storage**: In-memory database (development) - easily replaceable with persistent storage

## 📋 Prerequisites

- Node.js (v16 or higher)
- Python 3.8+
- pip (Python package manager)

## 🚀 Getting Started

### Installation

1. **Clone the repository**

    ```bash
    git clone <repository-url>
    cd pipeline-flow-ai
    ```

2. **Install Frontend Dependencies**

    ```bash
    cd frontend
    npm install
    ```

3. **Install Backend Dependencies**
    ```bash
    cd backend
    pip install fastapi uvicorn pydantic
    ```

### Running the Application

1. **Start the Backend Server**

    ```bash
    cd backend
    uvicorn main:app --reload
    ```

    The backend will start on `http://localhost:8000`

2. **Start the Frontend Development Server**

    ```bash
    cd frontend
    npm run dev
    ```

    The frontend will start on `http://localhost:5173`

3. **Open your browser** and navigate to `http://localhost:5173`

## 📖 Usage

1. **Create a Pipeline**:
    - Drag nodes from the sidebar onto the canvas
    - Connect nodes by dragging from output handles to input handles

2. **Configure Nodes**:
    - Click on nodes to open configuration panels
    - Set parameters for each node type

3. **Validate Pipeline**:
    - The system automatically validates DAG structure
    - Prevents creation of cyclic dependencies

4. **Save Pipeline**:
    - Use the save functionality to persist your pipeline
    - Load previously saved pipelines

5. **Execute Pipeline**:
    - Click the execute button to run your pipeline
    - View detailed execution logs in the logs panel

## 🔌 API Endpoints

### Pipeline Management

- `POST /pipelines/submit` - Validate pipeline structure
- `POST /pipelines` - Create a new pipeline
- `GET /pipelines` - List all pipelines
- `GET /pipelines/{id}` - Retrieve a specific pipeline
- `PUT /pipelines/{id}` - Update an existing pipeline
- `DELETE /pipelines/{id}` - Delete a pipeline

### Pipeline Execution

- `POST /pipelines/{id}/execute` - Execute a pipeline
- `GET /executions/{id}` - Get execution logs
- `GET /pipelines/{id}/executions` - Get all executions for a pipeline

## 🏃 Development

### Frontend Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run lint     # Run ESLint
npm run preview  # Preview production build
```

### Backend Development

The backend uses FastAPI with auto-reload enabled during development. All changes to `main.py` will automatically restart the server.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- ReactFlow for the excellent node-based UI library
- FastAPI for the robust API framework
- TailwindCSS for the styling system
- All contributors and maintainers

---

Built with ❤️ using React and FastAPI
