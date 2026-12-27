create table if not exists catalog_names (
  id text primary key,
  name text not null
);

create table if not exists catalog_secrets (
  key text primary key,
  value text not null
);
