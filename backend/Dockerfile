FROM registry.modinoai.ir/python:3.12-slim

LABEL maintainer="Fateme Khodayari"
LABEL app="backend"
LABEL description="FastAPI application integrated with PostgreSQL and Redis"
LABEL version="1.0"

ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

WORKDIR /app

ARG PYPI_MIRROR

COPY requirements.txt /app/
RUN pip install --no-cache-dir -i ${PYPI_MIRROR} -r requirements.txt

COPY . /app/

EXPOSE 8000

HEALTHCHECK --interval=5s --timeout=1s --start-period=3s --retries=5 \
  CMD python -c "import urllib.request; urllib.request.urlopen('http://localhost:8000/health')" || exit 1

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
