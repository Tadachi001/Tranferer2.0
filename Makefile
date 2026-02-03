.PHONY: help up down restart logs prune migrate studio backend

help:
	@echo "Available commands:"
	@echo "  make up        -> Start docker containers"
	@echo "  make down      -> Stop containers"
	@echo "  make restart   -> Restart containers"
	@echo "  make logs      -> Show backend logs"
	@echo "  make migrate   -> Run prisma migrations"
	@echo "  make studio    -> Open prisma studio"
	@echo "  make prune     -> Reset docker volumes"

up:
	docker compose up -d

down:
	docker compose down

restart:
	docker compose down && docker compose up -d

logs:
	docker logs -f franco_postgres

prune:
	docker compose down -v

# Migration Prisma
migrate:
	docker exec -it franco_backend npx prisma migrate dev --name init

# Prisma Studio
studio:
	docker exec -it franco_backend npx prisma studio --browser none

clean:
	docker compose down -v
