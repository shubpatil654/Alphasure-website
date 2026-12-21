import React from 'react';
import { MessageCircleMore, FileText, Users } from 'lucide-react';
import GettingStartedSection from './GettingStartedSection';

const CONTROLLER_STEPS = [
  {
    number: 1,
    threshold: 12,
    title: 'Understand',
    description:
      'We take the time to understand your business, existing finance function, and management reporting needs.',
    icon: MessageCircleMore
  },
  {
    number: 2,
    threshold: 50,
    title: 'Evaluate',
    description:
      'Our experts conduct a comprehensive review of your accounting processes, internal controls, and financial reporting.',
    icon: FileText
  },
  {
    number: 3,
    threshold: 88,
    title: 'Elevate',
    description:
      'Your dedicated Controller partners with your team to improve processes, strengthen controls, and provide strategic financial insights.',
    icon: Users
  }
];

export default function ControllerGettingStartedSection({ onOpenModal }) {
  return <GettingStartedSection onOpenModal={onOpenModal} steps={CONTROLLER_STEPS} />;
}
