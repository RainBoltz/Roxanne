# Roxanne 💕 - Python Developer Guide

Modern Python implementation of the Roxanne virtual girlfriend chatbot using FastAPI and Poetry.

## 🏗️ Architecture

### Technology Stack

- **Framework**: FastAPI (async Python web framework)
- **Package Management**: Poetry
- **Configuration**: Pydantic Settings
- **Session Storage**: File-based JSON (easily extendable to Redis/DB)
- **Code Quality**: Ruff, Black, MyPy
- **Testing**: Pytest with async support
- **Deployment**: Docker & Docker Compose

### Project Structure

```
Roxanne/
├── src/roxanne/           # Main package
│   ├── __init__.py
│   ├── main.py           # FastAPI application
│   ├── config.py         # Configuration management
│   ├── api/              # API routes
│   │   ├── __init__.py
│   │   └── routes.py     # Chat endpoints
│   ├── core/             # Business logic
│   │   ├── __init__.py
│   │   ├── conversation.py  # Conversation engine
│   │   ├── relationship.py  # Relationship management
│   │   └── session.py       # Session management
│   └── models/           # Pydantic models
│       ├── __init__.py
│       └── schemas.py    # Request/response schemas
├── static/               # Frontend files
│   ├── index.html
│   ├── css/
│   └── js/
├── tests/                # Test files
├── data/                 # Session storage (gitignored)
├── pyproject.toml        # Poetry dependencies & tools config
├── Dockerfile            # Docker image
├── docker-compose.yml    # Docker Compose setup
├── Makefile             # Development shortcuts
└── .env.example         # Environment variables template
```

## 🚀 Quick Start

### Prerequisites

- Python 3.11 or higher
- Poetry 1.7.1 or higher
- (Optional) Docker & Docker Compose

### Installation

#### Using Poetry (Recommended)

```bash
# Clone the repository
git clone https://github.com/RainBoltz/Roxanne.git
cd Roxanne

# Install Poetry if you haven't
curl -sSL https://install.python-poetry.org | python3 -

# Install dependencies
poetry install

# Copy environment file
cp .env.example .env

# Run the application
poetry run python -m roxanne.main
```

#### Using Docker

```bash
# Build and run with Docker Compose
docker-compose up -d

# View logs
docker-compose logs -f

# Stop
docker-compose down
```

### Development Setup

```bash
# Install with dev dependencies
poetry install --with dev

# Run in development mode (with auto-reload)
DEBUG=true RELOAD=true poetry run python -m roxanne.main

# Or use the Makefile
make dev      # Install dev dependencies
make run-dev  # Run in development mode
```

## 📝 Configuration

Configuration is managed through environment variables or a `.env` file:

```bash
# Application
APP_NAME=Roxanne
APP_VERSION=2.0.0
DEBUG=false

# Server
HOST=0.0.0.0
PORT=8000
RELOAD=false

# CORS
CORS_ORIGINS=*

# Session
SESSION_SECRET=your-secret-key
SESSION_MAX_AGE=2592000  # 30 days
```

## 🔧 Development

### Available Make Commands

```bash
make help         # Show all available commands
make install      # Install dependencies
make dev          # Install dev dependencies
make test         # Run tests
make test-cov     # Run tests with coverage report
make lint         # Run linting checks (ruff, mypy)
make format       # Format code (black, ruff --fix)
make run          # Run the application
make run-dev      # Run in development mode
make docker-build # Build Docker image
make docker-up    # Start Docker containers
make docker-down  # Stop Docker containers
make clean        # Clean cache and build files
```

### Code Quality Tools

#### Linting

```bash
# Run all linters
make lint

# Or individually
poetry run ruff check src/
poetry run mypy src/
```

#### Formatting

```bash
# Format all code
make format

# Or individually
poetry run black src/
poetry run ruff check --fix src/
```

#### Testing

```bash
# Run tests
make test

# Run with coverage
make test-cov

# Run specific test
poetry run pytest tests/test_conversation.py
```

## 🌐 API Documentation

Once the server is running, visit:

- **Swagger UI**: http://localhost:8000/api/docs
- **ReDoc**: http://localhost:8000/api/redoc

### Main Endpoints

#### POST `/api/v1/chat`
Send a message and get Roxanne's response

```json
{
  "message": "你好",
  "session_id": "optional-session-id"
}
```

Response:
```json
{
  "reply": "你好呀！今天過得怎麼樣？😊",
  "mood": "happy",
  "affection_delta": 0.5,
  "new_achievements": [],
  "quick_replies": [
    {"text": "你在做什麼", "category": "question"},
    {"text": "想你", "category": "affection"}
  ],
  "typing_delay": 1.5
}
```

#### POST `/api/v1/session`
Create a new chat session

#### GET `/api/v1/session/{session_id}/state`
Get current relationship state

#### GET `/api/v1/session/{session_id}/greeting`
Get personalized greeting messages

#### GET `/api/v1/health`
Health check endpoint

## 🏭 Production Deployment

### Docker Deployment

```bash
# Build image
docker build -t roxanne:latest .

# Run container
docker run -d \
  -p 8000:8000 \
  -v $(pwd)/data:/app/data \
  -e DEBUG=false \
  --name roxanne \
  roxanne:latest
```

### Docker Compose Deployment

```bash
# Production deployment
docker-compose up -d

# Check logs
docker-compose logs -f

# Scale if needed
docker-compose up -d --scale roxanne=3
```

### Environment Variables for Production

```bash
DEBUG=false
HOST=0.0.0.0
PORT=8000
CORS_ORIGINS=https://yourdomain.com
SESSION_SECRET=change-to-secure-random-key
```

## 🔐 Security Considerations

1. **Session Secret**: Change `SESSION_SECRET` in production
2. **CORS**: Restrict `CORS_ORIGINS` to your domain
3. **HTTPS**: Always use HTTPS in production
4. **Rate Limiting**: Consider adding rate limiting middleware
5. **Input Validation**: All inputs are validated via Pydantic

## 🧪 Testing

### Writing Tests

Create tests in the `tests/` directory:

```python
import pytest
from roxanne.core.conversation import ConversationEngine

def test_get_reply():
    engine = ConversationEngine()
    reply = engine.get_reply("你好")
    assert reply is not None
    assert len(reply) > 0
```

### Running Tests

```bash
# Run all tests
poetry run pytest

# Run with coverage
poetry run pytest --cov=roxanne

# Run specific test file
poetry run pytest tests/test_conversation.py -v
```

## 📊 Monitoring

### Health Checks

The application includes a health check endpoint:

```bash
curl http://localhost:8000/api/v1/health
```

### Logs

```bash
# Docker logs
docker-compose logs -f roxanne

# Application logs (when running locally)
poetry run python -m roxanne.main
```

## 🎯 Key Features

### Conversation Engine
- 50+ keyword-based responses
- Contextual mood detection
- Dynamic quick reply suggestions
- Time-aware greetings

### Relationship System
- 0-100 affection level
- Multiple relationship stages
- Achievement tracking
- Name recognition

### Session Management
- File-based persistence
- Automatic state saving
- Last visit tracking
- Easy migration to Redis/DB

## 🔄 Migration from JavaScript Version

The Python version maintains all features from the JavaScript version:

✅ All conversation topics and responses
✅ Relationship and mood systems
✅ Achievement tracking
✅ Quick reply suggestions
✅ Time-aware greetings
✅ localStorage persistence (now server-side sessions)

**Advantages of Python version:**
- 🏗️ Better code organization
- 🔧 Type safety with Pydantic & MyPy
- 🚀 Scalable architecture
- 🧪 Testable components
- 📦 Easy deployment with Docker
- 🔄 API-based architecture
- 📈 Room for ML/AI integration

## 🛣️ Roadmap

Future enhancements:

- [ ] PostgreSQL/MongoDB for session storage
- [ ] Redis caching
- [ ] WebSocket support for real-time chat
- [ ] OpenAI/Claude API integration for dynamic responses
- [ ] Sentiment analysis
- [ ] Multi-language support
- [ ] Admin dashboard
- [ ] Analytics and metrics
- [ ] Rate limiting
- [ ] User authentication

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## 📄 License

MIT License - see [LICENSE](LICENSE) file

---

**Made with ❤️ and Python by RainBoltz**

*Modern, scalable, and maintainable virtual girlfriend chatbot* 💕🐍
