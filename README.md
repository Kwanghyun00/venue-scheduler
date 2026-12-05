# venue-scheduler

공연장 대관과 사전 답사 일정을 한 곳에서 관리하는 웹앱 시제품이에요.
공연 단체는 공연장을 둘러보고 대관이나 답사를 신청하고, 공연장 담당자는 캘린더에서 신청 현황을 확인하고 처리해요.

A prototype web app for booking performance venues in Korea.
Performing-arts companies browse venues and request rentals or site visits.
Venue managers see every request on a calendar and handle them in one place.

> **Status:** prototype (2025). Not in active development.

## Features

- **Venue list and detail** (`/venues`, `/venues/[id]`): capacity, location and a booking calendar
- **Requests** for confirmed rentals (`booking`) and pre-visit inquiries (`inquiry`)
- **Two roles**
  - *Organizer* (공연 단체): `/my/projects`, `/my/reservations`
  - *Manager* (공연장 담당자): `/host/venues`, `/host/reservations`, `/host/users`
- **Calendar view** built on `react-big-calendar`

## Stack

Next.js 15 (App Router) · React 18 · TypeScript · Supabase (`@supabase/ssr`) · Tailwind CSS · date-fns

## Run locally

```bash
npm install
npm run dev   # http://localhost:3000
```

Create `.env.local` with your Supabase project values:

```env
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

## Project layout

```
src/
├── app/          # pages: venues, dashboard, my/*, host/*, login
├── components/   # calendar, booking modal, dashboards, header/footer
├── context/      # auth state
└── lib/          # types, sample data, Supabase clients
```
