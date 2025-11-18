.PHONY: help install dev test lint format run docker-build docker-up docker-down clean

help: ## Show this help message
	@echo "Usage: make [target]"
	@echo ""
	@echo "Targets:"
	@awk 'BEGIN {FS = ":.*?## "} /^[a-zA-Z_-]+:.*?## / {printf "  %-15s %s\n", $$1, $$2}' $(MAKEFILE_LIST)

install: ## Install dependencies using Poetry
	poetry install

dev: ## Install dev dependencies
	poetry install --with dev

test: ## Run tests
	poetry run pytest

test-cov: ## Run tests with coverage
	poetry run pytest --cov=roxanne --cov-report=html --cov-report=term

lint: ## Run linting checks
	poetry run ruff check src/
	poetry run mypy src/

format: ## Format code
	poetry run black src/
	poetry run ruff check --fix src/

run: ## Run the application
	poetry run python -m roxanne.main

run-dev: ## Run in development mode with auto-reload
	DEBUG=true RELOAD=true poetry run python -m roxanne.main

docker-build: ## Build Docker image
	docker build -t roxanne:latest .

docker-up: ## Start Docker container
	docker-compose up -d

docker-down: ## Stop Docker container
	docker-compose down

docker-logs: ## View Docker logs
	docker-compose logs -f

clean: ## Clean up cache and build files
	find . -type d -name "__pycache__" -exec rm -rf {} + 2>/dev/null || true
	find . -type f -name "*.pyc" -delete
	rm -rf .pytest_cache .mypy_cache .ruff_cache htmlcov dist build *.egg-info
