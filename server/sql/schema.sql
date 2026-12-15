CREATE TABLE treatments (
  id TEXT PRIMARY KEY NOT NULL,
  type TEXT NOT NULL CHECK (length(trim(type)) > 0),
  name TEXT NOT NULL CHECK (length(trim(name)) > 0),
  start_date TEXT NOT NULL
) STRICT;
