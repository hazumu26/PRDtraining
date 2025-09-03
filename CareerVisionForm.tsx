import React, { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';

interface CareerVisionFormData {
  longTerm: {
    role: string;
    requiredSkills: string[];
    requiredExperience: string;
  };
  midTerm: {
    targetState: string;
    achievements: string[];
    skills: string[];
  };
}

const CareerVisionForm: React.FC = () => {
  const { control, handleSubmit, formState: { errors } } = useForm<CareerVisionFormData>();
  const [currentStep, setCurrentStep] = useState<'longTerm' | 'midTerm'>('longTerm');

  const onSubmit = (data: CareerVisionFormData) => {
    console.log(data);
    // TODO: データの保存処理を実装
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <div className="mb-8">
        <div className="flex justify-between mb-4">
          <button
            onClick={() => setCurrentStep('longTerm')}
            className={`px-4 py-2 rounded ${
              currentStep === 'longTerm'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-700'
            }`}
          >
            長期目標
          </button>
          <button
            onClick={() => setCurrentStep('midTerm')}
            className={`px-4 py-2 rounded ${
              currentStep === 'midTerm'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-700'
            }`}
          >
            中期目標
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        {currentStep === 'longTerm' ? (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold mb-4">長期目標の設定</h2>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                目指す役割/ポジション
              </label>
              <Controller
                name="longTerm.role"
                control={control}
                rules={{ required: '役割を選択してください' }}
                render={({ field }) => (
                  <select
                    {...field}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="">選択してください</option>
                    <option value="tech_lead">テックリード</option>
                    <option value="architect">アーキテクト</option>
                    <option value="manager">マネージャー</option>
                  </select>
                )}
              />
              {errors.longTerm?.role && (
                <p className="text-red-500 text-sm mt-1">{errors.longTerm.role.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                必要なスキル
              </label>
              <Controller
                name="longTerm.requiredSkills"
                control={control}
                rules={{ required: 'スキルを選択してください' }}
                render={({ field }) => (
                  <select
                    {...field}
                    multiple
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="leadership">リーダーシップ</option>
                    <option value="architecture">アーキテクチャ設計</option>
                    <option value="project_management">プロジェクト管理</option>
                    <option value="team_building">チームビルディング</option>
                  </select>
                )}
              />
              {errors.longTerm?.requiredSkills && (
                <p className="text-red-500 text-sm mt-1">{errors.longTerm.requiredSkills.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                必要な経験
              </label>
              <Controller
                name="longTerm.requiredExperience"
                control={control}
                rules={{ required: '経験を入力してください' }}
                render={({ field }) => (
                  <textarea
                    {...field}
                    className="w-full p-2 border rounded-md"
                    rows={4}
                    placeholder="必要な経験を入力してください"
                  />
                )}
              />
              {errors.longTerm?.requiredExperience && (
                <p className="text-red-500 text-sm mt-1">{errors.longTerm.requiredExperience.message}</p>
              )}
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold mb-4">中期目標の設定</h2>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                目標状態
              </label>
              <Controller
                name="midTerm.targetState"
                control={control}
                rules={{ required: '目標状態を選択してください' }}
                render={({ field }) => (
                  <select
                    {...field}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="">選択してください</option>
                    <option value="team_lead">チームリード</option>
                    <option value="senior_dev">シニア開発者</option>
                    <option value="project_lead">プロジェクトリード</option>
                  </select>
                )}
              />
              {errors.midTerm?.targetState && (
                <p className="text-red-500 text-sm mt-1">{errors.midTerm.targetState.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                達成したい成果
              </label>
              <Controller
                name="midTerm.achievements"
                control={control}
                rules={{ required: '成果を入力してください' }}
                render={({ field }) => (
                  <textarea
                    {...field}
                    className="w-full p-2 border rounded-md"
                    rows={4}
                    placeholder="達成したい成果を入力してください"
                  />
                )}
              />
              {errors.midTerm?.achievements && (
                <p className="text-red-500 text-sm mt-1">{errors.midTerm.achievements.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                必要なスキル
              </label>
              <Controller
                name="midTerm.skills"
                control={control}
                rules={{ required: 'スキルを選択してください' }}
                render={({ field }) => (
                  <select
                    {...field}
                    multiple
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="technical">技術力</option>
                    <option value="communication">コミュニケーション</option>
                    <option value="planning">計画立案</option>
                    <option value="mentoring">メンタリング</option>
                  </select>
                )}
              />
              {errors.midTerm?.skills && (
                <p className="text-red-500 text-sm mt-1">{errors.midTerm.skills.message}</p>
              )}
            </div>
          </div>
        )}

        <div className="mt-8 flex justify-between">
          <button
            type="button"
            onClick={() => setCurrentStep(currentStep === 'longTerm' ? 'midTerm' : 'longTerm')}
            className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
          >
            {currentStep === 'longTerm' ? '次へ' : '戻る'}
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            保存
          </button>
        </div>
      </form>
    </div>
  );
};

export default CareerVisionForm; 