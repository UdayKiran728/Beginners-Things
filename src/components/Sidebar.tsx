import React from 'react';
import { 
  PiggyBank, 
  TrendingUp, 
  CreditCard, 
  Home, 
  GraduationCap, 
  Car,
  Shield,
  Calculator
} from 'lucide-react';

interface QuickTopic {
  id: string;
  title: string;
  icon: React.ReactNode;
  description: string;
  question: string;
}

const quickTopics: QuickTopic[] = [
  {
    id: 'budgeting',
    title: 'Budgeting',
    icon: <Calculator className="w-5 h-5" />,
    description: 'Create and manage budgets',
    question: 'How can I create an effective monthly budget?'
  },
  {
    id: 'savings',
    title: 'Savings',
    icon: <PiggyBank className="w-5 h-5" />,
    description: 'Build your savings strategy',
    question: 'What are the best ways to save money each month?'
  },
  {
    id: 'investing',
    title: 'Investing',
    icon: <TrendingUp className="w-5 h-5" />,
    description: 'Grow your wealth',
    question: 'How do I start investing with a small amount of money?'
  },
  {
    id: 'debt',
    title: 'Debt Management',
    icon: <CreditCard className="w-5 h-5" />,
    description: 'Pay off debts strategically',
    question: 'What\'s the best strategy for paying off credit card debt?'
  },
  {
    id: 'mortgage',
    title: 'Home Buying',
    icon: <Home className="w-5 h-5" />,
    description: 'Navigate real estate',
    question: 'How much house can I afford with my income?'
  },
  {
    id: 'education',
    title: 'Education Planning',
    icon: <GraduationCap className="w-5 h-5" />,
    description: 'Plan for education costs',
    question: 'How should I save for my child\'s college education?'
  },
  {
    id: 'auto',
    title: 'Auto Financing',
    icon: <Car className="w-5 h-5" />,
    description: 'Car loans and leasing',
    question: 'Should I lease or buy a car?'
  },
  {
    id: 'insurance',
    title: 'Insurance',
    icon: <Shield className="w-5 h-5" />,
    description: 'Protect your assets',
    question: 'What types of insurance do I need?'
  }
];

interface SidebarProps {
  onTopicSelect?: (question: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ onTopicSelect }) => {
  return (
    <aside className="hidden lg:block w-80 bg-white shadow-sm border-r border-gray-200 overflow-y-auto">
      <div className="p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Topics</h2>
        <p className="text-sm text-gray-600 mb-6">
          Select a topic below to get started with expert financial advice.
        </p>
        
        <div className="space-y-3">
          {quickTopics.map((topic) => (
            <button
              key={topic.id}
              onClick={() => onTopicSelect?.(topic.question)}
              className="w-full text-left p-4 rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all duration-200 group"
            >
              <div className="flex items-start space-x-3">
                <div className="text-blue-600 group-hover:text-blue-700 mt-0.5">
                  {topic.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-gray-900 text-sm mb-1">
                    {topic.title}
                  </h3>
                  <p className="text-xs text-gray-500 line-clamp-2">
                    {topic.description}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
        
        <div className="mt-8 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-100">
          <h3 className="text-sm font-medium text-blue-900 mb-2">Pro Tip</h3>
          <p className="text-xs text-blue-700">
            Start with budgeting and savings before exploring investment options. 
            Building a solid financial foundation is key to long-term success.
          </p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;