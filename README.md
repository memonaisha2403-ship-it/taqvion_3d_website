# TAQVION AI (Stage 1)
1. Create a Supabase project, run supabase/schema.sql in the SQL editor.
2. Auth > Users: create your admin user, then run the insert at the bottom of schema.sql.
3. cp .env.example .env.local and fill in the two keys.
4. npm install && npm run dev  ->  / , /work , /admin
Security comes from Row Level Security: only users in admin_users can read leads or write projects.
