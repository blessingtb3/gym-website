import Hero from '@/components/Hero';
import WorkoutPrograms from '@/components/WorkoutPrograms';
import WeeklyPlan from '@/components/WeeklyPlan';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <WorkoutPrograms />
      <WeeklyPlan />
      <Footer />
    </main>
  );
}
