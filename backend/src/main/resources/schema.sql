CREATE TABLE IF NOT EXISTS health_checks (
    id SERIAL PRIMARY KEY,
    label VARCHAR(100) NOT NULL,
    checked_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO health_checks (label)
SELECT 'initial-ping'
WHERE NOT EXISTS (SELECT 1 FROM health_checks);