PORT = 8888
PID_FILE = .vite.pid

start:
	@if [ -f $(PID_FILE) ]; then \
		echo "⚠️  El proyecto ya está corriendo (PID $$(cat $(PID_FILE)))"; \
	else \
		npx vite --port $(PORT) --host & echo $$! > $(PID_FILE); \
		echo "✅ Proyecto iniciado en http://localhost:$(PORT) (PID $$(cat $(PID_FILE)))"; \
		echo "📱 Desde móvil: http://$$(hostname -I | awk '{print $$1}'):$(PORT)"; \
	fi

stop:
	@if [ -f $(PID_FILE) ]; then \
		kill $$(cat $(PID_FILE)) && rm $(PID_FILE); \
		echo "🛑 Proyecto detenido"; \
	else \
		echo "⚠️  No hay ningún proceso corriendo"; \
	fi

restart: stop start

.PHONY: start stop restart
