import { Lesson, LessonGroup } from './types';
import { part1Lessons } from './part1Foundations';
import { part2Lessons } from './part2LinearAndGD';
import { part3Lessons } from './part3MultivariateAndNormalEq';
import { part4Lessons } from './part4ProbabilisticML';

export const LESSON_GROUPS: LessonGroup[] = [
  { id: 'foundations', title: 'بخش اول · مبانی یادگیری ماشین' },
  { id: 'linear-gd', title: 'بخش دوم · رگرسیون خطی و کاهش گرادیان' },
  { id: 'multivariate-normal', title: 'بخش سوم · چندمتغیره و معادله نرمال' },
  { id: 'probabilistic-ml', title: 'بخش چهارم · مبانی احتمالاتی و درستنمایی' },
];

export const ALL_LESSONS: Lesson[] = [
  ...part1Lessons,
  ...part2Lessons,
  ...part3Lessons,
  ...part4Lessons,
];
