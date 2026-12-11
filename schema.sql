CREATE TABLE IF NOT EXISTS clicks (
    day TEXT NOT NULL,
    source TEXT NOT NULL,
    button TEXT NOT NULL CHECK (button IN ('store', 'portable')),
    total INTEGER NOT NULL,
    PRIMARY KEY (day, source, button)
) WITHOUT ROWID;
