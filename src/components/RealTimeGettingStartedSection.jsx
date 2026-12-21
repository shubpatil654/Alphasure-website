import React from 'react';
import { MessageCircleMore, FileText, Users } from 'lucide-react';
import GettingStartedSection from './GettingStartedSection';

const REALTIME_STEPS = [
  {
    number: 1,
    threshold: 12,
    title: "Let's Talk",
    description: 'We understand your business and your processes.',
    icon: MessageCircleMore
  },
  {
    number: 2,
    threshold: 50,
    title: 'Review',
    description:
      'Our experts conduct a complimentary review of your existing accounts and highlight any improvements to your books and processes.',
    icon: FileText
  },
  {
    number: 3,
    threshold: 88,
    title: "You're Ready to Go",
    description:
      'Meet your dedicated team, complete a hassle-free onboarding, and leave your accounting and compliance to us.',
    icon: Users
  }
];

export default function RealTimeGettingStartedSection({ onOpenModal }) {
  return <GettingStartedSection onOpenModal={onOpenModal} steps={REALTIME_STEPS} />;
}
