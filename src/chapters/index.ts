import { Lesson, LessonGroup } from './types';
import { part1Lessons } from './part1Foundations';
import { part2Lessons } from './part2LinearAndGD';
import { part3Lessons } from './part3MultivariateAndNormalEq';
import { part4Lessons } from './part4ProbabilisticML';
import { part5Lessons } from './part5PerceptronAndTheory';
import { part6Lessons } from './part6BayesianAndDensity';
import { part7Lessons } from './part7RegressionDeepDive';
import { part8Lessons } from './part8BasisRegularizationBiasVariance';
import { part9Lessons } from './part9ProbabilisticRegression';
import { part10Lessons } from './part10LinearClassifiers';
import { part11Lessons } from './part11SvmAndKernels';
import { part12Lessons } from './part12DecisionTrees';
import { part13Lessons } from './part13InstanceBased';
import { part14Lessons } from './part14FeatureSelection';

export const LESSON_GROUPS: LessonGroup[] = [
  { id: 'foundations', title: 'بخش اول · مبانی یادگیری ماشین' },
  { id: 'linear-gd', title: 'بخش دوم · رگرسیون خطی و کاهش گرادیان' },
  { id: 'multivariate-normal', title: 'بخش سوم · چندمتغیره و معادله نرمال' },
  { id: 'probabilistic-ml', title: 'بخش چهارم · مبانی احتمالاتی و درستنمایی' },
  { id: 'perceptron-theory', title: 'بخش پنجم · چارچوب نظری، پرسپترون و مطالعه موردی' },
  { id: 'bayesian-density', title: 'بخش ششم · برآورد چگالی، MLE توزیع‌ها، MAP و استنتاج بیزی' },
  { id: 'regression-deep-dive', title: 'بخش هفتم · صورت‌بندی رگرسیون، تحلیل خطا و همگرایی' },
  { id: 'basis-regularization-bias-variance', title: 'بخش هشتم · توابع پایه، منظم‌سازی ریج و بایاس-واریانس' },
  { id: 'probabilistic-regression-bayesian', title: 'بخش نهم · رگرسیون احتمالاتی، MLE، MAP و رگرسیون بیزی' },
  { id: 'linear-classifiers-perceptron-lda', title: 'بخش دهم · طبقه‌بندهای خطی، پرسپترون، LDA فیشر و چندکلاسه' },
  { id: 'svm-and-kernel-methods', title: 'بخش یازدهم · ماشین بردار پشتیبان (SVM) و روش‌های کرنل' },
  { id: 'decision-trees', title: 'بخش دوازدهم · درخت تصمیم (Decision Tree)، ID3، هرس و ویژگی‌های عددی' },
  { id: 'instance-based', title: 'بخش سیزدهم · یادگیری مبتنی بر نمونه (kNN، KDE، Parzen و رگرسیون محلی)' },
  { id: 'feature-selection', title: 'بخش چهاردهم · انتخاب ویژگی (Feature Selection)، Filter، Wrapper و SFS/SBE' },
];

export const ALL_LESSONS: Lesson[] = [
  ...part1Lessons,
  ...part2Lessons,
  ...part3Lessons,
  ...part4Lessons,
  ...part5Lessons,
  ...part6Lessons,
  ...part7Lessons,
  ...part8Lessons,
  ...part9Lessons,
  ...part10Lessons,
  ...part11Lessons,
  ...part12Lessons,
  ...part13Lessons,
  ...part14Lessons,
];
