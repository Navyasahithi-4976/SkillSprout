import React from 'react';
import { useTranslation } from '../hooks/useTranslation';

interface GradeSelectorProps {
  selectedGrade: number | null;
  onGradeSelect: (grade: number) => void;
  recommendedGrade?: number;
}

const GradeSelector: React.FC<GradeSelectorProps> = ({ 
  selectedGrade, 
  onGradeSelect,
  recommendedGrade 
}) => {
  const { t } = useTranslation();
  const grades = Array.from({ length: 7 }, (_, i) => i + 6); // Grades 6-12

  return (
    <div className="mb-8">
      <h3 className="text-lg font-medium text-gray-900 mb-4">
        {t('selectGrade') || 'Select Your Grade'}
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2">
        {grades.map((grade) => (
          <button
            key={grade}
            onClick={() => onGradeSelect(grade)}
            className={`py-3 px-2 rounded-lg text-center transition-colors ${
              selectedGrade === grade
                ? 'bg-blue-600 text-white'
                : recommendedGrade === grade
                ? 'bg-blue-100 text-blue-700 border-2 border-blue-300 font-medium'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            Grade {grade}
          </button>
        ))}
      </div>
    </div>
  );
};

export default GradeSelector;
