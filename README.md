# StudyHub

A responsive student workspace for homework, private notes and study sessions.

## Features
- Supabase email/password registration and login
- Homework tasks with subject, due date, priority and completion status
- Private notes
- Study session planner
- Mobile and tablet friendly layout

## Backend
This static site connects to the Supabase project using its **publishable** API key. Never put a Supabase secret or service-role key in browser code.

Tables used:
- `public.study_tasks`
- `public.study_notes`
- `public.study_sessions`

Each table should have Row Level Security enabled with authenticated-user policies restricting rows to `auth.uid() = user_id`.

## Deploy with GitHub Pages
The repository includes a GitHub Actions workflow at `.github/workflows/deploy.yml`. In GitHub, open **Settings → Pages**, choose **GitHub Actions** as the build and deployment source, and save. Each push to `main` will then publish the site.

After the first deployment, the site address will be:
https://spstudios1234.github.io/Study-hub/

## Supabase Auth URL configuration
In Supabase Dashboard → Authentication → URL Configuration:
- Add the published GitHub Pages URL to **Site URL**.
- Add `https://spstudios1234.github.io/Study-hub/**` to **Redirect URLs**.

If email confirmation is enabled, new users must confirm their email before signing in.

## Local preview
Open `index.html` through a local static web server. The Supabase project URL and publishable key are configured in `app.js`.
