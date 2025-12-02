import { BookOpen } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-blue-50 to-indigo-50 py-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-600 rounded-full mb-6">
          <BookOpen className="w-10 h-10 text-white" />
        </div>
        <h1 className="text-blue-900 mb-4">
          Фразеологический словарь
        </h1>
        <h2 className="text-blue-700 mb-6">
          Что это такое и зачем он нужен
        </h2>
        <p className="text-gray-700 max-w-2xl mx-auto">
          Фразеологический словарь помогает понимать устойчивые выражения языка и правильно их использовать.
        </p>
      </div>
    </section>
  );
}
