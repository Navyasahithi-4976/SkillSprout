import React, { useState } from 'react';
import { TrendingUp, Calendar, Target, Award, BookOpen, Zap, Star, Clock } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'teacher' | 'admin';
  grade?: number;
  avatar?: string;
}

interface ProgressTrackerProps {
  currentUser: User | string | null; // Accept User object, string, or null
}

interface WeeklyData {
  week: string;
  xp: number;
  gamesPlayed: number;
  accuracy: number;
}

interface SubjectProgress {
  subject: string;
  currentLevel: number;
  xp: number;
  xpToNext: number;
  totalXP: number;
  color: string;
  recentActivities: string[];
}

const ProgressTracker: React.FC<ProgressTrackerProps> = ({ currentUser: user }) => {
  // Handle null/undefined user
  const userName = typeof user === 'string' ? user : user?.name || 'Student';

  // Handle case where currentUser is a string (for backward compatibility)
  const currentUser = typeof user === 'string' 
    ? { id: '1', name: user, email: '', role: 'student' as const } 
    : user;
  const { t } = useTranslation();
  const [selectedTimeRange, setSelectedTimeRange] = useState('month');
  const [selectedSubject, setSelectedSubject] = useState('all');

  const weeklyData: WeeklyData[] = [
    { week: 'Week 1', xp: 450, gamesPlayed: 12, accuracy: 78 },
    { week: 'Week 2', xp: 520, gamesPlayed: 15, accuracy: 82 },
    { week: 'Week 3', xp: 380, gamesPlayed: 10, accuracy: 85 },
    { week: 'Week 4', xp: 620, gamesPlayed: 18, accuracy: 88 }
  ];

  const subjectProgress: SubjectProgress[] = [
    {
      subject: 'Mathematics',
      currentLevel: 5,
      xp: 380,
      xpToNext: 120,
      totalXP: 1250,
      color: 'bg-blue-500',
      recentActivities: ['Completed algebra quiz', 'Solved 15 geometry problems', 'Watched calculus video']
    },
    {
      subject: 'Science',
      currentLevel: 4,
      xp: 290,
      xpToNext: 210,
      totalXP: 980,
      color: 'bg-green-500',
      recentActivities: ['Biology lab simulation', 'Chemistry quiz completed', 'Physics experiment']
    },
    {
      subject: 'Physics',
      currentLevel: 3,
      xp: 220,
      xpToNext: 280,
      totalXP: 720,
      color: 'bg-purple-500',
      recentActivities: ['Pendulum simulation', 'Force problems solved', 'Energy conservation quiz']
    },
    {
      subject: 'Chemistry',
      currentLevel: 2,
      xp: 150,
      xpToNext: 350,
      totalXP: 450,
      color: 'bg-orange-500',
      recentActivities: ['Periodic table quiz', 'Chemical reactions game', 'Atom structure study']
    }
  ];

  const achievements = [
    { title: 'Math Wizard', description: 'Complete 50 math problems', progress: 45, total: 50, icon: '🧮' },
    { title: 'Science Explorer', description: 'Play 25 science games', progress: 18, total: 25, icon: '🔬' },
    { title: 'Streak Master', description: 'Maintain 30-day streak', progress: 12, total: 30, icon: '🔥' },
    { title: 'Perfect Score', description: 'Get 100% on 10 quizzes', progress: 6, total: 10, icon: '🎯' }
  ];

  const totalXP = subjectProgress.reduce((sum, subject) => sum + subject.totalXP, 0);
  const averageAccuracy = weeklyData.reduce((sum, week) => sum + week.accuracy, 0) / weeklyData.length;

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              {userName}'s Progress
            </h1>
            <p className="text-gray-600">{t('trackYourLearning')}</p>
          </div>
          <select
            value={selectedTimeRange}
            onChange={(e) => setSelectedTimeRange(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="week">{t('thisWeek')}</option>
            <option value="month">{t('thisMonth')}</option>
            <option value="quarter">{t('thisQuarter')}</option>
            <option value="year">{t('thisYear')}</option>
          </select>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100">{t('totalXP')}</p>
                <p className="text-3xl font-bold">{totalXP.toLocaleString()}</p>
              </div>
              <Zap className="w-10 h-10 text-blue-200" />
            </div>
            <div className="mt-2 text-blue-100 text-sm">
              +{weeklyData[weeklyData.length - 1].xp} {t('thisWeek')}
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100">{t('accuracy')}</p>
                <p className="text-3xl font-bold">{averageAccuracy.toFixed(0)}%</p>
              </div>
              <Target className="w-10 h-10 text-green-200" />
            </div>
            <div className="mt-2 text-green-100 text-sm">
              +{(weeklyData[weeklyData.length - 1].accuracy - weeklyData[weeklyData.length - 2].accuracy).toFixed(0)}% {t('improvement')}
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100">{t('gamesPlayed')}</p>
                <p className="text-3xl font-bold">{weeklyData.reduce((sum, week) => sum + week.gamesPlayed, 0)}</p>
              </div>
              <BookOpen className="w-10 h-10 text-purple-200" />
            </div>
            <div className="mt-2 text-purple-100 text-sm">
              {weeklyData[weeklyData.length - 1].gamesPlayed} {t('thisWeek')}
            </div>
          </div>

          <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-100">{t('currentStreak')}</p>
                <p className="text-3xl font-bold">12</p>
              </div>
              <Calendar className="w-10 h-10 text-orange-200" />
            </div>
            <div className="mt-2 text-orange-100 text-sm">
              {t('days')}
            </div>
          </div>
        </div>

        {/* Weekly Progress Chart */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">{t('weeklyProgress')}</h3>
          <div className="space-y-4">
            {weeklyData.map((week) => (
              <div key={week.week} className="flex items-center space-x-4">
                <div className="w-20 text-sm text-gray-600">{week.week}</div>
                <div className="flex-1 grid grid-cols-3 gap-4">
                  <div className="bg-blue-50 rounded-lg p-3">
                    <div className="text-sm text-gray-600">XP</div>
                    <div className="text-lg font-semibold text-blue-600">{week.xp}</div>
                    <div className="w-full bg-blue-200 rounded-full h-2 mt-1">
                      <div
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${(week.xp / 700) * 100}%` }}
                      />
                    </div>
                  </div>
                  <div className="bg-green-50 rounded-lg p-3">
                    <div className="text-sm text-gray-600">{t('games')}</div>
                    <div className="text-lg font-semibold text-green-600">{week.gamesPlayed}</div>
                    <div className="w-full bg-green-200 rounded-full h-2 mt-1">
                      <div
                        className="bg-green-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${(week.gamesPlayed / 20) * 100}%` }}
                      />
                    </div>
                  </div>
                  <div className="bg-purple-50 rounded-lg p-3">
                    <div className="text-sm text-gray-600">{t('accuracy')}</div>
                    <div className="text-lg font-semibold text-purple-600">{week.accuracy}%</div>
                    <div className="w-full bg-purple-200 rounded-full h-2 mt-1">
                      <div
                        className="bg-purple-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${week.accuracy}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Subject Progress */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">{t('subjectProgress')}</h3>
          <div className="space-y-6">
            {subjectProgress.map((subject) => (
              <div key={subject.subject} className="space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="font-medium text-gray-900">{subject.subject}</h4>
                  <span className="text-sm text-gray-600">
                    Level {subject.currentLevel} • {subject.xp} / {subject.xp + subject.xpToNext} XP
                  </span>
                </div>
                
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className={`h-3 rounded-full ${subject.color} transition-all duration-300`}
                    style={{ width: `${(subject.xp / (subject.xp + subject.xpToNext)) * 100}%` }}
                  />
                </div>
                
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="text-sm font-medium text-gray-700 mb-2">{t('recentActivities')}</div>
                  <ul className="space-y-2">
                    {subject.recentActivities.map((activity, idx) => (
                      <li key={idx} className="text-sm text-gray-600 flex items-start">
                        <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 mr-2 flex-shrink-0" />
                        <span>{activity}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements Progress */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">{t('achievementProgress')}</h3>
          <div className="space-y-4">
            {achievements.map((achievement, index) => (
              <div key={index} className="border-2 border-gray-200 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <span className="text-2xl">{achievement.icon}</span>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">{achievement.title}</h4>
                    <p className="text-sm text-gray-600 mb-2">{achievement.description}</p>
                    
                    <div className="flex justify-between text-sm text-gray-600 mb-1">
                      <span>{achievement.progress}/{achievement.total}</span>
                      <span>{Math.round((achievement.progress / achievement.total) * 100)}%</span>
                    </div>
                    
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all duration-300 ${
                          achievement.progress === achievement.total ? 'bg-yellow-500' : 'bg-blue-500'
                        }`}
                        style={{ width: `${(achievement.progress / achievement.total) * 100}%` }}
                      />
                    </div>
                    
                    {achievement.progress === achievement.total && (
                      <div className="mt-2 flex items-center text-yellow-600 text-sm">
                        <Star className="w-4 h-4 mr-1" />
                        {t('completed')}!
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Study Time Analytics */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">{t('studyTimeAnalytics')}</h3>
          <div className="grid grid-cols-7 gap-2">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => (
              <div key={day} className="text-center">
                <div className="text-xs text-gray-600 mb-2">{day}</div>
                <div className="space-y-1">
                  {[45, 30, 60, 25, 50, 20, 35].map((minutes, timeIndex) => (
                    <div
                      key={timeIndex}
                      className={`h-3 rounded ${
                        minutes > 40 ? 'bg-green-500' :
                        minutes > 25 ? 'bg-yellow-500' :
                        'bg-gray-300'
                      }`}
                      title={`${minutes} minutes`}
                    />
                  ))}
                </div>
                <div className="text-xs text-gray-500 mt-1">{[45, 30, 60, 25, 50, 20, 35][index]}m</div>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between mt-4 text-sm text-gray-600">
            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-gray-300 rounded mr-2" />
                <span>{t('lessActive')}</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-yellow-500 rounded mr-2" />
                <span>{t('moderate')}</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-green-500 rounded mr-2" />
                <span>{t('veryActive')}</span>
              </div>
            </div>
            <span>{t('totalThisWeek')}: 4.5 {t('hours')}</span>
          </div>
        </div>
    </div>
  </div>
  );
};

export default ProgressTracker;
