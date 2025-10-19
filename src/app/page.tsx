import Link from 'next/link';
import Card from '@/components/Card';
import { namespaces } from '@/lib/questionnaires';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-12 sm:py-16">
        <header className="text-center mb-12 sm:mb-16">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-4">
            Student Questionnaires
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Help us improve your experience by sharing your feedback. Choose a questionnaire below to get started.
          </p>
        </header>

        <div className="space-y-16">
          {namespaces.map((namespace) => (
            <section key={namespace.id} className="animate-fade-in">
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-4xl">{namespace.icon}</span>
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                    {namespace.name}
                  </h2>
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-lg">
                  {namespace.description}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {namespace.questionnaires.map((questionnaire) => (
                  <Card
                    key={questionnaire.id}
                    title={questionnaire.title}
                    description={questionnaire.description}
                    href={`/questionnaires/${namespace.id}/${questionnaire.id}`}
                  >
                    <div className="flex items-center text-blue-600 dark:text-blue-400 font-medium group-hover:gap-2 transition-all">
                      <span>Start Questionnaire</span>
                      <svg 
                        className="w-5 h-5 ml-1" 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path 
                          strokeLinecap="round" 
                          strokeLinejoin="round" 
                          strokeWidth={2} 
                          d="M13 7l5 5m0 0l-5 5m5-5H6" 
                        />
                      </svg>
                    </div>
                  </Card>
                ))}
              </div>
            </section>
          ))}
        </div>

        <footer className="mt-20 pt-8 border-t border-gray-200 dark:border-gray-700 text-center">
          <p className="text-gray-600 dark:text-gray-400">
            All submissions are confidential and will be used to improve student services.
          </p>
        </footer>
      </div>
    </div>
  );
}
