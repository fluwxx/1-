import { Star } from "lucide-react";

export function ConclusionSection() {
  return (
    <section className="py-16 px-6 bg-gradient-to-br from-blue-600 to-indigo-700">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-6">
          <Star className="w-8 h-8 text-white" />
        </div>
        <h3 className="text-white mb-6">
          Главная идея
        </h3>
        <p className="text-white/90 max-w-3xl mx-auto">
          Фразеологический словарь — важный инструмент для тех, кто хочет говорить красиво, понимать скрытые смыслы языка и расширять словарный запас.
        </p>
      </div>
    </section>
  );
}
