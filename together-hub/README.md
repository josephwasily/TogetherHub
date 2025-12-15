# Together Hub

A unified directory platform connecting churches and Christian ministries with specialized service providers across the region.

## Features

- **Comprehensive Directory**: Browse service providers by category, location, specialty, and denomination
- **Advanced Search & Filtering**: Multi-filter support for precise results
- **Admin Panel**: Full CRUD operations for managing providers, categories, and locations
- **Discourse SSO Integration**: Secure authentication via your Discourse instance
- **Discourse-Inspired UI**: Clean, familiar interface matching Discourse's look and feel

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: Discourse SSO (OAuth 2.0)
- **Styling**: CSS with Discourse-inspired design system

## Getting Started

### Prerequisites

- Node.js 18+ installed
- PostgreSQL database
- Discourse instance (for SSO)

### Installation

1. **Clone and install dependencies**:
   ```bash
   cd together-hub
   npm install
   ```

2. **Set up environment variables**:
   
   Copy the `env.example.txt` file and create a `.env` file in the root directory with the following variables:

   ```env
   # Database
   DATABASE_URL="postgresql://user:password@localhost:5432/together_hub?schema=public"

   # NextAuth.js
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="your-secret-key-here"

   # Discourse SSO
   DISCOURSE_URL="https://your-discourse-instance.com"
   DISCOURSE_SSO_SECRET="your-discourse-sso-secret"
   DISCOURSE_API_KEY="your-discourse-api-key"
   DISCOURSE_API_USERNAME="system"

   # Admin Users (comma-separated Discourse usernames)
   ADMIN_USERNAMES="admin,moderator"
   ```

   **Generate NEXTAUTH_SECRET**:
   ```bash
   openssl rand -base64 32
   ```

3. **Set up the database**:
   ```bash
   # Push the schema to your database
   npm run db:push

   # Seed initial data (categories, locations, specialties, denominations)
   npm run db:seed
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```

5. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
together-hub/
├── prisma/
│   ├── schema.prisma          # Database schema
│   └── seed.ts                # Seed data script
├── src/
│   ├── app/
│   │   ├── (public)/          # Public pages (homepage, directory)
│   │   ├── (admin)/           # Admin panel pages
│   │   ├── api/               # API routes
│   │   ├── globals.css        # Global styles (Discourse-inspired)
│   │   └── layout.tsx         # Root layout
│   ├── components/            # Reusable components
│   └── lib/
│       ├── prisma.ts          # Prisma client
│       └── auth.ts            # Authentication config
└── public/                    # Static assets
```

## Database Schema

### Core Models

- **ServiceProvider**: Service provider information with contact details, social media, and status flags
- **Category**: Service categories (Digital Ministries, Media, Apologetics, etc.)
- **Location**: Geographic locations (countries and cities)
- **Specialty**: Specific areas of expertise
- **Denomination**: Christian denominations
- **User**: User accounts synced from Discourse

### Relationships

- ServiceProvider ↔ Category (many-to-many)
- ServiceProvider ↔ Location (many-to-many)
- ServiceProvider ↔ Specialty (many-to-many)
- ServiceProvider → Denomination (many-to-one)

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:generate` - Generate Prisma client
- `npm run db:push` - Push schema to database
- `npm run db:seed` - Seed database with initial data

## Discourse SSO Setup

### On Your Discourse Instance

1. Go to **Admin** → **Settings** → **Login**
2. Enable "enable sso provider"
3. Set "sso provider secrets" - this will be your `DISCOURSE_SSO_SECRET`
4. Add your app URL to "sso provider allowed redirect urls": `http://localhost:3000/api/auth/callback/discourse`

### Generate API Key

1. Go to **Admin** → **API** → **Keys**
2. Create a new API key with "All Users" scope
3. Copy the key to `DISCOURSE_API_KEY` in your `.env`

## Admin Panel

Access the admin panel at `/admin` to:

- Add, edit, and delete service providers
- Manage categories, locations, and specialties
- Feature or verify providers
- Bulk import/export data

**Note**: Admin access is controlled via the `ADMIN_USERNAMES` environment variable.

## Directory Features

### Search & Filtering

Users can search and filter providers by:

- **Name**: Direct search for provider names
- **Category**: Filter by service type
- **Location**: Filter by country or city
- **Owner Name**: Find providers by owner
- **Organization**: Search by organization name
- **Specialty**: Filter by specific expertise
- **Denomination**: Filter by Christian denomination

### Multi-Filtering

Combine multiple filters for precise results. For example:
- Category: "Digital Ministries" + Location: "Kenya" + Specialty: "Church Apps"

## Development Notes

### Discourse-Inspired Design

The UI follows Discourse's design principles:

- Clean, card-based layouts
- Subtle shadows and borders
- Blue accent color (#0088cc)
- Consistent spacing and typography
- Smooth transitions and hover states

### CSS Variables

All design tokens are defined as CSS variables in `globals.css`:

- Colors: `--primary`, `--secondary`, `--danger`, etc.
- Spacing: `--spacing-sm`, `--spacing-md`, etc.
- Typography: `--font-size-base`, `--font-size-lg`, etc.

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Self-Hosted

1. Set up PostgreSQL database
2. Configure environment variables
3. Build the project: `npm run build`
4. Start the server: `npm run start`

## Contributing

This project is designed to serve the Christian community. Contributions are welcome!

## License

MIT License - feel free to use this for your ministry or organization.

## Support

For questions or support, please contact the development team or open an issue on GitHub.

---

**Built with ❤️ for the Kingdom**
