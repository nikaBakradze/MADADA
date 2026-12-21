# Supabase (future phase)

Supabase Auth and PostgreSQL are the approved future authentication and persistence direction. This directory has no Supabase CLI configuration, project reference, credentials, schema, migration, or remote connection.

Future work must keep privileged keys server-side, distinguish authentication from authorization, enable and test row-level security for client-accessible tables, and use reviewed ordered migrations. Do not create external Supabase resources or perform shared/production data operations without explicit human authorization. The current application starts without Supabase credentials or Docker.
