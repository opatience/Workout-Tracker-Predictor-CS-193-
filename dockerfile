FROM node:22-bookworm-slim

WORKDIR /app

# Install Python.
RUN apt-get update && apt-get install -y python3 python3-venv \
    && python3 -m venv /opt/venv

# Install backend dependencies.
COPY backend/requirements.txt ./backend/
RUN /opt/venv/bin/pip install -r backend/requirements.txt

# Install frontend dependencies.
COPY frontend/package*.json ./frontend/
RUN npm --prefix frontend ci

# Copy the application code.
COPY backend ./backend
COPY frontend/index.html ./frontend/
COPY frontend/src ./frontend/src

EXPOSE 5000 5173

CMD /opt/venv/bin/flask --app backend.app run --host=0.0.0.0 --port=5000 & \
    npm --prefix frontend run dev -- --host 0.0.0.0 --port 5173 --strictPort