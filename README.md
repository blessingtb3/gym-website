# Train Together | Gym Website for Imaad & Ebrahim

A production-ready gym website built with Next.js, Framer Motion, and Tailwind CSS. This website provides structured workout programs for Imaad and Ebrahim to train together.

## Features

- 🏋️ **5 Workout Splits**: Legs, Back & Biceps, Back & Chest, Arms, and Chest/Shoulders/Triceps
- 🎯 **Detailed Programs**: Each split includes exercises with sets, reps, and rest times
- 📅 **Weekly Schedule**: Suggested training plan for the week
- 🎨 **Modern Design**: Black and red theme with smooth Framer Motion animations
- 📱 **Mobile-First**: Fully responsive design optimized for all devices
- 🚀 **Performance**: Built with Next.js for optimal performance and SEO

## Tech Stack

- **Framework**: Next.js 16 (React 19)
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **Language**: TypeScript
- **Deployment**: Vercel-ready

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm, yarn, pnpm, or bun package manager

### Installation

1. Clone the repository or navigate to the project directory:

```bash
cd gym-website
```

2. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

### Development

Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the website.

### Build for Production

Build the optimized production bundle:

```bash
npm run build
# or
yarn build
# or
pnpm build
```

### Start Production Server

After building, start the production server:

```bash
npm start
# or
yarn start
# or
pnpm start
```

## Deployment to Vercel

This project is optimized for deployment on Vercel:

### Option 1: Deploy via Vercel CLI

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

### Option 2: Deploy via Vercel Dashboard

1. Push your code to GitHub, GitLab, or Bitbucket
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your repository
5. Vercel will automatically detect Next.js and configure the build settings
6. Click "Deploy"

Your website will be live in minutes with automatic HTTPS and global CDN!

## Project Structure

```
gym-website/
├── app/                  # Next.js app directory
│   ├── globals.css      # Global styles with Tailwind
│   ├── layout.tsx       # Root layout component
│   └── page.tsx         # Home page
├── components/          # React components
│   ├── Hero.tsx         # Landing section
│   ├── WorkoutPrograms.tsx  # Workout split selector & display
│   ├── WeeklyPlan.tsx   # Weekly training schedule
│   └── Footer.tsx       # Footer component
├── data/                # Mock data files
│   └── workouts.ts      # Workout splits and exercises data
├── hooks/               # Custom React hooks (if needed)
└── public/              # Static assets
```

## Customization

### Modifying Workouts

Edit the workout data in `data/workouts.ts`:

```typescript
export const workoutSplits: WorkoutSplit[] = [
  {
    id: 'legs',
    name: 'Legs',
    targetMuscles: ['Quads', 'Hamstrings', 'Glutes', 'Calves'],
    exercises: [
      {
        name: 'Barbell Squats',
        sets: 4,
        reps: '8-12',
        rest: '90-120s',
      },
      // Add more exercises...
    ],
  },
  // Add more splits...
];
```

### Changing Theme Colors

The black and red theme is configured in `app/globals.css`. Modify the Tailwind classes in components to adjust colors.

## License

This project is built for personal use by Imaad and Ebrahim.

---

Built with ❤️ using Next.js, Framer Motion, and Tailwind CSS

