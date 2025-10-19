'use client';

import { useParams, useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import QuestionnaireLayout from '@/components/QuestionnaireLayout';
import FormInput from '@/components/FormInput';
import { getQuestionnaire } from '@/lib/questionnaires';
import { useEffect, useState } from 'react';
import { getPersistenceAdapter, getQuestionnaireKey } from '@/lib/persistence';

export default function QuestionnairePage() {
  const params = useParams();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  
  const namespace = params.namespace as string;
  const questionnaireId = params.questionnaire as string;
  
  const questionnaire = getQuestionnaire(namespace, questionnaireId);
  const persistenceAdapter = getPersistenceAdapter();
  const storageKey = getQuestionnaireKey(namespace, questionnaireId);

  // Create dynamic Zod schema based on questionnaire questions
  const createSchema = () => {
    const schemaFields: Record<string, z.ZodTypeAny> = {};
    
    questionnaire?.questions.forEach(question => {
      if (question.type === 'email') {
        schemaFields[question.id] = question.required
          ? z.string().min(1, `${question.label} is required`).email('Please enter a valid email address')
          : z.string().email('Please enter a valid email address').optional().or(z.literal(''));
      } else if (question.type === 'boolean') {
        // Boolean fields are always optional since false is a valid value
        schemaFields[question.id] = z.boolean().optional();
      } else if (question.type === 'date') {
        schemaFields[question.id] = question.required
          ? z.string().min(1, `${question.label} is required`)
          : z.string().optional().or(z.literal(''));
      } else if (question.required) {
        schemaFields[question.id] = z.string().min(1, `${question.label} is required`);
      } else {
        schemaFields[question.id] = z.string().optional();
      }
    });
    
    return z.object(schemaFields);
  };

  const schema = createSchema();
  
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: any) => {
    setIsSubmitting(true);
    
    try {
      // Convert date fields to UTC strings
      const processedData = { ...data };
      questionnaire?.questions.forEach(question => {
        if (question.type === 'date' && processedData[question.id]) {
          // Convert YYYY-MM-DD to UTC ISO string
          const dateValue = processedData[question.id];
          if (dateValue) {
            const date = new Date(dateValue + 'T00:00:00Z');
            processedData[question.id] = date.toISOString();
          }
        }
      });
      
      // Save the data to localStorage with UTC dates
      await Promise.resolve(persistenceAdapter.save(storageKey, processedData));
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      console.log('Form submitted:', processedData);
      
      // Keep data in localStorage (don't clear)
      // Users can review their submissions or the data persists for records
      
      // Redirect to success page
      router.push('/success');
    } catch (error) {
      console.error('Error submitting form:', error);
      setIsSubmitting(false);
    }
  };

  // Load saved data on mount
  useEffect(() => {
    if (!questionnaire) {
      router.push('/');
      return;
    }

    const loadSavedData = async () => {
      try {
        // Await the result to handle both sync and async adapters
        const savedData = await Promise.resolve(persistenceAdapter.load(storageKey));
        
        if (savedData) {
          // Filter out undefined values and only populate fields that have data
          const filteredData: Record<string, any> = {};
          Object.keys(savedData).forEach((key: string) => {
            const value = savedData[key];
            if (value !== undefined && value !== null && value !== '') {
              // Convert UTC date strings back to YYYY-MM-DD format for date inputs
              const question = questionnaire?.questions.find(q => q.id === key);
              if (question?.type === 'date' && typeof value === 'string') {
                try {
                  const date = new Date(value);
                  filteredData[key] = date.toISOString().split('T')[0];
                } catch (e) {
                  // If parsing fails, use the value as-is
                  filteredData[key] = value;
                }
              } else {
                filteredData[key] = value;
              }
            }
          });
          
          if (Object.keys(filteredData).length > 0) {
            console.log('Restoring saved data:', filteredData);
            reset(filteredData);
          }
        }
      } catch (error) {
        console.error('Error loading saved data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadSavedData();
  }, [questionnaire, router, storageKey, reset, persistenceAdapter]);

  if (!questionnaire) {
    return null;
  }

  // Show loading state while restoring data
  if (isLoading) {
    return (
      <QuestionnaireLayout
        title={questionnaire.title}
        description={questionnaire.description}
      >
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <svg className="animate-spin h-8 w-8 mx-auto mb-4 text-blue-600" viewBox="0 0 24 24">
              <circle 
                className="opacity-25" 
                cx="12" 
                cy="12" 
                r="10" 
                stroke="currentColor" 
                strokeWidth="4"
                fill="none"
              />
              <path 
                className="opacity-75" 
                fill="currentColor" 
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            <p className="text-gray-600 dark:text-gray-400">Loading questionnaire...</p>
          </div>
        </div>
      </QuestionnaireLayout>
    );
  }

  return (
    <QuestionnaireLayout
      title={questionnaire.title}
      description={questionnaire.description}
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="border-b border-gray-200 dark:border-gray-700 pb-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Personal Information
          </h2>
          {questionnaire.questions.slice(0, 3).map(question => (
            <FormInput
              key={question.id}
              label={question.label}
              name={question.id}
              type={question.type}
              register={register}
              error={errors[question.id] as any}
              placeholder={question.placeholder}
              options={question.options}
              required={question.required}
            />
          ))}
        </div>

        {questionnaire.questions.length > 3 && (
          <div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Survey Questions
            </h2>
            {questionnaire.questions.slice(3).map(question => (
              <FormInput
                key={question.id}
                label={question.label}
                name={question.id}
                type={question.type}
                register={register}
                error={errors[question.id] as any}
                placeholder={question.placeholder}
                options={question.options}
                required={question.required}
              />
            ))}
          </div>
        )}

        <div className="flex justify-end pt-6 border-t border-gray-200 dark:border-gray-700">
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {isSubmitting ? (
              <>
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle 
                    className="opacity-25" 
                    cx="12" 
                    cy="12" 
                    r="10" 
                    stroke="currentColor" 
                    strokeWidth="4"
                    fill="none"
                  />
                  <path 
                    className="opacity-75" 
                    fill="currentColor" 
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                Submitting...
              </>
            ) : (
              'Submit Questionnaire'
            )}
          </button>
        </div>
      </form>
    </QuestionnaireLayout>
  );
}

