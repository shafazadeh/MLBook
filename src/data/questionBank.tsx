import React from 'react';
import { InlineMath, MathBlock } from '../components/MathText';
import {
  SampleQ1Diagram,
  SampleQ2Diagram,
  SampleQ3Diagram,
  SampleQ4Diagram,
  SampleQ5Diagram,
  SampleQ6Diagram,
} from '../components/diagrams/SampleQuestionsDiagrams';

export interface QuestionItem {
  id: string;
  groupId: 'foundations' | 'linear-gd' | 'multivariate-normal' | 'probabilistic-ml';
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
      <span key="o0" dir="ltr" className="font-mono">θ₁ = 0.6 , J = 0.48</span>,
      <span key="o1" dir="ltr" className="font-mono">θ₁ = -0.6 , J = 7.68</span>,
      <span key="o2" dir="ltr" className="font-mono">θ₁ = 0.3 , J = 1.47</span>,
      <span key="o3" dir="ltr" className="font-mono">θ₁ = 1.0 , J = 0.00</span>,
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
      <span key="o0" dir="ltr" className="font-mono">x₀ = 0 , h(x) = 2</span>,
      <span key="o1" dir="ltr" className="font-mono">x₀ = 1 , h(x) = 4</span>,
      <span key="o2" dir="ltr" className="font-mono">x₀ = 1 , h(x) = 10</span>,
      <span key="o3" dir="ltr" className="font-mono">x₀ = 2 , h(x) = 6</span>,
    ],
    correctIndex: 1,
    solution: (
      <div className="space-y-3.5 text-[16px] text-slate-800 leading-8">
        <KeyFormulaBox>
          <div>
            ۱) قانون ثابت هم‌ارزی برداری: همیشه <InlineMath math="x_0 = 1" /> قرار می‌دهیم تا <InlineMath math="\theta_0 x_0 = \theta_0" /> باقی بماند.
          </div>
          <div>
            ۲) فرمول ضرب داخلی برداری: <InlineMath math="h_\theta(x) = \theta^T x = \theta_0 x_0 + \theta_1 x_1 + \theta_2 x_2" />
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
      <span key="o0" dir="ltr" className="font-mono">θ₀ = 2 , θ₁ = 1</span>,
      <span key="o1" dir="ltr" className="font-mono">θ₀ = 1 , θ₁ = 2</span>,
      <span key="o2" dir="ltr" className="font-mono">θ₀ = 1 , θ₁ = 1</span>,
      <span key="o3" dir="ltr" className="font-mono">θ₀ = 0 , θ₁ = 2.5</span>,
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
];
