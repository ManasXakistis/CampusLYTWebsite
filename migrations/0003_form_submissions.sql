create table if not exists form_submissions (
  id         bigserial primary key,
  user_id    text not null,
  kind       text not null check (kind in ('contact', 'delete')),
  name       text not null,
  email      text not null,
  subject    text not null,
  category   text not null,
  message    text not null,
  created_at timestamptz not null default now()
);

create index if not exists form_submissions_user_created_idx
  on form_submissions (user_id, created_at desc);
