# Laravel React Application

A full-stack web application built with Laravel backend and React frontend.

## Tech Stack

- **Backend**: Laravel 11
- **Frontend**: React 18
- **Database**: MySQL
- **Build Tool**: Vite

## Project Structure

```
laravel-react-app/
├── app/                # Laravel application
├── resources/
│   └── js/            # React components
├── routes/            # API and web routes
├── database/          # Migrations and seeders
└── public/            # Public assets
```

## Installation

```bash
composer install
npm install
cp .env.example .env
php artisan key:generate
php artisan migrate
npm run dev
```

## License

MIT License
