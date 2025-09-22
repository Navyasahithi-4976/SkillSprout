import React, { useState, useEffect } from 'react';
import { Play, Star, Clock, Users, Award, BookOpen, Target, Droplet, Shapes } from 'lucide-react';
import MathGame from './games/MathGame';
import ScienceQuiz from './games/ScienceQuiz';
import PhysicsSimulator from './games/PhysicsSimulator';
import ChemMixer from './games/ChemMixer';
import GeometryExplorer from './games/GeometryExplorer';
import GradeSelector from './GradeSelector';
import { useTranslation } from '../hooks/useTranslation';
import { useAdaptiveDifficultyContext } from '../contexts/AdaptiveDifficultyContext';
import DifficultyIndicator from './ui/DifficultyIndicator';
import WaterSortPuzzle from './games/WaterSortPuzzle';

interface GameHubProps {
  currentUser: string;
  onBack?: () => void;
}

interface Game {
  id: string;
  title: string;
  description: string;
  subject: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  estimatedTime: string;
  points: number;
  players: number;
  rating: number;
  color: string;
  icon: React.ReactNode;
  grades: number[];
  topics?: string[];
}

const GameHub: React.FC<GameHubProps> = ({ currentUser }) => {
  const { t } = useTranslation();
  const [selectedGame, setSelectedGame] = useState<string | null>(null);
  const [selectedGrade, setSelectedGrade] = useState<number | null>(null);
  const { currentDifficulty, getRecommendedGrade, getSkillSuggestions } = useAdaptiveDifficultyContext();
  const recommendedGrade = getRecommendedGrade ? getRecommendedGrade() : { grade: 6, confidence: 0 };
  const skillSuggestions = getSkillSuggestions ? getSkillSuggestions() : [];

  const handleGradeSelect = (grade: number) => {
    setSelectedGrade(grade);
    console.log(`Selected grade: ${grade}`);
  };

  // Auto-select recommended grade if none selected
  useEffect(() => {
    if (!selectedGrade && recommendedGrade?.grade) {
      setSelectedGrade(recommendedGrade.grade);
    }
  }, [recommendedGrade, selectedGrade]);

  const handlePlayGame = (gameId: string) => {
    setSelectedGame(gameId);
  };

  const handleBackToHub = React.useCallback(() => {
    setSelectedGame(null);
  }, []);

  // Game definitions
  const games: Game[] = [
    {
      id: 'math-quest',
      title: t('mathQuest'),
      description: t('mathQuestDescription'),
      subject: 'Mathematics',
      difficulty: 'Medium',
      estimatedTime: '15-20 min',
      points: 100,
      players: 1245,
      rating: 4.7,
      color: 'bg-blue-100 text-blue-800',
      icon: <BookOpen className="w-6 h-6" />,
      grades: [6, 7, 8, 9, 10],
      topics: ['Algebra', 'Geometry', 'Arithmetic']
    },
    {
      id: 'science-quiz',
      title: t('scienceQuiz'),
      description: t('scienceQuizDescription'),
      subject: 'Science',
      difficulty: 'Medium',
      estimatedTime: '10-15 min',
      points: 80,
      players: 987,
      rating: 4.5,
      color: 'bg-green-100 text-green-800',
      icon: <Award className="w-6 h-6" />,
      grades: [7, 8, 9, 10, 11, 12],
      topics: ['Biology', 'Chemistry', 'Physics']
    },
    {
      id: 'physics-simulator',
      title: t('physicsSimulator'),
      description: t('physicsSimulatorDescription'),
      subject: 'Physics',
      difficulty: 'Hard',
      estimatedTime: '20-30 min',
      points: 150,
      players: 756,
      rating: 4.8,
      color: 'bg-purple-100 text-purple-800',
      icon: <Target className="w-6 h-6" />,
      grades: [9, 10, 11, 12],
      topics: ['Mechanics', 'Electromagnetism', 'Thermodynamics']
    },
    {
      id: 'chem-mixer',
      title: t('chemMixer'),
      description: t('chemMixerDescription'),
      subject: 'Chemistry',
      difficulty: 'Medium',
      estimatedTime: '15-25 min',
      points: 120,
      players: 543,
      rating: 4.6,
      color: 'bg-yellow-100 text-yellow-800',
      icon: <Droplet className="w-6 h-6" />,
      grades: [8, 9, 10, 11, 12],
      topics: ['Elements', 'Compounds', 'Reactions']
    },
    {
      id: 'geometry-explorer',
      title: t('geometryExplorer'),
      description: t('geometryExplorerDescription'),
      subject: 'Mathematics',
      difficulty: 'Easy',
      estimatedTime: '10-20 min',
      points: 90,
      players: 876,
      rating: 4.4,
      color: 'bg-red-100 text-red-800',
      icon: <Shapes className="w-6 h-6" />,
      grades: [6, 7, 8, 9],
      topics: ['Shapes', 'Angles', 'Measurements']
    },
    {
      id: 'water-sort',
      title: t('waterSortPuzzle'),
      description: t('waterSortPuzzleDescription'),
      subject: 'Logic',
      difficulty: 'Easy',
      estimatedTime: '5-15 min',
      points: 70,
      players: 1200,
      rating: 4.9,
      color: 'bg-cyan-100 text-cyan-800',
      icon: <Droplet className="w-6 h-6" />,
      grades: [6, 7, 8, 9, 10, 11, 12],
      topics: ['Logic', 'Patterns', 'Problem Solving']
    }
  ];

  // Game components mapping
  const gameComponents: { [key: string]: React.ReactNode } = {
    'math-quest': <MathGame onBack={handleBackToHub} currentUser={currentUser} />,
    'science-quiz': <ScienceQuiz onBack={handleBackToHub} currentUser={currentUser} />,
    'physics-simulator': <PhysicsSimulator onBack={handleBackToHub} currentUser={currentUser} />,
    'chem-mixer': <ChemMixer onBack={handleBackToHub} currentUser={currentUser} />,
    'geometry-explorer': <GeometryExplorer onBack={handleBackToHub} currentUser={currentUser} />,
    'water-sort': <WaterSortPuzzle onBack={handleBackToHub} currentUser={currentUser} />
  };

  // If a game is selected, render that game
  if (selectedGame && gameComponents[selectedGame]) {
    return <div className="min-h-screen bg-gray-50">{gameComponents[selectedGame]}</div>;
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-indigo-100 p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold text-gray-900">{t('games')}</h1>
            <div className="flex items-center space-x-4">
              <GradeSelector
                selectedGrade={selectedGrade}
                onGradeSelect={handleGradeSelect}
                recommendedGrade={recommendedGrade.grade}
              />
              <DifficultyIndicator difficulty={currentDifficulty} />
            </div>
          </div>

        {/* Skill Suggestions */}
        {skillSuggestions.length > 0 && (
          <div className="mb-6 p-4 bg-yellow-50 border-l-4 border-yellow-400 rounded">
            <h3 className="text-yellow-800 font-medium mb-2">{t('skillSuggestions')}</h3>
            <div className="flex flex-wrap gap-2">
              {skillSuggestions.map((skill, index) => (
                <span
                  key={index}
                  className="px-3 py-1 text-sm bg-yellow-100 text-yellow-800 rounded-full"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Games Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {games
            .filter(game => !selectedGrade || game.grades.includes(selectedGrade))
            .map((game) => (
              <div key={game.id} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-2 rounded-lg ${game.color}`}>
                      {game.icon}
                    </div>
                    <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-800">
                      {game.difficulty}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{game.title}</h3>
                  <p className="text-gray-600 mb-4">{game.description}</p>
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <span className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {game.estimatedTime}
                    </span>
                    <span className="flex items-center">
                      <Users className="w-4 h-4 mr-1" />
                      {game.players.toLocaleString()}
                    </span>
                    <span className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-400 mr-1" />
                      {game.rating}
                    </span>
                  </div>
                  <button
                    onClick={() => handlePlayGame(game.id)}
                    className="w-full flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                  >
                    <Play className="w-4 h-4 mr-2" />
                    {t('playNow')}
                  </button>
                </div>
              </div>
            ))}
        </div>

        {/* Quick Stats */}
        <div className="bg-white rounded-xl shadow-sm p-6 mt-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">{t('quickStats')}</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">24</div>
              <div className="text-sm text-gray-600">{t('gamesPlayed')}</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">1,250</div>
              <div className="text-sm text-gray-600">{t('totalPoints')}</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">85%</div>
              <div className="text-sm text-gray-600">{t('accuracy')}</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">7</div>
              <div className="text-sm text-gray-600">{t('streak')}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameHub;
