import { MessageCircle, BookMarked, FileText, Lightbulb, Library, CheckCircle2 } from "lucide-react";

interface ContentBlockProps {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
  bgColor?: string;
}

function ContentBlock({ icon, title, children, bgColor = "bg-white" }: ContentBlockProps) {
  return (
    <div className={`${bgColor} rounded-xl p-8 shadow-sm border border-gray-100`}>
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

export function WhatIsPhraseology() {
  return (
    <ContentBlock 
      icon={<MessageCircle className="w-6 h-6" />} 
      title="Что такое фразеологизм"
    >
      <ul className="space-y-3">
        <li className="flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <span>Устойчивое выражение с переносным смыслом.</span>
        </li>
        <li className="flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <span>Значение нельзя понять по отдельным словам.</span>
        </li>
        <li className="flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <span>Примеры: «держать язык за зубами», «ни пуха ни пера».</span>
        </li>
      </ul>
    </ContentBlock>
  );
}

export function DictionaryPurpose() {
  return (
    <ContentBlock 
      icon={<BookMarked className="w-6 h-6" />} 
      title="Назначение фразеологического словаря"
    >
      <p className="mb-3">
        Фразеологический словарь — это сборник устойчивых выражений.
      </p>
      <p className="mb-3">
        Он объясняет их смысл, происхождение и правила употребления.
      </p>
      <p>
        Помогает глубже понимать образность языка.
      </p>
    </ContentBlock>
  );
}

export function DictionaryStructure() {
  return (
    <ContentBlock 
      icon={<FileText className="w-6 h-6" />} 
      title="Из чего состоит статья"
    >
      <ul className="space-y-3">
        <li className="flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <span>Фразеологизм.</span>
        </li>
        <li className="flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <span>Толкование значения.</span>
        </li>
        <li className="flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <span>История появления выражения.</span>
        </li>
        <li className="flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <span>Пример употребления.</span>
        </li>
        <li className="flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <span>Стилистическая пометка (разговорное, книжное и др.).</span>
        </li>
      </ul>
    </ContentBlock>
  );
}
