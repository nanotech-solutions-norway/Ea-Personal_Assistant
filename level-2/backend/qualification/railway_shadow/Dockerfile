# Synthetic qualification only. No webhook server, listener, provider SDK or credentials.
# Build context: level-2/backend. Supply a verified digest-pinned Python base.
ARG BASE_IMAGE
FROM ${BASE_IMAGE}
ARG SOURCE_REV
RUN test "${#SOURCE_REV}" -eq 40 && printf '%s\n' "$SOURCE_REV" | grep -Eq '^[0-9a-f]{40}$'
RUN apt-get update && apt-get install -y --no-install-recommends postgresql-15 \
    && rm -rf /var/lib/apt/lists/*
RUN python -m pip install --no-cache-dir --only-binary=:all: "psycopg[binary]==3.2.13"
WORKDIR /app
COPY runtime/preflight.py /app/runtime/preflight.py
COPY runtime/ea_runtime/__init__.py runtime/ea_runtime/events.py runtime/ea_runtime/auth.py runtime/ea_runtime/store.py runtime/ea_runtime/postgres_store.py runtime/ea_runtime/app.py /app/runtime/ea_runtime/
COPY tests/test_ingest_restart_pg_live.py /app/tests/
COPY sql/002_ingestion_events.sql /app/sql/
COPY qualification/railway_shadow/run.py /app/run.py
RUN printf '%s\n' "$SOURCE_REV" > /app/source-revision
LABEL org.opencontainers.image.revision=$SOURCE_REV
ENV PYTHONPATH=/app/runtime PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1
USER postgres
# Never launch a resident service. Only an explicitly configured pre-deploy command runs tests.
CMD ["/bin/false"]
