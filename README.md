# Student Questionnaires App

A modern, responsive questionnaire application built with Next.js 15, React Hook Form, and Zod validation.

## Features

- 📚 **Three Namespaces**: Academic Studies, Career Development, and Personal Development
- 📝 **Six Questionnaires**: Two questionnaires per namespace covering various student needs
- ✅ **Form Validation**: Real-time validation using React Hook Form and Zod
- 🎨 **Modern UI**: Beautiful, responsive design with Tailwind CSS
- 🌙 **Dark Mode Support**: Automatic dark mode support
- 📱 **Mobile Responsive**: Works seamlessly on all device sizes
- ✨ **Success Page**: Confirmation page after form submission

## Project Structure

```
questionaire/
├── src/
│   ├── app/
│   │   ├── page.tsx                                    # Homepage
│   │   ├── success/
│   │   │   └── page.tsx                               # Success page
│   │   └── questionnaires/
│   │       └── [namespace]/
│   │           └── [questionnaire]/
│   │               └── page.tsx                        # Dynamic questionnaire page
│   ├── components/
│   │   ├── Card.tsx                                    # Reusable card component
│   │   ├── FormInput.tsx                               # Form input component
│   │   └── QuestionnaireLayout.tsx                     # Layout for questionnaire pages
│   └── lib/
│       └── questionnaires.ts                           # Questionnaire data and types
```

## Questionnaires

### Academic Studies 📚
1. **Course Feedback Survey** - Share feedback about your courses
2. **Learning Preferences Assessment** - Tell us about your learning style

### Career Development 💼
1. **Career Goals Survey** - Share your career aspirations
2. **Internship Experience Feedback** - Share your internship experiences

### Personal Development 🌟
1. **Student Wellbeing Survey** - Help us understand your wellbeing needs
2. **Interests & Activities Survey** - Share your interests and hobbies

## Tech Stack

- **Framework**: Next.js 15
- **React**: React 19
- **Form Management**: React Hook Form
- **Validation**: Zod
- **Styling**: Tailwind CSS v4
- **TypeScript**: Full type safety

## Getting Started

### Prerequisites

- Node.js 18.0 or higher
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Routing Structure

- `/` - Homepage with all questionnaires
- `/questionnaires/[namespace]/[questionnaire]` - Individual questionnaire pages
  - Example: `/questionnaires/studies/course-feedback`
  - Example: `/questionnaires/career/career-goals`
- `/success` - Success confirmation page

## Form Features

- **Personal Information Section**: All questionnaires collect basic info (name, email, etc.)
- **Dynamic Validation**: Form validation adapts to question requirements
- **Error Messages**: Clear, helpful error messages for validation issues
- **Loading States**: Visual feedback during form submission
- **Responsive Layout**: Works on mobile, tablet, and desktop

## Customization

### Adding a New Questionnaire

Edit `src/lib/questionnaires.ts` and add a new questionnaire to the appropriate namespace:

```typescript
{
  id: 'new-questionnaire',
  title: 'New Questionnaire Title',
  description: 'Description of the questionnaire',
  namespace: 'studies', // or 'career' or 'personal'
  questions: [
    {
      id: 'questionId',
      label: 'Question Label',
      type: 'text', // or 'email', 'tel', 'textarea', 'select'
      required: true,
      placeholder: 'Placeholder text',
      options: ['Option 1', 'Option 2'] // for select type
    }
  ]
}
```

### Adding a New Namespace

Add a new namespace to the `namespaces` array in `src/lib/questionnaires.ts`:

```typescript
{
  id: 'namespace-id',
  name: 'Namespace Name',
  description: 'Namespace description',
  icon: '🎯',
  questionnaires: []
}
```

## Design Principles

- **Simple & Modern**: Clean, aesthetic design using Tailwind CSS
- **Responsive First**: Mobile-friendly design that scales to desktop
- **Accessibility**: Semantic HTML and proper form labels
- **User Experience**: Clear navigation, feedback, and error handling

## Notes

- Form submissions are currently dummy submissions (console log only)
- All submissions redirect to the success page
- Data is not persisted (can be integrated with a backend API)

## Future Enhancements

- Backend API integration for real form submissions
- Email notifications
- Dashboard for viewing submitted responses
- Export responses to CSV/Excel
- Multi-language support
- Progress saving (draft mode)

## License

This project is for educational purposes.
