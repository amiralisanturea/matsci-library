import DisciplineList from "../components/DisciplineList";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <header className="bg-navy px-6 py-16 text-white">
        <div className="mx-auto max-w-3xl">
          <h1 dir="ltr" className="text-right text-4xl font-bold">
            MatSci Library
          </h1>
          <p className="mt-4 text-lg leading-8">
            کتابخانه علمی مهندسی مواد و متالورژی
          </p>
        </div>
      </header>
      <DisciplineList />
    </main>
  );
}
