-- Public campus content. No personal data: news is editorial, counters are aggregates.
create table if not exists news (
  id          serial primary key,
  slug        text not null unique,
  title       text not null,
  summary     text not null,
  body        text not null,
  category    text not null,
  published_on date not null,
  up_votes    integer not null default 0,
  down_votes  integer not null default 0
);

create table if not exists counters (
  key   text primary key,
  value integer not null default 0
);
