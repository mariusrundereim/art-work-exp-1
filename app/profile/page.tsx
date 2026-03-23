import ProfileCard from '@/components/profile/ProfileCard';

export default function ProfilePage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-7xl items-center justify-center">
        <ProfileCard />
      </div>
    </main>
  );
}
