import { Lightbulb, Library, CheckCircle2 } from "lucide-react";

interface ContentBlockProps {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}

function ContentBlock({ icon, title, children }: ContentBlockProps) {
  return (
    <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
      <div className="flex items-center gap-4 mb-6">
        <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
          {icon}
        </div>
        <h3 className="text-gray-900">{title}</h3>
      </div>
      <div className="text-gray-700">
        {children}
      </div>
    </div>
  );
}

export function Benefits() {
  return (
    <ContentBlock 
      icon={<Lightbulb className="w-6 h-6" />} 
      title="Польза словаря"
    >
      <ul className="space-y-3">
        <li className="flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <span>Помогает понимать художественные и публицистические тексты.</span>
        </li>
        <li className="flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <span>Делает речь более яркой и выразительной.</span>
        </li>
        <li className="flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <span>Помогает правильно использовать фразеологизмы.</span>
        </li>
        <li className="flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <span>Раскрывает культурные особенности языка.</span>
        </li>
      </ul>
    </ContentBlock>
  );
}

export function DictionaryTypes() {
  return (
    <ContentBlock 
      icon={<Library className="w-6 h-6" />} 
      title="Разновидности фразеологических словарей"
    >
      <ul className="space-y-3">
        <li className="flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <span>Общие словари для всех носителей языка.</span>
        </li>
        <li className="flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <span>Школьные словари — упрощённые и доступные.</span>
        </li>
        <li className="flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <span>Словари крылатых слов и выражений.</span>
        </li>
      </ul>
    </ContentBlock>
  );
}
