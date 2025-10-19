# Makefile (in root directory)
.PHONY: help setup start stop restart logs clean

help:
	@echo "Available commands:"
	@echo "  make setup    - Initial setup (install dependencies)"
	@echo "  make start    - Start all services"
	@echo "  make stop     - Stop all services"
	@echo "  make restart  - Restart all services"
	@echo "  make logs     - Show logs"
	@echo "  make clean    - Clean up"

setup:
	@echo "Setting up frontend..."
	cd langgraph-workflow-builder && npm install
	@echo "Setting up backend..."
	cd langgraph-voice-agent && uv sync
	@echo "Setup complete!"

start:
	docker-compose up -d
	@echo "All services started!"
	@echo "Frontend: http://localhost:3000"
	@echo "Backend API: http://localhost:8000"
	@echo "LangGraph: http://localhost:2024"
	@echo "LiveKit: ws://localhost:7880"

stop:
	docker-compose down

restart:
	docker-compose restart

logs:
	docker-compose logs -f

clean:
	docker-compose down -v
	rm -rf workflows/*
