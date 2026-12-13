import React from 'react';
import { InlineMath, MathBlock } from '../components/MathText';
import {
  SampleQ1Diagram,
  SampleQ2Diagram,
  SampleQ3Diagram,
  SampleQ4Diagram,
  SampleQ5Diagram,
  SampleQ6Diagram,
  SampleQ7PlaUpdateDiagram,
  SampleQ8MatrixShapeDiagram,
  SampleQ9HyperplaneTestDiagram,
  SampleQ10MultinomialSimplexDiagram,
  SampleQ11GaussianMapPrecisionDiagram,
  SampleQ12BetaPredictiveDiagram,
  SampleQ13VarianceBiasBetaDiagram,
  SampleQ14ParaboloidAndTermsDiagram,
  SampleQ15OutlierL1vsL2Diagram,
  SampleQ16OlsDeviationsTableDiagram,
  SampleQ17ErrorDecompCurveDiagram,
  SampleQ18RidgeEigenShiftDiagram,
  SampleQ19BiasVarianceNoiseDiagram,
  SampleQ20SineCaseStudyComparisonDiagram,
  SampleQ21GaussianMleMapShiftDiagram,
  SampleQ22BayesianPredictiveUncertaintyDiagram,
  SampleQ23PerceptronBoundaryDistanceDiagram,
  SampleQ24FisherLdaScatterCriterionDiagram,
  SampleQ25SvmMarginAndHingeDiagram,
  SampleQ26KernelGramAndRidgeDiagram,
  SampleQ27EntropyGainAndThresholdDiagram,
  SampleQ28PruningAndAxisBoundaryDiagram,
  SampleQ29DensityAndParzenKnnDiagram,
  SampleQ30LocalLinearVsKernelExtrapolationDiagram,
  SampleQ31PearsonNonlinearAndXorDiagram,
  SampleQ32SfsTraceAndLeakagePipelineDiagram,
} from '../components/diagrams/SampleQuestionsDiagrams';

export interface QuestionItem {
  id: string;
  groupId:
    | 'foundations'
    | 'linear-gd'
    | 'multivariate-normal'
    | 'probabilistic-ml'
    | 'perceptron-theory'
    | 'bayesian-density'
    | 'regression-deep-dive'
    | 'basis-regularization-bias-variance'
    | 'probabilistic-regression-bayesian'
    | 'linear-classifiers-perceptron-lda'
    | 'svm-and-kernel-methods'
    | 'decision-trees'
    | 'instance-based'
    | 'feature-selection';
  topicLabel: string;
  question: React.ReactNode;
  options: [React.ReactNode, React.ReactNode, React.ReactNode, React.ReactNode];
  correctIndex: 0 | 1 | 2 | 3;
  solution: React.ReactNode;
}

const KeyFormulaBox: React.FC<{ title?: string; children: React.ReactNode }> = ({
  title = 'فرمول یا اصل کلیدی که باید یادتان باشد',
  children,
}) => (
  <div className="rounded-xl border border-sky-200 bg-sky-50/75 px-5 py-4 text-[16px] text-slate-900 space-y-2.5">
    <div className="font-bold text-blue-800">{title}:</div>
    <div className="leading-9 space-y-2">{children}</div>
  </div>
);

export const QUESTION_BANK: QuestionItem[] = [
  // ==================== SECTION 1: FOUNDATIONS ====================
  {
    id: 'q-f1',
    groupId: 'foundations',
    topicLabel: 'مقدمه یادگیری ماشین',
    question: (
      <span>
        کدام عبارت تفاوت اصلی میان <strong>تعمیم‌پذیری (Generalization)</strong> و{' '}
        <strong>آموزش (Training)</strong> را به درستی بیان می‌کند؟
      </span>
    ),
    options: [
      'تعمیم‌پذیری یعنی کاهش خطا روی داده‌های آموزشی با تکرار بیشتر حلقه یادگیری',
      'تعمیم‌پذیری یعنی توانایی مدل در پیش‌بینی دقیق روی داده‌های جدیدی که در آموزش ندیده است',
      'تعمیم‌پذیری یعنی تبدیل ویژگی‌های عددی به برچسب‌های گسسته در مرحله استنتاج',
      'تعمیم‌پذیری فقط در یادگیری بدون نظارت معنا دارد و در رگرسیون وجود ندارد',
    ],
    correctIndex: 1,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox title="اصل کلیدی که باید یادتان باشد">
          <strong>آموزش (Training)</strong> = یاد گرفتن الگو از داده‌های دیده‌شده؛{' '}
          <strong>تعمیم‌پذیری (Generalization)</strong> = درست جواب دادن روی داده‌های جدید و دیده‌نشده در مرحله استنتاج (Inference).
        </KeyFormulaBox>
        <p>
          <strong>توضیح کامل برای درک بهتر:</strong> تصور کنید یک دانش‌آموز پاسخ سؤالات جزوه را خط‌به‌خط حفظ کرده است، اما وقتی در امتحان سؤالی با عددهای جدید می‌بیند نمی‌تواند حل کند. مدل یادگیری ماشین هم اگر فقط روی جدول آموزش خطای کمی داشته باشد (که در گزینه اول آمده)، لزوماً مدل خوبی نیست.
        </p>
        <p>
          هدف واقعی ما در یادگیری ماشین این است که مدل <em>قانون کلی</em> پشت داده‌ها را کشف کند تا برای هر داده جدیدی که تا به حال ندیده است نیز پیش‌بینی دقیقی بدهد. به همین دلیل <strong>گزینه ۲</strong> دقیقاً درست است. گزینه ۳ توضیحِ اشتباهِ دسته‌بندی است و گزینه ۴ هم غلط است چون تعمیم‌پذیری هدف اصلی همه شاخه‌های یادگیری ماشین (از جمله رگرسیون) است.
        </p>
      </div>
    ),
  },
  {
    id: 'q-f2',
    groupId: 'foundations',
    topicLabel: 'انواع یادگیری ماشین',
    question: (
      <span>
        در یک پروژه پزشکی، داده‌های بیماران بدون هیچ برچسب بیماری در اختیار ما قرار گرفته‌اند و می‌خواهیم بیماران دارای الگوهای علائم مشابه را در گروه‌های مجزا قرار دهیم. این مسئله در کدام دسته قرار می‌گیرد و مفهوم خروجی آن چیست؟
      </span>
    ),
    options: [
      'یادگیری نظارت‌شده از نوع رگرسیون با خروجی پیوسته',
      'یادگیری نظارت‌شده از نوع دسته‌بندی با مرز تصمیم خطی',
      'یادگیری بدون نظارت از نوع خوشه‌بندی (Clustering) بدون برچسب از پیش تعیین‌شده',
      'یادگیری تقویتی با بازخورد مستقیم روی هر بیمار',
    ],
    correctIndex: 2,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox title="قاعده تشخیص نوع مسئله">
          آیا برچسب (<InlineMath math="y" />) داریم؟ اگر <strong>بله</strong> ← یادگیری نظارت‌شده (عدد پیوسته = رگرسیون، دسته گسسته = دسته‌بندی). اگر <strong>خیر</strong> ← یادگیری بدون نظارت (گروه‌بندی بر اساس شباهت = خوشه‌بندی / Clustering).
        </KeyFormulaBox>
        <p>
          <strong>توضیح گام‌به‌گام:</strong>
        </p>
        <ul className="list-disc pr-5 space-y-1.5">
          <li>
            <strong>گام ۱:</strong> صورت سؤال صراحتاً می‌گوید داده‌ها <em>«بدون هیچ برچسب بیماری»</em> هستند؛ یعنی ستون پاسخ (<InlineMath math="y" />) نداریم. همین تک‌کلمه تکلیف را روشن می‌کند: مسئله قطعاً از نوع <strong>یادگیری بدون نظارت (Unsupervised Learning)</strong> است. پس گزینه‌های ۱ و ۲ که نام «نظارت‌شده» دارند خط می‌خورند.
          </li>
          <li>
            <strong>گام ۲:</strong> می‌خواهیم بیماران را بر اساس شباهت علائمشان در گروه‌های جداگانه بگذاریم. در فضای ویژگی (Feature Space)، پیدا کردن دسته‌های طبیعی و نقاط نزدیک به هم بدون داشتن برچسب قبلی، دقیقاً تعریف <strong>خوشه‌بندی (Clustering)</strong> است (گزینه ۳).
          </li>
        </ul>
      </div>
    ),
  },
  {
    id: 'q-f3',
    groupId: 'foundations',
    topicLabel: 'طراحی سیستم یادگیرنده',
    question: (
      <span>
        در طراحی یک برنامه بازی چکرز (Checkers) که فقط در پایان هر دست بازی می‌فهمد برنده شده یا بازنده، کدام چالش رخ می‌دهد و تفاوت توزیع داده‌های آموزشی با محیط واقعی چه نام دارد؟
      </span>
    ),
    options: [
      'بازخورد مستقیم و مسئله همگرایی (Convergence)',
      'مسئله تخصیص اعتبار (Credit Assignment) در بازخورد غیرمستقیم و تغییر توزیع (Distribution Shift)',
      'مسئله بدطرح (Ill-posed Problem) و نرمال‌سازی میانگین',
      'واگرایی گرادیان و خطای Numerical Underflow',
    ],
    correctIndex: 1,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox title="چارچوب طراحی سیستم یادگیرنده">
          هر سیستم یادگیرنده سه رکن دارد: <strong>وظیفه (<InlineMath math="T" />)</strong>، <strong>تجربه (<InlineMath math="E" />)</strong> و <strong>معیار عملکرد (<InlineMath math="P" />)</strong>.
        </KeyFormulaBox>
        <p>
          <strong>توضیح کامل:</strong> وقتی در حین بازی کسی پس از هر حرکت به برنامه نمی‌گوید «این حرکت خوب بود یا بد»، و برنامه فقط در پایان بازی (مثلاً بعد از ۳۰ حرکت) می‌فهمد برنده شده یا باخته، به این وضعیت <strong>بازخورد غیرمستقیم (Indirect Feedback)</strong> می‌گوییم. در این حالت، چالش سخت برنامه این است که بفهمد کدام حرکتِ وسط بازی باعث برد یا باخت شد؛ به این چالش <strong>مسئله تخصیص اعتبار (Credit Assignment Problem)</strong> می‌گویند.
        </p>
        <p>
          از طرف دیگر، اگر تجربه (<InlineMath math="E" />) که برنامه روی آن تمرین کرده با محیط واقعیِ امتحانش (<InlineMath math="P" />) فرق داشته باشد (مثلاً فقط مقابل خودش تمرین کرده ولی حالا با انسان‌ها بازی می‌کند)، به این شکاف میان داده‌های آموزش و محیط واقعی <strong>تغییر توزیع (Distribution Shift)</strong> گفته می‌شود. بنابراین <strong>گزینه ۲</strong> هر دو بخش سؤال را دقیق پوشش می‌دهد.
        </p>
      </div>
    ),
  },

  // ==================== SECTION 2: LINEAR REGRESSION & GD ====================
  {
    id: 'q-lg1',
    groupId: 'linear-gd',
    topicLabel: 'مبانی رگرسیون و تابع هزینه',
    question: (
      <span>
        سه نقطه داده <InlineMath math="(0, 1)" />، <InlineMath math="(1, 3)" /> و <InlineMath math="(2, 5)" /> داده شده است (<InlineMath math="m = 3" />). مقدار تابع هزینه{' '}
        <InlineMath math="J(\theta_0, \theta_1) = \frac{1}{2m}\sum_{i=1}^m (h_\theta(x^{(i)}) - y^{(i)})^2" />{' '}
        برای <InlineMath math="\theta_0 = 0" /> و <InlineMath math="\theta_1 = 2" /> چقدر است؟
      </span>
    ),
    options: [
      <span key="o0" dir="ltr" className="font-mono">J(0, 2) = 0</span>,
      <span key="o1" dir="ltr" className="font-mono">J(0, 2) = 0.5</span>,
      <span key="o2" dir="ltr" className="font-mono">J(0, 2) = 1.0</span>,
      <span key="o3" dir="ltr" className="font-mono">J(0, 2) = 1.5</span>,
    ],
    correctIndex: 1,
    solution: (
      <div className="space-y-4 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <div>
            ۱) معادله خط فرضیه:
            <div dir="ltr" className="text-center py-1.5">
              <InlineMath math="h_\theta(x) = \theta_0 + \theta_1 x" />
            </div>
          </div>
          <div>
            ۲) فرمول تابع هزینه (دقت کنید که در مخرج <strong>۲ برابر تعداد نمونه‌ها</strong> یعنی <InlineMath math="2m" /> قرار دارد و هر خطا به <strong>توان ۲</strong> می‌رسد):
            <div dir="ltr" className="text-center py-1.5">
              <InlineMath math="J(\theta_0, \theta_1) = \frac{1}{2m} \sum_{i=1}^{m} \left( h_\theta(x^{(i)}) - y^{(i)} \right)^2" />
            </div>
          </div>
        </KeyFormulaBox>
        <p>
          <strong>گام ۱ (ساخت تابع خط فرضیه):</strong> مقادیر داده‌شده در سؤال یعنی <InlineMath math="\theta_0 = 0" /> و <InlineMath math="\theta_1 = 2" /> را در معادله خط قرار می‌دهیم:
        </p>
        <MathBlock math="h_\theta(x) = 0 + 2x = 2x" />
        <p>
          <strong>گام ۲ (محاسبه پیش‌بینی مدل و خطا برای هر نقطه):</strong> در اینجا <InlineMath math="m = 3" /> نقطه داریم. برای هر نقطه، <InlineMath math="x" /> را به خط <InlineMath math="2x" /> می‌دهیم، سپس پاسخ واقعی (<InlineMath math="y" />) را از آن کم می‌کنیم و برای از بین رفتن علامت منفی، به توان ۲ می‌رسانیم:
        </p>
        <ul className="list-disc pr-5 space-y-1.5">
          <li>نقطه اول <InlineMath math="(0, 1)" />: پیش‌بینی <InlineMath math="h_\theta(0) = 2(0) = 0" /> ← خطا: <InlineMath math="0 - 1 = -1" /> ← مربع خطا: <InlineMath math="(-1)^2 = 1" /></li>
          <li>نقطه دوم <InlineMath math="(1, 3)" />: پیش‌بینی <InlineMath math="h_\theta(1) = 2(1) = 2" /> ← خطا: <InlineMath math="2 - 3 = -1" /> ← مربع خطا: <InlineMath math="(-1)^2 = 1" /></li>
          <li>نقطه سوم <InlineMath math="(2, 5)" />: پیش‌بینی <InlineMath math="h_\theta(2) = 2(2) = 4" /> ← خطا: <InlineMath math="4 - 5 = -1" /> ← مربع خطا: <InlineMath math="(-1)^2 = 1" /></li>
        </ul>
        <p>
          <strong>گام ۳ (جمع زدن و تقسیم بر <InlineMath math="2m = 2 \times 3 = 6" />):</strong>
        </p>
        <MathBlock math="J(0, 2) = \frac{1}{2 \times 3} \left[ 1 + 1 + 1 \right] = \frac{3}{6} = 0.5" />
        <p>
          <strong>شهود تصویری:</strong> همان‌طور که در نمودار زیر می‌بینید، خط نارنجی (<InlineMath math="2x" />) در همه نقاط دقیقاً ۱ واحد پایین‌تر از نقاط واقعی است. اگر عرض از مبدأ را ۱ واحد بالا ببریم (<InlineMath math="\theta_0 = 1" />)، خط آبی (<InlineMath math="1 + 2x" />) دقیقاً از هر سه نقطه رد می‌شود و هزینه صفر می‌شود.
        </p>
        <SampleQ1Diagram />
      </div>
    ),
  },
  {
    id: 'q-lg2',
    groupId: 'linear-gd',
    topicLabel: 'الگوریتم Gradient Descent',
    question: (
      <span>
        روی سه نقطه <InlineMath math="(1, 1)" />، <InlineMath math="(1, 1)" /> و <InlineMath math="(4, 4)" /> مدل{' '}
        <InlineMath math="h_\theta(x) = \theta_1 x" /> (با <InlineMath math="\theta_0 = 0" />) را آموزش می‌دهیم. اگر از{' '}
        <InlineMath math="\theta_1 = 0" /> با نرخ یادگیری <InlineMath math="\alpha = 0.1" /> شروع کنیم، مقدار{' '}
        <InlineMath math="\theta_1" /> و هزینه جدید <InlineMath math="J(\theta_1)" /> پس از <strong>یک گام</strong> Gradient Descent کدام است؟
      </span>
    ),
    options: [
      <InlineMath key="o0" math="\theta_1 = 0.6, \quad J = 0.48" />,
      <InlineMath key="o1" math="\theta_1 = -0.6, \quad J = 7.68" />,
      <InlineMath key="o2" math="\theta_1 = 0.3, \quad J = 1.47" />,
      <InlineMath key="o3" math="\theta_1 = 1.0, \quad J = 0.00" />,
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-4 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <div>
            ۱) قانون به‌روزرسانی Gradient Descent:
            <div dir="ltr" className="text-center py-1.5">
              <InlineMath math="\theta_1 := \theta_1 - \alpha \frac{dJ}{d\theta_1}" />
            </div>
          </div>
          <div>
            ۲) فرمول مستقیم مشتق تابع هزینه نسبت به <InlineMath math="\theta_1" /> (در این مشتق، <InlineMath math="\frac{1}{2}" /> با توان ۲ ساده می‌شود و <InlineMath math="x^{(i)}" /> از مشتق درونی بیرون می‌آید):
            <div dir="ltr" className="text-center py-1.5">
              <InlineMath math="\frac{\partial J}{\partial \theta_1} = \frac{1}{m}\sum_{i=1}^{m}\left(h_\theta(x^{(i)}) - y^{(i)}\right)x^{(i)}" />
            </div>
          </div>
          <div>
            ۳) قاعده زنجیره‌ای مشتق توان‌دار:
            <div dir="ltr" className="text-center py-1.5">
              <InlineMath math="\frac{d}{d\theta} \left[c(\theta - 1)^2\right] = 2c(\theta - 1)" />
            </div>
          </div>
        </KeyFormulaBox>
        <p>
          <strong>گام ۱ (ساخت فرمول <InlineMath math="J(\theta_1)" /> برای این ۳ نقطه):</strong> چون <InlineMath math="\theta_0 = 0" /> است، پیش‌بینی مدل برابر <InlineMath math="\theta_1 x" /> می‌شود:
        </p>
        <MathBlock math="J(\theta_1) = \frac{1}{2(3)} \left[ (\theta_1 \cdot 1 - 1)^2 + (\theta_1 \cdot 1 - 1)^2 + (\theta_1 \cdot 4 - 4)^2 \right]" />
        <p>
          در پرانتز سوم می‌توانیم از <InlineMath math="4" /> فاکتور بگیریم که بیرون توان دو می‌شود <InlineMath math="4^2 = 16" />:
        </p>
        <MathBlock math="J(\theta_1) = \frac{1}{6} \left[ 1(\theta_1 - 1)^2 + 1(\theta_1 - 1)^2 + 16(\theta_1 - 1)^2 \right] = \frac{18}{6}(\theta_1 - 1)^2 = 3(\theta_1 - 1)^2" />
        <p>
          <strong>گام ۲ (مشتق گرفتن از <InlineMath math="J(\theta_1)" /> و حساب کردن شیب در نقطه شروع <InlineMath math="\theta_1 = 0" />):</strong> توان ۲ پشت پرانتز می‌آید و در ضریب ۳ ضرب می‌شود:
        </p>
        <MathBlock math="\frac{dJ}{d\theta_1} = 3 \times 2(\theta_1 - 1) = 6(\theta_1 - 1) \implies \left.\frac{dJ}{d\theta_1}\right|_{\theta_1 = 0} = 6(0 - 1) = -6" />
        <p>
          <em>نکته مهم:</em> منفی بودن مشتق (<InlineMath math="-6" />) به این معنی است که با رفتن به سمت راست، منحنی دارد پایین می‌آید؛ پس برای کم کردن هزینه باید <InlineMath math="\theta_1" /> را زیاد کنیم!
        </p>
        <p>
          <strong>گام ۳ (قرار دادن در فرمول Gradient Descent و محاسبه هزینه جدید):</strong>
        </p>
        <MathBlock math="\theta_1^{\text{new}} = 0 - 0.1 \times (-6) = 0 + 0.6 = 0.6" />
        <MathBlock math="J(0.6) = 3(0.6 - 1)^2 = 3(-0.4)^2 = 3 \times 0.16 = 0.48" />
        <p>
          همان‌طور که می‌بینید هزینه تنها در یک قدم از <InlineMath math="J(0)=3" /> به <InlineMath math="0.48" /> سقوط کرد.
        </p>
        <SampleQ2Diagram />
      </div>
    ),
  },
  {
    id: 'q-lg3',
    groupId: 'linear-gd',
    topicLabel: 'تابع هزینه و تحدب',
    question: (
      <span>
        چرا در رگرسیون خطی، الگوریتم Gradient Descent هرگز در یک کمینه محلی (Local Minimum) گمراه‌کننده گیر نمی‌افتد؟
      </span>
    ),
    options: [
      'چون نرخ یادگیری α همیشه مانع توقف الگوریتم می‌شود',
      'چون تابع هزینه J(θ) یک تابع محدب (Convex) است و تنها یک کمینه سراسری دارد',
      'چون در تابع هزینه از قدر مطلق به جای توان دو استفاده می‌کنیم',
      'چون به‌روزرسانی پارامترها به صورت ترتیبی انجام می‌شود',
    ],
    correctIndex: 1,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox title="خاصیت طلایی که باید یادتان باشد">
          تابع هزینه مربعات خطا در رگرسیون خطی همیشه <strong>محدب (Convex)</strong> است؛ یعنی شکل کاسه‌ای یکنواخت دارد و{' '}
          <strong>هر کمینه محلی آن دقیقاً همان کمینه سراسری (Global Minimum) است.</strong>
        </KeyFormulaBox>
        <p>
          <strong>توضیح کامل:</strong> اگر نمودار تابع هزینه را در ذهن خود مثل یک دره تصور کنید، بعضی توابع پیچیده (مثل شبکه‌های عصبی) چندین چاله کوچک و بزرگ دارند و توپ ممکن است در یک چاله کم‌عمق (کمینه محلی) گیر بیفتد. اما در رگرسیون خطی، چون <InlineMath math="J(\theta)" /> از جمع مربع عبارات خطی ساخته شده، شکل آن همیشه یک کاسه ساده بدون هیچ چاله فرعی است. پس از هر نقطه‌ای شروع کنید (با <InlineMath math="\alpha" /> مناسب) در نهایت به همان کف اصلی کاسه می‌رسید (<strong>گزینه ۲</strong>).
        </p>
      </div>
    ),
  },
  {
    id: 'q-lg4',
    groupId: 'linear-gd',
    topicLabel: 'Batch در برابر Stochastic GD',
    question: (
      <span>
        فرض کنید یک دیتاست با <InlineMath math="m = 500" /> نمونه داریم. در طول ۱ Epoch کامل، در روش Stochastic Gradient Descent چند بار پارامترهای <InlineMath math="\theta" /> به‌روزرسانی می‌شوند و چرا مسیر SGD نوسان دارد؟
      </span>
    ),
    options: [
      '۱ بار به‌روزرسانی؛ به دلیل خطای محاسباتی در ضرب ماتریس‌ها',
      '۵۰۰ بار به‌روزرسانی؛ زیرا بعد از دیدن هر تک‌نمونه پارامترها اصلاح می‌شوند و هر تک‌نمونه می‌تواند شیب متفاوتی با میانگین کل داشته باشد',
      '۲۵۰ بار به‌روزرسانی؛ زیرا نرخ یادگیری در نیمه دوم صفر می‌شود',
      '۵۰۰ بار به‌روزرسانی؛ اما مسیر SGD کاملاً خط مستقیم بدون نوسان است',
    ],
    correctIndex: 1,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <div>
            <strong>Batch GD:</strong> در ۱ Epoch فقط <strong>۱ بار</strong> به‌روزرسانی با میانگین کل <InlineMath math="m" /> نمونه:
            <div dir="ltr" className="text-center py-1.5">
              <InlineMath math="\theta_j := \theta_j - \alpha \frac{1}{m}\sum_{i=1}^m \left(h_\theta(x^{(i)}) - y^{(i)}\right)x_j^{(i)}" />
            </div>
          </div>
          <div>
            <strong>Stochastic GD:</strong> در ۱ Epoch به تعداد <strong><InlineMath math="m" /> بار</strong> به‌روزرسانی (هر بار فقط با ۱ نمونه):
            <div dir="ltr" className="text-center py-1.5">
              <InlineMath math="\theta_j := \theta_j - \alpha \left(h_\theta(x^{(i)}) - y^{(i)}\right)x_j^{(i)}" />
            </div>
          </div>
        </KeyFormulaBox>
        <p>
          <strong>توضیح کامل:</strong> یادتان باشد <strong>Epoch</strong> یعنی یک بار عبور کامل از روی کل ۵۰۰ نمونه، و <strong>Iteration</strong> یعنی هر بار تغییر دادن مقدار <InlineMath math="\theta" />. چون در SGD به ازای دیدن تک‌تک نمونه‌ها فوراً پارامتر را اصلاح می‌کنیم، در پایان ۱ Epoch دقیقاً ۵۰۰ بار پارامترها تغییر کرده‌اند.
        </p>
        <p>
          اما چرا نوسان دارد؟ چون یک تک‌نمونه ممکن است کمی پرت یا غیرعادی باشد و پارامتر را موقتاً به سمت دیگری هل دهد؛ بنابراین مسیر به جای حرکت صاف به سمت مرکز، زیگزاگ می‌رود (<strong>گزینه ۲</strong>).
        </p>
      </div>
    ),
  },

  // ==================== SECTION 3: MULTIVARIATE & NORMAL EQUATION ====================
  {
    id: 'q-mn1',
    groupId: 'multivariate-normal',
    topicLabel: 'رگرسیون چندمتغیره و بردارها',
    question: (
      <span>
        اگر بردار پارامترها <InlineMath math="\theta = [2, \; 0.5, \; -1]^T" /> و ویژگی‌های یک نمونه برابر{' '}
        <InlineMath math="x_1 = 10, \; x_2 = 3" /> باشد، مقدار <InlineMath math="x_0" /> و خروجی مدل{' '}
        <InlineMath math="h_\theta(x) = \theta^T x" /> چقدر است؟
      </span>
    ),
    options: [
      <InlineMath key="o0" math="x_0 = 0, \quad h(x) = 2" />,
      <InlineMath key="o1" math="x_0 = 1, \quad h(x) = 4" />,
      <InlineMath key="o2" math="x_0 = 1, \quad h(x) = 10" />,
      <InlineMath key="o3" math="x_0 = 2, \quad h(x) = 6" />,
    ],
    correctIndex: 1,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <div>
            ۱) قانون ثابت هم‌ارزی برداری: همیشه <InlineMath math="x_0 = 1" /> قرار می‌دهیم تا <InlineMath math="\theta_0 x_0 = \theta_0" /> باقی بماند.
          </div>
          <div>
            ۲) فرمول ضرب داخلی برداری:
            <div dir="ltr" className="text-center py-1">
              <InlineMath math="h_\theta(x) = \theta^T x = \theta_0 x_0 + \theta_1 x_1 + \theta_2 x_2" />
            </div>
          </div>
        </KeyFormulaBox>
        <p>
          <strong>توضیح گام‌به‌گام:</strong> در اینجا ۳ پارامتر داریم (<InlineMath math="\theta_0 = 2" />, <InlineMath math="\theta_1 = 0.5" />, <InlineMath math="\theta_2 = -1" />)، اما فقط دو ویژگی واقعی (<InlineMath math="x_1, x_2" />) داده شده است. برای اینکه بتوانیم ضرب داخلی را انجام دهیم و عرض از مبدأ <InlineMath math="\theta_0 = 2" /> دست‌نخورده بماند، حتماً باید عضو اول بردار ورودی یعنی <InlineMath math="x_0" /> را برابر <InlineMath math="1" /> بگذاریم (اگر <InlineMath math="0" /> می‌گذاشتیم، <InlineMath math="\theta_0" /> کلاً صفر می‌شد و از بین می‌رفت!).
        </p>
        <MathBlock math="x = \begin{bmatrix} 1 \\ 10 \\ 3 \end{bmatrix} \implies \theta^T x = (2 \times 1) + (0.5 \times 10) + (-1 \times 3) = 2 + 5 - 3 = 4" />
        <p>بنابراین <InlineMath math="x_0 = 1" /> و <InlineMath math="h_\theta(x) = 4" /> (گزینه ۲) صحیح است.</p>
      </div>
    ),
  },
  {
    id: 'q-mn2',
    groupId: 'multivariate-normal',
    topicLabel: 'Feature Scaling و Polynomial Regression',
    question: (
      <span>
        برای نقاط <InlineMath math="(0, 1), (1, 2), (2, 5), (3, 10)" /> ویژگی جدید <InlineMath math="z = x^2" /> را ساخته‌ایم. مقدار نرمال‌شده میانگین (<InlineMath math="z' = \frac{z - \mu_z}{s_z}" /> با <InlineMath math="s_z = \max - \min" />) برای آخرین نقطه (<InlineMath math="x = 3" />) کدام است؟
      </span>
    ),
    options: [
      <span key="o0" dir="ltr" className="font-mono">z' ≈ +0.61</span>,
      <span key="o1" dir="ltr" className="font-mono">z' ≈ +1.00</span>,
      <span key="o2" dir="ltr" className="font-mono">z' ≈ -0.39</span>,
      <span key="o3" dir="ltr" className="font-mono">z' ≈ +0.28</span>,
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-4 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <div>
            ۱) فرمول چندجمله‌ای درجه ۲: <InlineMath math="h_\theta(x) = \theta_0 + \theta_1 x + \theta_2 x^2" />
          </div>
          <div>
            ۲) فرمول Mean Normalization: <InlineMath math="z' = \frac{z - \mu_z}{s_z}" /> که در آن{' '}
            <InlineMath math="\mu_z = \frac{1}{m}\sum z^{(i)}" /> (میانگین) و{' '}
            <InlineMath math="s_z = \max(z) - \min(z)" /> (بازه تغییرات یا انحراف معیار) است.
          </div>
        </KeyFormulaBox>
        <p>
          <strong>گام ۱ (ساخت ستون ویژگی جدید <InlineMath math="z = x^2" />):</strong> مقادیر <InlineMath math="x" /> به ترتیب <InlineMath math="0, 1, 2, 3" /> هستند. با به توان دو رساندن آن‌ها، ۴ عدد جدید به دست می‌آید:
        </p>
        <MathBlock math="z = \{0^2, 1^2, 2^2, 3^2\} = \{0, 1, 4, 9\}" />
        <p>
          <strong>گام ۲ (محاسبه میانگین <InlineMath math="\mu_z" /> و بازه <InlineMath math="s_z" />):</strong>
        </p>
        <MathBlock math="\mu_z = \frac{0 + 1 + 4 + 9}{4} = \frac{14}{4} = 3.5, \qquad s_z = \max(z) - \min(z) = 9 - 0 = 9" />
        <p>
          <strong>گام ۳ (اعمال فرمول برای نقطه چهارم که <InlineMath math="x = 3 \implies z = 9" /> است):</strong>
        </p>
        <MathBlock math="z'^{(4)} = \frac{9 - 3.5}{9} = \frac{5.5}{9} \approx +0.61" />
        <p>
          می‌بینید که عدد بزرگِ <InlineMath math="9" /> به بازه کوچک حول صفر (<InlineMath math="+0.61" />) آورده شد تا با سایر ویژگی‌ها هم‌مقیاس شود.
        </p>
        <SampleQ4Diagram />
      </div>
    ),
  },
  {
    id: 'q-mn3',
    groupId: 'multivariate-normal',
    topicLabel: 'معادله نرمال (Normal Equation)',
    question: (
      <span>
        با استفاده از معادله نرمال <InlineMath math="\theta = (X^T X)^{-1} X^T y" /> برای سه نقطه{' '}
        <InlineMath math="(1, 3)" />، <InlineMath math="(2, 5)" /> و <InlineMath math="(3, 7)" />، مقدار بردار{' '}
        <InlineMath math="\theta = [\theta_0, \theta_1]^T" /> کدام است؟
      </span>
    ),
    options: [
      <InlineMath key="o0" math="\theta_0 = 2, \quad \theta_1 = 1" />,
      <InlineMath key="o1" math="\theta_0 = 1, \quad \theta_1 = 2" />,
      <InlineMath key="o2" math="\theta_0 = 1, \quad \theta_1 = 1" />,
      <InlineMath key="o3" math="\theta_0 = 0, \quad \theta_1 = 2.5" />,
    ],
    correctIndex: 1,
    solution: (
      <div className="space-y-4 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <div>
            ۱) فرمول معادله نرمال (فقط در صورت معکوس‌پذیر بودن <InlineMath math="X^T X" />):
            <div dir="ltr" className="text-center py-1.5">
              <InlineMath math="\theta = (X^T X)^{-1} X^T y" />
            </div>
          </div>
          <div>
            ۲) فرمول معکوس ماتریس <InlineMath math="2 \times 2" /> (جای قطر اصلی عوض می‌شود، علامت قطر فرعی منفی می‌شود و بر دترمینان <InlineMath math="ad - bc" /> تقسیم می‌کنیم):
            <div dir="ltr" className="text-center py-2">
              <InlineMath math="\begin{bmatrix} a & b \\ c & d \end{bmatrix}^{-1} = \frac{1}{ad - bc} \begin{bmatrix} d & -b \\ -c & a \end{bmatrix}" />
            </div>
          </div>
        </KeyFormulaBox>
        <p>
          <strong>گام ۱ (ساخت ماتریس طراحی <InlineMath math="X" /> و بردار خروجی <InlineMath math="y" />):</strong> فراموش نکنید ستون اول ماتریس <InlineMath math="X" /> همیشه عدد <InlineMath math="1" /> (برای <InlineMath math="x_0 = 1" />) است و ستون دوم مقادیر <InlineMath math="x" /> هستند:
        </p>
        <MathBlock math="X = \begin{bmatrix} 1 & 1 \\ 1 & 2 \\ 1 & 3 \end{bmatrix}, \qquad X^T = \begin{bmatrix} 1 & 1 & 1 \\ 1 & 2 & 3 \end{bmatrix}, \qquad y = \begin{bmatrix} 3 \\ 5 \\ 7 \end{bmatrix}" />
        <p>
          <strong>گام ۲ (ضرب ماتریس‌ها برای ساخت <InlineMath math="X^T X" /> و <InlineMath math="X^T y" />):</strong> در ضرب ماتریس، هر سطرِ اولی را مؤلفه‌به‌مؤلفه در هر ستونِ دومی ضرب و جمع می‌کنیم:
        </p>
        <MathBlock math="X^T X = \begin{bmatrix} 1(1)+1(1)+1(1) & 1(1)+1(2)+1(3) \\ 1(1)+2(1)+3(1) & 1(1)+2(2)+3(3) \end{bmatrix} = \begin{bmatrix} 3 & 6 \\ 6 & 14 \end{bmatrix}" />
        <MathBlock math="X^T y = \begin{bmatrix} 1(3) + 1(5) + 1(7) \\ 1(3) + 2(5) + 3(7) \end{bmatrix} = \begin{bmatrix} 15 \\ 34 \end{bmatrix}" />
        <p>
          <strong>گام ۳ (محاسبه دترمینان و معکوس <InlineMath math="(X^T X)^{-1}" />):</strong> دترمینان برابر است با <InlineMath math="(3 \times 14) - (6 \times 6) = 42 - 36 = 6" />. چون مخالف صفر است، معکوس وجود دارد:
        </p>
        <MathBlock math="(X^T X)^{-1} = \frac{1}{6} \begin{bmatrix} 14 & -6 \\ -6 & 3 \end{bmatrix}" />
        <p>
          <strong>گام ۴ (ضرب نهایی در <InlineMath math="X^T y" />):</strong>
        </p>
        <MathBlock math="\theta = \frac{1}{6} \begin{bmatrix} 14 & -6 \\ -6 & 3 \end{bmatrix} \begin{bmatrix} 15 \\ 34 \end{bmatrix} = \frac{1}{6} \begin{bmatrix} 210 - 204 \\ -90 + 102 \end{bmatrix} = \frac{1}{6} \begin{bmatrix} 6 \\ 12 \end{bmatrix} = \begin{bmatrix} 1 \\ 2 \end{bmatrix}" />
        <p>پس <InlineMath math="\theta_0 = 1" /> و <InlineMath math="\theta_1 = 2" /> به دست می‌آید و خط <InlineMath math="1 + 2x" /> دقیقاً از هر سه نقطه رد می‌شود.</p>
        <SampleQ3Diagram />
      </div>
    ),
  },
  {
    id: 'q-mn4',
    groupId: 'multivariate-normal',
    topicLabel: 'مقایسه معادله نرمال و Gradient Descent',
    question: (
      <span>
        کدام شرط برای استفاده از فرمول مستقیم <InlineMath math="\theta = (X^T X)^{-1} X^T y" /> الزامی است و چرا با وجود یک میلیون ویژگی (<InlineMath math="n = 10^6" />) به جای آن از Gradient Descent استفاده می‌کنیم؟
      </span>
    ),
    options: [
      'شرط کوچک بودن نرخ یادگیری α؛ چون معادله نرمال به Feature Scaling نیاز دارد',
      'شرط معکوس‌پذیر بودن ماتریس XᵀX؛ چون محاسبه معکوس ماتریس از مرتبه O(n³) است و برای n بسیار بزرگ فوق‌العاده کند می‌شود',
      'شرط خطی بودن نسبت به ورودی x؛ چون معادله نرمال برای چندجمله‌ای کار نمی‌کند',
      'شرط استقلال ویژگی‌ها از نویز؛ چون معادله نرمال همیشه واگرا می‌شود',
    ],
    correctIndex: 1,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox title="قاعده انتخاب بین Normal Equation و Gradient Descent">
          <div>• <strong>معادله نرمال:</strong> نیاز به <InlineMath math="\alpha" /> و Scaling ندارد، اما معکوس گرفتن از ماتریس <InlineMath math="(n+1)\times(n+1)" /> هزینه زمانی <InlineMath math="O(n^3)" /> دارد و فقط وقتی <InlineMath math="X^T X" /> معکوس‌پذیر باشد کار می‌کند.</div>
          <div>• <strong>Gradient Descent:</strong> برای تعداد ویژگی‌های بزرگ (معمولاً <InlineMath math="n > 10{,}000" />) بسیار سریع‌تر و کاربردی‌تر است.</div>
        </KeyFormulaBox>
        <p>
          <strong>توضیح کامل:</strong> اگر <InlineMath math="n = 10^6" /> باشد، محاسبه معکوس یک ماتریس یک میلیون در یک میلیون حدود <InlineMath math="(10^6)^3 = 10^{18}" /> عملیات می‌خواهد که عملاً ناممکن است! از طرفی اگر ویژگی‌های تکراری داشته باشیم یا <InlineMath math="n \ge m" /> باشد، ماتریس <InlineMath math="X^T X" /> معکوس‌ناپذیر (دترمینان صفر) می‌شود و فرمول <InlineMath math="(X^T X)^{-1}" /> اصلاً تعریف نمی‌شود. پس <strong>گزینه ۲</strong> کاملاً دقیق است.
        </p>
      </div>
    ),
  },

  // ==================== SECTION 4: PROBABILISTIC ML ====================
  {
    id: 'q-pr1',
    groupId: 'probabilistic-ml',
    topicLabel: 'تخمین بیشینه درستنمایی (MLE)',
    question: (
      <span>
        یک سکه را ۵ بار به صورت مستقل پرتاب کرده‌ایم و نتیجه <strong>۴ بار شیر و ۱ بار خط</strong> بوده است. مقدار تخمین بیشینه درستنمایی (<InlineMath math="\hat{\theta}_{\text{MLE}}" />) برای احتمال شیر آمدن چقدر است؟
      </span>
    ),
    options: [
      <span key="o0" dir="ltr" className="font-mono">0.50</span>,
      <span key="o1" dir="ltr" className="font-mono">0.75</span>,
      <span key="o2" dir="ltr" className="font-mono">0.80</span>,
      <span key="o3" dir="ltr" className="font-mono">0.20</span>,
    ],
    correctIndex: 2,
    solution: (
      <div className="space-y-4 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <div>
            ۱) درستنمایی <InlineMath math="k" /> شیر و <InlineMath math="m-k" /> خط در پرتاب‌های مستقل:
            <div dir="ltr" className="text-center py-1.5">
              <InlineMath math="L(\theta) = \theta^{k}(1 - \theta)^{m-k}" />
            </div>
          </div>
          <div>
            ۲) قوانین لگاریتم: <InlineMath math="\log(A \cdot B) = \log A + \log B" /> و <InlineMath math="\log(A^k) = k \log A" />
          </div>
          <div>
            ۳) مشتق لگاریتم طبیعی:
            <div dir="ltr" className="text-center py-1.5">
              <InlineMath math="\frac{d}{d\theta}\log(\theta) = \frac{1}{\theta}, \qquad \frac{d}{d\theta}\log(1-\theta) = \frac{-1}{1-\theta}" />
            </div>
          </div>
        </KeyFormulaBox>
        <p>
          <strong>گام ۱ (نوشتن تابع درستنمایی <InlineMath math="L(\theta)" />):</strong> اگر شانس شیر آمدن را <InlineMath math="\theta" /> بگیریم، شانس خط آمدن برابر <InlineMath math="1 - \theta" /> است (چون جمع دو حالت باید ۱ شود). چون پرتاب‌ها مستقل‌اند، احتمال‌ها را در هم ضرب می‌کنیم:
        </p>
        <MathBlock math="L(\theta) = \theta \cdot \theta \cdot \theta \cdot \theta \cdot (1 - \theta) = \theta^4 (1 - \theta)" />
        <p>
          <strong>گام ۲ (تبدیل به Log-Likelihood برای ساده شدن مشتق):</strong> از طرفین لگاریتم می‌گیریم تا ضرب به جمع تبدیل شود و توان <InlineMath math="4" /> پشت <InlineMath math="\log" /> بیاید:
        </p>
        <MathBlock math="\ell(\theta) = \log\left(\theta^4 (1 - \theta)\right) = 4\log\theta + \log(1 - \theta)" />
        <p>
          <strong>گام ۳ (یافتن قله با مشتق‌گیری و صفر قرار دادن مشتق):</strong> می‌دانیم در قله تابع، شیب خط مماس صفر است:
        </p>
        <MathBlock math="\frac{d\ell}{d\theta} = \frac{4}{\theta} - \frac{1}{1-\theta} = 0 \implies \frac{4}{\theta} = \frac{1}{1-\theta}" />
        <p>با طرفین وسطین کردن معادله ساده زیر به دست می‌آید:</p>
        <MathBlock math="4(1-\theta) = \theta \implies 4 - 4\theta = \theta \implies 5\theta = 4 \implies \hat{\theta}_{\text{MLE}} = \frac{4}{5} = 0.80" />
        <p>
          یادتان باشد برای <InlineMath math="k" /> شیر از <InlineMath math="m" /> پرتاب، جواب MLE همیشه برابر با نسبت مشاهده‌شده یعنی <InlineMath math="\frac{k}{m}" /> درمی‌آید!
        </p>
        <SampleQ5Diagram />
      </div>
    ),
  },
  {
    id: 'q-pr2',
    groupId: 'probabilistic-ml',
    topicLabel: 'مفاهیم Likelihood و Log-Likelihood',
    question: (
      <span>
        کدام گزینه درباره <strong>درستنمایی (Likelihood)</strong> و استفاده از لگاریتم آن (<strong>Log-Likelihood</strong>) صحیح است؟
      </span>
    ),
    options: [
      'L(θ) احتمال درست بودن پارامتر θ است و جمع آن روی همه θ ها برابر ۱ می‌شود',
      'در L(θ) داده‌ها ثابت هستند و پارامتر تغییر می‌کند، و گرفتن لگاریتم جای نقطه بیشینه را عوض نمی‌کند چون لگاریتم اکیداً صعودی است',
      'لگاریتم گرفتن جای قله تابع را جابه‌جا می‌کند اما از Numerical Underflow جلوگیری می‌کند',
      'در Likelihood فرض می‌شود نمونه‌ها به هم وابسته هستند تا حاصل‌ضرب به مجموع تبدیل شود',
    ],
    correctIndex: 1,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox title="سه نکته طلایی Likelihood که باید به خاطر بسپارید">
          <div>۱) <strong>Probability:</strong> پارامتر <InlineMath math="\theta" /> ثابت است، داده متغیر. <strong>Likelihood:</strong> داده مشاهده‌شده ثابت است، پارامتر <InlineMath math="\theta" /> متغیر.</div>
          <div>۲) <InlineMath math="L(\theta)" /> هرگز به معنای «احتمال درست بودن <InlineMath math="\theta" />» نیست!</div>
          <div>۳) <InlineMath math="\arg\max_\theta L(\theta) = \arg\max_\theta \log L(\theta)" /> چون تابع <InlineMath math="\log" /> اکیداً صعودی است.</div>
        </KeyFormulaBox>
        <p>
          <strong>توضیح کامل:</strong> چرا به جای <InlineMath math="L(\theta)" /> از <InlineMath math="\ell(\theta) = \log L(\theta)" /> استفاده می‌کنیم؟ چون وقتی هزاران احتمالِ کوچک‌تر از ۱ را در هم ضرب کنیم (مثل <InlineMath math="0.1^{1000}" />)، عدد حاصل آن‌قدر کوچک می‌شود که کامپیوتر آن را صفر گرد می‌کند (<strong>Numerical Underflow</strong>). لگاریتم طبق قانون <InlineMath math="\log \prod a_i = \sum \log a_i" /> این ضرب خطرناک را به جمع ساده تبدیل می‌کند، بدون اینکه مکان قله (<InlineMath math="\arg\max" />) را ذره‌ای جابه‌جا کند (<strong>گزینه ۲</strong>).
        </p>
      </div>
    ),
  },
  {
    id: 'q-pr3',
    groupId: 'probabilistic-ml',
    topicLabel: 'توزیع گوسی و چگالی شرطی',
    question: (
      <span>
        در مدل رگرسیون احتمالاتی با نویز گوسی <InlineMath math="\epsilon \sim \mathcal{N}(0, 1)" />، پیش‌بینی مدل برابر{' '}
        <InlineMath math="\theta^T x = 5" /> شده اما مقدار واقعی <InlineMath math="y = 6" /> مشاهده شده است. چگالی احتمال شرطی{' '}
        <InlineMath math="p(y=6 \mid x; \theta)" /> تقریباً چقدر است و چرا با دور شدن از ۵ کم می‌شود؟
      </span>
    ),
    options: [
      'حدود 0.399؛ زیرا مقدار y دقیقاً روی مرکز توزیع قرار دارد',
      'حدود 0.242؛ زیرا در توزیع گوسی با دور شدن از میانگین (θᵀx = 5)، عبارت نمایی منفی باعث افت چگالی می‌شود',
      'دقیقاً 1.0؛ زیرا مجموع همه چگالی‌ها باید ۱ باشد',
      'صفر؛ زیرا مدل خطی هیچ خطایی را مجاز نمی‌داند',
    ],
    correctIndex: 1,
    solution: (
      <div className="space-y-4 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <div>
            ۱) فرمول کلی توزیع گوسی:
            <div dir="ltr" className="text-center py-1.5">
              <InlineMath math="p(z) = \frac{1}{\sigma\sqrt{2\pi}} \exp\left(-\frac{(z-\mu)^2}{2\sigma^2}\right)" />
            </div>
          </div>
          <div>
            ۲) در رگرسیون احتمالاتی، میانگین برابر پیش‌بینی خطی است (<InlineMath math="\mu = \theta^T x" />):
            <div dir="ltr" className="text-center py-1.5">
              <InlineMath math="p(y \mid x; \theta) = \frac{1}{\sigma\sqrt{2\pi}} \exp\left(-\frac{(y - \theta^T x)^2}{2\sigma^2}\right)" />
            </div>
          </div>
          <div>
            ۳) مقادیر تقریبی پرکاربرد: <InlineMath math="\frac{1}{\sqrt{2\pi}} \approx 0.3989" /> و <InlineMath math="e^{-0.5} \approx 0.6065" /> و <InlineMath math="e^0 = 1" />.
          </div>
        </KeyFormulaBox>
        <p>
          <strong>گام ۱ (تشخیص پارامترها):</strong> مرکز توزیع یعنی <InlineMath math="\mu = \theta^T x = 5" /> و انحراف معیار برابر <InlineMath math="\sigma = 1" /> است (چون واریانس <InlineMath math="\sigma^2 = 1" /> است).
        </p>
        <p>
          <strong>گام ۲ (محاسبه چگالی در نقطه <InlineMath math="y = 6" />):</strong> فاصله از مرکز برابر <InlineMath math="6 - 5 = 1" /> است:
        </p>
        <MathBlock math="p(y=6 \mid x; \theta) = \frac{1}{1 \cdot \sqrt{2\pi}} \exp\left(-\frac{(6 - 5)^2}{2(1)^2}\right) \approx 0.3989 \times e^{-0.5} \approx 0.3989 \times 0.6065 \approx 0.242" />
        <p>
          <strong>چرا از حالت <InlineMath math="y = 5" /> کمتر شد؟</strong> اگر <InlineMath math="y = 5" /> بود، توان <InlineMath math="e" /> می‌شد صفر (<InlineMath math="e^0 = 1" />) و ارتفاع قله به بیشترین مقدار خود یعنی <InlineMath math="0.399" /> می‌رسید. هرچه <InlineMath math="y" /> از پیش‌بینی <InlineMath math="5" /> دورتر شود، توان منفی بزرگ‌تر می‌شود و مقدار چگالی افت می‌کند. همچنین یادتان باشد <InlineMath math="p(y)" /> «چگالی» است و مساحت زیر کل منحنی برابر ۱ است، نه مقدار یک نقطه خاص.
        </p>
        <SampleQ6Diagram />
      </div>
    ),
  },
  {
    id: 'q-pr4',
    groupId: 'probabilistic-ml',
    topicLabel: 'ارتباط Least Squares و MLE',
    question: (
      <span>
        تحت چه مفروضاتی می‌توان گفت بیشینه‌سازی Log-Likelihood دقیقاً معادل کمینه‌سازی تابع هزینه مربعات خطا{' '}
        <InlineMath math="J(\theta) = \frac{1}{2m}\sum_{i=1}^m (y^{(i)} - \theta^T x^{(i)})^2" /> است؟
      </span>
    ),
    options: [
      'در تمام مدل‌های آماری و بدون هیچ شرطی این هم‌ارزی برقرار است',
      'تنها زمانی که خطاها مستقل و هم‌توزیع (IID) با توزیع گوسی، میانگین صفر و واریانس ثابت و مثبت σ² باشند',
      'تنها زمانی که نرخ یادگیری α برابر ۱ باشد',
      'تنها زمانی که تابع فرضیه چندجمله‌ای درجه ۳ باشد',
    ],
    correctIndex: 1,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <div>
            فرمول کلیدی استخراج‌شده از مدل گوسی (<InlineMath math="\log(\exp(u)) = u" />):
          </div>
          <div dir="ltr" className="text-center py-1">
            <InlineMath math="\ell(\theta) = m \log\frac{1}{\sigma\sqrt{2\pi}} - \frac{1}{2\sigma^2}\sum_{i=1}^m \left(y^{(i)} - \theta^T x^{(i)}\right)^2" />
          </div>
        </KeyFormulaBox>
        <p>
          <strong>توضیح مرحله‌به‌مرحله برای یادگیری عمیق:</strong> از معادله بالا می‌بینیم که <InlineMath math="\ell(\theta)" /> از دو بخش ساخته شده است:
        </p>
        <ul className="list-disc pr-5 space-y-1.5">
          <li>بخش اول (<InlineMath math="m \log\frac{1}{\sigma\sqrt{2\pi}}" />) اصلاً شامل <InlineMath math="\theta" /> نیست؛ پس برای تغییر <InlineMath math="\theta" /> یک عدد ثابت است.</li>
          <li>بخش دوم یک <strong>علامت منفی</strong> و ضریب مثبت ثابت <InlineMath math="\frac{1}{2\sigma^2}" /> پشت جمع مربعات خطا دارد. وقتی می‌خواهیم عبارتی به شکل <InlineMath math="(\text{ثابت}) - (\text{مقدار مثبت})" /> را بزرگ (بیشینه) کنیم، باید آن مقدار مثبت را تا حد ممکن کوچک (کمینه) کنیم!</li>
        </ul>
        <p>
          <strong>نکته علمی حیاتی:</strong> این ارتباط زیبا فقط زمانی درست است که فرض‌های ما برقرار باشند؛ یعنی خطاها <strong>مستقل و هم‌توزیع (IID)</strong> بوده، توزیع <strong>گوسی</strong> داشته باشند و میانگینشان صفر و واریانسشان <InlineMath math="\sigma^2 > 0" /> ثابت باشد (<strong>گزینه ۲</strong>). اگر توزیع خطاها غیرگوسی باشد یا مسئله دسته‌بندی باشد، دیگر به Least Squares نمی‌رسیم.
        </p>
      </div>
    ),
  },

  // ==================== SECTION 5: PERCEPTRON, THEORY & CASE STUDY (PDF Q1-Q13) ====================
  {
    id: 'q-pt1',
    groupId: 'perceptron-theory',
    topicLabel: 'تعریف تام میچل و مثال اسپم',
    question: (
      <span>
        طبق تعریف رسمی تام میچل (۱۹۹۸)، در یک سیستم <strong>فیلتر هرزنامه (Spam Filter)</strong> سه رکن{' '}
        <InlineMath math="T, \; E, \; P" /> به ترتیب کدام‌ها هستند؟
      </span>
    ),
    options: [
      'T: خواندن همه فایل‌های سیستم، E: فرمول ریاضی پیام‌ها، P: سرعت اینترنت',
      'T: دسته‌بندی ایمیل‌ها به هرز و غیرهرز، E: مشاهده برچسب‌گذاری‌های کاربر روی ایمیل‌ها، P: نسبت یا درصد ایمیل‌های درست دسته‌بندی‌شده',
      'T: حذف خودکار همه پیام‌ها، E: پاداش کاربر در پایان ماه، P: حجم حافظه اشغال‌شده',
      'T: خوشه‌بندی پیام‌ها بدون برچسب، E: بردار وزن‌های اولیه، P: تعداد کل ایمیل‌های صندوق ورودی',
    ],
    correctIndex: 1,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox title="تعریف رسمی تام میچل (۱۹۹۸)">
          «یک برنامه کامپیوتری زمانی گفته می‌شود که از تجربه (<InlineMath math="E" />) نسبت به برخی وظایف (<InlineMath math="T" />) و معیار کارایی (<InlineMath math="P" />) یاد می‌گیرد، که کارایی آن در انجام وظیفه <InlineMath math="T" />، که با معیار <InlineMath math="P" /> اندازه‌گیری می‌شود، با تجربه <InlineMath math="E" /> بهبود یابد.»
        </KeyFormulaBox>
        <p>
          <strong>پاسخ تشریحی (مطابق جزوه):</strong> در سیستم فیلتر هرزنامه سه رکن به صورت زیر مشخص می‌شوند:
        </p>
        <ul className="list-disc pr-5 space-y-1.5">
          <li><strong>وظیفه (<InlineMath math="T" />):</strong> دسته‌بندی ایمیل‌ها به دو دسته هرز (Spam) و غیرهرز (Not Spam).</li>
          <li><strong>تجربه (<InlineMath math="E" />):</strong> مشاهده برچسب‌گذاری‌ها یا بازخوردهایی که کاربر روی ایمیل‌ها اعمال می‌کند.</li>
          <li><strong>معیار کارایی (<InlineMath math="P" />):</strong> نسبت یا درصد ایمیل‌هایی که به درستی و بدون خطا توسط سیستم دسته‌بندی شده‌اند.</li>
        </ul>
      </div>
    ),
  },
  {
    id: 'q-pt2',
    groupId: 'perceptron-theory',
    topicLabel: 'ذات و ماهیت یادگیری ماشین',
    question: (
      <span>
        سه شرط اساسی و بنیادین برای شکل‌گیری و کاربرد یادگیری ماشین (The Essence of ML) در یک مسئله کدام‌ها هستند؟
      </span>
    ),
    options: [
      'وجود یک الگو، عدم آگاهی ریاضیاتی صریح و در دسترس بودن داده‌ها',
      'داشتن فرمول ریاضی دقیق، نبودن داده و استفاده از الگوریتم حریصانه',
      'خطی تفکیک‌پذیر بودن داده‌ها، نبودن نویز و وجود برچسب دوتایی',
      'داشتن شبکه عصبی عمیق، داده بدون برچسب و پاداش نهایی',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox title="سه شرط بنیادین ذات یادگیری ماشین">
          <div>۱) وجود یک الگو (<span dir="ltr" className="font-mono">A pattern exists</span>)</div>
          <div>۲) عدم آگاهی ریاضیاتی صریح (<span dir="ltr" className="font-mono">We do not know it mathematically</span>)</div>
          <div>۳) در دسترس بودن داده‌ها (<span dir="ltr" className="font-mono">We have data on it</span>)</div>
        </KeyFormulaBox>
        <p>
          <strong>توضیح کامل:</strong>
        </p>
        <ul className="list-disc pr-5 space-y-1.5">
          <li><strong>۱. وجود یک الگو:</strong> باید نظم یا رابطه پنهانی در داده‌ها وجود داشته باشد؛ در غیر این صورت یادگیری بی‌معنی خواهد بود.</li>
          <li><strong>۲. عدم آگاهی ریاضیاتی صریح:</strong> اگر رابطه پدیده‌ها به سادگی با فرمول‌های دقیق و تحلیلی شناخته‌شده قابل محاسبه باشد، نیازی به یادگیری ماشین نیست.</li>
          <li><strong>۳. در دسترس بودن داده‌ها:</strong> یادگیری ماشین فرآیندی داده‌محور است و نیازمند دسترسی به تاریخچه یا نمونه داده‌های کافی برای کشف الگوست.</li>
        </ul>
      </div>
    ),
  },
  {
    id: 'q-pt3',
    groupId: 'perceptron-theory',
    topicLabel: 'مقایسه پارادایم‌های یادگیری ماشین',
    question: (
      <span>
        مقایسه سه پارادایم اصلی یادگیری ماشین (نظارت‌شده، بدون نظارت و تقویتی) از نظر <strong>نوع داده ورودی/بازخورد</strong> و <strong>هدف نهایی</strong> در کدام گزینه کاملاً صحیح است؟
      </span>
    ),
    options: [
      'در یادگیری بدون نظارت داده‌ها برچسب دارند و هدف یادگیری خط‌مشی برای بیشینه‌کردن پاداش است',
      'در یادگیری نظارت‌شده ورودی زوج‌های برچسب‌دار (x, y)، در بدون نظارت فقط بردارهای x بدون برچسب برای کشف ساختار، و در تقویتی بازخورد غیرمستقیم پاداش (Reward) برای یافتن خط‌مشی (Policy) است',
      'در یادگیری تقویتی برای هر حرکت برچسب صحیح (correct output) به صورت صریح به سیستم داده می‌شود',
      'در هر سه پارادایم مجموعه داده‌ها باید شامل متغیر هدف عددی پیوسته باشند',
    ],
    correctIndex: 1,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox title="خلاصه ساختاری سه پارادایم اصلی">
          <div>• <strong>نظارت‌شده:</strong> داده <InlineMath math="\mathcal{D} = \{(x^{(1)}, y^{(1)}), \dots, (x^{(N)}, y^{(N)})\}" /> ← نگاشت <InlineMath math="x \to y" /></div>
          <div>• <strong>بدون نظارت:</strong> داده <InlineMath math="\mathcal{D} = \{x^{(1)}, \dots, x^{(N)}\}" /> ← کشف ساختار درونی (خوشه‌بندی)</div>
          <div>• <strong>تقویتی:</strong> بازخورد جزئی به‌صورت پاداش (<span dir="ltr" className="font-mono">Reward</span>) روی توالی حرکات ← یادگیری <span dir="ltr" className="font-mono">Policy</span> و <span dir="ltr" className="font-mono">Utility</span></div>
        </KeyFormulaBox>
        <ul className="list-disc pr-5 space-y-1.5">
          <li><strong>یادگیری نظارت‌شده (Supervised):</strong> ورودی شامل جفت‌داده‌های برچسب‌دار <InlineMath math="(x^{(n)}, y^{(n)})" /> و خروجی صحیح است؛ هدف، یادگیری تابع نگاشت از ورودی <InlineMath math="x" /> به خروجی <InlineMath math="y" /> (پیش‌بینی مقدار یا برچسب) است.</li>
          <li><strong>یادگیری بدون نظارت (Unsupervised):</strong> ورودی فقط بردارهای بدون برچسب <InlineMath math="x^{(n)}" /> است؛ هدف، کشف ساختارها، الگوها یا گروه‌های درون داده‌ها (مانند خوشه‌بندی مشتریان یا اسناد) است.</li>
          <li><strong>یادگیری تقویتی (Reinforcement):</strong> بازخورد جزئی و غیرمستقیم در قالب پاداش (Reward) در ازای توالی حرکت‌هاست و هدف، یادگیری یک خط‌مشی (Policy) و توابع مطلوبیت برای حداکثر کردن پاداش در طول زمان است.</li>
        </ul>
      </div>
    ),
  },
  {
    id: 'q-pt4',
    groupId: 'perceptron-theory',
    topicLabel: 'رگرسیون در برابر دسته‌بندی',
    question: (
      <span>
        تفاوت اصلی میان دو مسئله <strong>رگرسیون (Regression)</strong> و <strong>دسته‌بندی (Classification)</strong> در یادگیری نظارت‌شده چیست و مثال درست هر یک کدام است؟
      </span>
    ),
    options: [
      'رگرسیون خروجی گسسته (مثل گربه/سگ) دارد و دسته‌بندی خروجی پیوسته (مثل قیمت مسکن) پیش‌بینی می‌کند',
      'رگرسیون متغیر هدف پیوسته (مثل پیش‌بینی قیمت مسکن) را پیش‌بینی می‌کند، اما دسته‌بندی متغیر هدف گسسته یا طبقه‌ای (مثل تشخیص گربه از سگ یا هرزنامه) را پیش‌بینی می‌کند',
      'رگرسیون بدون برچسب انجام می‌شود ولی دسته‌بندی با برچسب است',
      'در رگرسیون همیشه خروجی فقط {-1, +1} است و در دسته‌بندی هر عدد حقیقی می‌تواند باشد',
    ],
    correctIndex: 1,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox title="معیار تشخیص رگرسیون در برابر دسته‌بندی">
          ماهیت متغیر هدف <InlineMath math="y" /> نوع مسئله را تعیین می‌کند: پیوسته (<span dir="ltr" className="font-mono">Continuous</span>) ← رگرسیون؛ گسسته/طبقه‌ای (<span dir="ltr" className="font-mono">Discrete</span>) ← دسته‌بندی.
        </KeyFormulaBox>
        <ul className="list-disc pr-5 space-y-1.5">
          <li><strong>رگرسیون (Regression):</strong> هدف، پیش‌بینی یک متغیر هدف پیوسته (مانند اعداد اعشاری در یک بازه) است. <em>مثال:</em> پیش‌بینی قیمت مسکن بر اساس متراژ.</li>
          <li><strong>دسته‌بندی (Classification):</strong> هدف، پیش‌بینی یک متغیر هدف گسسته یا طبقه‌ای (مانند تعلق به یک کلاس خاص، <InlineMath math="y \in \{0, 1\}" /> یا <InlineMath math="\{1, \dots, C\}" />) است. <em>مثال:</em> تشخیص گربه از سگ بر اساس وزن یا دسته‌بندی ایمیل به هرز و عادی.</li>
        </ul>
      </div>
    ),
  },
  {
    id: 'q-pt5',
    groupId: 'perceptron-theory',
    topicLabel: 'اجزای چارچوب ریاضی نظارت‌شده',
    question: (
      <span>
        در ساختار ریاضی یک مسئله یادگیری نظارت‌شده، نقش چهار جزء{' '}
        <InlineMath math="f, \; \mathcal{D}, \; \mathcal{H}, \; g" /> به ترتیب چیست؟
      </span>
    ),
    options: [
      'f: الگوریتم بهینه‌سازی، D: تابع خطا، H: فرضیه نهایی، g: داده تست',
      'f: تابع هدف ناشناخته (X → Y)، D: مجموعه داده‌های آموزشی برچسب‌دار، H: مجموعه فرضیه‌های نامزد، g: فرضیه نهایی منتخب که تقریب‌زننده f است (g ≈ f)',
      'f: بردار وزن اولیه، D: آستانه تصمیم، H: برچسب کلاس، g: تعداد ویژگی‌ها',
      'f: فضای ویژگی خام، D: ماتریس پیکسل‌ها، H: تابع علامت، g: تابع هزینه مربعات',
    ],
    correctIndex: 1,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox title="نقشه اجزای مدل یادگیری">
          <div dir="ltr" className="text-center py-1">
            <InlineMath math="f:\mathcal{X}\to\mathcal{Y} \;\longrightarrow\; \mathcal{D}=\{(x^{(n)},y^{(n)})\} \;\longrightarrow\; \mathcal{A}\text{ searches }\mathcal{H} \;\longrightarrow\; g \approx f" />
          </div>
        </KeyFormulaBox>
        <ol className="list-decimal pr-5 space-y-1.5">
          <li><strong>تابع هدف ناشناخته (<InlineMath math="f : \mathcal{X} \to \mathcal{Y}" />):</strong> رابطه ایده‌آل و واقعی حاکم بر پدیده که ورودی را به خروجی تبدیل می‌کند (نامرئی است).</li>
          <li><strong>مجموعه آموزشی (<InlineMath math="\mathcal{D}" />):</strong> نمونه‌های واقعی جمع‌آوری‌شده به صورت زوج‌های <InlineMath math="(x^{(n)}, y^{(n)})" />.</li>
          <li><strong>مجموعه فرضیه‌ها (<InlineMath math="\mathcal{H}" />):</strong> خانواده‌ای از توابع یا مدل‌های ریاضی نامزد که الگوریتم یادگیری مجاز است از میان آن‌ها جستجو کند.</li>
          <li><strong>الگوریتم یادگیری (<InlineMath math="\mathcal{A}" />) و فرضیه نهایی (<InlineMath math="g \approx f" />):</strong> الگوریتم با بررسی داده‌های آموزشی، بهترین تابع <InlineMath math="g" /> را از بین <InlineMath math="\mathcal{H}" /> انتخاب می‌کند تا بهترین تقریب از تابع واقعی <InlineMath math="f" /> باشد.</li>
        </ol>
      </div>
    ),
  },
  {
    id: 'q-pt6',
    groupId: 'perceptron-theory',
    topicLabel: 'فرم خطی و برداری پرسپترون',
    question: (
      <span>
        چگونه بایاس (<InlineMath math="w_0 = -\text{Threshold}" />) در فرمول خطی طبقه‌بند پرسپترون ادغام می‌شود تا فرم فشرده برداری به دست آید؟
      </span>
    ),
    options: [
      'با فرض x₀ = 0 و حذف کردن آستانه، فرمول به g(x) = wᵀx تبدیل می‌شود',
      'با در نظر گرفتن مؤلفه ثابت x₀ = 1 در بردار ورودی x = [1, x₁, ..., xd]ᵀ و بردار وزن w = [w₀, w₁, ..., wd]ᵀ، فرمول برابر g(x) = sign(wᵀx) می‌شود',
      'با ضرب آستانه در کل بردار ویژگی‌ها، خروجی برابر max(w, x) می‌شود',
      'با اضافه کردن y₀ = 1 به بردار برچسب‌ها، آستانه از بین می‌رود',
    ],
    correctIndex: 1,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox title="تبدیل قانون آستانه به ضرب داخلی برداری">
          <div>۱) قانون با بایاس <InlineMath math="w_0 = -\text{Threshold}" />:</div>
          <div dir="ltr" className="text-center py-1"><InlineMath math="g(x) = \text{sign}\left(\sum_{i=1}^d w_i x_i + w_0\right)" /></div>
          <div>۲) تعریف <InlineMath math="x_0 = 1" /> ← فرم فشرده برداری: <InlineMath math="g(x) = \text{sign}(w^T x)" /></div>
        </KeyFormulaBox>
        <p>
          <strong>توضیح کامل:</strong> وقتی آستانه را با علامت منفی به عنوان وزن بایاس <InlineMath math="w_0" /> وارد مجموعه پارامترها می‌کنیم، اگر مؤلفه ثابت <InlineMath math="x_0 = 1" /> را ابتدای بردار ورودی بگذاریم (<InlineMath math="x = [1, x_1, x_2, \dots, x_d]^T" />) و <InlineMath math="w = [w_0, w_1, \dots, w_d]^T" /> باشد، آنگاه حاصل‌ضرب داخلی <InlineMath math="w_0 x_0 = w_0(1) = w_0" /> باقی می‌ماند و کل مجموع به فرم فشرده <InlineMath math="g(x) = \text{sign}(w^T x)" /> درمی‌آید.
        </p>
      </div>
    ),
  },
  {
    id: 'q-pt7',
    groupId: 'perceptron-theory',
    topicLabel: 'روند الگوریتم PLA و قانون به‌روزرسانی',
    question: (
      <span>
        در مواجهه با داده‌های خطی تفکیک‌پذیر، هنگامی که الگوریتم یادگیری پرسپترون (PLA) به یک نقطه اشتباه{' '}
        <InlineMath math="(x^{(n)}, y^{(n)})" /> با شرط <InlineMath math="\text{sign}(w^T x^{(n)}) \neq y^{(n)}" /> برخورد می‌کند، وزن‌ها را با چه قانونی اصلاح می‌کند؟
      </span>
    ),
    options: [
      <InlineMath key="o0" math="w \leftarrow w - y^{(n)} x^{(n)}" />,
      <InlineMath key="o1" math="w \leftarrow w + y^{(n)} x^{(n)}" />,
      <InlineMath key="o2" math="w \leftarrow y^{(n)} w" />,
      <InlineMath key="o3" math="w \leftarrow w + \frac{1}{N} x^{(n)}" />,
    ],
    correctIndex: 1,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox title="قانون به‌روزرسانی وزن در الگوریتم PLA">
          <div dir="ltr" className="text-center py-1"><InlineMath math="\text{If } \text{sign}(w^T x^{(n)}) \neq y^{(n)} \implies w \leftarrow w + y^{(n)} x^{(n)}" /></div>
        </KeyFormulaBox>
        <p><strong>روند گام‌به‌گام PLA (مطابق جزوه):</strong></p>
        <ol className="list-decimal pr-5 space-y-1.5">
          <li>با یک بردار وزن اولیه (مثلاً صفر یا تصادفی) شروع می‌کنیم.</li>
          <li>بررسی می‌کنیم آیا تمام نقاط داده‌های آموزشی به درستی دسته‌بندی شده‌اند یا خیر.</li>
          <li>اگر نقطه‌ای مانند <InlineMath math="(x^{(n)}, y^{(n)})" /> به اشتباه دسته‌بندی شد (<InlineMath math="\text{sign}(w^T x^{(n)}) \neq y^{(n)}" />)، بردار وزن را با قانون <InlineMath math="w \leftarrow w + y^{(n)} x^{(n)}" /> به‌روزرسانی می‌کنیم.</li>
          <li>این چرخه تا زمانی که هیچ خطای دسته‌بندی در مجموعه آموزشی باقی نماند، تکرار می‌شود.</li>
        </ol>
      </div>
    ),
  },
  {
    id: 'q-pt8',
    groupId: 'perceptron-theory',
    topicLabel: 'تعمیم‌پذیری در برابر حفظ کردن',
    question: (
      <span>
        چرا «حفظ کردن داده‌های آموزشی (Memorization)» در یادگیری ماشین رویکرد نامطلوبی است و مفهوم <strong>تعمیم‌پذیری (Generalization)</strong> چه چیزی را بیان می‌کند؟
      </span>
    ),
    options: [
      'حفظ کردن باعث مصرف حافظه کمتر می‌شود اما تعمیم‌پذیری خطای آموزش را زیاد می‌کند',
      'تعمیم‌پذیری توانایی مدل در عملکرد دقیق روی نمونه‌های جدید و دیده‌نشده است؛ اما مدلی که فقط داده‌های آموزش را حفظ کند (Overfitting) روی داده‌های جدید عملکرد بسیار ضعیفی خواهد داشت',
      'تعمیم‌پذیری یعنی داشتن خطای صفر روی داده‌های آموزش حتی اگر روی داده‌های آینده خطا زیاد باشد',
      'حفظ کردن فقط در یادگیری تقویتی رخ می‌دهد و در دسته‌بندی اهمیتی ندارد',
    ],
    correctIndex: 1,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox title="تعمیم‌پذیری (هدف اصلی) در برابر حفظ کردن">
          هدف یادگیری ماشین <strong>کشف الگوی کلی و ساختار زیربنایی</strong> است تا روی داده‌های دیده‌نشده (<span dir="ltr" className="font-mono">Unseen Examples</span>) درست عمل کند، نه یادگیری طوطی‌وار مثال‌های گذشته.
        </KeyFormulaBox>
        <ul className="list-disc pr-5 space-y-1.5">
          <li><strong>تعمیم‌پذیری:</strong> توانایی یک الگوریتم یادگیری برای عملکرد دقیق، صحیح و کم‌خطا بر روی نمونه‌های جدید و دیده‌نشده در دنیای واقعی.</li>
          <li><strong>چرا حفظ کردن مناسب نیست؟</strong> اگر مدلی صرفاً داده‌های آموزشی را حفظ کند (Overfitting)، در مواجهه با داده‌های جدید دیده‌نشده عملکرد بسیار ضعیفی خواهد داشت.</li>
        </ul>
      </div>
    ),
  },
  {
    id: 'q-pt9',
    groupId: 'perceptron-theory',
    topicLabel: 'سه گام اصلی مسائل یادگیری',
    question: (
      <span>
        سه گام اصلی در اجرای یک وظیفه یادگیری ماشین (Main Steps of Learning Tasks) به ترتیب کدام‌ها هستند؟
      </span>
    ),
    options: [
      '۱) جمع‌آوری تصویر، ۲) اجرای PLA، ۳) رسم نمودار',
      '۱) انتخاب مجموعه فرضیه‌ها یا مشخص‌سازی مدل (H)، ۲) یادگیری و بهینه‌سازی تابع زیان برای یافتن f̂، ۳) ارزیابی عملکرد مدل روی داده‌های دیده‌نشده',
      '۱) محاسبه معکوس ماتریس، ۲) انتخاب تصادفی بایاس، ۳) حذف ویژگی‌ها',
      '۱) ارزیابی نهایی، ۲) یادگیری بدون نظارت، ۳) مشخص‌سازی برچسب',
    ],
    correctIndex: 1,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox title="سه مرحله بنیادین اجرای پروژه ML">
          ۱) انتخاب مدل (<InlineMath math="\mathcal{H}" />) ← ۲) یادگیری و بهینه‌سازی (<InlineMath math="\text{Loss Function} \to \hat{f}" />) ← ۳) ارزیابی (<span dir="ltr" className="font-mono">Evaluation</span>)
        </KeyFormulaBox>
        <ol className="list-decimal pr-5 space-y-1.5">
          <li><strong>انتخاب مجموعه فرضیه‌ها یا مشخص‌سازی مدل (Selection of Hypothesis Set / Model Specification):</strong> تعیین اینکه از چه کلاس یا ساختاری از مدل‌ها باید استفاده کرد.</li>
          <li><strong>یادگیری و بهینه‌سازی (Learning):</strong> تعریف توابع زیان (Loss Functions) و بهینه‌سازی آن‌ها برای یافتن نگاشت بهینه <InlineMath math="\hat{f}" /> بر اساس داده‌های آموزشی.</li>
          <li><strong>ارزیابی (Evaluation):</strong> سنجش میزان تعمیم‌پذیری مدل <InlineMath math="\hat{f}" /> بر روی داده‌های دیده‌نشده و اطمینان از به حداقل رسیدن خطا در داده‌های آینده.</li>
        </ol>
      </div>
    ),
  },
  {
    id: 'q-pt10',
    groupId: 'perceptron-theory',
    topicLabel: 'مطالعه موردی تشخیص ارقام و استخراج ویژگی',
    question: (
      <span>
        در پروژه تشخیص ارقام دست‌نویس، تفاوت و مزیت استفاده از روش <strong>استخراج ویژگی (Feature Extraction)</strong> مانند «شدت روشنایی و تقارن» در مقایسه با <strong>ورودی خام (Raw Input pixels)</strong> چیست؟
      </span>
    ),
    options: [
      'در ورودی خام فقط ۲ ویژگی داریم ولی در استخراج ویژگی تصویر ۱۶×۱۶ به ۲۵۶ بعد افزایش می‌یابد',
      'ورودی خام یک تصویر ۱۶×۱۶ را به بردار ۲۵۶ بعدی تبدیل می‌کند که مدل خطی را پیچیده می‌کند؛ اما استخراج ویژگی‌های کلیدی (شدت x₁ و تقارن x₂) ابعاد را به شدت کاهش داده و مدل را بسیار ساده‌تر و کارآمدتر می‌سازد',
      'در استخراج ویژگی تمام پیکسل‌ها حذف می‌شوند و هیچ عددی به مدل داده نمی‌شود',
      'ورودی خام همیشه از خطای Overfitting جلوگیری می‌کند ولی استخراج ویژگی ابعاد را به ۲۵۷ می‌رساند',
    ],
    correctIndex: 1,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox title="مقایسه نمایش ورودی در تشخیص ارقام دست‌نویس">
          <div>• <strong>ورودی خام:</strong> تصویر <InlineMath math="16 \times 16" /> ← <InlineMath math="x = (x_0, x_1, \dots, x_{256})" /> ← وزن‌های <InlineMath math="(w_0, \dots, w_{256})" /></div>
          <div>• <strong>استخراج ویژگی:</strong> شدت (<InlineMath math="x_1" />) و تقارن (<InlineMath math="x_2" />) ← <InlineMath math="x = (x_0, x_1, x_2)" /> ← وزن‌های <InlineMath math="(w_0, w_1, w_2)" /></div>
        </KeyFormulaBox>
        <ul className="list-disc pr-5 space-y-1.5">
          <li><strong>ورودی خام:</strong> تصویر به صورت یک بردار بسیار بزرگ از تمام پیکسل‌ها در نظر گرفته می‌شود (مثلاً یک تصویر <InlineMath math="16 \times 16" /> منجر به یک بردار ۲۵۶ بعدی از پیکسل‌ها می‌شود که پردازش و مدل‌سازی خطی آن را پیچیده می‌کند).</li>
          <li><strong>استخراج ویژگی:</strong> به جای کار با تک‌تک پیکسل‌های خام، ویژگی‌های کلیدی، فشرده و معنادار از تصویر استخراج می‌شود؛ مانند شدت روشنایی یا ضخامت خطوط (<InlineMath math="x_1" />) و تقارن تصویر (<InlineMath math="x_2" />). این کار ابعاد مسئله را به شدت کاهش داده و مدل‌های ساده‌تر (مانند پرسپترون دوبعدی) را بسیار کارآمدتر می‌سازد.</li>
        </ul>
      </div>
    ),
  },
  {
    id: 'q-pt11',
    groupId: 'perceptron-theory',
    topicLabel: 'محاسبات به‌روزرسانی وزن در PLA (سؤال ۱ محاسباتی)',
    question: (
      <span>
        در یک مسئله دسته‌بندی دوتایی دوبعدی، بردار وزن فعلی پرسپترون به صورت{' '}
        <InlineMath math="w = [w_0, w_1, w_2]^T = [0, 1, -1]^T" /> است (که در آن <InlineMath math="w_0" /> بایاس و{' '}
        <InlineMath math="x_0 = 1" /> است). برای نمونه <InlineMath math="x^{(n)} = [1, 2, 3]^T" /> با برچسب واقعی{' '}
        <InlineMath math="y^{(n)} = +1" />، آیا این نمونه اشتباه دسته‌بندی شده است و بردار وزن جدید (<InlineMath math="w_{\text{new}}" />) پس از یک بار به‌روزرسانی چقدر است؟
      </span>
    ),
    options: [
      <span key="o0" dir="ltr" className="font-mono">خیر (درست دسته‌بندی شده)؛ w_new = [0, 1, -1]ᵀ</span>,
      <span key="o1" dir="ltr" className="font-mono">بله (پیش‌بینی -1 ≠ +1)؛ w_new = [1, 3, 2]ᵀ</span>,
      <span key="o2" dir="ltr" className="font-mono">بله (پیش‌بینی -1 ≠ +1)؛ w_new = [-1, -1, -4]ᵀ</span>,
      <span key="o3" dir="ltr" className="font-mono">بله (پیش‌بینی +1 ≠ -1)؛ w_new = [1, 2, 3]ᵀ</span>,
    ],
    correctIndex: 1,
    solution: (
      <div className="space-y-4 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <div>۱) خروجی پیش‌بینی پرسپترون: <InlineMath math="g(x) = \text{sign}(w^T x)" /></div>
          <div>۲) قانون به‌روزرسانی در صورت اشتباه بودن پیش‌بینی: <InlineMath math="w_{\text{new}} = w + y^{(n)} x^{(n)}" /></div>
        </KeyFormulaBox>
        <p><strong>الف) بررسی خطای دسته‌بندی:</strong> ابتدا ضرب داخلی بردار وزن در بردار ورودی را حساب می‌کنیم:</p>
        <MathBlock math="w^T x^{(n)} = (0)(1) + (1)(2) + (-1)(3) = 0 + 2 - 3 = -1" />
        <p>اکنون علامت (<InlineMath math="\text{sign}" />) آن را می‌گیریم:</p>
        <MathBlock math="g(x) = \text{sign}(-1) = -1" />
        <p>
          از طرفی برچسب واقعی برابر با <InlineMath math="y^{(n)} = +1" /> است. چون مقدار پیش‌بینی‌شده (<InlineMath math="-1" />) با برچسب واقعی (<InlineMath math="+1" />) متفاوت است، بنابراین <strong>این نقطه به اشتباه دسته‌بندی شده است</strong> و به‌روزرسانی وزن الزامی است.
        </p>
        <p><strong>ب) به‌روزرسانی بردار وزن:</strong> با جایگذاری مقادیر در قانون پرسپترون داریم:</p>
        <MathBlock math="w_{\text{new}} = \begin{bmatrix} 0 \\ 1 \\ -1 \end{bmatrix} + (+1)\begin{bmatrix} 1 \\ 2 \\ 3 \end{bmatrix} = \begin{bmatrix} 0 + 1 \\ 1 + 2 \\ -1 + 3 \end{bmatrix} = \begin{bmatrix} 1 \\ 3 \\ 2 \end{bmatrix}" />
        <p>بنابراین بردار وزن جدید پس از به‌روزرسانی برابر <InlineMath math="w_{\text{new}} = [1, 3, 2]^T" /> است.</p>
        <SampleQ7PlaUpdateDiagram />
      </div>
    ),
  },
  {
    id: 'q-pt12',
    groupId: 'perceptron-theory',
    topicLabel: 'ابعاد ماتریس داده‌ها و تعداد پارامترها (سؤال ۲ محاسباتی)',
    question: (
      <span>
        یک مجموعه داده آموزشی (<InlineMath math="\mathcal{D}" />) شامل <InlineMath math="N = 1000" /> نمونه داده است و هر نمونه به یک بردار ویژگی <InlineMath math="d = 50" /> بعدی تبدیل شده است (با متغیر هدف پیوسته <InlineMath math="y" />). ابعاد ماتریس ورودی <InlineMath math="X" />، بردار خروجی <InlineMath math="y" /> و تعداد کل پارامترهای مجهول مدل خطی <InlineMath math="g(x) = w^T x" /> (شامل بایاس) به ترتیب کدام است؟
      </span>
    ),
    options: [
      <span key="o0" dir="ltr" className="font-mono">X ∈ ℝ⁵⁰×¹⁰⁰⁰ , y ∈ ℝ¹×¹⁰⁰⁰ , تعداد پارامترها = ۵۰</span>,
      <span key="o1" dir="ltr" className="font-mono">X ∈ ℝ¹⁰⁰⁰×⁵⁰ , y ∈ ℝ¹⁰⁰⁰×¹ , تعداد پارامترها = ۵۱</span>,
      <span key="o2" dir="ltr" className="font-mono">X ∈ ℝ¹⁰⁰⁰×⁵¹ , y ∈ ℝ⁵⁰×¹ , تعداد پارامترها = ۱۰۰۱</span>,
      <span key="o3" dir="ltr" className="font-mono">X ∈ ℝ¹⁰⁰⁰×⁵⁰ , y ∈ ℝ¹⁰⁰⁰×¹ , تعداد پارامترها = ۵۰</span>,
    ],
    correctIndex: 1,
    solution: (
      <div className="space-y-4 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <div>• ماتریس ویژگی‌ها: <InlineMath math="X \in \mathbb{R}^{N \times d}" /> (سطرها = نمونه‌ها، ستون‌ها = ویژگی‌ها)</div>
          <div>• بردار هدف: <InlineMath math="y \in \mathbb{R}^{N \times 1}" /></div>
          <div>• تعداد پارامترهای مدل با بایاس <InlineMath math="w_0" />: برابر <InlineMath math="d + 1" /></div>
        </KeyFormulaBox>
        <p><strong>الف) تعیین ابعاد ماتریس‌ها:</strong></p>
        <ul className="list-disc pr-5 space-y-1.5">
          <li>در یادگیری ماشین، به طور استاندارد سطرهای ماتریس ورودی نشان‌دهنده نمونه‌ها (<InlineMath math="N = 1000" />) و ستون‌ها نشان‌دهنده ویژگی‌ها (<InlineMath math="d = 50" />) هستند؛ پس <InlineMath math="X \in \mathbb{R}^{1000 \times 50}" />.</li>
          <li>بردار خروجی <InlineMath math="y" /> شامل مقادیر هدف برای هر یک از <InlineMath math="N" /> نمونه است؛ بنابراین <InlineMath math="y \in \mathbb{R}^{1000 \times 1}" />.</li>
        </ul>
        <p><strong>ب) محاسبه تعداد پارامترهای مجهول مدل:</strong> فرمول خطی با در نظر گرفتن بایاس (<InlineMath math="w_0" />) به شکل <InlineMath math="g(x) = w_0 + w_1 x_1 + \dots + w_d x_d" /> است. با اضافه کردن <InlineMath math="x_0 = 1" />، بردار وزن‌ها <InlineMath math="w = [w_0, w_1, \dots, w_d]^T" /> خواهد شد؛ پس برای <InlineMath math="d = 50" /> ویژگی داریم:</p>
        <MathBlock math="\text{تعداد کل پارامترها} = d + 1 = 50 + 1 = 51" />
        <p>(۵۰ وزن مربوط به ویژگی‌ها + ۱ وزن مربوط به بایاس <InlineMath math="w_0" />).</p>
        <SampleQ8MatrixShapeDiagram />
      </div>
    ),
  },
  {
    id: 'q-pt13',
    groupId: 'perceptron-theory',
    topicLabel: 'تحلیل هندسی ابرصفحه و تست نقطه (سؤال ۳ محاسباتی)',
    question: (
      <span>
        فرضیه یک دسته‌بند خطی در فضای سه‌بعدی (<InlineMath math="x_1, x_2, x_3" />) با معادله ابرصفحه{' '}
        <InlineMath math="2x_1 - 3x_2 + 4x_3 - 5 = 0" /> داده شده است. بردار وزن <InlineMath math="w" /> (بایاس در ابتدا) و کلاس پیش‌بینی‌شده برای نقطه تست{' '}
        <InlineMath math="x_{\text{test}} = [2, 1, 3]^T" /> کدام است؟
      </span>
    ),
    options: [
      <span key="o0" dir="ltr" className="font-mono">w = [2, -3, 4]ᵀ , g(x) = -1</span>,
      <span key="o1" dir="ltr" className="font-mono">w = [-5, 2, -3, 4]ᵀ , wᵀx = +8 ⇒ کلاس +1</span>,
      <span key="o2" dir="ltr" className="font-mono">w = [5, 2, -3, 4]ᵀ , wᵀx = +18 ⇒ کلاس +1</span>,
      <span key="o3" dir="ltr" className="font-mono">w = [-5, 2, -3, 4]ᵀ , wᵀx = -8 ⇒ کلاس -1</span>,
    ],
    correctIndex: 1,
    solution: (
      <div className="space-y-4 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <div>۱) معادله استاندارد ابرصفحه: <InlineMath math="w_0 + w_1 x_1 + w_2 x_2 + w_3 x_3 = 0" /></div>
          <div>۲) برای تست نقطه، حتماً <InlineMath math="x_0 = 1" /> را به ابتدای بردار ورودی اضافه کرده و <InlineMath math="g(x) = \text{sign}(w^T x)" /> را حساب می‌کنیم.</div>
        </KeyFormulaBox>
        <p><strong>الف) استخراج وزن‌ها و بایاس:</strong> با تطبیق معادله <InlineMath math="2x_1 - 3x_2 + 4x_3 - 5 = 0" /> با فرم استاندارد داریم:</p>
        <ul className="list-disc pr-5 space-y-1">
          <li>بایاس: <InlineMath math="w_0 = -5" /></li>
          <li>بردار وزن‌ها: <InlineMath math="w = [w_0, w_1, w_2, w_3]^T = [-5, 2, -3, 4]^T" /> (یا <InlineMath math="w_1=2, w_2=-3, w_3=4, w_0=-5" />)</li>
        </ul>
        <p><strong>ب) پیش‌بینی کلاس نقطه تست:</strong> با افزودن مؤلفه ثابت <InlineMath math="x_0 = 1" />، بردار ورودی می‌شود <InlineMath math="x = [1, 2, 1, 3]^T" />. حال ضرب داخلی را حساب می‌کنیم:</p>
        <MathBlock math="w^T x = (-5)(1) + (2)(2) + (-3)(1) + (4)(3) = -5 + 4 - 3 + 12 = -8 + 16 = +8" />
        <p>اکنون علامت مقدار به دست آمده را محاسبه می‌کنیم:</p>
        <MathBlock math="g(x) = \text{sign}(+8) = +1" />
        <p>بنابراین، این نقطه توسط مدل در <strong>کلاس مثبت (<InlineMath math="+1" />)</strong> دسته‌بندی می‌شود.</p>
        <SampleQ9HyperplaneTestDiagram />
      </div>
    ),
  },

  // ==================== SECTION 6: BAYESIAN & DENSITY ESTIMATION ====================
  {
    id: 'q-bd1',
    groupId: 'bayesian-density',
    topicLabel: 'استخراج MLE چندجمله‌ای با ضرایب لاگرانژ (سؤال ۱ تشریحی)',
    question: (
      <span>
        فرض کنید یک متغیر تصادفی گسسته <InlineMath math="K" /> مقدار مجزا با احتمالات{' '}
        <InlineMath math="\boldsymbol{\theta} = (\theta_1, \theta_2, \dots, \theta_K)^T" /> اختیار می‌کند؛ به طوری که <InlineMath math="\theta_k \ge 0" /> و <InlineMath math="\sum_{k=1}^K \theta_k = 1" />. مجموعه داده‌های آموزشی شامل <InlineMath math="N" /> نمونه مستقل و هم‌توزیع (i.i.d.) است که در آن هر رخداد <InlineMath math="k" /> دقیقاً <InlineMath math="N_k" /> بار مشاهده شده است (<InlineMath math="\sum_{k=1}^K N_k = N" />). الف) تابع درستنمایی و لگاریتم درستنمایی بر حسب <InlineMath math="\boldsymbol{\theta}" /> و ب) برآوردگر <InlineMath math="\hat{\boldsymbol{\theta}}_{\text{ML}}" /> با روش ضرایب لاگرانژ کدام است؟
      </span>
    ),
    options: [
      <span key="o0" dir="ltr" className="font-mono">ln p = ∑ N_k ln(θ_k) , λ = 1 , θ̂_k = N_k / K</span>,
      <span key="o1" dir="ltr" className="font-mono">ln p = ∑ N_k ln(θ_k) , λ = N , θ̂_k = N_k / N</span>,
      <span key="o2" dir="ltr" className="font-mono">ln p = ∑ θ_k ln(N_k) , λ = N , θ̂_k = N / N_k</span>,
      <span key="o3" dir="ltr" className="font-mono">ln p = ∏ N_k ln(θ_k) , λ = K , θ̂_k = 1 / K</span>,
    ],
    correctIndex: 1,
    solution: (
      <div className="space-y-4 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <div>۱) تابع لاگرانژ با قید سیمپلکس احتمالی: <InlineMath math="\mathcal{L}(\boldsymbol{\theta}, \lambda) = \sum_{k=1}^K N_k \ln \theta_k + \lambda \left(1 - \sum_{k=1}^K \theta_k\right)" /></div>
          <div>۲) نتیجه نهایی MLE برای توزیع چندجمله‌ای: <InlineMath math="\hat{\theta}_k^{\text{ML}} = \frac{N_k}{N}" /></div>
        </KeyFormulaBox>
        <p><strong>الف) تابع درستنمایی و لگاریتم درستنمایی:</strong></p>
        <p>
          با توجه به فرض استقلال مشاهدات، تابع درستنمایی بر اساس نمادگذاری ۱-از-K (One-Hot) برابر است با:
        </p>
        <MathBlock math="p(\mathcal{D} \mid \boldsymbol{\theta}) = \prod_{i=1}^{N} \prod_{k=1}^{K} \theta_k^{x_{i,k}} = \prod_{k=1}^{K} \theta_k^{N_k}" />
        <p>که در آن <InlineMath math="N_k = \sum_{i=1}^N x_{i,k}" /> بیانگر تعداد تکرار برچسب/کلاس <InlineMath math="k" /> در کل مجموعه داده است. لگاریتم درستنمایی عبارت است از:</p>
        <MathBlock math="\ln p(\mathcal{D} \mid \boldsymbol{\theta}) = \sum_{k=1}^{K} N_k \ln \theta_k" />
        <p><strong>ب) استخراج از طریق ضرایب لاگرانژ:</strong> مسئله بهینه‌سازی مقید به شرح زیر است:</p>
        <MathBlock math="\max_{\boldsymbol{\theta}} \sum_{k=1}^{K} N_k \ln \theta_k \qquad \text{subject to} \quad \sum_{k=1}^{K} \theta_k = 1" />
        <p>تابع لاگرانژ را تشکیل می‌دهیم:</p>
        <MathBlock math="\mathcal{L}(\boldsymbol{\theta}, \lambda) = \sum_{k=1}^{K} N_k \ln \theta_k + \lambda \left(1 - \sum_{k=1}^{K} \theta_k\right)" />
        <p>مشتق جزئی نسبت به هر مؤلفه <InlineMath math="\theta_k" /> را گرفته و برابر صفر قرار می‌دهیم:</p>
        <MathBlock math="\frac{\partial \mathcal{L}}{\partial \theta_k} = \frac{N_k}{\theta_k} - \lambda = 0 \implies \theta_k = \frac{N_k}{\lambda}" />
        <p>برای پیدا کردن ضریب لاگرانژ <InlineMath math="\lambda" />، از قید مجموع استفاده می‌کنیم:</p>
        <MathBlock math="\sum_{k=1}^{K} \theta_k = 1 \implies \sum_{k=1}^{K} \frac{N_k}{\lambda} = 1 \implies \frac{1}{\lambda}\sum_{k=1}^{K} N_k = 1" />
        <p>چون <InlineMath math="\sum_{k=1}^K N_k = N" /> است، در نتیجه <InlineMath math="\lambda = N" />. با جایگذاری مقدار <InlineMath math="\lambda" /> در رابطه مؤلفه‌ها:</p>
        <MathBlock math="\hat{\theta}_k^{\text{ML}} = \frac{N_k}{N}" />
        <p>این فرمول نشان می‌دهد که MLE نسبت وقوع هر دسته در نمونه را به عنوان تخمین احتمال بهینه آن دسته برمی‌گزیند.</p>
        <SampleQ10MultinomialSimplexDiagram />
      </div>
    ),
  },
  {
    id: 'q-bd2',
    groupId: 'bayesian-density',
    topicLabel: 'MAP میانگین نرمال با پیشین گوسی و رفتار مجانبی (سؤال ۲ تشریحی)',
    question: (
      <span>
        فرض کنید مشاهدات <InlineMath math="\mathcal{D} = \{x^{(1)}, \dots, x^{(N)}\}" /> به صورت مستقل از توزیع نرمال <InlineMath math="x \sim \mathcal{N}(\mu, \sigma^2)" /> با واریانس معلوم <InlineMath math="\sigma^2" /> تولید شده‌اند و باور پیشین درباره <InlineMath math="\mu" /> نیز توزیع نرمال <InlineMath math="\mu \sim \mathcal{N}(\mu_0, \sigma_0^2)" /> است. با تعریف دقت داده‌ها <InlineMath math="\lambda_D = \frac{N}{\sigma^2}" /> و دقت پیشین <InlineMath math="\lambda_0 = \frac{1}{\sigma_0^2}" />، رابطه <InlineMath math="\hat{\mu}_{\text{MAP}}" /> و رفتار حدی آن در <InlineMath math="N \to 0" /> و <InlineMath math="N \to \infty" /> چگونه است؟
      </span>
    ),
    options: [
      <span key="o0" dir="ltr" className="font-mono">μ̂_MAP = (λ₀ μ̂_ML + λ_D μ₀)/(λ_D + λ₀) ؛ در N→0 برابر μ̂_ML</span>,
      <span key="o1" dir="ltr" className="font-mono">μ̂_MAP = (λ_D μ̂_ML + λ₀ μ₀)/(λ_D + λ₀) ؛ در N→0 برابر μ₀ و در N→∞ برابر μ̂_ML</span>,
      <span key="o2" dir="ltr" className="font-mono">μ̂_MAP = (σ² μ̂_ML + σ₀² μ₀)/(σ² + σ₀²) ؛ مستقل از N</span>,
      <span key="o3" dir="ltr" className="font-mono">μ̂_MAP = (μ̂_ML + μ₀)/2 ؛ همیشه میانگین حسابی ساده است</span>,
    ],
    correctIndex: 1,
    solution: (
      <div className="space-y-4 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <div>۱) لگاریتم پسین نرمال: <InlineMath math="\ln p(\mu \mid \mathcal{D}) = -\frac{1}{2\sigma^2}\sum_{i=1}^N (x^{(i)}-\mu)^2 - \frac{1}{2\sigma_0^2}(\mu-\mu_0)^2 + \text{const}" /></div>
          <div>۲) فرم دقتی MAP: <InlineMath math="\hat{\mu}_{\text{MAP}} = \frac{\lambda_D \hat{\mu}_{\text{ML}} + \lambda_0 \mu_0}{\lambda_D + \lambda_0}" /> با <InlineMath math="\lambda_D = \frac{N}{\sigma^2}, \; \lambda_0 = \frac{1}{\sigma_0^2}" /></div>
        </KeyFormulaBox>
        <p><strong>الف) لگاریتم توزیع پسین:</strong> طبق قاعده بیز، چگالی پسین متناسب با حاصل‌ضرب درستنمایی در پیشین است:</p>
        <MathBlock math="p(\mu \mid \mathcal{D}) \propto p(\mathcal{D} \mid \mu)p(\mu) \implies \ln p(\mu \mid \mathcal{D}) = \ln p(\mathcal{D} \mid \mu) + \ln p(\mu) + \text{const}" />
        <p>با جایگذاری فرمول‌های چگالی گاوسی داریم:</p>
        <MathBlock math="\ln p(\mu \mid \mathcal{D}) = -\frac{1}{2\sigma^2}\sum_{i=1}^{N}(x^{(i)} - \mu)^2 - \frac{1}{2\sigma_0^2}(\mu - \mu_0)^2 + \text{const}" />
        <p><strong>ب) استخراج برآوردگر MAP:</strong> از عبارت فوق نسبت به <InlineMath math="\mu" /> مشتق گرفته و برابر صفر قرار می‌دهیم:</p>
        <MathBlock math="\frac{\partial \ln p(\mu \mid \mathcal{D})}{\partial \mu} = \frac{1}{\sigma^2}\sum_{i=1}^{N}(x^{(i)} - \mu) - \frac{1}{\sigma_0^2}(\mu - \mu_0) = 0" />
        <p>با توجه به اینکه <InlineMath math="\sum_{i=1}^N x^{(i)} = N\bar{x} = N\hat{\mu}_{\text{ML}}" /> است:</p>
        <MathBlock math="\frac{N}{\sigma^2}(\hat{\mu}_{\text{ML}} - \mu) - \frac{1}{\sigma_0^2}(\mu - \mu_0) = 0 \implies \mu\left(\frac{N}{\sigma^2} + \frac{1}{\sigma_0^2}\right) = \frac{N}{\sigma^2}\hat{\mu}_{\text{ML}} + \frac{1}{\sigma_0^2}\mu_0" />
        <p>در نتیجه برآوردگر MAP بر حسب دقت داده‌ها (<InlineMath math="\lambda_D = \frac{N}{\sigma^2}" />) و دقت پیشین (<InlineMath math="\lambda_0 = \frac{1}{\sigma_0^2}" />) عبارت است از:</p>
        <MathBlock math="\hat{\mu}_{\text{MAP}} = \frac{\frac{N}{\sigma^2}\hat{\mu}_{\text{ML}} + \frac{1}{\sigma_0^2}\mu_0}{\frac{N}{\sigma^2} + \frac{1}{\sigma_0^2}} = \frac{\lambda_D \hat{\mu}_{\text{ML}} + \lambda_0 \mu_0}{\lambda_D + \lambda_0}" />
        <p>این رابطه دقیقاً میانگین وزنی بین داده‌ها (<InlineMath math="\hat{\mu}_{\text{ML}}" />) و باور پیشین (<InlineMath math="\mu_0" />) است که وزن هرکدام متناسب با دقت اطلاعاتی آن (عکس واریانس) تعیین می‌شود.</p>
        <p><strong>ج) رفتار حدی برآوردگر:</strong></p>
        <ul className="list-disc pr-5 space-y-1.5">
          <li><strong>اگر <InlineMath math="N \to 0" /> (نبود داده):</strong> وزن <InlineMath math="\frac{N}{\sigma^2} \to 0" /> شده و در نتیجه <InlineMath math="\hat{\mu}_{\text{MAP}} = \mu_0" />؛ یعنی تمام اتکا به باور پیشین است.</li>
          <li><strong>اگر <InlineMath math="N \to \infty" /> (داده‌های نامحدود):</strong> جمله <InlineMath math="\frac{N}{\sigma^2}" /> بسیار بزرگ‌تر از <InlineMath math="\frac{1}{\sigma_0^2}" /> شده و اثر پیشین محو می‌شود: <InlineMath math="\lim_{N\to\infty}\hat{\mu}_{\text{MAP}} = \hat{\mu}_{\text{ML}}" />. این نتیجه اثبات می‌کند که با افزایش حجم داده، اثر انتخاب پیشین از بین می‌رود و برآوردگر بیزی به برآوردگر کلاسیک میل می‌کند.</li>
        </ul>
        <SampleQ11GaussianMapPrecisionDiagram />
      </div>
    ),
  },
  {
    id: 'q-bd3',
    groupId: 'bayesian-density',
    topicLabel: 'تمایز MAP و توزیع پیش‌بین بیزی در بتا-برنولی (سؤال ۳ تشریحی)',
    question: (
      <span>
        فرض کنید یک سکه نااریب یا اریب با احتمال شیر آمدن <InlineMath math="\theta" /> و پیشین مزدوج <InlineMath math="\theta \sim \text{Beta}(\alpha_1, \alpha_0)" /> داریم. پس از <InlineMath math="N" /> پرتاب، <InlineMath math="m" /> بار شیر و <InlineMath math="N-m" /> بار خط مشاهده شده است. در شرایط پیشین غیرآموزنده یکنواخت (<InlineMath math="\alpha_1 = 1, \alpha_0 = 1" />) و داده‌های شامل ۲ بار شیر و ۰ بار خط (<InlineMath math="m = 2, N = 2" />)، مقادیر <InlineMath math="\hat{\theta}_{\text{ML}}" />، <InlineMath math="\hat{\theta}_{\text{MAP}}" /> و احتمال پیش‌بین بیزی <InlineMath math="P(x_{\text{new}} = 1 \mid \mathcal{D})" /> به ترتیب کدام است؟
      </span>
    ),
    options: [
      <span key="o0" dir="ltr" className="font-mono">θ̂_ML = 1.0 , θ̂_MAP = 0.75 , P_Bayesian = 0.50</span>,
      <span key="o1" dir="ltr" className="font-mono">θ̂_ML = 1.0 , θ̂_MAP = 1.0 , P_Bayesian = 0.75</span>,
      <span key="o2" dir="ltr" className="font-mono">θ̂_ML = 0.75 , θ̂_MAP = 1.0 , P_Bayesian = 1.0</span>,
      <span key="o3" dir="ltr" className="font-mono">θ̂_ML = 1.0 , θ̂_MAP = 0.80 , P_Bayesian = 0.80</span>,
    ],
    correctIndex: 1,
    solution: (
      <div className="space-y-4 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <div>۱) پسین بتا-برنولی: <InlineMath math="\theta \mid \mathcal{D} \sim \text{Beta}(\alpha_1 + m, \; \alpha_0 + N - m)" /></div>
          <div>۲) مد پسین (MAP برای <InlineMath math="\alpha_1',\alpha_0' > 1" />): <InlineMath math="\hat{\theta}_{\text{MAP}} = \frac{\alpha_1 + m - 1}{\alpha_1 + \alpha_0 + N - 2}" /></div>
          <div>۳) پیش‌بین بیزی: <InlineMath math="P(x_{\text{new}}=1 \mid \mathcal{D}) = \mathbb{E}_{p(\theta\mid\mathcal{D})}[\theta] = \frac{\alpha_1 + m}{\alpha_1 + \alpha_0 + N}" /></div>
        </KeyFormulaBox>
        <p><strong>الف) استخراج توزیع پسین و MAP:</strong> پیشین بتا به شکل <InlineMath math="p(\theta) \propto \theta^{\alpha_1 - 1}(1-\theta)^{\alpha_0 - 1}" /> و درستنمایی برنولی <InlineMath math="p(\mathcal{D}\mid\theta) = \theta^m(1-\theta)^{N-m}" /> است. به دلیل خاصیت پیشین مزدوج:</p>
        <MathBlock math="p(\theta \mid \mathcal{D}) \propto \theta^{(\alpha_1 + m) - 1}(1 - \theta)^{(\alpha_0 + N - m) - 1} \implies \theta \mid \mathcal{D} \sim \text{Beta}(\alpha_1', \alpha_0') = \text{Beta}(\alpha_1 + m, \, \alpha_0 + N - m)" />
        <p>برآوردگر MAP برابر با مد (Mode) این توزیع پسین است (برای <InlineMath math="\alpha_1', \alpha_0' > 1" />):</p>
        <MathBlock math="\hat{\theta}_{\text{MAP}} = \arg\max_{\theta} p(\theta \mid \mathcal{D}) = \frac{\alpha_1' - 1}{\alpha_1' + \alpha_0' - 2} = \frac{\alpha_1 + m - 1}{\alpha_1 + \alpha_0 + N - 2}" />
        <p><strong>ب) توزیع پیش‌بین بیزی (Bayesian Predictive Distribution):</strong> در استنتاج تمام‌بیزی، برآورد نقطه‌ای پارامتر جایگزین نمی‌شود، بلکه روی کل عدم قطعیت پارامتر حاشیه‌سازی (Marginalization) صورت می‌گیرد:</p>
        <MathBlock math="P(x_{\text{new}} = 1 \mid \mathcal{D}) = \int_0^1 P(x_{\text{new}} = 1 \mid \theta)\,p(\theta \mid \mathcal{D})\,d\theta = \int_0^1 \theta \cdot p(\theta \mid \mathcal{D})\,d\theta" />
        <p>این انتگرال طبق تعریف، همان امید ریاضی توزیع پسین (<InlineMath math="\mathbb{E}_{p(\theta\mid\mathcal{D})}[\theta]" />) است:</p>
        <MathBlock math="P(x_{\text{new}} = 1 \mid \mathcal{D}) = \frac{\alpha_1'}{\alpha_1' + \alpha_0'} = \frac{\alpha_1 + m}{\alpha_1 + \alpha_0 + N}" />
        <p><strong>ج) مقایسه در مثال عددی داده‌شده (<InlineMath math="m=2, N=2, \alpha_1=1, \alpha_0=1" />):</strong> پارامترهای پسین عبارتند از <InlineMath math="\alpha_1' = 1 + 2 = 3" /> و <InlineMath math="\alpha_0' = 1 + 0 = 1" />.</p>
        <ul className="list-disc pr-5 space-y-1.5">
          <li><strong>برآورد MLE:</strong> <InlineMath math="\hat{\theta}_{\text{ML}} = \frac{m}{N} = \frac{2}{2} = 1.0" /></li>
          <li><strong>برآورد MAP:</strong> چون <InlineMath math="\alpha_0' = 1" /> است، بیشینه پسین (<InlineMath math="3\theta^2" />) روی مرز یعنی <InlineMath math="\theta = 1" /> رخ می‌دهد: <InlineMath math="\hat{\theta}_{\text{MAP}} = 1.0" /></li>
          <li><strong>احتمال پیش‌بین بیزی:</strong> <InlineMath math="P(x_{\text{new}} = 1 \mid \mathcal{D}) = \frac{\alpha_1'}{\alpha_1' + \alpha_0'} = \frac{3}{3 + 1} = \frac{3}{4} = 0.75" /></li>
        </ul>
        <p>
          <strong>تحلیل مفهومی:</strong> در این شرایط داده‌های اندک، هر دو رویکرد MLE و MAP به نتیجه قطعی و افراطی <InlineMath math="\theta = 1" /> می‌رسند (احتمال ۱۰۰٪ برای شیر و احتمال صفر برای خط). اما رویکرد تمام‌بیزی به دلیل انتگرال‌گیری روی تمام بازه و حفظ عدم قطعیت، احتمال رخداد خط را به طور کامل منتفی ندانسته و احتمال شیر در گام بعد را <InlineMath math="0.75" /> برآورد می‌کند. این تفاوت نشان‌دهنده مقاومت عالی پیش‌بینی بیزی در برابر مسئله کمبود داده (Data Sparsity) و بیش‌برازش است.
        </p>
        <SampleQ12BetaPredictiveDiagram />
      </div>
    ),
  },
  {
    id: 'q-bd4',
    groupId: 'bayesian-density',
    topicLabel: 'واریانس برآوردگر MLE در توزیع نرمال (سؤال ۱ تستی)',
    question: (
      <span>
        فرض کنید <InlineMath math="x_1, \dots, x_N" /> یک نمونه تصادفی مستقل از توزیع نرمال تک‌متغیره <InlineMath math="\mathcal{N}(\mu, \sigma^2)" /> با هر دو پارامتر نامعلوم باشد. مقدار برآوردگر درستنمایی بیشینه برای واریانس (<InlineMath math="\hat{\sigma}_{\text{ML}}^2" />) و وضعیت اریبی (Bias) آن کدام است؟
      </span>
    ),
    options: [
      <span key="o0"><InlineMath math="\frac{1}{N}\sum_{i=1}^N (x_i - \hat{\mu})^2" /> و یک برآوردگر نااریب است.</span>,
      <span key="o1"><InlineMath math="\frac{1}{N-1}\sum_{i=1}^N (x_i - \hat{\mu})^2" /> و یک برآوردگر نااریب است.</span>,
      <span key="o2"><InlineMath math="\frac{1}{N}\sum_{i=1}^N (x_i - \hat{\mu})^2" /> و یک برآوردگر اریب به سمت کمتر تخمین‌زدن واریانس (Underestimate) است.</span>,
      <span key="o3"><InlineMath math="\frac{1}{N-1}\sum_{i=1}^N (x_i - \hat{\mu})^2" /> و یک برآوردگر اریب است.</span>,
    ],
    correctIndex: 2,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <div>• برآوردگر MLE واریانس: <InlineMath math="\hat{\sigma}_{\text{ML}}^2 = \frac{1}{N}\sum_{i=1}^N (x_i - \hat{\mu}_{\text{ML}})^2" /></div>
          <div>• امید ریاضی آن: <InlineMath math="\mathbb{E}[\hat{\sigma}_{\text{ML}}^2] = \frac{N-1}{N}\sigma^2 < \sigma^2" /></div>
        </KeyFormulaBox>
        <p>
          <strong>پاسخ صحیح: گزینه «ج».</strong> با مشتق‌گیری مستقیم از لگاریتم تابع درستنمایی گاوسی نسبت به <InlineMath math="\sigma^2" /> و برابر صفر قرار دادن آن، مخرج کسر دقیقاً <InlineMath math="N" /> حاصل می‌شود:
        </p>
        <MathBlock math="\hat{\sigma}_{\text{ML}}^2 = \frac{1}{N}\sum_{i=1}^{N} (x_i - \hat{\mu}_{\text{ML}})^2" />
        <p>
          از طرفی، امید ریاضی این برآوردگر برابر با <InlineMath math="\mathbb{E}[\hat{\sigma}_{\text{ML}}^2] = \frac{N-1}{N}\sigma^2 < \sigma^2" /> است؛ بنابراین این برآوردگر <strong>اریب</strong> بوده و تمایل به کمتر نشان دادن واریانس واقعی جامعه دارد (اگرچه با میل کردن <InlineMath math="N \to \infty" /> از لحاظ مجانبی نااریب می‌شود).
        </p>
      </div>
    ),
  },
  {
    id: 'q-bd5',
    groupId: 'bayesian-density',
    topicLabel: 'پیشین مزدوج توزیع چندجمله‌ای (سؤال ۲ تستی)',
    question: (
      <span>
        کدام یک از توزیع‌های زیر، توزیع پیشین مزدوج (Conjugate Prior) برای پارامترهای توزیع چندجمله‌ای (Multinomial Distribution) است؟
      </span>
    ),
    options: [
      'توزیع بتای چندمتغیره',
      'توزیع دیریکله (Dirichlet)',
      'توزیع نرمال ماتریسی',
      'توزیع پواسون',
    ],
    correctIndex: 1,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <div>• درستنمایی چندجمله‌ای: <InlineMath math="\prod_{k=1}^K \theta_k^{N_k}" /></div>
          <div>• پیشین مزدوج دیریکله: <InlineMath math="\text{Dir}(\boldsymbol{\theta} \mid \boldsymbol{\alpha}) \propto \prod_{k=1}^K \theta_k^{\alpha_k - 1}" /> ← پسین: <InlineMath math="\text{Dir}(\alpha_1 + N_1, \dots, \alpha_K + N_K)" /></div>
        </KeyFormulaBox>
        <p>
          <strong>پاسخ صحیح: گزینه «ب».</strong> توزیع دیریکله تعمیم چندمتغیره توزیع بتا است. فرم ریاضی آن متناسب با <InlineMath math="\prod_{k=1}^K \theta_k^{\alpha_k - 1}" /> است که دقیقاً مشابه پایه‌های جبری فرم درستنمایی چندجمله‌ای (<InlineMath math="\prod_{k=1}^K \theta_k^{N_k}" />) می‌باشد؛ بنابراین ضرب آن‌ها تابعی با همان شکل ریاضی پیشین با پارامترهای <InlineMath math="\alpha_k + N_k" /> بازتولید می‌کند.
        </p>
      </div>
    ),
  },
  {
    id: 'q-bd6',
    groupId: 'bayesian-density',
    topicLabel: 'رابطه MAP با پیشین یکنواخت و MLE (سؤال ۳ تستی)',
    question: (
      <span>
        در تخمین MAP برای پارامتر <InlineMath math="\theta" /> در یک مدل آماری، اگر پیشین <InlineMath math="p(\theta)" /> به صورت یکنواخت پیوسته (Uniform) روی کل فضای مجاز پارامتر تعریف شود، خروجی بهینه‌سازی چگونه خواهد بود؟
      </span>
    ),
    options: [
      'برآوردگر MAP همیشه برابر صفر خواهد بود.',
      'برآوردگر MAP دقیقاً با برآوردگر درستنمایی بیشینه (MLE) یکسان خواهد شد.',
      'توزیع پسین تعریف‌نشده می‌شود.',
      'عدم قطعیت پیش‌بینی بیزی نامحدود خواهد شد.',
    ],
    correctIndex: 1,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <div dir="ltr" className="text-center py-1"><InlineMath math="p(\theta) = C \; (\text{ثابت}) \implies \hat{\theta}_{\text{MAP}} = \arg\max_\theta [\ln p(\mathcal{D}\mid\theta) + \ln C] = \hat{\theta}_{\text{ML}}" /></div>
        </KeyFormulaBox>
        <p>
          <strong>پاسخ صحیح: گزینه «ب».</strong> فرمول MAP عبارت است از:
        </p>
        <MathBlock math="\hat{\theta}_{\text{MAP}} = \arg\max_{\theta} \left[\ln p(\mathcal{D} \mid \theta) + \ln p(\theta)\right]" />
        <p>
          وقتی <InlineMath math="p(\theta) = C" /> (یک مقدار ثابت) باشد، <InlineMath math="\ln C" /> عددی ثابت بوده و مستقل از <InlineMath math="\theta" /> است. در نتیجه مشتق آن صفر شده و تابع هدف به بیشینه‌سازی لگاریتم درستنمایی تقلیل می‌یابد:
        </p>
        <MathBlock math="\hat{\theta}_{\text{MAP}} = \arg\max_{\theta} \ln p(\mathcal{D} \mid \theta) = \hat{\theta}_{\text{ML}}" />
      </div>
    ),
  },
  {
    id: 'q-bd7',
    groupId: 'bayesian-density',
    topicLabel: 'تغییر واریانس توزیع بتا با مشاهده داده (سؤال ۴ تستی)',
    question: (
      <span>
        فرض کنید در ۱۰ پرتاب متوالی یک سکه، ۸ بار شیر و ۲ بار خط به دست آمده است. با فرض پیشین <InlineMath math="\theta \sim \text{Beta}(3, 3)" />، واریانس توزیع پسین چه وضعیتی نسبت به واریانس توزیع پیشین خواهد داشت؟
      </span>
    ),
    options: [
      'قطعاً بیشتر است چون داده‌های جمع‌آوری‌شده نامتقارن هستند.',
      'قطعاً کمتر است چون با افزوده شدن شواهد تجربی، عدم قطعیت پارامتر کاهش می‌یابد.',
      'دقیقاً برابر خواهد بود چون پیشین متقارن است.',
      'بستگی به مقدار میانگین توزیع برنولی دارد.',
    ],
    correctIndex: 1,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <div>• واریانس توزیع بتا: <InlineMath math="\text{Var}(\theta) = \frac{\alpha\beta}{(\alpha+\beta)^2(\alpha+\beta+1)}" /></div>
          <div>• پیشین: <InlineMath math="\text{Beta}(3, 3)" /> (مجموع ۶) ← پسین: <InlineMath math="\text{Beta}(3+8, \; 3+2) = \text{Beta}(11, 5)" /> (مجموع ۱۶)</div>
        </KeyFormulaBox>
        <p>
          <strong>پاسخ صحیح: گزینه «ب».</strong> واریانس توزیع بتا با رابطه <InlineMath math="\text{Var}(\theta) = \frac{\alpha\beta}{(\alpha+\beta)^2(\alpha+\beta+1)}" /> محاسبه می‌شود که با افزایش مجموع پارامترها (<InlineMath math="\alpha+\beta" />) به سرعت کاهش می‌یابد. در پیشین، پارامترها <InlineMath math="(3, 3)" /> بوده و مجموع آن‌ها ۶ است. در پسین، پارامترها به <InlineMath math="(3+8, 3+2) = (11, 5)" /> ارتقا یافته و مجموع آن‌ها ۱۶ می‌شود. افزوده شدن مشاهدات همواره اطلاعات سیستم را بالا برده و واریانس (پراکندگی باور پیرامون مقدار پارامتر) را کاهش می‌دهد.
        </p>
        <SampleQ13VarianceBiasBetaDiagram />
      </div>
    ),
  },
  {
    id: 'q-bd8',
    groupId: 'bayesian-density',
    topicLabel: 'محاسبه عددی قاعده پیش‌بین بیزی بتا-برنولی (سؤال ۵ تستی)',
    question: (
      <span>
        یک سامانه دسته‌بندی باینری دارای پارامتر وقوع <InlineMath math="\theta" /> با پیشین <InlineMath math="\text{Beta}(2, 2)" /> است. پس از مشاهده نمونه‌های واقعی مشخص می‌شود که در ۳ آزمایش، ۳ موفقیت رخ داده است (<InlineMath math="m = 3, N = 3" />). احتمال اینکه نمونه چهارم نیز با موفقیت همراه باشد بر اساس قاعده پیش‌بین بیزی کدام است؟
      </span>
    ),
    options: [
      <span key="o0" dir="ltr" className="font-mono">1.0</span>,
      <span key="o1"><InlineMath math="\frac{2}{3}" /></span>,
      <span key="o2"><InlineMath math="\frac{5}{7}" /></span>,
      <span key="o3"><InlineMath math="\frac{4}{5}" /></span>,
    ],
    correctIndex: 2,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <div>• پارامترهای پسین: <InlineMath math="\alpha_1' = \alpha_1 + m" /> و <InlineMath math="\alpha_0' = \alpha_0 + N - m" /></div>
          <div>• پیش‌بین بیزی: <InlineMath math="P(x_{\text{new}} = 1 \mid \mathcal{D}) = \frac{\alpha_1'}{\alpha_1' + \alpha_0'}" /></div>
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «ج».</strong> پارامترهای پسین عبارتند از:</p>
        <MathBlock math="\alpha_1' = \alpha_1 + m = 2 + 3 = 5, \qquad \alpha_0' = \alpha_0 + (N - m) = 2 + 0 = 2" />
        <p>احتمال پیش‌بین طبق امید ریاضی توزیع پسین برابر است با:</p>
        <MathBlock math="P(x_{\text{new}} = 1 \mid \mathcal{D}) = \frac{\alpha_1'}{\alpha_1' + \alpha_0'} = \frac{5}{5 + 2} = \frac{5}{7}" />
        <p>(توجه کنید <InlineMath math="\frac{4}{5}" /> مقدار نقطه‌ای <InlineMath math="\hat{\theta}_{\text{MAP}}" /> است، نه احتمال پیش‌بین بیزی <InlineMath math="\frac{5}{7}" />.)</p>
      </div>
    ),
  },
  {
    id: 'q-bd9',
    groupId: 'bayesian-density',
    topicLabel: 'مقایسه مفهومی MLE، MAP، بیزی و رگولاریزاسیون (سؤال ۶ تستی)',
    question: (
      <span>
        کدام عبارت در مورد مقایسه رویکردهای یادگیری پارامتری درست است؟
      </span>
    ),
    options: [
      'برآوردگر MAP بر خلاف MLE یک توزیع احتمال روی فضای پارامتر به دست می‌دهد.',
      'در استنتاج تمام‌بیزی (Full Bayesian)، پارامتر مجهول به عنوان یک نقطه در فضا بهینه‌سازی می‌شود.',
      'تخمین MAP معادل افزودن یک جمله جریمه یا رگولاریزاسیون (Regularization) به تابع هزینه MLE است.',
      'در صورت زیاد بودن حجم داده‌ها (N → ∞)، فاصله برآوردگر MAP و MLE بیشتر می‌شود.',
    ],
    correctIndex: 2,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <div>بیشینه‌سازی <InlineMath math="\ln p(\mathcal{D}\mid\theta) + \ln p(\theta)" /> <InlineMath math="\iff" /> کمینه‌سازی <InlineMath math="\underbrace{-\ln p(\mathcal{D}\mid\theta)}_{\text{زیان MLE}} \; + \; \underbrace{(-\ln p(\theta))}_{\text{جریمه/رگولاریزاسیون}}" /></div>
        </KeyFormulaBox>
        <p>
          <strong>پاسخ صحیح: گزینه «ج».</strong> هدف MAP بیشینه‌سازی <InlineMath math="\ln p(\mathcal{D} \mid \theta) + \ln p(\theta)" /> یا به عبارتی کمینه‌سازی <InlineMath math="-\ln p(\mathcal{D}\mid\theta) - \ln p(\theta)" /> است. عبارت اول همان تابع هزینه خطای تجربی در MLE است و عبارت دوم (<InlineMath math="-\ln p(\theta)" />) نقش ترم جریمه یا پایدارساز (Penalty / Regularizer) را ایفا می‌کند (مثلاً پیشین گاوسی معادل رگولاریزاسیون <InlineMath math="L_2" /> یا Ridge، و پیشین لاپلاس معادل رگولاریزاسیون <InlineMath math="L_1" /> یا Lasso است).
        </p>
        <ul className="list-disc pr-5 space-y-1">
          <li><strong>گزینه الف غلط است:</strong> چون MAP یک تخمین نقطه‌ای برمی‌گرداند، نه یک توزیع.</li>
          <li><strong>گزینه ب غلط است:</strong> چون استنتاج بیزی روی پارامتر توزیع می‌گیرد، نه بهینه‌سازی یک نقطه.</li>
          <li><strong>گزینه د غلط است:</strong> چون با افزایش نمونه‌ها، MAP به MLE همگرا می‌شود.</li>
        </ul>
      </div>
    ),
  },

  // ==================== SECTION 7: REGRESSION DEEP DIVE ====================
  {
    id: 'q-rd1',
    groupId: 'regression-deep-dive',
    topicLabel: 'مفهوم فضای فرضیه و تحدب خطای مربعی (تست ۱)',
    question: (
      <span>
        در مسئله رگرسیون خطی تک‌متغیره <InlineMath math="f(x; w) = w_0 + w_1 x" /> با تابع هزینه Sum of Squared Errors (SSE)، تابع هزینه نسبت به بردار پارامترها <InlineMath math="\mathbf{w} = [w_0, w_1]^T" /> دارای چه نوع رفتار هندسی و سطحی است؟
      </span>
    ),
    options: [
      'غیرمحدب (Non-convex) با تعداد زیادی اکسترمم محلی (Local Minima)',
      'سهمی‌گون بیضوی محدب (Convex Paraboloid) با دقیقاً یک نقطه کمینه سراسری (در صورت استقلال ستون‌های ماتریس ویژگی)',
      'صفحه تخت با بی‌نهایت نقطه زینی (Saddle Points)',
      'تابعی چندوجهی و غیرمشتق‌پذیر در مبدأ مختصات',
    ],
    correctIndex: 1,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <div>• فرم درجه‌دوم: <InlineMath math="J(w_0, w_1) = \sum_{i=1}^n \left(y^{(i)} - (w_0 + w_1 x^{(i)})\right)^2" /></div>
          <div>• ماتریس هسیان: <InlineMath math="H = 2X^T X" /> (مثبت معین هنگام استقلال ستون‌ها)</div>
        </KeyFormulaBox>
        <p>
          <strong>پاسخ صحیح: گزینه «ب».</strong> اگر رابطه <InlineMath math="J(w_0, w_1)" /> را بسط دهیم، یک فرم درجه‌دوم (Quadratic Form) مثبت شبه‌معین نسبت به <InlineMath math="w_0" /> و <InlineMath math="w_1" /> به دست می‌آید:
        </p>
        <ul className="list-disc pr-5 space-y-1">
          <li>ماتریس هسیان (Hessian Matrix) این تابع نسبت به <InlineMath math="\mathbf{w}" /> برابر <InlineMath math="H = 2X^T X" /> است.</li>
          <li>تا زمانی که مقادیر <InlineMath math="x" /> حداقل دو مقدار متمایز داشته باشند (ستون‌های ماتریس طراحی مستقل خطی باشند)، ماتریس <InlineMath math="X^T X" /> <strong>مثبت معین (Positive Definite)</strong> خواهد بود.</li>
          <li>بنابراین سطح تراز هزینه شکل کاسه‌ای یا <strong>سهمی‌گون محدب (Convex Bowl / Paraboloid)</strong> دارد که هیچ نقطه کمینه محلی کاذب نداشته و تنها دارای یک مینیمم مطلق سراسری است.</li>
        </ul>
        <SampleQ14ParaboloidAndTermsDiagram />
      </div>
    ),
  },
  {
    id: 'q-rd2',
    groupId: 'regression-deep-dive',
    topicLabel: 'محاسبه و مقیاس‌پذیری بعد در رگرسیون چندمتغیره (تست ۲)',
    question: (
      <span>
        فرض کنید یک مسئله رگرسیون با <InlineMath math="d" /> متغیر پیش‌بین داریم. اگر به این مدل، ترم‌های تعاملی درجه‌دوم دوتایی (مانند <InlineMath math="x_j x_k" /> به ازای <InlineMath math="j \neq k" />) و توان‌های دوم متغیرها (<InlineMath math="x_j^2" />) را اضافه کنیم تا یک رگرسیون چندجمله‌ای درجه ۲ بسازیم، بعد بردار پارامترهای جدید (<InlineMath math="w" />) چقدر خواهد بود؟
      </span>
    ),
    options: [
      <span key="o0"><InlineMath math="d^2 + 1" /></span>,
      <span key="o1"><InlineMath math="\frac{(d+1)(d+2)}{2}" /></span>,
      <span key="o2"><InlineMath math="\frac{d(d+1)}{2} + d" /></span>,
      <span key="o3"><InlineMath math="2d + 1" /></span>,
    ],
    correctIndex: 1,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <div>تعداد کل پارامترهای چندجمله‌ای کامل درجه ۲ با <InlineMath math="d" /> متغیر: <InlineMath math="\frac{(d+1)(d+2)}{2} = \binom{d+2}{2}" /></div>
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «ب».</strong> پارامترهای مدل عبارتند از:</p>
        <ol className="list-decimal pr-5 space-y-1">
          <li>یک جمله عرض از مبدأ (بایاس): <InlineMath math="1" /> پارامتر (<InlineMath math="w_0" />)</li>
          <li>جملات خطی ساده (<InlineMath math="x_1, \dots, x_d" />): <InlineMath math="d" /> پارامتر</li>
          <li>جملات توان دوم خالص (<InlineMath math="x_1^2, \dots, x_d^2" />): <InlineMath math="d" /> پارامتر</li>
          <li>جملات تعاملی دوطرفه (<InlineMath math="x_j x_k" /> که <InlineMath math="1 \le j < k \le d" />): <InlineMath math="\binom{d}{2} = \frac{d(d-1)}{2}" /> پارامتر</li>
        </ol>
        <MathBlock math="\text{Total Parameters} = 1 + d + d + \frac{d(d-1)}{2} = 1 + 2d + \frac{d^2 - d}{2} = \frac{2 + 4d + d^2 - d}{2} = \frac{d^2 + 3d + 2}{2} = \frac{(d+1)(d+2)}{2}" />
        <p>این همان تعداد ترکیب‌های با تکرار <InlineMath math="\binom{d+2}{2}" /> است.</p>
      </div>
    ),
  },
  {
    id: 'q-rd3',
    groupId: 'regression-deep-dive',
    topicLabel: 'حساسیت به داده‌های پرت L2 در برابر L1 (تست ۳)',
    question: (
      <span>
        چنانچه در یک مجموعه داده با <InlineMath math="n" /> نمونه، خطای باقی‌مانده برای یک نمونه پرت برابر با <InlineMath math="e^{(k)} = 10" /> و برای سایر نمونه‌ها به طور میانگین <InlineMath math="e^{(i)} \approx 1" /> باشد؛ تغییر معیار خطا از Sum of Squared Errors (SSE) به Sum of Absolute Errors (SAE / <InlineMath math="L_1" />) چه اثری بر سهم خطای نمونه پرت خواهد داشت؟
      </span>
    ),
    options: [
      'سهم نمونه پرت در کل خطا بدون تغییر می‌ماند زیرا فاصله عددی یکسان است.',
      'نسبت سهم نمونه پرت در خطای کل از حدود ۱۰۰ برابر به حدود ۱۰ برابر کاهش می‌یابد.',
      'تابع هزینه به سمت بی‌نهایت میل می‌کند و مدل واگرا می‌شود.',
      'اثر نمونه پرت در تابع SAE به صفر می‌رسد و حذف می‌گردد.',
    ],
    correctIndex: 1,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <div>• در SSE (<InlineMath math="L_2" />): سهم نمونه پرت <InlineMath math="10^2 = 100" /> برابر سهم نمونه عادی <InlineMath math="1^2 = 1" /> است.</div>
          <div>• در SAE (<InlineMath math="L_1" />): سهم نمونه پرت <InlineMath math="|10| = 10" /> برابر سهم نمونه عادی <InlineMath math="|1| = 1" /> است.</div>
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «ب».</strong></p>
        <ul className="list-disc pr-5 space-y-1">
          <li><strong>در معیار SSE (مربعات خطا):</strong> خطای نمونه پرت به توان دو می‌رسد (<InlineMath math="(10)^2 = 100" />)، در حالی که خطای یک نمونه معمولی <InlineMath math="(1)^2 = 1" /> است. در نتیجه وزن خطای نمونه پرت <strong>۱۰۰ برابر</strong> نمونه معمولی در تابع هدف لحاظ می‌شود و الگوریتم شدیداً برای تطبیق با آن منحرف می‌شود.</li>
          <li><strong>در معیار SAE (قدرمطلق خطا یا <InlineMath math="L_1" />):</strong> خطای نمونه پرت برابر <InlineMath math="|10| = 10" /> و خطای نمونه معمولی <InlineMath math="|1| = 1" /> است؛ بنابراین سهم نمونه پرت دقیقاً <strong>۱۰ برابر</strong> نمونه معمولی می‌شود.</li>
        </ul>
        <SampleQ15OutlierL1vsL2Diagram />
      </div>
    ),
  },
  {
    id: 'q-rd4',
    groupId: 'regression-deep-dive',
    topicLabel: 'محاسبه عددی تابع هزینه SSE (تست ۴)',
    question: (
      <span>
        یک مدل رگرسیون تک‌متغیره به صورت <InlineMath math="f(x) = 2x - 1" /> مفروض است. برای داده‌های آموزشی <InlineMath math="D = \{(1, 2), (2, 3), (3, 4)\}" />، مقدار تابع هزینه مجموع مربعات خطا (SSE) چقدر است؟
      </span>
    ),
    options: [
      <span key="o0" className="font-mono">2</span>,
      <span key="o1" className="font-mono">3</span>,
      <span key="o2" className="font-mono">1</span>,
      <span key="o3" className="font-mono">0</span>,
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <div><InlineMath math="J(w) = \text{SSE} = \sum_{i=1}^{3} \left(y^{(i)} - \hat{y}^{(i)}\right)^2" /></div>
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong> پیش‌بینی‌ها و خطاها را برای هر ورودی محاسبه می‌کنیم:</p>
        <ol className="list-decimal pr-5 space-y-1.5">
          <li>برای <InlineMath math="x^{(1)} = 1" />: پیش‌بینی <InlineMath math="\hat{y}^{(1)} = 2(1) - 1 = 1" /> ← باقی‌مانده <InlineMath math="e^{(1)} = 2 - 1 = 1 \implies (e^{(1)})^2 = 1" /></li>
          <li>برای <InlineMath math="x^{(2)} = 2" />: پیش‌بینی <InlineMath math="\hat{y}^{(2)} = 2(2) - 1 = 3" /> ← باقی‌مانده <InlineMath math="e^{(2)} = 3 - 3 = 0 \implies (e^{(2)})^2 = 0" /></li>
          <li>برای <InlineMath math="x^{(3)} = 3" />: پیش‌بینی <InlineMath math="\hat{y}^{(3)} = 2(3) - 1 = 5" /> ← باقی‌مانده <InlineMath math="e^{(3)} = 4 - 5 = -1 \implies (e^{(3)})^2 = 1" /></li>
        </ol>
        <MathBlock math="J(w) = \sum_{i=1}^{3} (y^{(i)} - \hat{y}^{(i)})^2 = 1 + 0 + 1 = 2" />
      </div>
    ),
  },
  {
    id: 'q-rd5',
    groupId: 'regression-deep-dive',
    topicLabel: 'ارزیابی و تعمیم‌پذیری: بیش‌برازش (تست ۵)',
    question: (
      <span>
        اگر مدلی روی مجموعه داده آموزشی خطای مجموع مربعات برابر با صفر (<InlineMath math="\text{SSE}_{\text{train}} = 0" />) به دست آورد، اما روی داده‌های آزمون جدید خطای بالایی نشان دهد، این پدیده بیانگر کدام مفهوم است و راه حل رفع آن چیست؟
      </span>
    ),
    options: [
      'بیش‌برازش (Overfitting)؛ کاهش پیچیدگی فضای فرضیه یا افزایش داده‌های آموزشی',
      'کم‌برازش (Underfitting)؛ افزایش تعداد پارامترهای مدل',
      'خطای بایاس بالا (High Bias)؛ استفاده از چندجمله‌ای‌های درجه‌بالاتر',
      'همگرایی مناسب مدل به نقطه بهینه سراسری',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <div><InlineMath math="\text{SSE}_{\text{train}} \to 0" /> ولی <InlineMath math="\text{SSE}_{\text{test}} \gg 0 \implies" /> <strong>بیش‌برازش (Overfitting / High Variance)</strong></div>
        </KeyFormulaBox>
        <p>
          <strong>پاسخ صحیح: گزینه «الف».</strong> وقتی خطای آموزش به صفر میل می‌کند ولی خطای آزمون بالاست، مدل به جای یادگیری «روند اصلی و رابطه پنهان»، «نویز داده‌های آموزش» را حفظ کرده است. این وضعیت نشان‌دهنده واریانس بالا (Overfitting) است. راه‌حل‌های مناسب عبارتند از: محدود کردن فضای فرضیه (انتخاب مدل ساده‌تر)، جمع‌آوری داده‌های بیشتر، یا اعمال جریمه (Regularization).
        </p>
      </div>
    ),
  },
  {
    id: 'q-rd6',
    groupId: 'regression-deep-dive',
    topicLabel: 'استخراج معادله نرمال بدون عرض از مبدأ (تشریحی ۱)',
    question: (
      <span>
        فرض کنید مدل رگرسیون خطی تک‌متغیره ساده بدون جمله عرض از مبدأ (Intercept) به فرم <InlineMath math="f(x; w_1) = w_1 x" /> روی <InlineMath math="n" /> نمونه <InlineMath math="\{(x^{(i)}, y^{(i)})\}_{i=1}^n" /> داریم. فرمول <InlineMath math="\hat{w}_1" /> بهینه و شرط وجود جواب منحصربه‌فرد کدام است؟
      </span>
    ),
    options: [
      <span key="o0"><InlineMath math="\hat{w}_1 = \frac{\sum x^{(i)} y^{(i)}}{\sum (x^{(i)})^2}" /> مشروط بر اینکه <InlineMath math="\sum_{i=1}^n (x^{(i)})^2 \neq 0" /></span>,
      <span key="o1"><InlineMath math="\hat{w}_1 = \frac{\sum y^{(i)}}{\sum x^{(i)}}" /> مشروط بر اینکه <InlineMath math="\sum_{i=1}^n x^{(i)} \neq 0" /></span>,
      <span key="o2"><InlineMath math="\hat{w}_1 = \frac{\sum (x^{(i)})^2}{\sum x^{(i)} y^{(i)}}" /> مشروط بر اینکه <InlineMath math="\sum y^{(i)} \neq 0" /></span>,
      <span key="o3"><InlineMath math="\hat{w}_1 = \frac{1}{n}\sum \frac{y^{(i)}}{x^{(i)}}" /> مشروط بر اینکه <InlineMath math="n \ge 2" /></span>,
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <div>• تابع هزینه: <InlineMath math="J(w_1) = \sum_{i=1}^n (y^{(i)} - w_1 x^{(i)})^2" /></div>
          <div>• مشتق اول برابر صفر: <InlineMath math="\hat{w}_1 = \frac{\sum_{i=1}^n x^{(i)} y^{(i)}}{\sum_{i=1}^n (x^{(i)})^2}" /> و مشتق دوم <InlineMath math="J''(w_1) = 2\sum_{i=1}^n (x^{(i)})^2 > 0" /></div>
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong> مراحل تحلیلی استخراج:</p>
        <p><strong>۱. فرمول تابع هزینه:</strong> <InlineMath math="J(w_1) = \sum_{i=1}^n \left(y^{(i)} - w_1 x^{(i)}\right)^2" /></p>
        <p><strong>۲. مشتق‌گیری تحلیلی با قاعده زنجیره‌ای و برابر صفر قرار دادن:</strong></p>
        <MathBlock math="\frac{dJ(w_1)}{dw_1} = \sum_{i=1}^{n} 2\left(y^{(i)} - w_1 x^{(i)}\right)\cdot(-x^{(i)}) = -2\sum_{i=1}^{n} x^{(i)}\left(y^{(i)} - w_1 x^{(i)}\right) = 0" />
        <MathBlock math="\sum_{i=1}^{n} x^{(i)} y^{(i)} - w_1 \sum_{i=1}^{n} (x^{(i)})^2 = 0 \implies \hat{w}_1 = \frac{\sum_{i=1}^{n} x^{(i)} y^{(i)}}{\sum_{i=1}^{n} (x^{(i)})^2}" />
        <p><strong>۳. شرط وجود جواب منحصربه‌فرد:</strong> برای اینکه مخرج کسر صفر نشود باید <InlineMath math="\sum_{i=1}^n (x^{(i)})^2 \neq 0" /> باشد (یعنی حداقل یک نمونه ورودی غیرصفر وجود داشته باشد). از نظر مشتق دوم نیز <InlineMath math="\frac{d^2 J}{dw_1^2} = 2\sum_{i=1}^n (x^{(i)})^2 > 0" /> که تضمین می‌کند نقطه به دست آمده یک مینیمم مطلق است.</p>
      </div>
    ),
  },
  {
    id: 'q-rd7',
    groupId: 'regression-deep-dive',
    topicLabel: 'محاسبه گام‌به‌گام OLS با عرض از مبدأ (تشریحی ۲)',
    question: (
      <span>
        برای مجموعه داده <InlineMath math="D = \{(1, 2), (2, 5), (3, 5)\}" /> می‌خواهیم خط رگرسیون <InlineMath math="f(x) = w_0 + w_1 x" /> را با فرمول‌های بسته حداقل مربعات معمولی (OLS) برازش دهیم. معادله خط نهایی و خطای پیش‌بینی <InlineMath math="e = y - \hat{y}" /> برای ورودی جدید <InlineMath math="x=4" /> با مقدار واقعی <InlineMath math="y=7" /> کدام است؟
      </span>
    ),
    options: [
      <span key="o0"><InlineMath math="f(x) = 1 + 1.5x" /> و خطای <InlineMath math="e = 0" /></span>,
      <span key="o1"><InlineMath math="f(x) = 1.5 + x" /> و خطای <InlineMath math="e = 1.5" /></span>,
      <span key="o2"><InlineMath math="f(x) = 2 + 1.5x" /> و خطای <InlineMath math="e = -1" /></span>,
      <span key="o3"><InlineMath math="f(x) = 0.5 + 2x" /> و خطای <InlineMath math="e = -1.5" /></span>,
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <div>• <InlineMath math="w_1 = \frac{\sum (x^{(i)} - \bar{x})(y^{(i)} - \bar{y})}{\sum (x^{(i)} - \bar{x})^2}" />, &nbsp; <InlineMath math="w_0 = \bar{y} - w_1 \bar{x}" /></div>
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong> ابتدا میانگین‌ها را محاسبه می‌کنیم:</p>
        <MathBlock math="\bar{x} = \frac{1 + 2 + 3}{3} = 2, \qquad \bar{y} = \frac{2 + 5 + 5}{3} = 4" />
        <p><strong>جدول انحرافات و محاسبات ضربی:</strong></p>
        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full text-xs sm:text-sm text-center tabular-nums">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="py-2 px-2"><InlineMath math="i" /></th>
                <th className="py-2 px-2"><InlineMath math="x^{(i)}" /></th>
                <th className="py-2 px-2"><InlineMath math="y^{(i)}" /></th>
                <th className="py-2 px-2"><InlineMath math="x^{(i)}-\bar{x}" /></th>
                <th className="py-2 px-2"><InlineMath math="y^{(i)}-\bar{y}" /></th>
                <th className="py-2 px-2"><InlineMath math="(x^{(i)}-\bar{x})^2" /></th>
                <th className="py-2 px-2"><InlineMath math="(x^{(i)}-\bar{x})(y^{(i)}-\bar{y})" /></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr><td className="py-1.5">۱</td><td>۱</td><td>۲</td><td dir="ltr">-1</td><td dir="ltr">-2</td><td>۱</td><td>۲</td></tr>
              <tr><td className="py-1.5">۲</td><td>۲</td><td>۵</td><td>۰</td><td>۱</td><td>۰</td><td>۰</td></tr>
              <tr><td className="py-1.5">۳</td><td>۳</td><td>۵</td><td>۱</td><td>۱</td><td>۱</td><td>۱</td></tr>
              <tr className="bg-rose-50/70 font-bold"><td colSpan={5} className="py-1.5">مجموع</td><td>۲</td><td>۳</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          بنابراین شیب خط <InlineMath math="w_1 = \frac{3}{2} = 1.5" /> و عرض از مبدأ <InlineMath math="w_0 = 4 - (1.5 \times 2) = 1" /> به دست می‌آید: <InlineMath math="f(x) = 1 + 1.5x" />. برای <InlineMath math="x = 4" /> پیش‌بینی برابر <InlineMath math="\hat{y} = 1 + 1.5(4) = 7" /> و باقی‌مانده <InlineMath math="e = y - \hat{y} = 7 - 7 = 0" /> است.
        </p>
        <SampleQ16OlsDeviationsTableDiagram />
      </div>
    ),
  },
  {
    id: 'q-rd8',
    groupId: 'regression-deep-dive',
    topicLabel: 'محاسبات ماتریسی و شرط یکتایی معادله نرمال (سؤال ۱)',
    question: (
      <span>
        در رگرسیون خطی با تابع هزینه مجموع مربعات خطا <InlineMath math="J(\mathbf{w}) = \frac{1}{2}(X\mathbf{w} - \mathbf{y})^T (X\mathbf{w} - \mathbf{y})" />، مشتق نسبت به بردار پارامترها (<InlineMath math="\nabla_{\mathbf{w}} J(\mathbf{w})" />) کدام است و در چه صورتی معادله نرمال دارای جواب یکتا است؟
      </span>
    ),
    options: [
      <span key="o0"><InlineMath math="X^T X \mathbf{w} - X^T \mathbf{y}" /> ؛ در صورتی که <InlineMath math="X" /> ماتریس مربعی باشد.</span>,
      <span key="o1"><InlineMath math="X^T X \mathbf{w} - X^T \mathbf{y}" /> ؛ در صورتی که ماتریس <InlineMath math="X^T X" /> وارون‌پذیر (Full Rank) باشد.</span>,
      <span key="o2"><InlineMath math="X(X^T \mathbf{w} - \mathbf{y})" /> ؛ در صورتی که تعداد ویژگی‌ها بیشتر از تعداد داده‌ها باشد (<InlineMath math="d > n" />).</span>,
      <span key="o3"><InlineMath math="2X^T(X\mathbf{w} - \mathbf{y})" /> ؛ در صورتی که مقدار ویژه ماتریس <InlineMath math="X" /> مثبت باشد.</span>,
    ],
    correctIndex: 1,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <div>• <InlineMath math="\nabla_{\mathbf{w}} J(\mathbf{w}) = X^T X \mathbf{w} - X^T \mathbf{y} = 0 \implies X^T X \mathbf{w} = X^T \mathbf{y}" /></div>
          <div>• شرط جواب یکتا: <InlineMath math="\det(X^T X) \neq 0" /> (ستون‌های <InlineMath math="X" /> مستقل خطی / Full Rank)</div>
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «ب».</strong> با باز کردن رابطه ماتریسی:</p>
        <MathBlock math="J(\mathbf{w}) = \frac{1}{2}\left(\mathbf{w}^T X^T X \mathbf{w} - 2\mathbf{y}^T X \mathbf{w} + \mathbf{y}^T \mathbf{y}\right) \implies \nabla_{\mathbf{w}} J(\mathbf{w}) = X^T X \mathbf{w} - X^T \mathbf{y}" />
        <p>
          با برابر صفر قرار دادن آن معادله نرمال <InlineMath math="X^T X \mathbf{w} = X^T \mathbf{y}" /> حاصل می‌شود. برای آنکه <InlineMath math="\mathbf{w}" /> جواب یکتایی داشته باشد، ماتریس <InlineMath math="X^T X" /> باید معکوس‌پذیر باشد (<InlineMath math="\det(X^T X) \neq 0" />).
        </p>
      </div>
    ),
  },
  {
    id: 'q-rd9',
    groupId: 'regression-deep-dive',
    topicLabel: 'هندسه خطوط تراز و بهینه‌سازی (سؤال ۲)',
    question: (
      <span>
        در نمودار خطوط تراز (Contour Plot) یک تابع هزینه رگرسیون دوپارامتری (<InlineMath math="w_0" /> و <InlineMath math="w_1" />):
      </span>
    ),
    options: [
      'هر بیضی نشان‌دهنده یک مقدار ثابت از وزن‌های مدل است.',
      'خطوط گرادیان در هر نقطه، مماس بر بیضی‌های تراز هستند.',
      'هر خط تراز، مکان هندسی نقاطی از فضای پارامتر است که مقدار تابع هزینه J(w₀, w₁) روی آن‌ها یکسان است.',
      'مرکز بیضی‌ها نشان‌دهنده نقطه‌ای با بیشترین میزان خطای تجربی است.',
    ],
    correctIndex: 2,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <div>هر کانتور: <InlineMath math="J(w_0, w_1) = c" /> (ثابت)؛ و بردار گرادیان <InlineMath math="\nabla J" /> در هر نقطه <strong>عمود بر خط تراز</strong> است.</div>
        </KeyFormulaBox>
        <p>
          <strong>پاسخ صحیح: گزینه «ج».</strong> خطوط تراز (کانتورها) مکان هندسی زوج پارامترهایی <InlineMath math="(w_0, w_1)" /> هستند که به ازای آن‌ها تابع هزینه مقدار ثابتی دارد (<InlineMath math="J(w_0, w_1) = c" />). بردار گرادیان در هر نقطه عمود بر خطوط تراز (عمود بر بردار نرمال) است و مرکز داخلی‌ترین بیضی‌ها، نقطه بهینه (کمینه مطلق سراسری تابع هزینه) است.
        </p>
      </div>
    ),
  },
  {
    id: 'q-rd10',
    groupId: 'regression-deep-dive',
    topicLabel: 'الگوریتم گرادیان تصادفی / LMS (سؤال ۳)',
    question: (
      <span>
        در الگوریتم گرادیان نزولی تصادفی (قانون Widrow-Hoff یا LMS)، قاعده به‌روزرسانی برای نمونه <InlineMath math="i" />-ام چگونه است و مسیر رسیدن به همگرایی در مقایسه با حالت دسته‌ای (Batch) چه تفاوتی دارد؟
      </span>
    ),
    options: [
      'پارامترها در جهت منفی گرادیان کل دیتاست آپدیت می‌شوند و مسیر کاملاً مستقیم و صاف است.',
      <span key="o1">قاعده به صورت <InlineMath math="w_j \leftarrow w_j + \eta\left(y^{(i)} - h_w(x^{(i)})\right)x_j^{(i)}" /> است و مسیر بهینه‌سازی پرنوسان و زیگزاگی است.</span>,
      'وزن‌ها فقط پس از یک دور کامل (Epoch) تغییر می‌کنند و هیچ نوسانی مشاهده نمی‌شود.',
      <span key="o3">قاعده به صورت <InlineMath math="w_j \leftarrow w_j - \eta\left(y^{(i)} - h_w(x^{(i)})\right)" /> بوده و بدون نیاز به نرخ یادگیری است.</span>,
    ],
    correctIndex: 1,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <div><InlineMath math="w_j \leftarrow w_j + \eta\left(y^{(i)} - h_w(x^{(i)})\right)x_j^{(i)}" /></div>
        </KeyFormulaBox>
        <p>
          <strong>پاسخ صحیح: گزینه «ب».</strong> در الگوریتم LMS/SGD، هزینه روی یک نمونه منفرد به صورت <InlineMath math="\frac{1}{2}(y^{(i)} - \mathbf{w}^T\mathbf{x}^{(i)})^2" /> تعریف شده و مشتق جزئی نسبت به <InlineMath math="w_j" /> برابر <InlineMath math="-(y^{(i)} - \mathbf{w}^T\mathbf{x}^{(i)})x_j^{(i)}" /> است. با قرار دادن در قاعده <InlineMath math="w_j \leftarrow w_j - \eta \frac{\partial J}{\partial w_j}" /> دو علامت منفی در هم ضرب شده و جمع می‌شود:
        </p>
        <MathBlock math="w_j \leftarrow w_j + \eta\left(y^{(i)} - h_w(x^{(i)})\right)x_j^{(i)}" />
        <p>به دلیل اینکه در هر گام فقط یک داده هدایت‌کننده است، مسیر به سمت مینیمم پر از نوسان (Noisy/Oscillatory) است.</p>
      </div>
    ),
  },
  {
    id: 'q-rd11',
    groupId: 'regression-deep-dive',
    topicLabel: 'تحلیل خطای تعمیم و منحنی یادگیری (سؤال ۴)',
    question: (
      <span>
        با افزایش اندازه مجموعه داده‌های آموزشی (<InlineMath math="n \to \infty" />)، رفتار خطای آموزش (<InlineMath math="E_{\text{train}}" />) و خطای آزمون/تعمیم (<InlineMath math="E_{\text{test}}" />) در یک مدل رگرسیون خطی با ویژگی‌های ثابت چگونه خواهد بود؟
      </span>
    ),
    options: [
      'خطای آموزش همواره کاهش می‌یابد و به صفر میل می‌کند؛ خطای آزمون هم به صفر می‌رسد.',
      'خطای آموزش افزایش یافته و خطای آزمون کاهش می‌یابد و هر دو به سمت خطای ساختاری همگرا می‌شوند.',
      'هر دو خطا به صورت خطی تا صفر نزول می‌کنند چون داده‌ها بیشتر شده‌اند.',
      'خطای آزمون به سمت بی‌نهایت می‌رود چون اورفیتینگ رخ می‌دهد.',
    ],
    correctIndex: 1,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <div>با <InlineMath math="n \to \infty" />: <InlineMath math="E_{\text{train}} \uparrow" /> و <InlineMath math="E_{\text{test}} \downarrow" /> و هر دو روی سقف <strong>خطای ساختاری</strong> به هم می‌رسند.</div>
        </KeyFormulaBox>
        <p>
          <strong>پاسخ صحیح: گزینه «ب».</strong> وقتی نمونه‌ها اندک هستند، برازش روی آن‌ها ساده است (خطای آموزش بسیار پایین یا صفر). با افزایش حجم داده‌ها (<InlineMath math="n" />)، برازش کامل داده‌های بیشتر دشوارتر شده و خطای آموزش کمی بالا می‌رود؛ در عین حال مدل تعمیم بهتری پیدا کرده و خطای آزمون پایین می‌آید. در نهایت هر دو روی یک سقف/کف ثابت متوقف می‌شوند که همان خطای ذاتی ساختاری مدل (ناتوانی مدل خطی در بیان روابط غیرخطی پیچیده داده‌ها) است.
        </p>
        <SampleQ17ErrorDecompCurveDiagram />
      </div>
    ),
  },
  {
    id: 'q-rd12',
    groupId: 'regression-deep-dive',
    topicLabel: 'محاسبه عددی یک گام گرادیان نزولی (سؤال تشریحی ۱)',
    question: (
      <span>
        مدل تک‌متغیره بدون بایاس <InlineMath math="h_w(x) = w \cdot x" /> و تابع هزینه <InlineMath math="J(w) = \frac{1}{2n}\sum_{i=1}^n (h_w(x^{(i)}) - y^{(i)})^2" /> روی داده‌های <InlineMath math="(1, 2)" /> و <InlineMath math="(2, 3)" /> مفروض است. اگر <InlineMath math="w^{(0)} = 0" /> و <InlineMath math="\eta = 0.1" /> باشد، مقدار گرادیان <InlineMath math="\nabla J(w^{(0)})" /> و وزن جدید <InlineMath math="w^{(1)}" /> پس از یک گام کدام است؟
      </span>
    ),
    options: [
      <span key="o0"><InlineMath math="\nabla J(w^{(0)}) = -4" /> و <InlineMath math="w^{(1)} = 0.4" /></span>,
      <span key="o1"><InlineMath math="\nabla J(w^{(0)}) = -8" /> و <InlineMath math="w^{(1)} = 0.8" /></span>,
      <span key="o2"><InlineMath math="\nabla J(w^{(0)}) = +4" /> و <InlineMath math="w^{(1)} = -0.4" /></span>,
      <span key="o3"><InlineMath math="\nabla J(w^{(0)}) = -2" /> و <InlineMath math="w^{(1)} = 0.2" /></span>,
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <div><InlineMath math="\frac{dJ(w)}{dw} = \frac{1}{n}\sum_{i=1}^{n} (w x^{(i)} - y^{(i)}) x^{(i)}, \qquad w^{(1)} = w^{(0)} - \eta \nabla J(w^{(0)})" /></div>
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p><strong>گام ۱: محاسبه فرمول گرادیان</strong> (اینجا <InlineMath math="n = 2" /> و نقطه شروع <InlineMath math="w^{(0)} = 0" /> است):</p>
        <ul className="list-disc pr-5 space-y-1">
          <li>برای نمونه اول <InlineMath math="(1, 2)" />: <InlineMath math="(0 \times 1 - 2) \times 1 = -2" /></li>
          <li>برای نمونه دوم <InlineMath math="(2, 3)" />: <InlineMath math="(0 \times 2 - 3) \times 2 = -6" /></li>
        </ul>
        <MathBlock math="\sum = -2 + (-6) = -8 \implies \nabla J(w^{(0)}) = \frac{1}{2}(-8) = -4" />
        <p><strong>گام ۲: به‌روزرسانی وزن:</strong></p>
        <MathBlock math="w^{(1)} = w^{(0)} - \eta \cdot \nabla J(w^{(0)}) = 0 - 0.1 \times (-4) = 0.4" />
      </div>
    ),
  },
  {
    id: 'q-rd13',
    groupId: 'regression-deep-dive',
    topicLabel: 'اثبات معادله شبه‌معکوس و بررسی هم‌خطی (سؤال تشریحی ۲)',
    question: (
      <span>
        اگر در ماتریس داده <InlineMath math="X" /> (با مرتبه <InlineMath math="n \times d" /> و <InlineMath math="n > d" />) دو ستون مضرب مستقیم یکدیگر باشند (هم‌خطی کامل یا Collinearity)، در محاسبه معادله نرمال <InlineMath math="\mathbf{w}^* = (X^T X)^{-1} X^T \mathbf{y}" /> چه مشکلی پیش می‌آید و راه‌حل چیست؟
      </span>
    ),
    options: [
      <span key="o0">ماتریس <InlineMath math="X^T X" /> منفرد (<InlineMath math="\det(X^T X) = 0" />) و غیرقابل معکوس می‌شود؛ باید از رگولاریزاسیون Ridge، شبه‌معکوس Moore-Penrose یا گرادیان نزولی استفاده کرد.</span>,
      <span key="o1">ماتریس <InlineMath math="X^T X" /> قطری می‌شود و معادله نرمال سریع‌تر حل می‌شود.</span>,
      'توابع هزینه دیگر مشتق‌پذیر نیستند و الگوریتم گرادیان نزولی نیز همگرا نمی‌شود.',
      'مقدار عرض از مبدأ خودکار صفر شده و خطا همیشه برابر صفر می‌گردد.',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <div>• مشتق هدف <InlineMath math="J(\mathbf{w}) = \frac{1}{2}(X\mathbf{w} - \mathbf{y})^T(X\mathbf{w} - \mathbf{y})" />: <InlineMath math="\nabla_{\mathbf{w}} J(\mathbf{w}) = X^T X \mathbf{w} - X^T \mathbf{y} = 0" /></div>
          <div>• در هم‌خطی کامل: <InlineMath math="\det(X^T X) = 0" /> (ماتریس منفرد / Singular)</div>
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p><strong>۱. اثبات فرمول نرمال:</strong></p>
        <MathBlock math="J(\mathbf{w}) = \frac{1}{2}\left(\mathbf{w}^T X^T X \mathbf{w} - 2\mathbf{y}^T X \mathbf{w} + \mathbf{y}^T \mathbf{y}\right) \xrightarrow{\nabla_{\mathbf{w}} J = 0} X^T X \mathbf{w} = X^T \mathbf{y} \implies \mathbf{w}^* = (X^T X)^{-1} X^T \mathbf{y}" />
        <p>
          <strong>۲. بررسی هم‌خطی (Collinearity):</strong> اگر ستون‌های ماتریس <InlineMath math="X" /> وابسته خطی باشند، دترمینان <InlineMath math="X^T X" /> برابر صفر می‌شود (<InlineMath math="\det(X^T X) = 0" />)؛ یعنی این ماتریس منفرد (Singular / Non-invertible) شده و معکوس آن وجود نخواهد داشت. در این شرایط معادله نرمال مستقیماً قابل حل نیست مگر با رگولاریزاسیون Ridge (<InlineMath math="X^T X + \lambda I" />) یا معکوس تعمیم‌یافته Moore-Penrose؛ اما روش‌های تکرارشونده گرادیان نزولی نیازی به معکوس‌سازی ماتریس ندارند و به یکی از جواب‌های بهینه همگرا می‌شوند.
        </p>
      </div>
    ),
  },
  {
    id: 'q-rd14',
    groupId: 'regression-deep-dive',
    topicLabel: 'تجزیه خطای رگرسیون و اثر افزایش پیچیدگی (سؤال تشریحی ۳)',
    question: (
      <span>
        اگر تابع هدف واقعی <InlineMath math="f" />، بهترین فرضیه ممکن در فضای فرضیه <InlineMath math="\mathcal{H}" /> با بی‌نهایت داده را <InlineMath math="h^*" /> و فرضیه آموزش‌دیده با <InlineMath math="n" /> نمونه را <InlineMath math="h_n" /> بنامیم، تعریف خطای ساختاری و خطای تقریب و اثر رفتن از مدل خطی به چندجمله‌ای درجه ۵ چیست؟
      </span>
    ),
    options: [
      <span key="o0"><InlineMath math="\text{Error}_{\text{structural}} = \text{Loss}(h^*, f)" /> و <InlineMath math="\text{Error}_{\text{estimation}} = \text{Loss}(h_n, h^*)" />؛ در مدل درجه ۵ خطای ساختاری کاهش و خطای تقریب افزایش می‌یابد.</span>,
      <span key="o1"><InlineMath math="\text{Error}_{\text{structural}} = \text{Loss}(h_n, h^*)" /> و <InlineMath math="\text{Error}_{\text{estimation}} = \text{Loss}(h^*, f)" />؛ در مدل درجه ۵ هر دو خطا کاهش می‌یابند.</span>,
      'خطای ساختاری با افزایش n به صفر می‌رسد و خطای تقریب مستقل از پیچیدگی مدل است.',
      'در مدل درجه ۵ خطای ساختاری افزایش می‌یابد و خطای تقریب بدون نیاز به داده بیشتر به صفر می‌رسد.',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <div>• خطای ساختاری (Structural / Bias): <InlineMath math="\text{Error}_{\text{structural}} = \text{Loss}(h^*, f)" /></div>
          <div>• خطای تقریب / تخمین (Estimation / Variance): <InlineMath math="\text{Error}_{\text{estimation}} = \text{Loss}(h_n, h^*)" /></div>
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <ul className="list-disc pr-5 space-y-1.5">
          <li>
            <strong>خطای ساختاری (<InlineMath math="\text{Loss}(h^*, f)" />):</strong> اختلاف بین تابع واقعی <InlineMath math="f" /> و بهترین عضو ممکن فضای مدل <InlineMath math="h^*" /> است که ناشی از سادگی فرضیه بوده و حتی با بی‌نهایت داده هم از بین نمی‌رود. با پیچیده‌تر کردن مدل (رفتن به چندجمله‌ای درجه ۵)، انعطاف بیشتر شده و این خطا <strong>کاهش می‌یابد</strong>.
          </li>
          <li>
            <strong>خطای تقریب (<InlineMath math="\text{Loss}(h_n, h^*)" />):</strong> اختلاف بین فرضیه به دست آمده از <InlineMath math="n" /> داده محدود (<InlineMath math="h_n" />) و بهترین فرضیه تئوریک کلاس (<InlineMath math="h^*" />) است. با افزایش تعداد پارامترها در درجه ۵، به داده‌های بسیار بیشتری برای تخمین دقیق نیاز است و حساسیت به نویز (خطر بیش‌برازش) و خطای تقریب <strong>افزایش می‌یابد</strong>.
          </li>
        </ul>
      </div>
    ),
  },

  // ==================== SECTION 8: BASIS FUNCTIONS, RIDGE & BIAS-VARIANCE ====================
  {
    id: 'q-br1',
    groupId: 'basis-regularization-bias-variance',
    topicLabel: 'توابع پایه و خطی بودن مدل (سؤال ۱)',
    question: (
      <span>
        مدل رگرسیونی <InlineMath math="y = w_0 + w_1 \sin(x) + w_2 \exp(-x^2) + w_3 x^3" /> را در نظر بگیرید. چرا به این مدل همچنان <strong>رگرسیون خطی (Linear Regression)</strong> گفته می‌شود؟
      </span>
    ),
    options: [
      'چون متغیر ورودی x دارای توان یک است.',
      'چون این تابع نسبت به متغیر x خطی رفتار می‌کند.',
      'چون خروجی مدل نسبت به پارامترهای وزن (wᵢ) یک رابطه خطی است.',
      'چون از توابع پایه متعامد استفاده شده است.',
    ],
    correctIndex: 2,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <div>مدل <InlineMath math="\hat{y} = \mathbf{w}^T \boldsymbol{\phi}(x)" /> نسبت به وزن‌ها <InlineMath math="\mathbf{w}" /> خطی است، حتی اگر <InlineMath math="\phi_j(x)" /> غیرخطی باشند.</div>
        </KeyFormulaBox>
        <p>
          <strong>پاسخ صحیح: گزینه «ج».</strong> تعریف خطی بودن در رگرسیون خطی به <strong>پارامترها (وزن‌ها <InlineMath math="\mathbf{w}" />)</strong> برمی‌گردد، نه به متغیرهای ورودی <InlineMath math="x" />. حتی اگر توابع پایه <InlineMath math="\phi_j(x)" /> به‌شدت غیرخطی باشند (مثل توابع نمایی، سینوسی یا RBF)، از آنجا که خروجی مدل ترکیبی خطی از وزن‌ها به صورت <InlineMath math="\hat{y} = \mathbf{w}^T\boldsymbol{\phi}(x)" /> است، به آن مدل خطی تعمیم‌یافته / رگرسیون خطی گفته می‌شود و بهینه‌سازی آن همچنان یک مسئله محدب (Convex) با پاسخ فرم بسته باقی می‌ماند.
        </p>
      </div>
    ),
  },
  {
    id: 'q-br2',
    groupId: 'basis-regularization-bias-variance',
    topicLabel: 'فرمول بسته منظم‌سازی ریج و وارون‌پذیری (سؤال ۲)',
    question: (
      <span>
        در رگرسیون ریج (Ridge Regression) با تابع هزینه <InlineMath math="J(\mathbf{w}) = \|\mathbf{y} - \Phi\mathbf{w}\|_2^2 + \lambda\|\mathbf{w}\|_2^2" />، کدام عبارت در خصوص ماتریس معکوس‌پذیر در جواب بسته <InlineMath math="\hat{\mathbf{w}} = (\Phi^T\Phi + \lambda I)^{-1}\Phi^T\mathbf{y}" /> با فرض <InlineMath math="\lambda &gt; 0" /> صحیح است؟
      </span>
    ),
    options: [
      'ماتریس ΦᵀΦ + λI همواره مثبت معین (Positive Definite) و وارون‌پذیر است، حتی اگر ΦᵀΦ تکین (Singular) باشد.',
      'اگر تعداد ویژگی‌ها M بزرگ‌تر از تعداد داده‌ها N باشد، این ماتریس همچنان تکین باقی می‌ماند.',
      'با افزایش λ، مقادیر ویژه ماتریس معکوس‌شونده کاهش می‌یابند.',
      'بردار وزن‌های بهینه هیچ‌گاه به سمت صفر میل نمی‌کند.',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <div>ماتریس <InlineMath math="\Phi^T\Phi" /> همواره مثبت شبه‌معین (<InlineMath math="\mu_i \ge 0" />) است؛ افزودن <InlineMath math="\lambda I" /> همه مقادیر ویژه را به <InlineMath math="\mu_i + \lambda \ge \lambda &gt; 0" /> منتقل می‌کند.</div>
        </KeyFormulaBox>
        <p>
          <strong>پاسخ صحیح: گزینه «الف».</strong> ماتریس <InlineMath math="\Phi^T\Phi" /> همواره نیمه‌مثبت معین است (تمام مقادیر ویژه آن <InlineMath math="\ge 0" /> هستند). وقتی با ماتریس <InlineMath math="\lambda I" /> (با فرض <InlineMath math="\lambda &gt; 0" />) جمع می‌شود، تمام مقادیر ویژه حداقل به اندازه <InlineMath math="\lambda" /> جابجا شده و اکیداً مثبت می‌شوند (<InlineMath math="\mu_i \ge \lambda &gt; 0" />). بنابراین این ماتریس همواره مثبت معین و قطعی‌الوارون است؛ این ویژگی حتی در حالت‌های هم‌خطی شدید (Multicollinearity) یا زمانی که تعداد ویژگی‌ها بسیار بیشتر از نمونه‌ها باشد (<InlineMath math="M \gg N" />) برقرار است.
        </p>
        <SampleQ18RidgeEigenShiftDiagram />
      </div>
    ),
  },
  {
    id: 'q-br3',
    groupId: 'basis-regularization-bias-variance',
    topicLabel: 'تحلیل پارامتر λ در منحنی‌های یادگیری (سؤال ۳)',
    question: (
      <span>
        در نمودار خطای تست بر حسب پارامتر منظم‌سازی (<InlineMath math="\ln \lambda" />)، اگر مقدار <InlineMath math="\lambda" /> را از مقدار بهینه بسیار بیشتر کنیم (<InlineMath math="\lambda \to \infty" />):
      </span>
    ),
    options: [
      'بایاس کاهش و واریانس افزایش می‌یابد؛ مدل دچار بیش‌برازش می‌شود.',
      'بایاس افزایش و واریانس کاهش می‌یابد؛ مدل دچار کم‌برازش می‌شود.',
      'نویز غیرقابل تقلیل (Irreducible Noise) افزایش می‌یابد.',
      'هم بایاس و هم واریانس به سمت صفر میل می‌کنند.',
    ],
    correctIndex: 1,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <div>• <InlineMath math="\lambda \to \infty \implies \mathbf{w} \to \mathbf{0}" /> ← واریانس <InlineMath math="\downarrow" /> و بایاس <InlineMath math="\uparrow" /> (کم‌برازش / Underfitting)</div>
        </KeyFormulaBox>
        <p>
          <strong>پاسخ صحیح: گزینه «ب».</strong> افزایش بیش از حد <InlineMath math="\lambda" /> باعث می‌شود جریمه وزن‌ها بر تابع هزینه تسلط پیدا کند و مدل به سمت ساده‌ترین حالت ممکن (نزدیک شدن وزن‌ها به صفر) هدایت شود. در این حالت: (۱) مدل به تغییرات داده‌های آموزشی بی‌تفاوت می‌شود، پس <strong>واریانس به شدت کاهش می‌یابد</strong>؛ و (۲) انعطاف‌پذیری مدل از دست می‌رود و نمی‌تواند شکل تابع هدف را تقریب بزند، در نتیجه <strong>بایاس به شدت افزایش می‌یابد (کم‌برازش)</strong>.
        </p>
        <SampleQ19BiasVarianceNoiseDiagram />
      </div>
    ),
  },
  {
    id: 'q-br4',
    groupId: 'basis-regularization-bias-variance',
    topicLabel: 'روش‌های ارزیابی و اعتبارسنجی: LOOCV در برابر k-Fold (سؤال ۴)',
    question: (
      <span>
        کدام‌یک از عبارات زیر در مورد اعتبارسنجی متقاطع یک‌رده‌به‌جا (<InlineMath math="\text{LOOCV}" />) در مقایسه با <InlineMath math="10\text{-Fold CV}" /> صحیح است؟
      </span>
    ),
    options: [
      'LOOCV واریانس بالاتری نسبت به 10-Fold CV در برآورد خطای تعمیم دارد.',
      'LOOCV دارای بایاس بالاتری نسبت به 10-Fold CV است.',
      'هزینه محاسباتی LOOCV همیشه کمتر از 10-Fold CV است.',
      'در LOOCV اندازه مجموعه داده آموزشی در هر تکرار برابر با نصف کل داده‌ها است.',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <div>در LOOCV (<InlineMath math="k=N" />)، مجموعه آموزش‌های هر دور (<InlineMath math="N-1" /> نمونه) تقریباً کاملاً همپوشان و همبسته هستند ← <strong>واریانس برآورد بالاتر</strong>.</div>
        </KeyFormulaBox>
        <p>
          <strong>پاسخ صحیح: گزینه «الف».</strong> در LOOCV مدل‌ها روی <InlineMath math="N-1" /> داده آموزش می‌بینند؛ از این رو مجموعه داده‌های آموزشی در هر دور تقریباً کاملاً با هم همپوشانی دارند و مدل‌های آموزش‌دیده بسیار همبسته (Highly Correlated) هستند. میانگین‌گیری از متغیرهای بسیار همبسته منجر به واریانس تخمین بالاتر نسبت به <InlineMath math="k" />-Fold با <InlineMath math="k=5" /> یا <InlineMath math="10" /> می‌شود (اگرچه بایاس تخمین LOOCV به دلیل نزدیک بودن اندازه داده به <InlineMath math="N" /> بسیار ناچیز است).
        </p>
      </div>
    ),
  },
  {
    id: 'q-br5',
    groupId: 'basis-regularization-bias-variance',
    topicLabel: 'اثبات جبری معادله نرمال با ماتریس طراحی (تشریحی ۱)',
    question: (
      <span>
        فرض کنید ماتریس داده‌های ورودی <InlineMath math="X \in \mathbb{R}^{N \times D}" /> و بردار برچسب‌ها <InlineMath math="\mathbf{y} \in \mathbb{R}^N" /> باشند و تابع هزینه به صورت <InlineMath math="J(\mathbf{w}) = \frac{1}{2}\|\mathbf{y} - X\mathbf{w}\|_2^2" /> تعریف شود. فرم بسط‌یافته ماتریسی، گرادیان <InlineMath math="\nabla_{\mathbf{w}} J(\mathbf{w})" /> و معادله نرمال نهایی کدام است؟
      </span>
    ),
    options: [
      <span key="o0"><InlineMath math="\nabla_{\mathbf{w}} J(\mathbf{w}) = -X^T\mathbf{y} + X^T X\mathbf{w}" /> و <InlineMath math="\hat{\mathbf{w}} = (X^T X)^{-1} X^T \mathbf{y}" /></span>,
      <span key="o1"><InlineMath math="\nabla_{\mathbf{w}} J(\mathbf{w}) = X\mathbf{y} - X X^T\mathbf{w}" /> و <InlineMath math="\hat{\mathbf{w}} = (X X^T)^{-1} X \mathbf{y}" /></span>,
      <span key="o2"><InlineMath math="\nabla_{\mathbf{w}} J(\mathbf{w}) = \frac{1}{2}X^T X\mathbf{w} - X^T\mathbf{y}" /> و <InlineMath math="\hat{\mathbf{w}} = 2(X^T X)^{-1} X^T\mathbf{y}" /></span>,
      <span key="o3"><InlineMath math="\nabla_{\mathbf{w}} J(\mathbf{w}) = \mathbf{y}^T X\mathbf{w}" /> و <InlineMath math="\hat{\mathbf{w}} = X^{-1}\mathbf{y}" /></span>,
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <div>• <InlineMath math="J(\mathbf{w}) = \frac{1}{2}\mathbf{y}^T\mathbf{y} - \mathbf{w}^T X^T\mathbf{y} + \frac{1}{2}\mathbf{w}^T X^T X\mathbf{w}" /></div>
          <div>• <InlineMath math="\nabla_{\mathbf{w}} J(\mathbf{w}) = -X^T\mathbf{y} + X^T X\mathbf{w} = 0 \implies \hat{\mathbf{w}} = (X^T X)^{-1} X^T \mathbf{y}" /></div>
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong> مراحل اثبات سه‌گام:</p>
        <p><strong>گام ۱ (بازنویسی به فرم ماتریسی):</strong> چون نرم دوم برابر ضرب داخلی است، داریم <InlineMath math="J(\mathbf{w}) = \frac{1}{2}(\mathbf{y} - X\mathbf{w})^T(\mathbf{y} - X\mathbf{w}) = \frac{1}{2}(\mathbf{y}^T - \mathbf{w}^T X^T)(\mathbf{y} - X\mathbf{w})" />. با بسط دادن و استفاده از اینکه اسکالر <InlineMath math="\mathbf{y}^T X\mathbf{w} = (\mathbf{y}^T X\mathbf{w})^T = \mathbf{w}^T X^T\mathbf{y}" />:</p>
        <MathBlock math="J(\mathbf{w}) = \frac{1}{2}\mathbf{y}^T\mathbf{y} - \mathbf{w}^T X^T\mathbf{y} + \frac{1}{2}\mathbf{w}^T X^T X\mathbf{w}" />
        <p><strong>گام ۲ (محاسبه گرادیان با مشتق برداری):</strong> با قواعد <InlineMath math="\nabla_{\mathbf{w}}(\mathbf{w}^T X^T\mathbf{y}) = X^T\mathbf{y}" /> و <InlineMath math="\nabla_{\mathbf{w}}(\frac{1}{2}\mathbf{w}^T A\mathbf{w}) = A\mathbf{w}" /> برای ماتریس متقارن <InlineMath math="A = X^T X" />:</p>
        <MathBlock math="\nabla_{\mathbf{w}} J(\mathbf{w}) = -X^T\mathbf{y} + X^T X\mathbf{w}" />
        <p><strong>گام ۳ (صفر قرار دادن گرادیان):</strong> <InlineMath math="X^T X\mathbf{w} = X^T\mathbf{y}" /> و در صورت معکوس‌پذیر بودن <InlineMath math="X^T X" /> داریم <InlineMath math="\hat{\mathbf{w}} = (X^T X)^{-1} X^T\mathbf{y}" />.</p>
      </div>
    ),
  },
  {
    id: 'q-br6',
    groupId: 'basis-regularization-bias-variance',
    topicLabel: 'اثبات تفکیک خطای مورد انتظار به بایاس، واریانس و نویز (تشریحی ۲)',
    question: (
      <span>
        اگر <InlineMath math="y = f(x) + \epsilon" /> با <InlineMath math="\mathbb{E}[\epsilon] = 0" /> و <InlineMath math="\text{Var}(\epsilon) = \sigma^2" /> مستقل از <InlineMath math="x" /> باشد و <InlineMath math="\bar{g}(x) = \mathbb{E}_\mathcal{D}[g(x;\mathcal{D})]" /> فرضیه میانگین باشد، در بسط <InlineMath math="\mathbb{E}_{\mathcal{D},\epsilon}[(y - g(x;\mathcal{D}))^2] = \mathbb{E}[(A + B + C)^2]" /> با <InlineMath math="A = f(x)-\bar{g}(x)" />، <InlineMath math="B = \bar{g}(x)-g(x;\mathcal{D})" /> و <InlineMath math="C = \epsilon" />، چرا جملات متقاطع صفر می‌شوند و حاصل نهایی چیست؟
      </span>
    ),
    options: [
      'چون E_D[B]=0 و E_ε[C]=0 و نویز مستقل از D است؛ حاصل برابر Bias² + Variance + σ² می‌شود.',
      'چون A = B = 0 است و فقط نویز تقلیل‌ناپذیر σ² باقی می‌ماند.',
      'چون میانگین مربعات ضرب‌ها برابر 2·Bias·Variance است و منفی می‌شوند.',
      'جملات متقاطع صفر نمی‌شوند مگر آنکه مدل خطی باشد.',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <div><InlineMath math="\mathbb{E}_{\mathcal{D},\epsilon}\left[(y - g(x;\mathcal{D}))^2\right] = \underbrace{(f(x) - \bar{g}(x))^2}_{\text{Bias}^2} + \underbrace{\mathbb{E}_\mathcal{D}\left[(g(x;\mathcal{D}) - \bar{g}(x))^2\right]}_{\text{Variance}} + \underbrace{\sigma^2}_{\text{Noise}}" /></div>
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong> مراحل اثبات:</p>
        <p><strong>گام ۱:</strong> <InlineMath math="y - g(x;\mathcal{D}) = \underbrace{(f(x)-\bar{g}(x))}_{A} + \underbrace{(\bar{g}(x)-g(x;\mathcal{D}))}_{B} + \underbrace{\epsilon}_{C}" /> و <InlineMath math="(A+B+C)^2 = A^2+B^2+C^2+2AB+2AC+2BC" />.</p>
        <p><strong>گام ۲ (امید ریاضی مربعات):</strong></p>
        <ul className="list-disc pr-5 space-y-1">
          <li><InlineMath math="\mathbb{E}[A^2] = (f(x)-\bar{g}(x))^2 = \text{Bias}^2" /></li>
          <li><InlineMath math="\mathbb{E}[B^2] = \mathbb{E}_\mathcal{D}[(\bar{g}(x)-g(x;\mathcal{D}))^2] = \text{Variance}" /></li>
          <li><InlineMath math="\mathbb{E}[C^2] = \mathbb{E}[\epsilon^2] = \text{Var}(\epsilon) = \sigma^2" /></li>
        </ul>
        <p><strong>گام ۳ (صفر شدن جملات متقاطع):</strong> <InlineMath math="\mathbb{E}[2AB] = 2A\mathbb{E}_\mathcal{D}[\bar{g}(x)-g(x;\mathcal{D})] = 0" />، <InlineMath math="\mathbb{E}[2AC] = 2A\mathbb{E}_\epsilon[\epsilon] = 0" /> و به دلیل استقلال نویز از داده‌ها <InlineMath math="\mathbb{E}[2BC] = 2\mathbb{E}_\mathcal{D}[B]\cdot\mathbb{E}_\epsilon[\epsilon] = 0" />.</p>
      </div>
    ),
  },
  {
    id: 'q-br7',
    groupId: 'basis-regularization-bias-variance',
    topicLabel: 'مسئله مقایسه مدل‌ها در مثال سینوس یاسر ابومصطفی (تشریحی ۳)',
    question: (
      <span>
        برای برازش <InlineMath math="f(x) = \sin(\pi x)" /> در بازه <InlineMath math="x \in [-1, 1]" /> با تنها <InlineMath math="N=2" /> نمونه تصادفی، دو فضای فرضیه <InlineMath math="\mathcal{H}_0: h(x)=b" /> و <InlineMath math="\mathcal{H}_1: h(x)=ax+b" /> مقایسه می‌شوند. میانگین فرضیه <InlineMath math="\bar{h}_0(x), \bar{h}_1(x)" />، برنده بدون منظم‌سازی، و اثر افزودن منظم‌سازی روی <InlineMath math="\mathcal{H}_1" /> کدام است؟
      </span>
    ),
    options: [
      'میانگین هر دو برابر صفر است؛ بدون جریمه H₀ (۰.۷۵ در برابر ۱.۹۰) برنده می‌شود؛ اما با منظم‌سازی ریج واریانس H₁ به ۰.۳۳ سقوط کرده و H₁+Ridge با خطای ۰.۵۶ برنده نهایی است.',
      'میانگین هر دو برابر x است؛ بدون جریمه همیشه مدل پیچیده‌تر H₁ برنده است.',
      'مدل H₀ واریانس بالایی (۱.۶۹) دارد و با منظم‌سازی بدتر می‌شود.',
      'منظم‌سازی بایاس H₁ را صفر می‌کند ولی واریانس را تغییر نمی‌دهد.',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <div>• <InlineMath math="\bar{h}_0(x) = 0, \; \bar{h}_1(x) = 0" /> (به دلیل تقارن فرد <InlineMath math="\sin(\pi x)" /> روی <InlineMath math="[-1, 1]" />)</div>
          <div>• <InlineMath math="\mathcal{H}_0" />: <InlineMath math="0.50 + 0.25 = 0.75" /> &nbsp;|&nbsp; <InlineMath math="\mathcal{H}_1" />: <InlineMath math="0.21 + 1.69 = 1.90" /> &nbsp;|&nbsp; <InlineMath math="\mathcal{H}_1+\text{Ridge}" />: <InlineMath math="0.23 + 0.33 = 0.56" /></div>
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <ol className="list-decimal pr-5 space-y-1.5">
          <li>
            <strong>الف) میانگین فرضیه‌ها:</strong> به دلیل تقارن فرد <InlineMath math="\sin(\pi x)" /> نسبت به مبدأ، برای هر جفت نقطه مثبت، جفت قرینه منفی با همان احتمال وجود دارد؛ پس <InlineMath math="\bar{h}_0(x) = 0" /> و <InlineMath math="\bar{h}_1(x) = 0" /> است.
          </li>
          <li>
            <strong>ب) مقایسه بدون منظم‌سازی:</strong> با تنها <InlineMath math="N=2" /> نقطه تصادفی، خط گذرنده از دو نقطه در <InlineMath math="\mathcal{H}_1" /> دچار شیب‌های تند و نوسانات شدید می‌شود (واریانس نجومی <InlineMath math="1.69" /> در کنار بایاس <InlineMath math="0.21" /> ← خطای کل <InlineMath math="1.90" />). اما <InlineMath math="\mathcal{H}_0" /> با گرفتن میانگین ارتفاع دو نقطه واریانس کمی دارد (<InlineMath math="0.25" /> در کنار بایاس <InlineMath math="0.50" /> ← خطای کل <InlineMath math="0.75" />)، پس <InlineMath math="\mathcal{H}_0" /> برنده می‌شود.
          </li>
          <li>
            <strong>ج) اثر منظم‌سازی بر <InlineMath math="\mathcal{H}_1" />:</strong> با جریمه ریج روی شیب <InlineMath math="a" />، بایاس اندکی تغییر می‌کند (<InlineMath math="0.23" />) ولی واریانس از <InlineMath math="1.69" /> به <InlineMath math="0.33" /> سقوط کرده و خطای کل به <InlineMath math="0.56" /> (بهتر از هر دو مدل قبلی) می‌رسد!
          </li>
        </ol>
        <SampleQ20SineCaseStudyComparisonDiagram />
      </div>
    ),
  },

  // ===========================================================================
  // بخش نهم · رگرسیون احتمالاتی، MLE، MAP و رگرسیون بیزی (خودآزمایی جزوه ۵)
  // ===========================================================================
  {
    id: 'q-pr1',
    groupId: 'probabilistic-regression-bayesian',
    topicLabel: 'علت استفاده از Log-Likelihood در برابر Likelihood',
    question: (
      <span>
        در بیشینه‌سازی درستنمایی (<InlineMath math="\text{MLE}" />)، چرا به‌جای بیشینه‌کردن مستقیم حاصل‌ضرب <InlineMath math="L(\mathcal{D};\theta)=\prod_{i=1}^n p(y^{(i)}\mid x^{(i)},\theta)" /> معمولاً از <InlineMath math="\ln L" /> استفاده می‌کنیم؟
      </span>
    ),
    options: [
      'چون حاصل‌ضرب اعداد کوچک به جمع تبدیل می‌شود، مشکل Underflow عددی کاهش می‌یابد و به دلیل اکیداً صعودی بودن لگاریتم طبیعی، محل نقطه بیشینه تغییر نمی‌کند.',
      'چون لگاریتم گرفتن مقدار بیشینه احتمال را به ۱ می‌رساند و نیازی به مشتق‌گیری نمی‌ماند.',
      'چون در داده‌های نویزی، فقط لگاریتم تابع می‌تواند واریانس را صفر کند.',
      'چون نقطه بیشینه Likelihood و Log-Likelihood همیشه متفاوت است و Log-Likelihood جواب بدون تورش می‌دهد.',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="\ln\left(\prod_{i=1}^n p_i\right)=\sum_{i=1}^n \ln p_i,\qquad \arg\max_w L(w)=\arg\max_w \ln L(w)" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <ul className="list-disc pr-5 space-y-1.5">
          <li>
            <strong>جلوگیری از Underflow عددی:</strong> وقتی تعداد داده‌ها (<InlineMath math="n" />) زیاد باشد، ضرب هزاران چگالی کوچک خیلی سریع در کامپیوتر به صفر گرد می‌شود؛ تبدیل ضرب به جمع این مشکل را از بین می‌برد.
          </li>
          <li>
            <strong>ساده‌شدن مشتق و نمای گاوسی:</strong> لگاریتم و تابع نمایی معکوس یکدیگرند (<InlineMath math="\ln(e^a)=a" />)، پس نماهای گاوسی به جملات درجه دوم ساده باز می‌شوند.
          </li>
          <li>
            <strong>حفظ محل بیشینه:</strong> چون <InlineMath math="\ln" /> تابعی اکیداً صعودی است (<InlineMath math="a>b>0 \Rightarrow \ln a>\ln b" />)، جای <InlineMath math="\arg\max" /> دقیقاً دست‌نخورده باقی می‌ماند.
          </li>
        </ul>
      </div>
    ),
  },
  {
    id: 'q-pr2',
    groupId: 'probabilistic-regression-bayesian',
    topicLabel: 'هم‌ارزی MLE گاوسی با SSE و MSE در رگرسیون خطی',
    question: (
      <span>
        چرا در رگرسیون خطی (<InlineMath math="y=f(x;w)+\epsilon" />) معمولاً تابع خطای <InlineMath math="\text{MSE}" /> یا <InlineMath math="\text{SSE}" /> را کمینه می‌کنیم؟
      </span>
    ),
    options: [
      'چون تحت فرض نویز گاوسی مستقل با میانگین صفر و واریانس ثابت، کمینه‌کردن Negative Log-Likelihood نسبت به w دقیقاً معادل کمینه‌کردن SSE و در نتیجه MSE است.',
      'چون برای هر نوع توزیع نویز (مثل لاپلاس یا برنولی) همیشه MLE برابر کمینه‌کردن مربع خطاست.',
      'چون در محاسبه MSE نیازی به داشتن داده‌های آموزشی نیست و فقط از Prior استفاده می‌شود.',
      'چون کمینه‌کردن SSE همیشه واریانس نویز را برابر ۱ نگه می‌دارد.',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="\ln L = -n\ln\sigma - \frac{n}{2}\ln(2\pi) - \frac{1}{2\sigma^2}\sum_{i=1}^n (y^{(i)}-f(x^{(i)};w))^2" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          وقتی <InlineMath math="\sigma^2" /> ثابت فرض شود، دو جمله اول در <InlineMath math="\ln L" /> به <InlineMath math="w" /> وابسته نیستند و ضریب <InlineMath math="\frac{1}{2\sigma^2}" /> هم مثبت و ثابت است. پس بیشینه‌کردن <InlineMath math="\ln L" /> (یا کمینه‌کردن <InlineMath math="-\ln L" />) دقیقاً به کمینه‌کردن <InlineMath math="\text{SSE}" /> و (با تقسیم بر <InlineMath math="n" /> ثابت) به کمینه‌کردن <InlineMath math="\text{MSE}" /> می‌انجامد.
        </p>
      </div>
    ),
  },
  {
    id: 'q-pr3',
    groupId: 'probabilistic-regression-bayesian',
    topicLabel: 'مقایسه برآوردهای MLE و MAP',
    question: (
      <span>
        آیا برآوردهای <InlineMath math="\text{MLE}" /> و <InlineMath math="\text{MAP}" /> همیشه پارامترهای متفاوتی تولید می‌کنند؟
      </span>
    ),
    options: [
      'خیر؛ اگر Prior روی دامنه مورد بررسی ثابت (Uniform) باشد یا قله Likelihood و قله Prior اتفاقاً بر هم منطبق شوند، هر دو به یک بهینه می‌رسند.',
      'بله؛ MAP همیشه ضرایب را دقیقاً نصف MLE می‌کند.',
      'بله؛ چون MLE از لگاریتم استفاده می‌کند ولی MAP از احتمال مستقیم استفاده می‌کند.',
      'خیر؛ فقط وقتی تعداد داده‌ها کمتر از ۲ باشد با هم برابرند.',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="\hat{w}_{MAP}=\arg\max_w p(\mathcal{D}\mid w)\,p(w) \quad\xrightarrow{p(w)=\text{const}}\quad \arg\max_w p(\mathcal{D}\mid w)=\hat{w}_{ML}" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          تفاوت <InlineMath math="\text{MLE}" /> و <InlineMath math="\text{MAP}" /> تنها در حضور عامل <InlineMath math="p(w)" /> است. اگر <InlineMath math="p(w)" /> در دامنه بهینه‌سازی ثابت باشد (به شرط وجود بیشینه در آن دامنه)، یا اگر بهینه روی همان نقطه بیشینه درستنمایی بیفتد (مثلاً وقتی <InlineMath math="\hat{w}_{ML}=0" /> با مرکز Prior یکسان است)، جواب هر دو روش یکی خواهد بود.
        </p>
      </div>
    ),
  },
  {
    id: 'q-pr4',
    groupId: 'probabilistic-regression-bayesian',
    topicLabel: 'محاسبه ضریب جریمه L₂ از واریانس نویز و Prior',
    question: (
      <span>
        در فرمول‌بندی <InlineMath math="\text{MAP}" /> با نویز گاوسی <InlineMath math="\epsilon\sim\mathcal{N}(0,\sigma^2)" /> و Prior گاوسی <InlineMath math="w\sim\mathcal{N}(0,\alpha^2 I)" />، اگر <InlineMath math="\sigma^2=4" /> و <InlineMath math="\alpha^2=2" /> باشد، ضریب جریمه <InlineMath math="L_2" /> در تابع هدف مبتنی بر <InlineMath math="\text{SSE}" /> چقدر است؟
      </span>
    ),
    options: [
      'λ = 2',
      'λ = 0.5',
      'λ = 8',
      'λ = 6',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="\hat{w}_{MAP}=\arg\min_w\left[\text{SSE}(w)+\lambda w^T w\right],\qquad \lambda=\frac{\sigma^2}{\alpha^2}=\frac{4}{2}=2" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف» (<InlineMath math="\lambda = 2" />).</strong></p>
        <p>
          در <InlineMath math="\text{NLL}" />، وزن <InlineMath math="\text{SSE}" /> برابر <InlineMath math="\frac{1}{2\sigma^2}" /> و وزن جریمه <InlineMath math="w^T w" /> برابر <InlineMath math="\frac{1}{2\alpha^2}" /> است. با ضرب کل تابع در <InlineMath math="2\sigma^2" />، ضریب <InlineMath math="w^T w" /> دقیقاً برابر <InlineMath math="\lambda = \frac{\sigma^2}{\alpha^2} = \frac{4}{2} = 2" /> می‌شود.
        </p>
        <SampleQ21GaussianMleMapShiftDiagram />
      </div>
    ),
  },
  {
    id: 'q-pr5',
    groupId: 'probabilistic-regression-bayesian',
    topicLabel: 'منشأ عبارت مربعی wᵀw در MAP با Gaussian Prior',
    question: (
      <span>
        چرا در <InlineMath math="\text{MAP}" /> با فرض <InlineMath math="\text{Gaussian Prior}" /> صفرمیانگین <InlineMath math="p(w)=\mathcal{N}(0,\alpha^2 I)" />، به جریمه مربع ضرایب (<InlineMath math="w^T w=\sum w_j^2" />) می‌رسیم؟
      </span>
    ),
    options: [
      'چون در نمای تابع چگالی گاوسی عبارت منفی wᵀw/(2α²) وجود دارد و با گرفتن منفیِ لگاریتم (NLL)، مستقیماً به جریمه مربعی تبدیل می‌شود.',
      'چون مشتق توزیع گاوسی همیشه یک ثابت منفی است که به مربع خطا اضافه می‌شود.',
      'چون بدون مربع‌کردن، ماتریس همانی I معکوس‌پذیر نخواهد بود.',
      'چون در توزیع گاوسی، ضریب نرمال‌سازی 1/(√(2π)α) برابر wᵀw است.',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="p(w)\propto \exp\left(-\frac{w^T w}{2\alpha^2}\right)\quad\Longrightarrow\quad -\ln p(w)=\frac{1}{2\alpha^2}w^T w + \text{const}" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          از آنجا که تابع لگاریتم طبیعی معکوس تابع نمایی است، هنگام تبدیل ضرب <InlineMath math="p(\mathcal{D}\mid w)p(w)" /> به <InlineMath math="-\ln p(\mathcal{D}\mid w) - \ln p(w)" />، عبارت <InlineMath math="-\frac{w^T w}{2\alpha^2}" /> درون توانِ <InlineMath math="\exp" /> بدون هیچ تغییری در توان دوم خود، به جریمه مثبت <InlineMath math="+\frac{1}{2\alpha^2}w^T w" /> (یا پس از ضرب در <InlineMath math="2\sigma^2" /> به <InlineMath math="\lambda w^T w" />) تبدیل می‌شود.
        </p>
      </div>
    ),
  },
  {
    id: 'q-pr6',
    groupId: 'probabilistic-regression-bayesian',
    topicLabel: 'کاهش عدم قطعیت Epistemic در برابر Aleatoric با داده‌های بیشتر',
    question: (
      <span>
        در رویکرد <InlineMath math="\text{Bayesian}" /> با افزایش داده‌های آموزشی مفید، کدام نوع عدم قطعیت معمولاً کاهش می‌یابد و وضعیت نویز ذاتی چگونه است؟
      </span>
    ),
    options: [
      'عدم قطعیت پارامترها (Epistemic) کاهش می‌یابد، اما نویز ذاتی داده‌ها (Aleatoric / σ²) لزوماً کاهش نمی‌یابد.',
      'نویز ذاتی داده‌ها (Aleatoric) به صفر می‌رسد، اما عدم قطعیت پارامترها ثابت می‌ماند.',
      'هر دو عدم قطعیت Epistemic و Aleatoric دقیقاً به صفر میل می‌کنند.',
      'هر دو نوع عدم قطعیت با افزایش داده‌ها بیشتر می‌شوند.',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="\operatorname{Var}(y_{new}\mid x,\mathcal{D}) = \underbrace{\sigma^2}_{\text{Aleatoric (ثابت)}} + \underbrace{\phi(x)^T S_N \phi(x)}_{\text{Epistemic (↓ با N)}}" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          در رگرسیون بیزی دو منبع عدم قطعیت از هم تفکیک می‌شوند: <strong>عدم قطعیت معرفتی (<InlineMath math="\text{Epistemic}" />)</strong> که ناشی از دانش محدود درباره <InlineMath math="w" /> است و با مشاهده داده‌های مفید بیشتر کوچک می‌شود؛ و <strong>عدم قطعیت تصادفی ذاتی (<InlineMath math="\text{Aleatoric}" />)</strong> یعنی <InlineMath math="\sigma^2" /> که حتی اگر <InlineMath math="w" /> دقیقاً معلوم شود، در خروجی‌های جدید همچنان باقی می‌ماند.
        </p>
        <SampleQ22BayesianPredictiveUncertaintyDiagram />
      </div>
    ),
  },
  {
    id: 'q-pr7',
    groupId: 'probabilistic-regression-bayesian',
    topicLabel: 'تفاوت قله Posterior (MAP) و میانگین Predictive Distribution',
    question: (
      <span>
        فرق بنیادی بین «قله توزیع Posterior (<InlineMath math="\hat{w}_{MAP}" />)" و «میانگین توزیع پیش‌بینی (<InlineMath math="\text{Predictive Distribution}" />)" چیست؟
      </span>
    ),
    options: [
      'قله Posterior یک مقدار مشخص در فضای پارامترها (w) است؛ در حالی که میانگین Predictive Distribution یک مقدار برای خروجی جدید (y) است که با انتگرال‌گیری و لحاظ کل توزیع Posterior پارامترها به دست می‌آید.',
      'قله Posterior فقط برای مسائل غیرخطی تعریف می‌شود و میانگین Predictive فقط برای خط راست وجود دارد.',
      'قله Posterior همیشه بزرگ‌تر از میانگین Predictive Distribution است.',
      'هیچ فرقی ندارند و در همه توزیع‌ها همیشه خروجی یکسانی می‌دهند.',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="\hat{w}_{MAP}=\arg\max_w p(w\mid\mathcal{D}),\qquad p(y\mid x,\mathcal{D})=\int p(y\mid x,w)\,p(w\mid\mathcal{D})\,dw" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <ul className="list-disc pr-5 space-y-1.5">
          <li>
            <strong>قله Posterior (<InlineMath math="\text{MAP}" />):</strong> نقطه‌ای در فضای پارامترهاست که بالاترین چگالی <InlineMath math="p(w\mid\mathcal{D})" /> را دارد و عدم قطعیت اطراف آن را در پیش‌بینی نگه نمی‌دارد.
          </li>
          <li>
            <strong>Predictive Distribution:</strong> در فضای خروجی <InlineMath math="y" /> تعریف می‌شود و پیش‌بینی هر <InlineMath math="w" /> را با وزن <InlineMath math="p(w\mid\mathcal{D})" /> ترکیب می‌کند؛ میانگین آن می‌تواند حتی در توزیع‌های نامتقارن یا مدل‌های غیرخطی، با خروجی <InlineMath math="f(x;\hat{w}_{MAP})" /> متفاوت باشد.
          </li>
        </ul>
      </div>
    ),
  },

  // ===========================================================================
  // بخش دهم · طبقه‌بندهای خطی، پرسپترون، LDA فیشر و چندکلاسه (تمرین‌های جزوه ۶)
  // ===========================================================================
  {
    id: 'q-lc1',
    groupId: 'linear-classifiers-perceptron-lda',
    topicLabel: 'مرز تصمیم خطی و پیش‌بینی کلاس (تمرین ۱ جزوه ۶)',
    question: (
      <span>
        اگر تابع تمایز خطی به‌صورت <InlineMath math="f(x)=3x_1-2x_2+1" /> تعریف شده باشد، کلاس پیش‌بینی‌شده برای نقطه <InlineMath math="(1, 3)" /> و معادله خط تصمیم کدام است؟
      </span>
    ),
    options: [
      'امتیاز برابر ۲- است (کلاس منفی) و معادله خط تصمیم 3x₁ − 2x₂ + 1 = 0 یا x₂ = (3x₁ + 1)/2 است.',
      'امتیاز برابر ۲+ است (کلاس مثبت) و معادله خط تصمیم 3x₁ − 2x₂ = 0 است.',
      'امتیاز برابر ۱- است (کلاس منفی) و معادله خط تصمیم x₂ = 3x₁ + 1 است.',
      'امتیاز برابر صفر است (دقیقاً روی مرز قرار دارد).',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="f(1,3)=3(1)-2(3)+1=-2 < 0,\qquad 3x_1-2x_2+1=0 \iff x_2=\frac{3x_1+1}{2}" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          با جایگذاری <InlineMath math="x_1=1" /> و <InlineMath math="x_2=3" /> امتیاز خام <InlineMath math="-2" /> به دست می‌آید که چون منفی است کلاس <InlineMath math="-1" /> پیش‌بینی می‌شود. خط تصمیم جایی است که امتیاز دقیقاً صفر شود (<InlineMath math="3x_1-2x_2+1=0" />).
        </p>
      </div>
    ),
  },
  {
    id: 'q-lc2',
    groupId: 'linear-classifiers-perceptron-lda',
    topicLabel: 'محاسبه فاصله هندسی علامت‌دار از مرز تصمیم (تمرین ۲ جزوه ۶)',
    question: (
      <span>
        فاصله علامت‌دار نقطه <InlineMath math="(1, 3)" /> از مرز تصمیم <InlineMath math="f(x)=3x_1-2x_2+1=0" /> چقدر است؟
      </span>
    ),
    options: [
      '-2 / √13 (تقریباً -0.555، و فاصله هندسی بدون علامت 0.555)',
      '-2 / 5 (تقریباً -0.400)',
      '+2 / √14 (با محسوب کردن بایاس در Norm)',
      '-2 / 13 (تقریباً -0.154)',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="r = \frac{w^T x + w_0}{\|w\|} = \frac{3(1)-2(3)+1}{\sqrt{3^2+(-2)^2}} = \frac{-2}{\sqrt{13}} \approx -0.555" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          دقت کنید که در مخرج فاصله هندسی <InlineMath math="\|w\|" /> فقط ضرایب ویژگی‌های اصلی (<InlineMath math="w_1=3, w_2=-2" />) قرار می‌گیرند و بایاس (<InlineMath math="w_0=1" />) وارد Norm نمی‌شود. بنابراین فاصله علامت‌دار برابر <InlineMath math="-2/\sqrt{13}\approx -0.555" /> و فاصله هندسی بدون علامت برابر <InlineMath math="0.555" /> است.
        </p>
        <SampleQ23PerceptronBoundaryDistanceDiagram />
      </div>
    ),
  },
  {
    id: 'q-lc3',
    groupId: 'linear-classifiers-perceptron-lda',
    topicLabel: 'مقایسه SSE، 0-1 Loss و Perceptron Loss (تمرین ۳ جزوه ۶)',
    question: (
      <span>
        اگر کلاس واقعی <InlineMath math="y=-1" /> و امتیاز خطی مدل <InlineMath math="z=-5" /> باشد، مقادیر <InlineMath math="\text{SSE}" />، <InlineMath math="\text{0-1 Loss}" /> و <InlineMath math="\text{Perceptron Loss}" /> به ترتیب چقدرند؟
      </span>
    ),
    options: [
      'SSE = 16 ، 0-1 Loss = 0 ، Perceptron Loss = 0',
      'SSE = 0 ، 0-1 Loss = 0 ، Perceptron Loss = 5',
      'SSE = 16 ، 0-1 Loss = 1 ، Perceptron Loss = 5',
      'SSE = 36 ، 0-1 Loss = 0 ، Perceptron Loss = 4',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="\text{SSE}=(-5-(-1))^2=16,\quad L_{01}=0,\quad L_P=\max(0, -(-1)(-5))=\max(0,-5)=0" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          چون <InlineMath math="z=-5" /> و <InlineMath math="y=-1" /> هر دو منفی‌اند، پیش‌بینی کاملاً درست است؛ پس 0-1 Loss و Perceptron Loss هر دو صفرند. اما SSE به خاطر اصرار بر نزدیک‌کردن امتیاز خام به عدد <InlineMath math="-1" /> به‌جای <InlineMath math="0" /> جریمه بزرگ <InlineMath math="16" /> می‌دهد که دقیقاً ضعف استفاده از SSE در طبقه‌بندی را نشان می‌دهد.
        </p>
      </div>
    ),
  },
  {
    id: 'q-lc4',
    groupId: 'linear-classifiers-perceptron-lda',
    topicLabel: 'گام به‌روزرسانی وزن در پرسپترون (تمرین ۴ جزوه ۶)',
    question: (
      <span>
        فرض کنید <InlineMath math="w=(1,-2)" />، <InlineMath math="x=(2,1)" />، <InlineMath math="y=+1" /> و <InlineMath math="\eta=0.5" /> هستند (بایاس صفر و ثابت است). وزن جدید پس از بررسی این نمونه چیست؟
      </span>
    ),
    options: [
      '(2, -1.5)',
      '(1, -2) بدون تغییر',
      '(0, -2.5)',
      '(3, -1)',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="w^T x = 1(2)+(-2)(1) = 0 \implies y(w^T x)=0 \le 0 \implies w_{\text{new}} = (1,-2)+0.5(2,1) = (2,-1.5)" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف» (<InlineMath math="(2, -1.5)" />).</strong></p>
        <p>
          ابتدا امتیاز <InlineMath math="w^Tx = 2 - 2 = 0" /> محاسبه می‌شود؛ چون نقطه روی مرز قرار دارد (<InlineMath math="y(w^Tx)=0 \le 0" />)، طبق قرارداد آموزشی پرسپترون نیازمند اصلاح است و با اضافه کردن <InlineMath math="\eta y x = 0.5(+1)(2,1) = (1, 0.5)" /> به وزن قبلی، وزن جدید <InlineMath math="(2, -1.5)" /> به دست می‌آید.
        </p>
      </div>
    ),
  },
  {
    id: 'q-lc5',
    groupId: 'linear-classifiers-perceptron-lda',
    topicLabel: 'انتخاب وزن نهایی در الگوریتم Pocket (تمرین ۵ جزوه ۶)',
    question: (
      <span>
        در اجرای الگوریتم <InlineMath math="\text{Pocket}" /> روی داده‌های نویزی، خطاهای آموزشی وزن‌های متوالی به ترتیب <InlineMath math="30\%" />، <InlineMath math="10\%" />، <InlineMath math="20\%" /> و <InlineMath math="15\%" /> بوده‌اند. در پایان کدام وزن برگردانده می‌شود؟
      </span>
    ),
    options: [
      'وزن دوم (با ۱۰٪ خطای آموزشی)',
      'وزن چهارم (با ۱۵٪ خطای آموزشی)',
      'میانگین هر چهار وزن',
      'وزن اول (با ۳۰٪ خطای آموزشی)',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="E_{\text{train}}(\text{best\_w}) = \min\{30\%, 10\%, 20\%, 15\%\} = 10\%" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          الگوریتم Pocket در هر مرحله وزن فعلی را ادامه می‌دهد ولی در متغیر جداگانه <code className="font-mono">best_w</code> همواره کمترین خطای آموزشی دیده‌شده تا آن لحظه را نگه می‌دارد؛ بنابراین با وجود خراب‌شدن خطا در گام‌های سوم و چهارم، در پایان وزن دوم (۱۰٪ خطا) خروجی داده می‌شود.
        </p>
      </div>
    ),
  },
  {
    id: 'q-lc6',
    groupId: 'linear-classifiers-perceptron-lda',
    topicLabel: 'مقایسه جهت‌ها با معیار فیشر (تمرین ۶ جزوه ۶)',
    question: (
      <span>
        در تحلیل LDA فیشر، جهت A دارای اختلاف میانگین‌های تصویرشده برابر <InlineMath math="8" /> و مجموع Scatter برابر <InlineMath math="32" /> است؛ جهت B اختلاف میانگین <InlineMath math="4" /> و مجموع Scatter برابر <InlineMath math="2" /> دارد. کدام جهت مناسب‌تر است؟
      </span>
    ),
    options: [
      'جهت B؛ چون معیار فیشر آن J_B = 8 در برابر J_A = 2 است.',
      'جهت A؛ چون اختلاف میانگین‌های آن دو برابر بزرگ‌تر است (۸ در برابر ۴).',
      'هر دو جهت دقیقاً معیار فیشر یکسانی دارند.',
      'بدون دانستن نرخ یادگیری η قابل مقایسه نیستند.',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="J_A = \frac{8^2}{32} = \frac{64}{32} = 2, \qquad J_B = \frac{4^2}{2} = \frac{16}{2} = 8" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          معیار فیشر نسبت مربع فاصله میانگین‌ها به مجموع پراکندگی درون‌کلاسی است. با وجود فاصله میانگین کمتر در جهت B، پراکندگی بسیار کوچک‌ترِ آن سبب می‌شود کلاس‌ها با هم‌پوشانی خیلی کمتری جدا شوند (<InlineMath math="J_B = 8 > J_A = 2" />).
        </p>
        <SampleQ24FisherLdaScatterCriterionDiagram />
      </div>
    ),
  },
  {
    id: 'q-lc7',
    groupId: 'linear-classifiers-perceptron-lda',
    topicLabel: 'جهت بهینه Fisher LDA وقتی S_W ماتریس همانی است (تمرین ۷ جزوه ۶)',
    question: (
      <span>
        اگر در مسئله دوکلاسه LDA فیشر، ماتریس پراکندگی درون‌کلاسی برابر ماتریس همانی (<InlineMath math="S_W = I" />) و میانگین دو کلاس متفاوت باشند، جهت بهینه <InlineMath math="w" /> چگونه خواهد بود؟
      </span>
    ),
    options: [
      'w = μ₁ − μ₂ (هم‌راستا با اختلاف میانگین‌ها بدون نیاز به اصلاح جهت)',
      'w = μ₁ + μ₂',
      'w همیشه بردار صفر می‌شود',
      'w عمود بر μ₁ − μ₂ می‌شود',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="w = S_W^{-1}(\mu_1 - \mu_2) = I^{-1}(\mu_1 - \mu_2) = \mu_1 - \mu_2" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          وقتی <InlineMath math="S_W = I" /> باشد، پراکندگی داده‌ها در تمام جهت‌ها یکسان و بدون هم‌بستگی است؛ بنابراین دیگر نیازی به اصلاح زاویه جهت اختلاف میانگین‌ها نیست و بهترین جهت تصویر دقیقاً <InlineMath math="\mu_1 - \mu_2" /> خواهد بود.
        </p>
      </div>
    ),
  },
  {
    id: 'q-lc8',
    groupId: 'linear-classifiers-perceptron-lda',
    topicLabel: 'تعداد مدل‌ها در طبقه‌بندی چندکلاسه OvR و OvO (تمرین ۸ جزوه ۶)',
    question: (
      <span>
        برای یک مسئله طبقه‌بندی با <InlineMath math="K=6" /> کلاس، به ترتیب در روش‌های <InlineMath math="\text{One-vs-Rest (OvR)}" /> و <InlineMath math="\text{One-vs-One (OvO)}" /> چند طبقه‌بند دودویی لازم است؟
      </span>
    ),
    options: [
      'OvR: ۶ مدل  |  OvO: ۱۵ مدل',
      'OvR: ۱۵ مدل  |  OvO: ۶ مدل',
      'OvR: ۶ مدل  |  OvO: ۳۰ مدل',
      'OvR: ۵ مدل  |  OvO: ۱۲ مدل',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="\text{OvR} = K = 6, \qquad \text{OvO} = \binom{6}{2} = \frac{6\times 5}{2} = 15" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          در OvR برای هر کلاس یک مدل (مجموعاً <InlineMath math="K=6" />) می‌سازیم، اما در OvO برای هر جفت متمایز از کلاس‌ها یک مدل لازم است تا تکراری شمرده نشوند که برابر <InlineMath math="\frac{6 \times 5}{2} = 15" /> مدل است.
        </p>
      </div>
    ),
  },
  {
    id: 'q-lc9',
    groupId: 'linear-classifiers-perceptron-lda',
    topicLabel: 'به‌روزرسانی وزن در Multi-class Perceptron (تمرین ۹ جزوه ۶)',
    question: (
      <span>
        در یک <InlineMath math="\text{Multi-class Perceptron}" />، اگر کلاس واقعی نمونه <InlineMath math="3" />، کلاس پیش‌بینی‌شده <InlineMath math="1" />، ورودی <InlineMath math="x=(1,2)" /> و نرخ یادگیری <InlineMath math="\eta=1" /> باشد، وزن کدام کلاس‌ها و چگونه تغییر می‌کنند؟
      </span>
    ),
    options: [
      'وزن کلاس ۳ به اندازه (1, 2) افزایش می‌یابد، وزن کلاس ۱ به اندازه (1, 2) کاهش می‌یابد و وزن سایر کلاس‌ها ثابت می‌ماند.',
      'وزن کلاس ۱ به اندازه (1, 2) افزایش می‌یابد و وزن کلاس ۳ کاهش می‌یابد.',
      'تمام وزن‌ها به‌جز کلاس ۳ به اندازه (1, 2) کاهش می‌یابند.',
      'فقط وزن کلاس ۳ به‌روزرسانی می‌شود و وزن کلاس ۱ تغییر نمی‌کند.',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="w_3 \leftarrow w_3 + \eta x = w_3 + (1,2),\qquad w_1 \leftarrow w_1 - \eta x = w_1 - (1,2)" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          در پرسپترون چندکلاسه با هزینه <InlineMath math="L = w_{\hat{y}}^T x - w_y^T x" />، با اعمال گرادیان کاهشی فقط بردار وزن کلاس واقعی (<InlineMath math="w_3" />) به سمت <InlineMath math="x" /> هل داده می‌شود تا امتیازش بالا برود و بردار وزن کلاس اشتباهِ برنده (<InlineMath math="w_1" />) در خلاف جهت <InlineMath math="x" /> حرکت می‌کند تا امتیازش کم شود؛ سایر کلاس‌ها دست‌نخورده می‌مانند.
        </p>
      </div>
    ),
  },

  // ==================== PART 11: SVM & KERNEL METHODS (18 Questions) ====================
  {
    id: 'q-svm1',
    groupId: 'svm-and-kernel-methods',
    topicLabel: 'فاصله عمودی نقطه از مرز تصمیم (تمرین ۱ جزوه ۷-۱)',
    question: (
      <span>
        اگر بردار وزن <InlineMath math="w=(3,4)" />، بایاس <InlineMath math="b=-5" /> و نقطه <InlineMath math="x=(2,1)" /> باشد، فاصله هندسی این نقطه از مرز تصمیم <InlineMath math="w^Tx+b=0" /> چقدر است؟
      </span>
    ),
    options: ['۱', '۵', '۰٫۵', '۲٫۵'],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="f(x)=3(2)+4(1)-5=5,\quad \|w\|=\sqrt{3^2+4^2}=5 \implies \operatorname{dist}=\frac{|f(x)|}{\|w\|}=\frac{5}{5}=1" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          ابتدا امتیاز خام <InlineMath math="f(x)=5" /> را حساب می‌کنیم و سپس بر طول بردار وزن (<InlineMath math="\|w\|=5" />) تقسیم می‌کنیم تا فاصله عمودی واقعی برابر ۱ به دست آید.
        </p>
      </div>
    ),
  },
  {
    id: 'q-svm2',
    groupId: 'svm-and-kernel-methods',
    topicLabel: 'تغییر مقیاس مثبت مرز تصمیم (تمرین ۲ جزوه ۷-۱)',
    question: (
      <span>
        آیا <InlineMath math="f_1(x)=2x-4" /> و <InlineMath math="f_2(x)=x-2" /> دو مرز تصمیم هندسی متفاوت می‌سازند؟ و برای نزدیک‌ترین نمونه‌های <InlineMath math="x=1, 3" /> کدام‌یک قرارداد مقیاس Margin برابر ۱ را رعایت می‌کند؟
      </span>
    ),
    options: [
      'خیر، هر دو یک مرز (x=2) هستند؛ و مدل دوم (x−2) قرارداد min yᵢf(xᵢ) = 1 را رعایت می‌کند.',
      'بله، شیب متفاوت به معنای دو مرز جداگانه است.',
      'خیر، ولی مدل اول (2x−4) قرارداد Margin برابر ۱ را رعایت می‌کند.',
      'هیچ‌کدام مرز معتبری برای داده‌های یک‌بعدی نیستند.',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="2x-4=0 \iff x-2=0 \iff x=2; \qquad |1-2|=|3-2|=1" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          هر دو تابع در <InlineMath math="x=2" /> صفر می‌شوند و علامت یکسانی برای پیش‌بینی می‌دهند؛ اما با قرارداد SVM باید کمینه امتیاز علامت‌دار برابر ۱ باشد که مدل <InlineMath math="f_2(x)=x-2" /> آن را برآورده می‌کند (در مدل اول مقدارش ۲ است).
        </p>
      </div>
    ),
  },
  {
    id: 'q-svm3',
    groupId: 'svm-and-kernel-methods',
    topicLabel: 'محاسبه فاصله یک‌طرفه و پهنای کل Margin (تمرین ۳ جزوه ۷-۱)',
    question: (
      <span>
        در یک SVM خطی با قرارداد استاندارد <InlineMath math="y_i(w^Tx_i+b)\ge 1" />، اگر <InlineMath math="w=(0,2)" /> باشد، فاصله یک‌طرفه تا مرز و پهنای کل نوار Margin به ترتیب چقدرند؟
      </span>
    ),
    options: [
      'فاصله یک‌طرفه ۰٫۵  |  پهنای کل ۱',
      'فاصله یک‌طرفه ۱  |  پهنای کل ۲',
      'فاصله یک‌طرفه ۲  |  پهنای کل ۴',
      'فاصله یک‌طرفه ۰٫۲۵  |  پهنای کل ۰٫۵',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="\|w\|=\sqrt{0^2+2^2}=2 \implies \frac{1}{\|w\|}=0.5,\qquad \frac{2}{\|w\|}=1" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          فاصله مرز تصمیم <InlineMath math="f=0" /> تا هر سطح حاشیه (<InlineMath math="f=\pm 1" />) برابر <InlineMath math="1/\|w\|=0.5" /> و فاصله دو سطح حاشیه از هم برابر <InlineMath math="2/\|w\|=1" /> است.
        </p>
      </div>
    ),
  },
  {
    id: 'q-svm4',
    groupId: 'svm-and-kernel-methods',
    topicLabel: 'Slack و Hinge Loss وقتی کلاس درست ولی داخل Margin است (تمرین ۴ جزوه ۷-۱)',
    question: (
      <span>
        اگر برچسب واقعی نمونه <InlineMath math="y=-1" /> و امتیاز خام مدل <InlineMath math="f(x)=-0.3" /> باشد، وضعیت پیش‌بینی و مقدار بهینه متغیر Slack (و Hinge Loss) چقدر است؟
      </span>
    ),
    options: [
      'کلاس درست پیش‌بینی شده، اما نمونه داخل Margin است و ξ = L_hinge = 0.7',
      'کلاس اشتباه پیش‌بینی شده و ξ = 0.7',
      'کلاس درست و بیرون Margin است پس ξ = 0',
      'کلاس اشتباه پیش‌بینی شده و ξ = 1.3',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="m = y f(x) = (-1)(-0.3) = 0.3 \implies \xi = \max(0, 1 - 0.3) = 0.7" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          چون <InlineMath math="f(x)=-0.3 &lt; 0" /> است برچسب <InlineMath math="-1" /> درست تشخیص داده شده؛ اما چون <InlineMath math="0 &lt; y f(x) &lt; 1" /> است نمونه در نوار ممنوعه Margin قرار گرفته و جریمه Hinge Loss آن برابر <InlineMath math="0.7" /> می‌شود.
        </p>
      </div>
    ),
  },
  {
    id: 'q-svm5',
    groupId: 'svm-and-kernel-methods',
    topicLabel: 'شرط KKT در Hard-Margin برای نقاط بیرون از Margin (تمرین ۵ جزوه ۷-۱)',
    question: (
      <span>
        در مسئله Hard-Margin SVM، اگر برای یک نمونه آموزشی داشته باشیم <InlineMath math="y_i f(x_i) = 2" />، آیا ضریب دوگان <InlineMath math="\alpha_i" /> می‌تواند مثبت باشد؟
      </span>
    ),
    options: [
      'خیر؛ طبق Complementary Slackness داریم αᵢ(1 − 2) = 0 پس حتماً αᵢ = 0 است.',
      'بله؛ هر نمونه آموزشی می‌تواند ضریب α مثبت داشته باشد.',
      'فقط اگر C > 1 باشد مثبت می‌شود.',
      'بله؛ مقدارش دقیقاً برابر ۱/۲ خواهد بود.',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="\alpha_i \big[1 - y_i f(x_i)\big] = 0 \implies \alpha_i(1 - 2) = -\alpha_i = 0 \implies \alpha_i = 0" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          نمونه با <InlineMath math="y_i f(x_i) = 2 &gt; 1" /> بیرون از حاشیه است (قید غیرفعال) و طبق شرط Complementary Slackness در KKT، این نمونه Support Vector نیست و در نمایش وزن نقشی ندارد.
        </p>
      </div>
    ),
  },
  {
    id: 'q-svm6',
    groupId: 'svm-and-kernel-methods',
    topicLabel: 'تفسیر C در مواجهه با Overfitting (تمرین ۶ جزوه ۷-۱)',
    question: (
      <span>
        اگر خطای Training در SVM بسیار کم ولی خطای Validation زیاد باشد، آیا برای بهبود تعمیم‌پذیری باید همیشه <InlineMath math="C" /> را بزرگ‌تر کنیم؟
      </span>
    ),
    options: [
      'خیر؛ مدل احتمالاً Overfit شده و کاهش C (تقویت Regularization) همراه با بررسی γ می‌تواند کمک کند.',
      'بله؛ افزایش C همیشه خطای Validation را صفر می‌کند.',
      'بله؛ زیرا C بزرگ‌تر بایاس مدل را افزایش می‌دهد.',
      'C هیچ ارتباطی با بایاس، واریانس یا Regularization ندارد.',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="\lambda = \frac{1}{CN} \implies \text{کاهش } C \iff \text{افزایش قدرت Regularization } \lambda" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          کم بودن خطای آموزش و زیاد بودن خطای اعتبارسنجی نشانه کلاسیک Overfitting است؛ کوچک‌تر کردن <InlineMath math="C" /> اجازه می‌دهد مدل از نویزها چشم‌پوشی کند و نوار Margin پهن‌تر و نرم‌تر بسازد (البته در RBF مقدار <InlineMath math="\gamma" /> و کیفیت داده را هم باید با CV سنجید).
        </p>
      </div>
    ),
  },
  {
    id: 'q-svm7',
    groupId: 'svm-and-kernel-methods',
    topicLabel: 'محاسبه Polynomial Kernel همگن درجه دوم (تمرین ۷ جزوه ۷-۱)',
    question: (
      <span>
        برای دو بردار <InlineMath math="x=(1,1)" /> و <InlineMath math="z=(2,3)" /> مقدار Polynomial Kernel همگن درجه دوم <InlineMath math="K(x,z)=(x^Tz)^2" /> کدام است؟
      </span>
    ),
    options: ['۲۵', '۳۶', '۵', '۱۳'],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="x^T z = 1(2) + 1(3) = 5 \implies K(x,z) = (5)^2 = 25" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          ابتدا ضرب داخلی عادی <InlineMath math="x^Tz=5" /> را حساب کرده و سپس به توان ۲ می‌رسانیم بدون اینکه بردار سه‌بعدی <InlineMath math="(x_1^2, \sqrt{2}x_1x_2, x_2^2)" /> را بسازیم.
        </p>
      </div>
    ),
  },
  {
    id: 'q-svm8',
    groupId: 'svm-and-kernel-methods',
    topicLabel: 'تفسیر αᵢ = C در Soft-Margin Dual (تمرین ۸ جزوه ۷-۱)',
    question: (
      <span>
        در یک Soft-Margin SVM، اگر <InlineMath math="C=2" /> و ضریب دوگان یک نمونه برابر <InlineMath math="\alpha_i=2" /> باشد، آیا این نمونه حتماً اشتباه دسته‌بندی شده است؟
      </span>
    ),
    options: [
      'خیر؛ فقط می‌دانیم yᵢf(xᵢ) ≤ 1 است و نمونه ممکن است روی Margin، درست داخل Margin یا اشتباه باشد.',
      'بله؛ αᵢ = C همواره به معنی ξᵢ > 1 و خطای دسته‌بندی است.',
      'خیر؛ چون αᵢ = C به معنی yᵢf(xᵢ) > 1 (کاملاً بیرون از Margin) است.',
      'در Soft-Margin هرگز αᵢ نمی‌تواند برابر C شود.',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="\alpha_i = C > 0 \implies 1 - \xi_i - y_i f(x_i) = 0 \implies y_i f(x_i) = 1 - \xi_i \le 1" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          در حالت اشباع (<InlineMath math="\alpha_i = C" />)، ممکن است <InlineMath math="\xi_i=0" /> (روی حاشیه)، یا <InlineMath math="0 &lt; \xi_i &lt; 1" /> (درست ولی داخل حاشیه)، یا <InlineMath math="\xi_i &gt; 1" /> (سمت اشتباه) باشد.
        </p>
        <SampleQ25SvmMarginAndHingeDiagram />
      </div>
    ),
  },
  {
    id: 'q-svm9',
    groupId: 'svm-and-kernel-methods',
    topicLabel: 'Hinge Loss برای نمونه اشتباه‌دسته‌بندی‌شده (تمرین ۱ جزوه ۷-۲)',
    question: (
      <span>
        اگر برچسب واقعی <InlineMath math="y=-1" /> و امتیاز خام <InlineMath math="f(x)=0.7" /> باشد، پیش‌بینی درست است یا اشتباه؟ و مقدار Hinge Loss چقدر است؟
      </span>
    ),
    options: [
      'پیش‌بینی اشتباه (+1) است و L_hinge = 1.7',
      'پیش‌بینی درست است و L_hinge = 0.3',
      'پیش‌بینی اشتباه است و L_hinge = 0.3',
      'پیش‌بینی اشتباه است و L_hinge = 0.7',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="m = y f(x) = (-1)(0.7) = -0.7 \implies L_{\text{hinge}} = \max(0,\, 1 - (-0.7)) = 1.7" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          امتیاز <InlineMath math="f(x)=0.7 &gt; 0" /> یعنی مدل کلاس <InlineMath math="+1" /> را پیش‌بینی کرده که با <InlineMath math="y=-1" /> در تضاد است؛ از این رو <InlineMath math="\xi = L_{\text{hinge}} = 1.7 &gt; 1" /> است.
        </p>
      </div>
    ),
  },
  {
    id: 'q-svm10',
    groupId: 'svm-and-kernel-methods',
    topicLabel: 'Support Vector آزاد و Slack در Soft-Margin (تمرین ۲ جزوه ۷-۲)',
    question: (
      <span>
        اگر <InlineMath math="C=2" /> و ضریب دوگان یک نمونه <InlineMath math="\alpha_i = 1.5" /> باشد، مقدار Slack (<InlineMath math="\xi_i" />) و موقعیت نمونه چیست؟
      </span>
    ),
    options: [
      'ξᵢ = 0 و yᵢf(xᵢ) = 1 (Margin Support Vector دقیقاً روی حاشیه)',
      'ξᵢ = 0.5 و داخل حاشیه',
      'ξᵢ = 1.5 و در سمت اشتباه',
      'ξᵢ = 0 و کاملاً بیرون از حاشیه (yᵢf(xᵢ) > 1)',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="0 &lt; \alpha_i=1.5 &lt; C=2 \implies \beta_i = C-\alpha_i = 0.5 &gt; 0 \xrightarrow{\beta_i\xi_i=0} \xi_i=0,\; y_if(x_i)=1" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          هرگاه <InlineMath math="0 &lt; \alpha_i &lt; C" /> باشد، هم <InlineMath math="\beta_i &gt; 0" /> (پس <InlineMath math="\xi_i=0" />) و هم <InlineMath math="\alpha_i &gt; 0" /> (پس <InlineMath math="y_i f(x_i)=1" />) است؛ این نقاط بهترین کاندیدها برای بازیابی <InlineMath math="b" /> هستند.
        </p>
      </div>
    ),
  },
  {
    id: 'q-svm11',
    groupId: 'svm-and-kernel-methods',
    topicLabel: 'بررسی نمونه با αᵢ = C و yf(x) = 0.3 (تمرین ۳ جزوه ۷-۲)',
    question: (
      <span>
        اگر در Soft-Margin داشته باشیم <InlineMath math="C=1,\; \alpha_i=1" /> و <InlineMath math="y_i f(x_i)=0.3" />، چه اتفاقی برای این نمونه افتاده است؟
      </span>
    ),
    options: [
      'ξᵢ = 0.7؛ نمونه درست دسته‌بندی شده اما داخل حاشیه (بین مرز و سطح ۱) قرار دارد.',
      'ξᵢ = 0.7؛ نمونه اشتباه دسته‌بندی شده است.',
      'ξᵢ = 0.3؛ نمونه روی حاشیه قرار دارد.',
      'این حالت از نظر ریاضی غیرممکن است.',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="y_i f(x_i) = 0.3 &gt; 0 \text{ (درست)} \quad\text{و}\quad \xi_i = 1 - 0.3 = 0.7 \in (0, 1)" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          این مثال به زیبایی نشان می‌دهد که اشباع شدن <InlineMath math="\alpha_i = C" /> لزوماً به‌معنای پیش‌بینی اشتباه نیست؛ بلکه صرفاً نشان می‌دهد نمونه حاشیه ۱ را رعایت نکرده است.
        </p>
      </div>
    ),
  },
  {
    id: 'q-svm12',
    groupId: 'svm-and-kernel-methods',
    topicLabel: 'محاسبه Polynomial Kernel ناهمگن درجه دو (تمرین ۴ جزوه ۷-۲)',
    question: (
      <span>
        برای دو بردار <InlineMath math="x=(1,2)" /> و <InlineMath math="z=(2,1)" /> مقدار کرنل <InlineMath math="K(x,z)=(1+x^Tz)^2" /> کدام است؟
      </span>
    ),
    options: ['۲۵', '۱۶', '۹', '۳۶'],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="x^T z = 1(2) + 2(1) = 4 \implies K(x,z) = (1 + 4)^2 = 5^2 = 25" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          اگر همین مقدار را با نگاشت ۶بعدی <InlineMath math="\phi(v)=[1,\sqrt{2}v_1,\sqrt{2}v_2,v_1^2,v_2^2,\sqrt{2}v_1v_2]^T" /> حساب کنیم، دقیقاً به <InlineMath math="1+4+4+4+4+8 = 25" /> می‌رسیم.
        </p>
      </div>
    ),
  },
  {
    id: 'q-svm13',
    groupId: 'svm-and-kernel-methods',
    topicLabel: 'چرایی ضریب √۲ در نگاشت Polynomial Kernel (تمرین ۵ جزوه ۷-۲)',
    question: (
      <span>
        چرا در نگاشت صریح متناظر با کرنل همگن درجه دو <InlineMath math="(x^Tz)^2" />، ویژگی متقاطع <InlineMath math="x_1 x_2" /> در <InlineMath math="\sqrt{2}" /> ضرب شده است؟
      </span>
    ),
    options: [
      'چون در بسط (x₁z₁ + x₂z₂)² جمله متقاطع 2x₁x₂z₁z₂ ضریب ۲ دارد و √2 × √2 = 2 آن را تولید می‌کند.',
      'برای آنکه نرم بردار ویژگی همیشه ۱ شود.',
      'یک انتخاب دلخواه برای جلوگیری از تکین شدن Gram Matrix است.',
      'چون مشتق x₁x₂ برابر √2 است.',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="(x_1z_1 + x_2z_2)^2 = x_1^2 z_1^2 + 2 x_1 x_2 z_1 z_2 + x_2^2 z_2^2,\qquad (\sqrt{2}x_1 x_2)(\sqrt{2}z_1 z_2)=2 x_1 x_2 z_1 z_2" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          بدون <InlineMath math="\sqrt{2}" />، ضرب داخلی نگاشت جمله‌ای متفاوت با ضریب ۱ می‌سازد و با کرنل <InlineMath math="(x^Tz)^2" /> برابر نخواهد بود (مانند تفاوت <InlineMath math="K_0" /> اسلاید ۵۳ با اسلاید ۵۴).
        </p>
      </div>
    ),
  },
  {
    id: 'q-svm14',
    groupId: 'svm-and-kernel-methods',
    topicLabel: 'تبدیل σ به γ و محاسبه مقدار کرنل RBF (تمرین ۶ جزوه ۷-۲)',
    question: (
      <span>
        در کرنل RBF با قرارداد استاندارد <InlineMath math="K(x,z)=e^{-\|x-z\|^2/(2\sigma^2)} = e^{-\gamma\|x-z\|^2}" />، اگر <InlineMath math="\sigma=0.5" /> و فاصله اقلیدسی دو نقطه برابر <InlineMath math="1" /> باشد، مقادیر <InlineMath math="\gamma" /> و <InlineMath math="K(x,z)" /> کدام‌اند؟
      </span>
    ),
    options: [
      'γ = 2  و  K = e⁻² ≈ 0.1353',
      'γ = 0.5  و  K = e⁻⁰·⁵ ≈ 0.6065',
      'γ = 4  و  K = e⁻⁴ ≈ 0.0183',
      'γ = 1  و  K = e⁻¹ ≈ 0.3679',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="\gamma = \frac{1}{2\sigma^2} = \frac{1}{2(0.25)} = 2 \implies K(x,z) = e^{-2 \times 1^2} = e^{-2} \approx 0.1353" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          <InlineMath math="\sigma" /> کوچک‌تر معادل <InlineMath math="\gamma" /> بزرگ‌تر است و شباهت با دور شدن سریع‌تر افت می‌کند.
        </p>
      </div>
    ),
  },
  {
    id: 'q-svm15',
    groupId: 'svm-and-kernel-methods',
    topicLabel: 'آزمون PSD بودن Gram Matrix با مقدار ویژه صفر (تمرین ۷ جزوه ۷-۲)',
    question: (
      <span>
        آیا ماتریس <InlineMath math="K = \begin{bmatrix} 1 &amp; 1 \\ 1 &amp; 1 \end{bmatrix}" /> می‌تواند یک Gram Matrix معتبر باشد؟
      </span>
    ),
    options: [
      'بله؛ مقادیر ویژه آن ۲ و ۰ هستند (PSD است؛ صفر بودن مقدار ویژه مجاز است).',
      'خیر؛ چون دترمینان آن صفر است و وارون‌پذیر نیست.',
      'خیر؛ چون همه مقادیر ویژه باید اکیداً مثبت باشند.',
      'فقط برای رگرسیون معتبر است و نه برای SVM.',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="\det(K - \lambda I) = (1-\lambda)^2 - 1 = \lambda(\lambda - 2) = 0 \implies \lambda \in \{0, 2\} \ge 0" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          شرط اعتبار کرنل، <strong>Positive Semi-Definite (PSD)</strong> بودن (<InlineMath math="a^T K a \ge 0" />) است و نه Positive Definite اکید! برای مثال دو بردار ویژگی یکسان دقیقاً چنین ماتریس گرامی می‌سازند.
        </p>
      </div>
    ),
  },
  {
    id: 'q-svm16',
    groupId: 'svm-and-kernel-methods',
    topicLabel: 'محاسبه فاصله در فضای ویژگی با کرنل RBF (تمرین ۸ جزوه ۷-۲)',
    question: (
      <span>
        اگر برای یک کرنل RBF مقدار شباهت دو نقطه برابر <InlineMath math="K(x,z)=0.5" /> باشد، فاصله مربعی <InlineMath math="d^2" /> و خود فاصله <InlineMath math="d" /> در فضای ویژگی چقدر است؟
      </span>
    ),
    options: [
      'd² = 1  و  d = 1',
      'd² = 0.5  و  d ≈ 0.707',
      'd² = 2  و  d ≈ 1.414',
      'd² = 0  و  d = 0',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="d^2 = K(x,x) + K(z,z) - 2K(x,z) = 1 + 1 - 2(0.5) = 1 \implies d = \sqrt{1} = 1" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          در RBF چون <InlineMath math="K(x,x)=e^0=1" /> است، همیشه <InlineMath math="d^2 = 2 - 2K(x,z)" /> برقرار است.
        </p>
      </div>
    ),
  },
  {
    id: 'q-svm17',
    groupId: 'svm-and-kernel-methods',
    topicLabel: 'محاسبه عددی Kernel Ridge Regression (تمرین ۹ جزوه ۷-۲)',
    question: (
      <span>
        اگر تنها یک نمونه آموزشی <InlineMath math="x_1=2,\; y_1=6" /> داشته باشیم و از Kernel Ridge Regression با Linear Kernel و <InlineMath math="\lambda=2" /> استفاده کنیم، پیش‌بینی مدل برای <InlineMath math="x=3" /> کدام است؟
      </span>
    ),
    options: ['۶', '۹', '۴', '۳'],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="K = 2\times 2 = 4,\quad \alpha = \frac{y}{K+\lambda} = \frac{6}{4+2} = 1 \implies f(3) = \alpha \cdot K(2,3) = 1 \times (2\times 3) = 6" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          از فرم Primal نیز داریم <InlineMath math="w = \frac{x_1 y_1}{x_1^2 + \lambda} = \frac{12}{6} = 2" /> و در نتیجه <InlineMath math="f(3)=2\times 3=6" /> که دقیقاً یکسان است.
        </p>
        <SampleQ26KernelGramAndRidgeDiagram />
      </div>
    ),
  },
  {
    id: 'q-svm18',
    groupId: 'svm-and-kernel-methods',
    topicLabel: 'محاسبه Set Kernel برای داده‌های مجموعه‌ای (تمرین ۱۰ جزوه ۷-۲)',
    question: (
      <span>
        اگر دو مجموعه <InlineMath math="A" /> و <InlineMath math="B" /> دقیقاً سه عضو مشترک داشته باشند (<InlineMath math="|A \cap B| = 3" />)، مقدار Set Kernel اسلاید (<InlineMath math="k(A,B) = 2^{|A \cap B|}" />) کدام است؟
      </span>
    ),
    options: ['۸', '۶', '۹', '۴'],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="k(A,B) = 2^{|A\cap B|} = 2^3 = 8" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          هر مجموعه با ۳ عضو دارای <InlineMath math="2^3=8" /> زیرمجموعه است (از جمله مجموعه تهی <InlineMath math="\emptyset" />)؛ بنابراین ضرب داخلی بردارهای شاخص زیرمجموعه‌ها دقیقاً برابر ۸ می‌شود.
        </p>
      </div>
    ),
  },

  // ==================== PART 12: DECISION TREES (12 Questions) ====================
  {
    id: 'q-dt1',
    groupId: 'decision-trees',
    topicLabel: 'ردیابی پیش‌بینی روی درخت Play Tennis (تمرین ۱ جزوه ۸)',
    question: (
      <span>
        در درخت آموزش‌دیده Play Tennis، برای روز جدیدی با ویژگی‌های <InlineMath math="\text{Outlook}=\text{Rain},\; \text{Wind}=\text{Strong},\; \text{Humidity}=\text{Normal}" /> خروجی مدل چیست؟
      </span>
    ),
    options: [
      'No (مسیر Rain → Wind → Strong؛ رطوبت اصلاً بررسی نمی‌شود)',
      'Yes (چون Humidity برابر Normal است)',
      'Yes (چون شاخه Rain همیشه Yes برمی‌گرداند)',
      'قابل پیش‌بینی نیست چون Temperature داده نشده است',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="\text{Outlook}=\text{Rain} \longrightarrow \text{Wind}=\text{Strong} \longrightarrow \text{Leaf: No}" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          در شاخه Rain درخت تنها ویژگی Wind را سؤال می‌کند و وقتی Wind=Strong است فوراً به برگ No می‌رسیم؛ بدون نیاز به بررسی Humidity یا Temperature.
        </p>
      </div>
    ),
  },
  {
    id: 'q-dt2',
    groupId: 'decision-trees',
    topicLabel: 'محاسبه Entropy برای گره متعادل و گره خالص (تمرین ۲ جزوه ۸)',
    question: (
      <span>
        یک گره دارای ۸ نمونه Yes و ۸ نمونه No است؛ Entropy آن چقدر است؟ و اگر تمام ۱۶ نمونه Yes باشند Entropy چقدر می‌شود؟
      </span>
    ),
    options: [
      'حالت اول: ۱ bit  |  حالت دوم: ۰',
      'حالت اول: ۰٫۵ bit  |  حالت دوم: ۱',
      'حالت اول: ۱ bit  |  حالت دوم: ۱',
      'حالت اول: ۰  |  حالت دوم: ۰٫۵',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="H(8,8) = -0.5\log_2(0.5)-0.5\log_2(0.5)=1,\qquad H(16,0) = -1\log_2(1)-0\log_2(0)=0" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          بیشترین اختلاط در مسئله دودویی (<InlineMath math="50\% / 50\%" />) دقیقاً ۱ بیت عدم قطعیت دارد و گره کاملاً خالص (<InlineMath math="100\%" />) با استفاده از قرارداد <InlineMath math="0\log_2 0 = 0" /> برابر صفر می‌شود.
        </p>
      </div>
    ),
  },
  {
    id: 'q-dt3',
    groupId: 'decision-trees',
    topicLabel: 'محاسبه Information Gain برای تقسیم کامل (تمرین ۳ جزوه ۸)',
    question: (
      <span>
        گره والد دارای ۴ نمونه مثبت و ۴ نمونه منفی است. یک Split گروه اول را با (۴ مثبت، ۰ منفی) و گروه دوم را با (۰ مثبت، ۴ منفی) می‌سازد. مقدار Information Gain چقدر است؟
      </span>
    ),
    options: ['۱ bit', '۰٫۵ bit', '۰', '۲ bit'],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="IG = H(\text{Parent}) - \left(\frac{4}{8}H_1 + \frac{4}{8}H_2\right) = 1 - \left(0.5(0)+0.5(0)\right) = 1" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          چون Entropy والد برابر ۱ بوده و هر دو فرزند کاملاً خالص (<InlineMath math="H=0" />) شده‌اند، تمام عدم قطعیت با این یک سؤال برطرف شده و <InlineMath math="IG=1" /> است.
        </p>
      </div>
    ),
  },
  {
    id: 'q-dt4',
    groupId: 'decision-trees',
    topicLabel: 'میانگین وزنی شاخه‌ها در Conditional Entropy (تمرین ۴ جزوه ۸)',
    question: (
      <span>
        از ۱۰ نمونه، یک ویژگی شاخه اول را با ۲ نمونه کاملاً خالص (<InlineMath math="H=0" />) و شاخه دوم را با ۸ نمونه با <InlineMath math="H=1" /> می‌سازد. مقدار Conditional Entropy کدام است؟
      </span>
    ),
    options: ['۰٫۸', '۰٫۵', '۰٫۲', '۱٫۰'],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="H(Y|A) = \frac{2}{10}(0) + \frac{8}{10}(1) = 0.8" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          میانگین ساده <InlineMath math="(0+1)/2=0.5" /> اشتباه است، زیرا شاخه دوم ۸۰٪ نمونه‌ها را در خود دارد و وزن <InlineMath math="8/10" /> می‌گیرد.
        </p>
        <SampleQ27EntropyGainAndThresholdDiagram />
      </div>
    ),
  },
  {
    id: 'q-dt5',
    groupId: 'decision-trees',
    topicLabel: 'محاسبه Gini Impurity (تمرین ۵ جزوه ۸)',
    question: (
      <span>
        در یک گره ۷۵٪ نمونه‌ها دارای برچسب Yes و ۲۵٪ دارای برچسب No هستند. مقدار شاخص Gini چقدر است؟
      </span>
    ),
    options: ['۰٫۳۷۵', '۰٫۸۱۱', '۰٫۲۵۰', '۰٫۵۰۰'],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="\operatorname{Gini}(S) = 1 - \left(0.75^2 + 0.25^2\right) = 1 - (0.5625 + 0.0625) = 0.375" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          شاخص جینی احتمال متفاوت بودن برچسب دو نمونه تصادفی از گره است و بدون محاسبه لگاریتم به دست می‌آید.
        </p>
      </div>
    ),
  },
  {
    id: 'q-dt6',
    groupId: 'decision-trees',
    topicLabel: 'رفتار حریصانه ID3 در انتخاب ویژگی (تمرین ۶ جزوه ۸)',
    question: (
      <span>
        در یک گره ویژگی A دارای <InlineMath math="IG=0.4" /> و ویژگی B دارای <InlineMath math="IG=0.1" /> است. ID3 کدام را انتخاب می‌کند و آیا این انتخاب ساخت کوچک‌ترین یا بهترین درخت سراسری را تضمین می‌کند؟
      </span>
    ),
    options: [
      'A را انتخاب می‌کند؛ ولی خیر، جست‌وجوی حریصانه بهترین درخت سراسری را تضمین نمی‌کند.',
      'A را انتخاب می‌کند و قطعاً کوچک‌ترین درخت ممکن را می‌سازد.',
      'B را انتخاب می‌کند تا از پیچیدگی جلوگیری شود.',
      'هر دو را به‌صورت تصادفی امتحان و Backtrack می‌کند.',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="A^* = \arg\max_A IG(S,A) \implies \text{Greedy Top-down (No Backtracking)}" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          پیدا کردن درخت بهینه در حالت عمومی NP-Complete است؛ ID3 فقط بهترین انتخاب محلی فعلی را انجام می‌دهد و بازگشتی جلو می‌رود.
        </p>
      </div>
    ),
  },
  {
    id: 'q-dt7',
    groupId: 'decision-trees',
    topicLabel: 'تشخیص Overfitting از روی خطای آموزش و تعمیم (تمرین ۷ جزوه ۸)',
    question: (
      <span>
        درخت اول خطای آموزش ۰٪ و خطای واقعی (روی توزیع) ۳۰٪ دارد؛ درخت دوم خطای آموزش ۱۰٪ و خطای واقعی ۱۵٪ دارد. کدام درخت بهتر تعمیم می‌دهد؟
      </span>
    ),
    options: [
      'درخت دوم؛ چون خطای واقعی آن نصف درخت اول است (درخت اول Overfit کرده است).',
      'درخت اول؛ چون روی داده‌های آموزشی خطای صفر دارد.',
      'هر دو عملکرد تعمیم یکسانی دارند.',
      'بدون دانستن تعداد گره‌ها نمی‌توان قضاوت کرد.',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="\operatorname{error}_{\text{train}}(h_1)=0\% &lt; \operatorname{error}_{\text{train}}(h_2)=10\%, \quad\text{ولی}\quad \operatorname{error}_{\text{true}}(h_1)=30\% &gt; \operatorname{error}_{\text{true}}(h_2)=15\%" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          درخت اول دقیقاً تعریف کتابی Overfitting نسبت به درخت دوم را ارضا می‌کند؛ چون دقت بالای آموزشی به قیمت افت شدید روی نمونه‌های ندیده به دست آمده است.
        </p>
      </div>
    ),
  },
  {
    id: 'q-dt8',
    groupId: 'decision-trees',
    topicLabel: 'ارزیابی Reduced-error Pruning روی مجموعه Validation (تمرین ۸ جزوه ۸)',
    question: (
      <span>
        پیش از هرس روی ۵۰ نمونه Validation تعداد ۸ خطا داریم. پس از جایگزین کردن یک زیردرخت با برگ اکثریت، خطاها به ۵ مورد می‌رسد. آیا این هرس مفید است؟
      </span>
    ),
    options: [
      'بله؛ دقت Validation از ۸۴٪ به ۹۰٪ رسیده (و ارزیابی نهایی باید روی Test مستقل انجام شود).',
      'خیر؛ هرس کردن همیشه دقت واقعی مدل را کم می‌کند.',
      'فقط اگر خطای Training نیز صفر شود مفید است.',
      'باید به‌جای Validation از همان Training Set برای هرس استفاده کرد.',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="\text{Acc}_{\text{before}} = \frac{42}{50} = 84\% \;\longrightarrow\; \text{Acc}_{\text{after}} = \frac{45}{50} = 90\%" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          در Reduced-error Pruning حذفی که بیشترین بهبود را روی Validation ایجاد کند پذیرفته می‌شود و درخت نهایی در پایان روی Test Set مستقل سنجیده می‌شود.
        </p>
      </div>
    ),
  },
  {
    id: 'q-dt9',
    groupId: 'decision-trees',
    topicLabel: 'یافتن Threshold بهینه برای ویژگی عددی (تمرین ۹ جزوه ۸)',
    question: (
      <span>
        مقادیر عددی یک ویژگی برابر <InlineMath math="1, 2, 5, 6" /> هستند و برچسب آن‌ها به‌ترتیب No، No، Yes، Yes است. بهترین آستانه (Threshold) میان مقادیر متوالی کدام است؟
      </span>
    ),
    options: ['۳٫۵', '۱٫۵', '۵٫۵', '۳٫۰'],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="t = \frac{2 + 5}{2} = 3.5 \implies \text{Left }\{1,2\}\text{ (No)}, \quad \text{Right }\{5,6\}\text{ (Yes)} \implies IG = 1" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          نقطه میانی دو مقدار متوالی با تغییر برچسب یعنی <InlineMath math="(2+5)/2=3.5" /> هر دو زیرمجموعه را کاملاً خالص می‌کند.
        </p>
      </div>
    ),
  },
  {
    id: 'q-dt10',
    groupId: 'decision-trees',
    topicLabel: 'نمایش منطقی قوانین درخت تصمیم (تمرین ۱۰ جزوه ۸)',
    question: (
      <span>
        اگر یک درخت تصمیم تنها در حالتی که <InlineMath math="x_1=1" /> و <InlineMath math="x_2=0" /> باشد خروجی مثبت (۱) و در غیر این صورت منفی (۰) بدهد، تابع منطقی معادل آن چیست؟
      </span>
    ),
    options: [
      'y = x₁ ∧ ¬x₂',
      'y = x₁ ∨ ¬x₂',
      'y = ¬x₁ ∧ x₂',
      'y = x₁ ∧ x₂',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="(x_1 = 1) \land (x_2 = 0) \iff y = x_1 \land \neg x_2" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          یک مسیر از ریشه تا برگ متناظر با ترکیب عطفی (<InlineMath math="\land" />) شروط روی یال‌هاست.
        </p>
      </div>
    ),
  },
  {
    id: 'q-dt11',
    groupId: 'decision-trees',
    topicLabel: 'دام Information Gain روی شناسه‌های یکتا (تمرین ۱۱ جزوه ۸)',
    question: (
      <span>
        اگر ستون شناسه یکتای هر نمونه (مثل Day یا کد ملی) را وارد ID3 کنیم، چرا مقدار Information Gain آن بسیار بزرگ می‌شود و چه باید کرد؟
      </span>
    ),
    options: [
      'چون هر شاخه ۱ نمونه با Entropy صفر می‌سازد و IG بیشینه می‌شود، اما تعمیم ندارد و باید حذف شود.',
      'چون شناسه‌ها همیشه قوی‌ترین همبستگی علی را با هدف دارند.',
      'چون SplitInfo آن برابر صفر می‌شود.',
      'چون ویژگی‌های یکتا خطای واقعی را به صفر می‌رسانند.',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="|S_v| = 1 \implies H(S_v)=0 \implies IG(S,\text{ID}) = H(S)\text{ (حداکثر ممکن!)}" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          در مثال Play Tennis ستون Day امتیاز <InlineMath math="IG=0.9403" /> می‌گیرد (بیشتر از Outlook=0.2467!) و حتی Gain Ratio به‌تنهایی همیشه جلوی آن را نمی‌گیرد؛ بنابراین شناسه‌ها را باید پیش از آموزش حذف کرد.
        </p>
      </div>
    ),
  },
  {
    id: 'q-dt12',
    groupId: 'decision-trees',
    topicLabel: 'آنتروپی صفر در ریشه و مسئله XOR (تمرین ۱۲ جزوه ۸)',
    question: (
      <span>
        اگر در یک گره، هر ویژگی به تنهایی مقدار Information Gain برابر صفر داشته باشد، آیا حتماً دسته‌بندی داده‌ها غیرممکن است؟
      </span>
    ),
    options: [
      'خیر؛ در مسئله XOR هر ویژگی به تنهایی IG=0 دارد اما دو سؤال متوالی مسئله را کامل حل می‌کنند.',
      'بله؛ IG=0 یعنی داده‌ها حتماً دارای برچسب متناقض‌اند.',
      'بله؛ درخت تصمیم هیچ‌گاه نمی‌تواند برچسب‌های غیرخطی مثل XOR را جدا کند.',
      'فقط اگر ویژگی‌ها پیوسته باشند امکان جداسازی وجود دارد.',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="IG(\text{XOR}, x_1)=IG(\text{XOR}, x_2)=0,\quad\text{اما در سطح دوم } IG=1" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          جست‌وجوی تک‌گامی گاهی اثر ترکیبی دو ویژگی را نمی‌بیند؛ به همین دلیل Early Stopping بیش‌ازحد سخت‌گیرانه می‌تواند مانع کشف ساختارهایی مثل XOR شود.
        </p>
        <SampleQ28PruningAndAxisBoundaryDiagram />
      </div>
    ),
  },

  // ==================== PART 13: INSTANCE-BASED LEARNING (12 Questions) ====================
  {
    id: 'q-ib1',
    groupId: 'instance-based',
    topicLabel: 'تفاوت چگالی با احتمال ناحیه (تمرین ۱ جزوه ۹)',
    question: (
      <span>
        از ۲۰۰ نمونه داده، ۳۰ نمونه درون ناحیه‌ای با حجم <InlineMath math="V=0.5" /> قرار گرفته‌اند. مقدار چگالی تخمینی <InlineMath math="\hat p(x)" /> و احتمال ناحیه به‌ترتیب چقدرند؟
      </span>
    ),
    options: [
      'چگالی: ۰٫۳  |  احتمال ناحیه: ۰٫۱۵',
      'چگالی: ۰٫۱۵  |  احتمال ناحیه: ۰٫۳',
      'چگالی: ۰٫۶  |  احتمال ناحیه: ۰٫۱۵',
      'چگالی: ۰٫۰۷۵  |  احتمال ناحیه: ۰٫۳',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="\hat P = \frac{k}{n} = \frac{30}{200} = 0.15, \qquad \hat p(x) = \frac{k}{nV} = \frac{30}{200 \times 0.5} = 0.3" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          نسبت <InlineMath math="k/n" /> احتمال افتادن در ناحیه را می‌دهد و تقسیم آن بر حجم <InlineMath math="V" /> مقدار چگالی احتمال را می‌سازد.
        </p>
      </div>
    ),
  },
  {
    id: 'q-ib2',
    groupId: 'instance-based',
    topicLabel: 'تخمین چگالی پنجره مربعی Parzen (تمرین ۲ جزوه ۹)',
    question: (
      <span>
        برای داده‌های یک‌بعدی <InlineMath math="[1, 2, 3, 5]" />، نقطه پرس‌وجوی <InlineMath math="x=2" /> و عرض پنجره <InlineMath math="h=2" /> (با پنجره بسته شامل نقاط مرزی)، مقدار چگالی Parzen چقدر است؟
      </span>
    ),
    options: ['۰٫۳۷۵', '۰٫۵۰۰', '۰٫۲۵۰', '۰٫۱۲۵'],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="|u| \le \frac{1}{2} \iff x_i \in [2-1,\; 2+1] = [1, 3] \implies k = 3 \implies \hat p(2) = \frac{3}{4 \times 2} = 0.375" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          سه نمونه <InlineMath math="1, 2, 3" /> درون پنجره <InlineMath math="[1, 3]" /> قرار دارند؛ تقسیم بر <InlineMath math="n h = 4 \times 2 = 8" /> برابر ۰٫۳۷۵ می‌شود.
        </p>
      </div>
    ),
  },
  {
    id: 'q-ib3',
    groupId: 'instance-based',
    topicLabel: 'تخمین چگالی kNN یک‌بعدی (تمرین ۳ جزوه ۹)',
    question: (
      <span>
        برای داده‌های <InlineMath math="[0, 2, 3, 8]" />، نقطه پرس‌وجوی <InlineMath math="x=4" /> و <InlineMath math="k=2" />، تخمین چگالی kNN یک‌بعدی چقدر است؟
      </span>
    ),
    options: ['۰٫۱۲۵', '۰٫۲۵۰', '۰٫۵۰۰', '۰٫۰۶۲۵'],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="\text{فاصله‌ها: } 4, 2, 1, 4 \implies r_2(4)=2 \implies V_2 = 2 r_2 = 4 \implies \hat p(4) = \frac{2}{4 \times 4} = 0.125" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          دومین فاصله نزدیک‌ترین همسایه برابر ۲ و در یک بعد طول بازه برابر <InlineMath math="2r_2=4" /> است.
        </p>
        <SampleQ29DensityAndParzenKnnDiagram />
      </div>
    ),
  },
  {
    id: 'q-ib4',
    groupId: 'instance-based',
    topicLabel: 'شرایط همگرایی مجانبی چگالی ناپارامتری (تمرین ۴ جزوه ۹)',
    question: (
      <span>
        آیا انتخاب‌های <InlineMath math="k_n = n/2" /> یا <InlineMath math="k_n = 5" /> شرایط همگرایی نظری چگالی را برآورده می‌کنند؟
      </span>
    ),
    options: [
      'خیر؛ اولی شرط kₙ/n → 0 و دومی شرط kₙ → ∞ را نقض می‌کند (⌊√n⌋ هر دو را دارد).',
      'بله؛ هر دو تمام شرایط همگرایی مجانبی را برآورده می‌کنند.',
      'فقط kₙ = 5 شرط را دارد چون واریانس را صفر می‌کند.',
      'فقط kₙ = n/2 شرط را دارد چون با n رشد می‌کند.',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="V_n \to 0,\qquad k_n \to \infty,\qquad \frac{k_n}{n} \to 0" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          برای <InlineMath math="k_n=n/2" /> نسبت <InlineMath math="k_n/n=0.5 \not\to 0" /> (محلی نمی‌ماند) و برای <InlineMath math="k_n=5" /> تعداد همسایه‌ها به بی‌نهایت نمی‌رود (واریانس تصادفی از بین نمی‌رود)؛ اما <InlineMath math="\lfloor\sqrt n\rfloor" /> هر دو شرط را برآورده می‌کند.
        </p>
      </div>
    ),
  },
  {
    id: 'q-ib5',
    groupId: 'instance-based',
    topicLabel: 'رأی‌گیری و احتمال پسین تخمینی در kNN (تمرین ۵ جزوه ۹)',
    question: (
      <span>
        در kNN با <InlineMath math="k=5" />، همسایه‌های انتخاب‌شده شامل ۳ نمونه از کلاس A و ۲ نمونه از کلاس B هستند. کلاس پیش‌بینی‌شده و احتمال پسین محلی تخمینی هر کلاس چیست؟
      </span>
    ),
    options: [
      'کلاس A  |  P̂(A|x) = 0.6 ، P̂(B|x) = 0.4',
      'کلاس B  |  P̂(A|x) = 0.4 ، P̂(B|x) = 0.6',
      'کلاس A  |  P̂(A|x) = 1.0 ، P̂(B|x) = 0.0',
      'کلاس A  |  P̂(A|x) = 0.5 ، P̂(B|x) = 0.5',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="\widehat P(A\mid x)=\frac{k_A}{k}=\frac{3}{5}=0.6,\qquad \widehat P(B\mid x)=\frac{k_B}{k}=\frac{2}{5}=0.4" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          کلاس با بیشترین رأی یعنی A برنده می‌شود و نسبت آرای همسایه‌ها تخمین محلی احتمال پسین را می‌سازد.
        </p>
      </div>
    ),
  },
  {
    id: 'q-ib6',
    groupId: 'instance-based',
    topicLabel: 'طبقه‌بندی Weighted kNN با وزن 1/r² (تمرین ۶ جزوه ۹)',
    question: (
      <span>
        دو همسایه کلاس A در فاصله‌های ۲ و ۳ و یک همسایه کلاس B در فاصله ۱ قرار دارند. با وزن‌دهی <InlineMath math="w = 1/r^2" /> کدام کلاس برنده می‌شود؟
      </span>
    ),
    options: [
      'کلاس B (امتیاز ۱ در برابر حدود ۰٫۳۶۱ برای A)',
      'کلاس A (امتیاز ۲ در برابر ۱)',
      'هر دو مساوی می‌شوند',
      'کلاس A (امتیاز ۰٫۸۳۳ در برابر ۱)',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="\text{Score}(A)=\frac{1}{2^2}+\frac{1}{3^2}=0.25+0.111\approx 0.361, \qquad \text{Score}(B)=\frac{1}{1^2}=1" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          با وجود اینکه A دو همسایه دارد (برنده در رأی یکنواخت)، نزدیکی بسیار بیشتر همسایه B باعث برتری قاطع آن در رأی وزن‌دار می‌شود.
        </p>
      </div>
    ),
  },
  {
    id: 'q-ib7',
    groupId: 'instance-based',
    topicLabel: 'محاسبه فاصله Euclidean و Manhattan (تمرین ۷ جزوه ۹)',
    question: (
      <span>
        فاصله اقلیدسی (<InlineMath math="L_2" />) و منهتن (<InlineMath math="L_1" />) بین دو نقطه <InlineMath math="(1, 1)" /> و <InlineMath math="(4, 5)" /> به‌ترتیب چقدرند؟
      </span>
    ),
    options: [
      'اقلیدسی: ۵  |  منهتن: ۷',
      'اقلیدسی: ۷  |  منهتن: ۵',
      'اقلیدسی: ۲۵  |  منهتن: ۷',
      'اقلیدسی: ۳٫۵  |  منهتن: ۴',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="d_2 = \sqrt{(4-1)^2 + (5-1)^2} = \sqrt{9+16}=5, \qquad d_1 = |4-1| + |5-1| = 3+4 = 7" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
      </div>
    ),
  },
  {
    id: 'q-ib8',
    groupId: 'instance-based',
    topicLabel: 'مقایسه رگرسیون kNN ساده و وزن‌دار (تمرین ۸ جزوه ۹)',
    question: (
      <span>
        خروجی سه همسایه برابر <InlineMath math="2, 6, 10" /> و وزن‌های متناظر آن‌ها برابر <InlineMath math="3, 2, 1" /> است. پیش‌بینی ساده و وزن‌دار به‌ترتیب کدام‌اند؟
      </span>
    ),
    options: [
      'ساده: ۶  |  وزن‌دار: ۲۸/۶ ≈ ۴٫۶۶۷',
      'ساده: ۶  |  وزن‌دار: ۶',
      'ساده: ۱۸  |  وزن‌دار: ۲۸',
      'ساده: ۴٫۶۶۷  |  وزن‌دار: ۶',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="\hat y_{\text{simple}}=\frac{2+6+10}{3}=6, \qquad \hat y_{\text{weighted}}=\frac{3(2)+2(6)+1(10)}{3+2+1}=\frac{28}{6}\approx 4.667" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          وزن بیشتر عدد ۲ میانگین وزن‌دار را به سمت پایین می‌کشد.
        </p>
      </div>
    ),
  },
  {
    id: 'q-ib9',
    groupId: 'instance-based',
    topicLabel: 'تصمیم طبقه‌بند مولد بیزی (تمرین ۹ جزوه ۹)',
    question: (
      <span>
        در نقطه <InlineMath math="x" />، چگالی تخمینی کلاس A برابر ۰٫۵ با احتمال پیشین <InlineMath math="P(A)=0.3" />، و چگالی کلاس B برابر ۰٫۳ با <InlineMath math="P(B)=0.7" /> است. طبقه‌بند بیزی کدام کلاس را برمی‌گزیند؟
      </span>
    ),
    options: [
      'کلاس B (امتیاز ۰٫۲۱ در برابر ۰٫۱۵ برای A)',
      'کلاس A (چون چگالی ۰٫۵ بیشتر از ۰٫۳ است)',
      'هر دو مساوی‌اند',
      'بدون دانستن p(x) امکان تصمیم‌گیری نیست',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="\hat p(x|A)P(A)=0.5\times 0.3=0.15, \qquad \hat p(x|B)P(B)=0.3\times 0.7=0.21" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          مخرج <InlineMath math="p(x)" /> برای مقایسه حذف می‌شود و احتمال پیشین بالاتر کلاس B بر چگالی بیشتر کلاس A غلبه می‌کند.
        </p>
      </div>
    ),
  },
  {
    id: 'q-ib10',
    groupId: 'instance-based',
    topicLabel: 'اثر افزایش σ روی وزن کرنل گوسی (تمرین ۱۰ جزوه ۹)',
    question: (
      <span>
        برای فاصله ثابت <InlineMath math="r=2" />، با افزایش <InlineMath math="\sigma" /> از ۱ به ۲، مقدار وزن گوسی بدون نرمال‌سازی <InlineMath math="\exp(-r^2/(2\sigma^2))" /> چگونه تغییر می‌کند؟
      </span>
    ),
    options: [
      'از e⁻² ≈ 0.1353 به e⁻⁰·⁵ ≈ 0.6065 افزایش می‌یابد (نمونه دور اثر بیشتری می‌گیرد).',
      'از ۰٫۶۰۶۵ به ۰٫۱۳۵۳ کاهش می‌یابد.',
      'ثابت می‌ماند چون فاصله r تغییر نکرده است.',
      'دو برابر می‌شود (به ۰٫۲۷۰۶ می‌رسد).',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="\sigma=1:\; e^{-4/2}=e^{-2}\approx 0.1353, \qquad \sigma=2:\; e^{-4/8}=e^{-0.5}\approx 0.6065" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          توجه: این مربوط به وزن بدون نرمال‌سازی است؛ در چگالی KDE عامل <InlineMath math="1/h^d" /> نیز ضرب می‌شود.
        </p>
      </div>
    ),
  },
  {
    id: 'q-ib11',
    groupId: 'instance-based',
    topicLabel: 'توانایی Extrapolation در رگرسیون کرنلی در برابر خط محلی (تمرین ۱۱ جزوه ۹)',
    question: (
      <span>
        اگر تمام مقادیر خروجی آموزشی <InlineMath math="y_i" /> بین ۱۰ و ۲۰ باشند، آیا Kernel Regression با وزن‌های مثبت می‌تواند مقدار ۳۰ را پیش‌بینی کند؟
      </span>
    ),
    options: [
      'خیر؛ میانگین وزن‌دار همیشه در [۱۰، ۲۰] می‌ماند (خط محلی می‌تواند بیرون پیش‌بینی کند ولی صحتش تضمینی نیست).',
      'بله؛ اگر پهنای کرنل h خیلی کوچک باشد مقدار ۳۰ تولید می‌شود.',
      'بله؛ مخرج فرمول Nadaraya-Watson اجازه خروج از بازه را می‌دهد.',
      'خیر؛ حتی Locally Weighted Linear Regression هم در [۱۰، ۲۰] محصور است.',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="w_i \ge 0,\; \sum w_i > 0 \implies \min_j y_j \le \frac{\sum w_j y_j}{\sum w_j} \le \max_j y_j" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          میانگین محدب هرگز از کمینه و بیشینه مقادیر مشارکت‌کننده خارج نمی‌شود؛ اما خط محلی WLS می‌تواند شیب را ادامه دهد (اگرچه برون‌یابی دور از داده تضمینی ندارد).
        </p>
        <SampleQ30LocalLinearVsKernelExtrapolationDiagram />
      </div>
    ),
  },
  {
    id: 'q-ib12',
    groupId: 'instance-based',
    topicLabel: 'تفاوت Kernel SVM و kNN از نظر پارامتری و Lazy Learning (تمرین ۱۲ جزوه ۹)',
    question: (
      <span>
        چرا هم Kernel SVM و هم kNN را می‌توان Non-parametric دانست، اما معمولاً فقط kNN یک Lazy Learner محسوب می‌شود؟
      </span>
    ),
    options: [
      'در Kernel SVM تعداد Support Vectorها می‌تواند با داده رشد کند ولی αᵢها در آموزش بهینه می‌شوند؛ در kNN محاسبات اصلی به زمان پیش‌بینی موکول می‌شود.',
      'چون Kernel SVM از داده آموزشی در زمان پیش‌بینی استفاده نمی‌کند و فقط یک بردار w دارد.',
      'چون kNN مسئله بهینه‌سازی محدب در زمان آموزش حل می‌کند.',
      'چون Kernel SVM هیچ Hyperparameter ندارد.',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="\text{Kernel SVM: }\;\hat y = \operatorname{sign}\!\left(b+\sum_{\alpha_i > 0}\alpha_i y_i K(x, x_i)\right)" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          بنابراین Non-parametric و Lazy Learning مترادف نیستند؛ Linear SVM در بعد ثابت <InlineMath math="d" /> نمایشی Parametric دارد، Kernel SVM ناپارامتری با Training واقعی است و kNN ناپارامتری و تنبل (Lazy) است.
        </p>
      </div>
    ),
  },

  // ==================== PART 14: FEATURE SELECTION (12 Questions) ====================
  {
    id: 'q-fs1',
    groupId: 'feature-selection',
    topicLabel: 'ابعاد ماتریس داده پس از Feature Selection (تمرین ۱ جزوه ۱۰)',
    question: (
      <span>
        یک ماتریس داده دارای ۲۰۰ نمونه (<InlineMath math="N=200" />) و ۱۰۰۰ ویژگی (<InlineMath math="d=1000" />) است. اگر ۱۵ ویژگی را انتخاب کنیم، شکل ماتریس جدید چیست؟
      </span>
    ),
    options: ['200 × 15', '15 × 1000', '200 × 985', '15 × 200'],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="X \in \mathbb{R}^{200 \times 1000} \;\xrightarrow{d'=15}\; X' \in \mathbb{R}^{200 \times 15}" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          انتخاب ویژگی ستون‌ها را کاهش می‌دهد؛ تعداد ردیف‌ها (نمونه‌ها) ثابت می‌ماند.
        </p>
      </div>
    ),
  },
  {
    id: 'q-fs2',
    groupId: 'feature-selection',
    topicLabel: 'تفاوت Feature Selection و Feature Extraction (تمرین ۲ جزوه ۱۰)',
    question: (
      <span>
        اگر ویژگی جدید <InlineMath math="z = x_1 + x_2" /> را بسازیم و به‌عنوان ورودی مدل استفاده کنیم، این کار Feature Selection است یا Feature Extraction؟
      </span>
    ),
    options: [
      'Feature Extraction؛ چون یک ویژگی ترکیبی جدید ساخته‌ایم.',
      'Feature Selection؛ چون فقط از x₁ و x₂ استفاده کرده‌ایم.',
      'Univariate Filter؛ چون دو متغیر را مقایسه کرده‌ایم.',
      'Consistency Check؛ چون مقادیر جمع شده‌اند.',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="[x_1, x_2] \longrightarrow [z = x_1 + x_2]\quad (\text{ویژگی جدید با تبدیل})" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          در Feature Selection فقط ستون‌های اصلی دست‌نخورده انتخاب می‌شوند، اما ساخت ترکیب یا تبدیل از ویژگی‌های قبلی Feature Extraction است.
        </p>
      </div>
    ),
  },
  {
    id: 'q-fs3',
    groupId: 'feature-selection',
    topicLabel: 'رتبه‌بندی با قدرمطلق ضریب پیرسون (تمرین ۳ جزوه ۱۰)',
    question: (
      <span>
        ضریب همبستگی پیرسون سه ویژگی با هدف به‌ترتیب <InlineMath math="0.4" />، <InlineMath math="-0.9" /> و <InlineMath math="0.1" /> است. اگر فقط بر اساس قدرت رابطه خطی انتخاب کنیم، کدام ویژگی بهتر است؟
      </span>
    ),
    options: [
      'ویژگی دوم (زیرا |-0.9| = 0.9 بزرگ‌ترین است)',
      'ویژگی اول (زیرا ۰٫۴ مثبت و بزرگ‌تر است)',
      'ویژگی سوم (زیرا نزدیک به صفر و کم‌نویز است)',
      'ویژگی دوم باید حتماً حذف شود چون علامتش منفی است',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="\text{Score}(X_k) = |r_k| \implies |-0.9| = 0.9 &gt; |0.4| &gt; |0.1|" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          رابطه خطی منفی قوی نیز به اندازه رابطه مثبت قوی برای پیش‌بینی هدف مفید است، پس قدرمطلق (یا مربع) <InlineMath math="r" /> ملاک است.
        </p>
      </div>
    ),
  },
  {
    id: 'q-fs4',
    groupId: 'feature-selection',
    topicLabel: 'آیا صفر بودن پیرسون استقلال را تضمین می‌کند؟ (تمرین ۴ جزوه ۱۰)',
    question: (
      <span>
        آیا صفر شدن ضریب همبستگی پیرسون (<InlineMath math="r = 0" />) استقلال آماری دو متغیر را تضمین می‌کند؟
      </span>
    ),
    options: [
      'خیر؛ مثلاً در رابطه غیرخطی Y = X² با X متقارن، r = 0 است ولی وابستگی کامل وجود دارد.',
      'بله؛ r = 0 همیشه معادل استقلال کامل است و MI نیز صفر می‌شود.',
      'بله؛ فقط برای متغیرهای پیوسته همواره استقلال را نتیجه می‌دهد.',
      'خیر؛ زیرا r همیشه مثبت است.',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="X \in \{-2,-1,1,2\},\; Y=X^2 \implies r(X,Y)=0, \quad\text{ولی}\quad I(X;Y)=1\text{ bit}" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          ضریب پیرسون تنها نبود رابطه <em>خطی</em> را نشان می‌دهد، نه نبود روابط غیرخطی.
        </p>
      </div>
    ),
  },
  {
    id: 'q-fs5',
    groupId: 'feature-selection',
    topicLabel: 'محاسبه Mutual Information از روی Conditional Entropy (تمرین ۵ جزوه ۱۰)',
    question: (
      <span>
        اگر متغیر هدف <InlineMath math="Y" /> دودویی متعادل (<InlineMath math="50\% / 50\%" />) باشد و آنتروپی شرطی <InlineMath math="H(Y\mid X) = 0.3\text{ bit}" /> باشد، مقدار <InlineMath math="I(X; Y)" /> چقدر است؟
      </span>
    ),
    options: ['۰٫۷ bit', '۰٫۳ bit', '۱٫۳ bit', '۰٫۵ bit'],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="H(Y)=1\text{ bit} \implies I(X;Y) = H(Y) - H(Y\mid X) = 1 - 0.3 = 0.7\text{ bit}" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
      </div>
    ),
  },
  {
    id: 'q-fs6',
    groupId: 'feature-selection',
    topicLabel: 'واگرایی دوطرفه KL هنگام تساوی توزیع‌های شرطی (تمرین ۶ جزوه ۱۰)',
    question: (
      <span>
        اگر دو توزیع شرطی <InlineMath math="P(X_k\mid Y=1)" /> و <InlineMath math="Q(X_k\mid Y=-1)" /> کاملاً یکسان باشند، معیار KL دوطرفه <InlineMath math="d(k) = D_{KL}(P\Vert Q) + D_{KL}(Q\Vert P)" /> چقدر است؟
      </span>
    ),
    options: ['۰', '۱', '۲', 'نامتناهی'],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="P = Q \implies \log_2 \frac{p(x)}{q(x)} = \log_2 1 = 0 \implies d(k) = 0" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          برابر بودن توزیع شرطی در دو کلاس یعنی ویژگی به‌تنهایی قدرت تفکیک کلاس‌ها را ندارد (البته ممکن است هنوز در ترکیب با ویژگی‌های دیگر مفید باشد).
        </p>
      </div>
    ),
  },
  {
    id: 'q-fs7',
    groupId: 'feature-selection',
    topicLabel: 'شکست Univariate MI در تعامل XOR (تمرین ۷ جزوه ۱۰)',
    question: (
      <span>
        در مسئله XOR (<InlineMath math="Y = X_1 \oplus X_2" />)، چرا حذف هر دو ویژگی با فیلتر تک‌متغیره Univariate MI اشتباه است؟
      </span>
    ),
    options: [
      'چون MI منفرد هر کدام صفر است ولی MI مشترک هر دو با هم برابر ۱ bit است.',
      'چون MI منفرد هر کدام برابر ۱ است ولی با هم صفر می‌شوند.',
      'چون در XOR ضریب پیرسون همیشه ۱ می‌شود.',
      'چون Univariate MI همیشه تمام ویژگی‌ها را نگه می‌دارد.',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="I(X_1;Y)=0,\quad I(X_2;Y)=0, \quad\text{ولی}\quad I((X_1,X_2);Y)=H(Y)-0=1\text{ bit}" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          ارزیابی مستقل ستون‌ها تعامل‌های مکمل (Interaction) را نمی‌بیند.
        </p>
        <SampleQ31PearsonNonlinearAndXorDiagram />
      </div>
    ),
  },
  {
    id: 'q-fs8',
    groupId: 'feature-selection',
    topicLabel: 'تعداد کل زیرمجموعه‌ها و ترکیب k از d (تمرین ۸ جزوه ۱۰)',
    question: (
      <span>
        برای <InlineMath math="d=8" /> ویژگی، در کل چند زیرمجموعه (شامل مجموعه تهی) داریم و اگر بخواهیم دقیقاً <InlineMath math="k=3" /> ویژگی انتخاب کنیم چند حالت وجود دارد؟
      </span>
    ),
    options: [
      'کل زیرمجموعه‌ها: ۲۵۶  |  انتخاب دقیقاً ۳ ویژگی: ۵۶',
      'کل زیرمجموعه‌ها: ۶۴  |  انتخاب دقیقاً ۳ ویژگی: ۲۴',
      'کل زیرمجموعه‌ها: ۲۵۵  |  انتخاب دقیقاً ۳ ویژگی: ۳۳۶',
      'کل زیرمجموعه‌ها: ۵۱۲  |  انتخاب دقیقاً ۳ ویژگی: ۵۶',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="2^8 = 256, \qquad \binom{8}{3} = \frac{8 \times 7 \times 6}{3!} = 56" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
      </div>
    ),
  },
  {
    id: 'q-fs9',
    groupId: 'feature-selection',
    topicLabel: 'تعداد ارزیابی‌ها در Sequential Forward Selection (تمرین ۹ جزوه ۱۰)',
    question: (
      <span>
        الگوریتم SFS با <InlineMath math="d=5" /> ویژگی و هدف انتخاب <InlineMath math="k=2" /> ویژگی، چند بار زیرمجموعه را ارزیابی می‌کند (و با CV سه‌فولد چند fit انجام می‌شود)؟
      </span>
    ),
    options: [
      '۹ ارزیابی (و با CV سه‌فولد، ۲۷ fit برای ارزیابی‌ها)',
      '۱۰ ارزیابی (و با CV سه‌فولد، ۳۰ fit)',
      '۳۲ ارزیابی (تمام فضای جست‌وجو)',
      '۵ ارزیابی (فقط گام اول)',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="\frac{k(2d-k+1)}{2} = \frac{2(10-2+1)}{2} = 5 + 4 = 9 \implies 9 \times 3 = 27\text{ fits}" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
      </div>
    ),
  },
  {
    id: 'q-fs10',
    groupId: 'feature-selection',
    topicLabel: 'تشخیص روش Wrapper از روی نقش مدل (تمرین ۱۰ جزوه ۱۰)',
    question: (
      <span>
        چرا آموزش دادن SVM روی هر زیرمجموعه پیشنهادی و انتخاب زیرمجموعه دارای بیشترین Accuracy، در دسته روش‌های Wrapper قرار می‌گیرد؟
      </span>
    ),
    options: [
      'زیرا امتیاز هر زیرمجموعه مستقیماً به عملکرد یک طبقه‌بند (SVM) وابسته است.',
      'زیرا معیار امتیازدهی کاملاً مستقل از مدل و فقط آماری است.',
      'زیرا SVM همیشه از جریمه L1 برای صفر کردن وزن‌ها استفاده می‌کند.',
      'زیرا این روش تنها یک ویژگی را در هر لحظه می‌سنجد.',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="\text{Candidate Subset} \longrightarrow \text{Train Classifier (SVM)} \longrightarrow \text{Validation Score}" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
      </div>
    ),
  },
  {
    id: 'q-fs11',
    groupId: 'feature-selection',
    topicLabel: 'خطای Data Leakage هنگام انتخاب ویژگی قبل از CV (تمرین ۱۱ جزوه ۱۰)',
    question: (
      <span>
        اگر ابتدا روی کل Dataset و با استفاده از Labelها مقدار Mutual Information را محاسبه و ستون‌ها را انتخاب کنیم و <em>سپس</em> Cross-validation اجرا کنیم، چه ایرادی رخ می‌دهد؟
      </span>
    ),
    options: [
      'Data Leakage؛ زیرا اطلاعات برچسب‌های Validation وارد انتخاب ویژگی شده و باید selector داخل هر Fold fit شود.',
      'هیچ ایرادی ندارد چون فقط ستون‌ها انتخاب شده‌اند و هنوز مدل آموزش ندیده است.',
      'باعث Underfitting شدید مدل می‌شود.',
      'تعداد نمونه‌های Validation را نصف می‌کند.',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="\text{CV Fold: }\; \text{Selector.fit}(X_{\text{train}}, y_{\text{train}}) \longrightarrow \text{Transform}(X_{\text{val}})" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <SampleQ32SfsTraceAndLeakagePipelineDiagram />
      </div>
    ),
  },
  {
    id: 'q-fs12',
    groupId: 'feature-selection',
    topicLabel: 'مقایسه امتیاز CV بین Wrapper و Filter (تمرین ۱۲ جزوه ۱۰)',
    question: (
      <span>
        اگر یک روش Wrapper در Cross-validation امتیاز ۰٫۹۵ و یک روش Filter امتیاز ۰٫۹۳ بگیرد، آیا Wrapper قطعاً در دنیای واقعی (داده ندیده) بهتر عمل خواهد کرد؟
      </span>
    ),
    options: [
      'خیر؛ اختلاف ممکن است ناشی از تغییرپذیری نمونه‌گیری یا بیش‌برازش انتخاب بین گزینه‌های زیاد باشد و ارزیابی مستقل Test لازم است.',
      'بله؛ Wrapper همیشه به‌طور قطعی از Filter دقیق‌تر است.',
      'بله؛ چون Cross-validation به طور کامل جلوی هر نوع Overfitting را می‌گیرد.',
      'خیر؛ Filter همیشه بهینه‌تر از Wrapper است.',
    ],
    correctIndex: 0,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <MathBlock math="\text{CV Score(Wrapper)} &gt; \text{CV Score(Filter)} \;\not\!\!\implies\; \text{Guaranteed Better on True Distribution}" />
        </KeyFormulaBox>
        <p><strong>پاسخ صحیح: گزینه «الف».</strong></p>
        <p>
          طبق صفحه ۲۷ اسلایدها، CV خطر Overfitting را کاهش می‌دهد ولی آن را حذف نمی‌کند؛ جست‌وجوی گسترده روی یک CV ثابت می‌تواند به همان CV بیش‌برازش کند.
        </p>
      </div>
    ),
  },
];




