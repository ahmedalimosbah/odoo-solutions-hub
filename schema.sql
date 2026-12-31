-- Bootstrap only a new D1 database. The Worker initializes additional tables.
CREATE TABLE members (
  id TEXT PRIMARY KEY,
  hash TEXT UNIQUE NOT NULL,
  alias TEXT COLLATE NOCASE UNIQUE NOT NULL,
  admin INTEGER DEFAULT 0,
  profile TEXT DEFAULT '',
  visible INTEGER DEFAULT 0,
  created INTEGER
);
CREATE TABLE posts (
  id TEXT PRIMARY KEY,
  author TEXT REFERENCES members(id),
  parent TEXT,
  issue TEXT,
  module TEXT,
  version TEXT,
  edition TEXT,
  steps TEXT,
  state TEXT DEFAULT 'pending',
  created INTEGER
);
CREATE INDEX bystate ON posts(state,created);
CREATE INDEX byauthor ON posts(author,created);
