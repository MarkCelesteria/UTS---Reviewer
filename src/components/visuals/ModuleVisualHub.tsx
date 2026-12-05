import React from 'react';
import { ModuleId } from '../../types/course';
import { CitizenshipSimulator, DigitalSelfVisualizer } from './PoliticalDigitalSimulators';
import { MemorySleepSimulator, GoalsMindsetSimulator } from './LearningGoalsSimulators';
import {
  EmotionTheorySimulator,
  RegulationAgpdSimulator,
  StressManagementSimulator
} from './EmotionStressSimulators';

interface ModuleVisualHubProps {
  moduleId: ModuleId;
}

export function ModuleVisualHub({ moduleId }: ModuleVisualHubProps) {
  switch (moduleId) {
    case '2-4':
      return <CitizenshipSimulator />;
    case '2-5':
      return <DigitalSelfVisualizer />;
    case '3-1':
      return <MemorySleepSimulator />;
    case '3-2':
      return <GoalsMindsetSimulator />;
    case '3-3-1':
      return <EmotionTheorySimulator />;
    case '3-3-2':
      return <RegulationAgpdSimulator />;
    case '3-3-3':
      return <StressManagementSimulator />;
    default:
      return null;
  }
}
