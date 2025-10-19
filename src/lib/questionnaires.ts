export interface Question {
  id: string;
  label: string;
  type: 'text' | 'email' | 'tel' | 'textarea' | 'select' | 'boolean' | 'date';
  placeholder?: string;
  options?: string[];
  required?: boolean;
}

export interface Questionnaire {
  id: string;
  title: string;
  description: string;
  namespace: string;
  questions: Question[];
}

export interface Namespace {
  id: string;
  name: string;
  description: string;
  icon: string;
  questionnaires: Questionnaire[];
}

export const namespaces: Namespace[] = [
  {
    id: 'studies',
    name: 'Academic Studies',
    description: 'Questionnaires related to your academic journey and educational experiences',
    icon: '📚',
    questionnaires: [
      {
        id: 'course-feedback',
        title: 'Course Feedback Survey',
        description: 'Help us improve our courses by sharing your feedback and experience',
        namespace: 'studies',
        questions: [
          {
            id: 'fullName',
            label: 'Full Name',
            type: 'text',
            placeholder: 'John Doe',
            required: true
          },
          {
            id: 'email',
            label: 'Email Address',
            type: 'email',
            placeholder: 'john.doe@example.com',
            required: true
          },
          {
            id: 'courseStartDate',
            label: 'Course Start Date',
            type: 'date',
            required: true
          },
          {
            id: 'courseName',
            label: 'Course Name',
            type: 'text',
            placeholder: 'Introduction to Computer Science',
            required: true
          },
          {
            id: 'semester',
            label: 'Current Semester',
            type: 'select',
            options: ['Fall 2024', 'Spring 2025', 'Summer 2025', 'Fall 2025'],
            required: true
          },
          {
            id: 'satisfaction',
            label: 'Overall Course Satisfaction',
            type: 'select',
            options: ['Very Satisfied', 'Satisfied', 'Neutral', 'Dissatisfied', 'Very Dissatisfied'],
            required: true
          },
          {
            id: 'wouldRecommend',
            label: 'Would you recommend this course to other students?',
            type: 'boolean',
            required: false
          },
          {
            id: 'feedback',
            label: 'Additional Comments',
            type: 'textarea',
            placeholder: 'Share your thoughts, suggestions, or concerns...',
            required: false
          }
        ]
      },
      {
        id: 'learning-preferences',
        title: 'Learning Preferences Assessment',
        description: 'Tell us about your learning style and preferences to help us tailor your experience',
        namespace: 'studies',
        questions: [
          {
            id: 'fullName',
            label: 'Full Name',
            type: 'text',
            placeholder: 'John Doe',
            required: true
          },
          {
            id: 'email',
            label: 'Email Address',
            type: 'email',
            placeholder: 'john.doe@example.com',
            required: true
          },
          {
            id: 'studentId',
            label: 'Student ID',
            type: 'text',
            placeholder: 'S123456',
            required: true
          },
          {
            id: 'learningStyle',
            label: 'Preferred Learning Style',
            type: 'select',
            options: ['Visual', 'Auditory', 'Reading/Writing', 'Kinesthetic'],
            required: true
          },
          {
            id: 'studyTime',
            label: 'Best Time for Studying',
            type: 'select',
            options: ['Morning', 'Afternoon', 'Evening', 'Late Night'],
            required: true
          },
          {
            id: 'groupPreference',
            label: 'Study Preference',
            type: 'select',
            options: ['Individual Study', 'Small Groups', 'Large Groups', 'Mix of Both'],
            required: true
          },
          {
            id: 'additionalInfo',
            label: 'Additional Learning Preferences',
            type: 'textarea',
            placeholder: 'Tell us more about how you learn best...',
            required: false
          }
        ]
      }
    ]
  },
  {
    id: 'career',
    name: 'Career Development',
    description: 'Questionnaires focused on your career goals, internships, and professional growth',
    icon: '💼',
    questionnaires: [
      {
        id: 'career-goals',
        title: 'Career Goals Survey',
        description: 'Share your career aspirations and help us provide better guidance',
        namespace: 'career',
        questions: [
          {
            id: 'fullName',
            label: 'Full Name',
            type: 'text',
            placeholder: 'John Doe',
            required: true
          },
          {
            id: 'email',
            label: 'Email Address',
            type: 'email',
            placeholder: 'john.doe@example.com',
            required: true
          },
          {
            id: 'birthDate',
            label: 'Date of Birth',
            type: 'date',
            required: true
          },
          {
            id: 'phone',
            label: 'Phone Number',
            type: 'tel',
            placeholder: '+1 (555) 123-4567',
            required: false
          },
          {
            id: 'major',
            label: 'Major/Field of Study',
            type: 'text',
            placeholder: 'Computer Science',
            required: true
          },
          {
            id: 'careerField',
            label: 'Desired Career Field',
            type: 'select',
            options: ['Technology', 'Healthcare', 'Finance', 'Education', 'Engineering', 'Other'],
            required: true
          },
          {
            id: 'timeframe',
            label: 'Career Goals Timeframe',
            type: 'select',
            options: ['Less than 1 year', '1-2 years', '3-5 years', '5+ years'],
            required: true
          },
          {
            id: 'needsMentorship',
            label: 'Are you interested in a mentorship program?',
            type: 'boolean',
            required: false
          },
          {
            id: 'goals',
            label: 'Describe Your Career Goals',
            type: 'textarea',
            placeholder: 'What are your short-term and long-term career objectives?',
            required: true
          }
        ]
      },
      {
        id: 'internship-feedback',
        title: 'Internship Experience Feedback',
        description: 'Share your internship experience to help future students',
        namespace: 'career',
        questions: [
          {
            id: 'fullName',
            label: 'Full Name',
            type: 'text',
            placeholder: 'John Doe',
            required: true
          },
          {
            id: 'email',
            label: 'Email Address',
            type: 'email',
            placeholder: 'john.doe@example.com',
            required: true
          },
          {
            id: 'companyName',
            label: 'Company Name',
            type: 'text',
            placeholder: 'Tech Corp Inc.',
            required: true
          },
          {
            id: 'position',
            label: 'Internship Position',
            type: 'text',
            placeholder: 'Software Engineering Intern',
            required: true
          },
          {
            id: 'startDate',
            label: 'Internship Start Date',
            type: 'date',
            required: true
          },
          {
            id: 'endDate',
            label: 'Internship End Date',
            type: 'date',
            required: false
          },
          {
            id: 'duration',
            label: 'Internship Duration',
            type: 'select',
            options: ['Less than 3 months', '3-6 months', '6-12 months', 'More than 12 months'],
            required: true
          },
          {
            id: 'rating',
            label: 'Overall Experience Rating',
            type: 'select',
            options: ['Excellent', 'Very Good', 'Good', 'Fair', 'Poor'],
            required: true
          },
          {
            id: 'experience',
            label: 'Describe Your Experience',
            type: 'textarea',
            placeholder: 'Tell us about your internship experience, what you learned, and any advice for future interns...',
            required: true
          }
        ]
      }
    ]
  },
  {
    id: 'personal',
    name: 'Personal Development',
    description: 'Questionnaires about your wellbeing, interests, and personal growth',
    icon: '🌟',
    questionnaires: [
      {
        id: 'wellbeing',
        title: 'Student Wellbeing Survey',
        description: 'Help us understand and support your mental and physical wellbeing',
        namespace: 'personal',
        questions: [
          {
            id: 'fullName',
            label: 'Full Name',
            type: 'text',
            placeholder: 'John Doe',
            required: true
          },
          {
            id: 'email',
            label: 'Email Address',
            type: 'email',
            placeholder: 'john.doe@example.com',
            required: true
          },
          {
            id: 'stressLevel',
            label: 'Current Stress Level',
            type: 'select',
            options: ['Very Low', 'Low', 'Moderate', 'High', 'Very High'],
            required: true
          },
          {
            id: 'workLifeBalance',
            label: 'Work-Life Balance',
            type: 'select',
            options: ['Excellent', 'Good', 'Fair', 'Poor', 'Very Poor'],
            required: true
          },
          {
            id: 'sleepHours',
            label: 'Average Sleep Hours per Night',
            type: 'select',
            options: ['Less than 5', '5-6', '6-7', '7-8', 'More than 8'],
            required: true
          },
          {
            id: 'supportNeeded',
            label: 'Type of Support Needed',
            type: 'select',
            options: ['Academic Counseling', 'Mental Health Support', 'Time Management', 'Social Connection', 'None at this time'],
            required: true
          },
          {
            id: 'exerciseRegularly',
            label: 'Do you exercise regularly (at least 3 times per week)?',
            type: 'boolean',
            required: false
          },
          {
            id: 'comments',
            label: 'Additional Comments',
            type: 'textarea',
            placeholder: 'Share any concerns or suggestions for improving student wellbeing...',
            required: false
          }
        ]
      },
      {
        id: 'interests',
        title: 'Interests & Activities Survey',
        description: 'Tell us about your interests and how we can enrich your student experience',
        namespace: 'personal',
        questions: [
          {
            id: 'fullName',
            label: 'Full Name',
            type: 'text',
            placeholder: 'John Doe',
            required: true
          },
          {
            id: 'email',
            label: 'Email Address',
            type: 'email',
            placeholder: 'john.doe@example.com',
            required: true
          },
          {
            id: 'hobbies',
            label: 'Primary Hobbies',
            type: 'textarea',
            placeholder: 'List your hobbies and interests (e.g., reading, sports, music, art)...',
            required: true
          },
          {
            id: 'clubInterest',
            label: 'Club/Organization Interest',
            type: 'select',
            options: ['Sports', 'Arts & Culture', 'Technology', 'Volunteering', 'Academic Clubs', 'Not Interested'],
            required: true
          },
          {
            id: 'skillDevelopment',
            label: 'Skills You Want to Develop',
            type: 'select',
            options: ['Leadership', 'Public Speaking', 'Technical Skills', 'Creative Skills', 'Languages', 'Other'],
            required: true
          },
          {
            id: 'eventPreferences',
            label: 'Preferred Event Types',
            type: 'select',
            options: ['Workshops', 'Social Gatherings', 'Competitions', 'Networking Events', 'All of the Above'],
            required: true
          },
          {
            id: 'suggestions',
            label: 'Activity Suggestions',
            type: 'textarea',
            placeholder: 'What activities or programs would you like to see on campus?',
            required: false
          }
        ]
      }
    ]
  }
];

export function getNamespace(namespaceId: string): Namespace | undefined {
  return namespaces.find(ns => ns.id === namespaceId);
}

export function getQuestionnaire(namespaceId: string, questionnaireId: string): Questionnaire | undefined {
  const namespace = getNamespace(namespaceId);
  return namespace?.questionnaires.find(q => q.id === questionnaireId);
}

export function getAllQuestionnaires(): { namespace: Namespace; questionnaire: Questionnaire }[] {
  const all: { namespace: Namespace; questionnaire: Questionnaire }[] = [];
  namespaces.forEach(namespace => {
    namespace.questionnaires.forEach(questionnaire => {
      all.push({ namespace, questionnaire });
    });
  });
  return all;
}

