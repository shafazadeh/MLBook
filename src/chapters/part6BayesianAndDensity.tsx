import React from 'react';
import { Lesson } from './types';
import { InlineMath, MathBlock } from '../components/MathText';
import { MathHint } from '../components/MathHint';
import { CheatSheetCardDeck } from '../components/CheatSheetCardDeck';
import {
  DensityAndMleShiftSim,
  MleDistributionsSim,
  MapAndBetaConjugateSim,
  BayesianPredictiveComparatorSim,
} from '../components/diagrams/BayesianDensityDiagrams';

export const part6Lessons: Lesson[] = [
  {
    id: 'density-estimation-and-mle',
    number: 19,
    title: 'برآورد چگالی و تعریف جامع MLE',
    groupId: 'bayesian-density',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <p>
          در بخش چهارم با ایده اولیه درستنمایی در رگرسیون خطی و پرتاب سکه آشنا شدیم. اکنون در این بخش به شکل جامع و نظام‌مند وارد قلب <strong>مدل‌های آماری، برآورد چگالی احتمال</strong> و سه پارادایم بزرگ تخمین پارامتر یعنی <strong>MLE</strong>، <strong>MAP</strong> و <strong>استنتاج بیزی کامل</strong> می‌شویم.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۱. مقدمه و ارتباط بین یادگیری و آمار
        </h2>
        <p>
          در مسائل یادگیری ماشین، هدف اصلی مدل‌سازی فرآیندهای تولید داده است. ما می‌توانیم <strong>مدل هدف</strong> در مسائل یادگیری را به عنوان یک <strong>مدل آماری</strong> در نظر بگیریم. هنگامی که یک مجموعه داده مشخص (<InlineMath math="\mathcal{D}" />) و یک هدف زیربنایی (مدل آماری) داریم، روش‌های برآورد و تخمین تلاش می‌کنند تا پارامترهای مدل هدف را با استفاده از اطلاعات موجود در داده‌های مشاهداتی تخمین بزنند.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۲. مفهوم برآورد چگالی و رویکرد پارامتریک در برابر ناپارامتریک
        </h2>
        <p>
          یکی از بنیادین‌ترین مسائل در آمار و یادگیری ماشین، <strong>برآورد چگالی احتمال (Probability Density Function یا PDF)</strong> است. فرض کنید مجموعه‌ای از نقطه‌داده‌ها به صورت زیر داریم که از یک توزیع ناشناخته نمونه‌برداری شده‌اند:
        </p>
        <MathBlock math="\mathcal{D} = \{x^{(1)}, x^{(2)}, \dots, x^{(N)}\} = \{x^{(i)}\}_{i=1}^{N}" />
        <p>
          هدف، تخمین تابع چگالی احتمال <InlineMath math="p(x)" /> بر اساس این نمونه‌هاست. به طور کلی، رویکردهای برآورد چگالی به دو دسته تقسیم می‌شوند:
        </p>
        <ol className="list-decimal pr-6 space-y-2.5">
          <li>
            <strong>رویکرد پارامتریک (Parametric Approach):</strong>
            <ul className="list-disc pr-6 mt-1.5 space-y-1">
              <li>در این روش، یک فرم تابعی مشخص با تعداد محدودی پارامتر برای تابع چگالی احتمال فرض می‌شود (مثلاً فرض می‌کنیم داده‌ها از توزیع نرمال پیروی می‌کنند).</li>
              <li>پارامترهای مدل با <strong>فیت کردن (Fit کردن)</strong> مدل بر روی مجموعه داده بهینه‌سازی می‌شوند.</li>
            </ul>
          </li>
          <li>
            <strong>رویکرد ناپارامتریک یا مبتنی بر نمونه (Nonparametric / Instance-based Approach):</strong>
            <ul className="list-disc pr-6 mt-1.5 space-y-1">
              <li>هیچ مدل پارامتریک مشخصی پیش‌فرض گرفته نمی‌شود.</li>
              <li>شکل تابع چگالی احتمال به طور کامل و مستقیم توسط خود داده‌ها تعیین می‌شود.</li>
            </ul>
          </li>
        </ol>

        <p>
          در رویکرد پارامتریک، هدف ما <strong>تخمین پارامترهای یک توزیع آماری</strong> از روی مجموعه داده آموزشی <InlineMath math="\mathcal{D} = \{x^{(1)}, \dots, x^{(N)}\}" /> است؛ جایی که هر نمونه <InlineMath math="x^{(i)}" /> به صورت <strong>مستقل و هم‌توزیع (i.i.d. مخفف Independent and Identically Distributed)</strong> از یکدیگر نمونه‌برداری شده‌اند. دو سؤال کلیدی در اینجا مطرح است:
        </p>
        <ul className="list-disc pr-6 space-y-1.5">
          <li>چگونه پارامتر مدل یعنی <InlineMath math="\theta" /> را به صورت یک بردار یا مقدار مشخص نمایش دهیم؟</li>
          <li>معیار ما برای انتخاب بهترین تخمین، یعنی <InlineMath math="\hat{\theta}" /> یا <InlineMath math="p(\theta)" /> چیست؟</li>
        </ul>

        <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-5 text-[15.5px] text-slate-800 leading-8 space-y-2">
          <div className="font-bold text-amber-900">مثال شهودی (جابجایی منحنی نرمال روی محور داده‌ها):</div>
          <p>
            فرض کنید داده‌های ما روی یک محور یک‌بعدی پراکنده هستند (مثلاً نزدیک عدد ۳). ما مدل فرضی خود را یک توزیع نرمال با میانگین متغیر <InlineMath math="\mu" /> و واریانس ثابت ۱ در نظر می‌گیریم:
          </p>
          <div dir="ltr" className="text-center py-1">
            <InlineMath math="P(x \mid \mu) = \mathcal{N}(x \mid \mu, 1)" />
          </div>
          <p>
            با جابجا کردن مرکز توزیع یعنی میانگین <InlineMath math="\mu" /> روی محور، می‌بینیم که منحنی‌های مختلفی روی داده‌ها قرار می‌گیرند. چالش اصلی این است که کدام مقدار <InlineMath math="\mu" /> بهترین انطباق را با داده‌های مشاهده‌شده دارد؟
          </p>
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۳. تعریف ریاضی و مفهومی بیشماری احتمال (MLE)
        </h2>
        <p>
          روش <strong>بیشماری احتمال (Maximum Likelihood Estimation یا MLE)</strong> یکی از محبوب‌ترین روش‌ها برای برآورد پارامترهای یک مدل آماری است:
        </p>
        <ul className="list-disc pr-6 space-y-2">
          <li>
            <strong>مفهوم شهودی:</strong> بیشماری احتمال (Likelihood) برابر است با احتمال شرطی مشاهدات موجود <InlineMath math="\mathcal{D}" /> به ازای مقادیر مختلف پارامتر <InlineMath math="\theta" />، یعنی <InlineMath math="p(\mathcal{D} \mid \theta)" />.
          </li>
          <li>
            <strong>فرمول تابع احتمال کل با فرض استقلال (i.i.d.):</strong> با فرض اینکه مشاهدات ما مستقل و هم‌توزیع هستند، تابع احتمال کل (Likelihood) به صورت{' '}
            <MathHint
              title="چرا احتمال‌های مستقل در هم ضرب می‌شوند؟"
              explanation={
                <>
                  وقتی نمونه‌ها مستقل از هم باشند (<span dir="ltr">i.i.d.</span>)، شانس رخ دادن هم‌زمان آن‌ها برابر حاصل‌ضرب (<InlineMath math="\prod" />) تک‌تک احتمالاتشان است.
                </>
              }
              mathTopicId="math-sigma-product"
              mathTopicLabel="نماد جمع و حاصل‌ضرب"
            >
              ضرب احتمال تک‌تک نمونه‌ها
            </MathHint>{' '}
            نوشته می‌شود:
            <MathBlock math="p(\mathcal{D} \mid \theta) = \prod_{i=1}^{N} p(x^{(i)} \mid \theta)" />
          </li>
        </ul>
        <p>
          هدف در MLE پیدا کردن پارامتری است که بیشترین سازگاری را با داده‌های مشاهده‌شده داشته باشد؛ یعنی مقداری از <InlineMath math="\theta" /> که تابع احتمال را بیشینه کند:
        </p>
        <MathBlock math="\hat{\theta}_{ML} = \arg\max_{\theta} p(\mathcal{D} \mid \theta)" />

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۴. تابع لگاریتم-بیشماری و شرط بهینگی سراسری
        </h2>
        <p>
          از آنجا که محاسبات مشتق‌گیری و بهینه‌سازی حاصل‌ضرب مقادیر کوچک اعشاری (ضریب احتمال داده‌ها) دشوار و مستعد خطای سرریز عددی به سمت صفر (<strong>Numerical Underflow</strong>) است، از{' '}
          <MathHint
            title="چرا لگاریتم طبیعی ضرب را به جمع تبدیل می‌کند؟"
            explanation={
              <>
                طبق خاصیت <InlineMath math="\ln(a \cdot b) = \ln a + \ln b" />، لگاریتم حاصل‌ضرب را به مجموع تبدیل می‌کند. چون <InlineMath math="\ln" /> یک تابع اکیداً صعودی است، نقطه بیشینه <InlineMath math="\arg\max" /> تغییر نمی‌کند.
              </>
            }
            mathTopicId="math-exp-log-prob"
            mathTopicLabel="نمایی، لگاریتم و مبانی احتمال"
          >
            لگاریتم طبیعی تابع احتمال
          </MathHint>{' '}
          استفاده می‌کنیم. به این تابع، <strong>لگاریتم-بیشماری (Log-Likelihood)</strong> گفته و با <InlineMath math="\mathcal{L}(\theta)" /> نشان می‌دهیم:
        </p>
        <MathBlock math="\mathcal{L}(\theta) = \ln p(\mathcal{D} \mid \theta) = \ln \left(\prod_{i=1}^{N} p(x^{(i)} \mid \theta)\right) = \sum_{i=1}^{N} \ln p(x^{(i)} \mid \theta)" />
        <p>
          طبق خواص لگاریتم، ضرب به جمع تبدیل می‌شود که بهینه‌سازی آن را بسیار ساده‌تر می‌کند. در نتیجه، فرمول برآوردگر بیشماری احتمال (ML) به صورت زیر در می‌آید:
        </p>
        <MathBlock math="\hat{\theta}_{ML} = \arg\max_{\theta} \mathcal{L}(\theta) = \arg\max_{\theta} \sum_{i=1}^{N} \ln p(x^{(i)} \mid \theta)" />
        <p>
          <strong>شرط بهینگی سراسری (Global Optimum):</strong> برای یافتن نقطه بیشینه سراسری در این تابع مقعر، از{' '}
          <MathHint
            title="گرادیان صفر در نقطه بهینه"
            explanation={
              <>
                در قله یک تابع هموار و مقعر، شیب نمودار در تمام جهت‌ها برابر صفر می‌شود (<InlineMath math="\nabla_\theta \mathcal{L}(\theta) = 0" />). با حل این معادله، مقدار بهینه <InlineMath math="\hat{\theta}_{ML}" /> به دست می‌آید.
              </>
            }
            mathTopicId="math-calculus-derivatives"
            mathTopicLabel="مشتق، شیب و گرادیان"
          >
            گرادیان تابع نسبت به پارامتر <InlineMath math="\theta" />
          </MathHint>{' '}
          مشتق گرفته و آن را برابر با صفر قرار می‌دهیم:
        </p>
        <MathBlock math="\nabla_{\theta} \mathcal{L}(\theta) = 0" />
        <p>
          با حل این معادله بر حسب <InlineMath math="\theta" />، مقدار بهینه پارامتر (<InlineMath math="\hat{\theta}_{ML}" />) به دست می‌آید که بهترین توافق را با نمونه‌های مشاهداتی دارد (برای مرور شهود پایه درستنمایی می‌توانید{' '}
          <MathHint
            title="مرور پایه درستنمایی در بخش چهارم"
            explanation="در درس ۱۲ مفهوم تفاوت احتمال و درستنمایی و مثال سکه با جزئیات مقدماتی بررسی شده است."
            lessonId="probability-and-mle"
            lessonLabel="احتمال و بیشینه‌سازی درستنمایی (MLE)"
          >
            درس ۱۲
          </MathHint>{' '}
          را نیز ببینید).
        </p>

        <DensityAndMleShiftSim />
      </div>
    ),
    summaryPoints: [
      <>در برآورد چگالی (PDF)، روش <strong>پارامتریک</strong> فرم تابعی مشخصی (مثل نرمال) با پارامترهای محدود فرض می‌کند، اما روش <strong>ناپارامتریک</strong> شکل چگالی را مستقیماً از روی خود داده‌ها می‌سازد.</>,
      <>با فرض استقلال نمونه‌ها (i.i.d.)، درستنمایی کل برابر حاصل‌ضرب احتمال تک‌تک نمونه‌هاست: <InlineMath math="p(\mathcal{D}\mid\theta) = \prod_{i=1}^N p(x^{(i)}\mid\theta)" />.</>,
      <>برای جلوگیری از سرریز عددی (Underflow) و سادگی مشتق‌گیری، از لگاریتم-بیشماری <InlineMath math="\mathcal{L}(\theta) = \sum_{i=1}^N \ln p(x^{(i)}\mid\theta)" /> استفاده کرده و شرط <InlineMath math="\nabla_\theta \mathcal{L}(\theta) = 0" /> را حل می‌کنیم.</>,
    ],
  },

  {
    id: 'mle-basic-distributions',
    number: 20,
    title: 'برآوردگر MLE در توزیع‌های برنولی، چندجمله‌ای و نرمال',
    groupId: 'bayesian-density',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <p>
          در درس قبل فرمول عمومی MLE یعنی بیشینه‌سازی <InlineMath math="\mathcal{L}(\theta) = \sum_{i=1}^N \ln p(x^{(i)} \mid \theta)" /> را شناختیم. در این درس، این روش را به طور دقیق و تحلیلی برای سه توزیع بسیار پرکاربرد یادگیری ماشین یعنی <strong>برنولی</strong>، <strong>چندجمله‌ای</strong> و <strong>نرمال (گوسی)</strong> استخراج می‌کنیم.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۱. برآوردگر MLE برای توزیع برنولی
        </h2>
        <p>
          فرض کنید یک متغیر تصادفی باینری <InlineMath math="x \in \{0, 1\}" /> داریم که از توزیع برنولی با پارامتر <InlineMath math="\theta \in [0, 1]" /> پیروی می‌کند (مثلاً پرتاب یک سکه که شیر برابر با ۱ با احتمال <InlineMath math="\theta" /> و خط برابر با ۰ با احتمال <InlineMath math="1 - \theta" /> است):
        </p>
        <MathBlock math="p(x \mid \theta) = \theta^x (1 - \theta)^{1-x}" />
        <p>
          فرض کنید یک مجموعه داده شامل <InlineMath math="N" /> مشاهده مستقل و هم‌توزیع داریم: <InlineMath math="\mathcal{D} = \{x^{(1)}, x^{(2)}, \dots, x^{(N)}\}" />. تعداد کل «شیر»ها برابر با <InlineMath math="m = \sum_{i=1}^{N} x^{(i)}" /> و تعداد کل «خط»ها برابر با <InlineMath math="N - m" /> است.
        </p>
        <p><strong>مراحل استخراج تحلیلی پارامتر:</strong></p>
        <ol className="list-decimal pr-6 space-y-2.5">
          <li>
            <strong>تشکیل تابع بیشینگی (Likelihood):</strong>
            <MathBlock math="p(\mathcal{D} \mid \theta) = \prod_{i=1}^{N} p(x^{(i)} \mid \theta) = \prod_{i=1}^{N} \theta^{x^{(i)}} (1 - \theta)^{1 - x^{(i)}} = \theta^{m} (1 - \theta)^{N - m}" />
          </li>
          <li>
            <strong>تشکیل تابع لگاریتم-بیشینگی (Log-Likelihood):</strong>
            <MathBlock math="\ln p(\mathcal{D} \mid \theta) = \sum_{i=1}^{N} \left\{ x^{(i)} \ln \theta + (1 - x^{(i)}) \ln (1 - \theta) \right\} = m \ln \theta + (N - m) \ln (1 - \theta)" />
          </li>
          <li>
            <strong>مشتق‌گیری و صفر قرار دادن شیب:</strong>
            <MathBlock math="\frac{\partial \ln p(\mathcal{D} \mid \theta)}{\partial \theta} = \frac{m}{\theta} - \frac{N - m}{1 - \theta} = 0 \implies m(1 - \theta) = (N - m)\theta \implies m = N\theta" />
          </li>
        </ol>
        <p>در نتیجه، برآوردگر MLE برابر با نسبت فراوانی تجربی موفقیت‌هاست:</p>
        <MathBlock math="\hat{\theta}_{ML} = \frac{\sum_{i=1}^{N} x^{(i)}}{N} = \frac{m}{N}" />

        <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-5 text-[15.5px] text-slate-900 leading-8 space-y-1.5">
          <div className="font-bold text-rose-900">مسئله بیش‌برازش (Overfitting) در MLE با داده‌های اندک:</div>
          <p>
            اگر ۳ بار سکه بیندازیم و هر ۳ بار شیر بیاید (<InlineMath math="\mathcal{D} = \{1, 1, 1\}" />)، مقدار برآوردگر برابر با <InlineMath math="\hat{\theta}_{ML} = \frac{3}{3} = 1" /> می‌شود. این نتیجه ادعا می‌کند که این سکه <strong>هرگز</strong> خط نخواهد آمد! این پدیده نمونه بارز بیش‌برازش روی داده‌های کم‌حجم است؛ زیرا MLE هیچ درک قبلی یا باور پیشینی (Prior Belief) نسبت به ماهیت پدیده ندارد.
          </p>
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۲. برآوردگر MLE برای توزیع چندجمله‌ای
        </h2>
        <p>
          هنگامی که خروجی پدیده تصادفی به جای دو حالت، یکی از <InlineMath math="K" /> حالت مجزا باشد (مانند انداختن یک تاس <InlineMath math="K" /> وجهی)، از نمایش برداری <strong>One-Hot</strong> استفاده می‌کنیم:
        </p>
        <MathBlock math="x = [x_1, \dots, x_K]^T, \qquad x_k \in \{0, 1\}, \qquad \sum_{k=1}^{K} x_k = 1" />
        <p>
          بردار پارامترها به صورت <InlineMath math="\theta = [\theta_1, \dots, \theta_K]^T" /> تعریف می‌شود که در آن <InlineMath math="\theta_k = P(x_k = 1)" /> و روی یک{' '}
          <MathHint
            title="سیمپلکس احتمالی و ضرایب لاگرانژ چیستند؟"
            explanation={
              <>
                چون مجموع احتمالات همه وجوه باید دقیقاً ۱ باشد (<InlineMath math="\sum \theta_k = 1" /> و <InlineMath math="\theta_k \ge 0" />)، بردار <InlineMath math="\theta" /> محدود به سیمپلکس احتمالی است و برای بهینه‌سازی آن از روش ضرایب لاگرانژ استفاده می‌کنیم.
              </>
            }
            mathTopicId="math-bayes-lagrange-integrals"
            mathTopicLabel="قضیه بیز، ضرایب لاگرانژ و انتگرال"
          >
            سیمپلکس احتمالی (<InlineMath math="\sum_{k=1}^{K} \theta_k = 1" />)
          </MathHint>{' '}
          قرار دارد. تابع احتمال برای یک نمونه برابر است با:
        </p>
        <MathBlock math="P(x \mid \theta) = \prod_{k=1}^{K} \theta_k^{x_k}" />
        <p>
          برای <InlineMath math="N" /> نمونه، با تعریف <InlineMath math="N_k = \sum_{i=1}^{N} x_k^{(i)}" /> (تعداد دفعات رخداد حالت <InlineMath math="k" />، به طوری که <InlineMath math="\sum_{k=1}^{K} N_k = N" />):
        </p>
        <MathBlock math="P(\mathcal{D} \mid \theta) = \prod_{k=1}^{K} \theta_k^{N_k} \implies \ln P(\mathcal{D} \mid \theta) = \sum_{k=1}^{K} N_k \ln \theta_k" />
        <p>
          چون شرط تساوی <InlineMath math="\sum_{k=1}^{K} \theta_k = 1" /> برقرار است، بهینه‌سازی را با <strong>روش ضرایب لاگرانژ (Lagrange Multipliers)</strong> انجام می‌دهیم:
        </p>
        <MathBlock math="\mathcal{L}(\theta, \lambda) = \sum_{k=1}^{K} N_k \ln \theta_k + \lambda \left(1 - \sum_{k=1}^{K} \theta_k\right)" />
        <p>مشتق جزئی نسبت به هر <InlineMath math="\theta_k" /> گرفته و مساوی صفر قرار می‌دهیم:</p>
        <MathBlock math="\frac{\partial \mathcal{L}}{\partial \theta_k} = \frac{N_k}{\theta_k} - \lambda = 0 \implies \theta_k = \frac{N_k}{\lambda}" />
        <p>
          با جمع زدن روی تمام <InlineMath math="k" />ها داریم <InlineMath math="\sum_{k=1}^{K} N_k = \lambda \sum_{k=1}^{K} \theta_k \implies N = \lambda(1) \implies \lambda = N" />. بنابراین:
        </p>
        <MathBlock math="\hat{\theta}_k = \frac{\sum_{i=1}^{N} x_k^{(i)}}{N} = \frac{N_k}{N}" />

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۳. برآوردگر MLE برای توزیع نرمال (گوسی)
        </h2>
        <p>
          فرض کنید نمونه‌ها از یک توزیع گاوسی یک‌متغیره با چگالی زیر استخراج شده‌اند:
        </p>
        <MathBlock math="p(x \mid \mu, \sigma^2) = \frac{1}{\sqrt{2\pi}\sigma} \exp\left(-\frac{(x - \mu)^2}{2\sigma^2}\right)" />
        <p>
          با گرفتن لگاریتم طبیعی (یادآوری{' '}
          <MathHint
            title="محاسبه لگاریتم چگالی نرمال"
            explanation={
              <>
                <InlineMath math="\ln(a \cdot e^b) = \ln a + b" />؛ بنابراین ضریب <InlineMath math="\frac{1}{\sqrt{2\pi}\sigma}" /> تبدیل به <InlineMath math="-\ln(\sqrt{2\pi}\sigma)" /> شده و <InlineMath math="\exp(\cdot)" /> حذف می‌شود.
              </>
            }
            mathTopicId="math-exp-log-prob"
            mathTopicLabel="نمایی، لگاریتم و توزیع نرمال"
          >
            لگاریتم تابع نمایی
          </MathHint>
          )، لگاریتم چگالی یک نمونه برابر می‌شود با:
        </p>
        <MathBlock math="\ln p(x^{(i)} \mid \mu, \sigma^2) = -\ln(\sqrt{2\pi}\sigma) - \frac{1}{2\sigma^2}(x^{(i)} - \mu)^2" />

        <p><strong>حالت الف: واریانس <InlineMath math="\sigma^2" /> معلوم و میانگین <InlineMath math="\mu" /> نامعلوم</strong></p>
        <MathBlock math="\frac{\partial \mathcal{L}(\mu)}{\partial \mu} = \sum_{i=1}^{N} \frac{1}{\sigma^2}(x^{(i)} - \mu) = 0 \implies \sum_{i=1}^{N} (x^{(i)} - \mu) = 0 \implies \hat{\mu}_{ML} = \frac{1}{N}\sum_{i=1}^{N} x^{(i)}" />

        <p><strong>حالت ب: هم میانگین <InlineMath math="\mu" /> و هم انحراف معیار <InlineMath math="\sigma" /> نامعلوم (<InlineMath math="\theta = [\mu, \sigma]" />)</strong></p>
        <p>با صفر قرار دادن گرادیان نسبت به هر دو متغیر (<InlineMath math="\nabla_\theta \mathcal{L} = 0" />) داریم:</p>
        <MathBlock math="\frac{\partial \mathcal{L}(\mu, \sigma)}{\partial \mu} = 0 \implies \hat{\mu}_{ML} = \frac{1}{N}\sum_{i=1}^{N} x^{(i)}" />
        <MathBlock math="\frac{\partial \mathcal{L}(\mu, \sigma)}{\partial \sigma} = 0 \implies \hat{\sigma}_{ML}^2 = \frac{1}{N}\sum_{i=1}^{N} (x^{(i)} - \hat{\mu}_{ML})^2" />
        <p>
          نکته مهم در برآورد واریانس MLE این است که در مخرج کسر عدد <InlineMath math="N" /> ظاهر می‌شود (نه <InlineMath math="N - 1" />)، به همین دلیل برآوردگر <InlineMath math="\hat{\sigma}_{ML}^2" /> یک برآوردگر <strong>اریب (Biased)</strong> است که واریانس واقعی را اندکی کمتر تخمین می‌زند، هرچند با افزایش <InlineMath math="N \to \infty" /> به سمت مقدار واقعی میل می‌کند.
        </p>

        <MleDistributionsSim />
      </div>
    ),
    summaryPoints: [
      <>در توزیع برنولی، <InlineMath math="\hat{\theta}_{ML} = \frac{m}{N}" /> است؛ در داده‌های اندک (مثل ۳ بار شیر پیاپی <InlineMath math="\mathcal{D}=\{1,1,1\}" />) خروجی <InlineMath math="\hat{\theta}_{ML}=1" /> می‌شود که نمونه بارز <strong>Overfitting</strong> است.</>,
      <>در توزیع چندجمله‌ای با بردار One-Hot و قید <InlineMath math="\sum_{k=1}^K \theta_k = 1" />، روش ضرایب لاگرانژ به برآورد <InlineMath math="\hat{\theta}_k = \frac{N_k}{N}" /> می‌رسد.</>,
      <>در توزیع نرمال، میانگین MLE برابر میانگین نمونه‌ای <InlineMath math="\hat{\mu}_{ML} = \frac{1}{N}\sum x^{(i)}" /> و واریانس MLE برابر <InlineMath math="\hat{\sigma}_{ML}^2 = \frac{1}{N}\sum (x^{(i)} - \hat{\mu}_{ML})^2" /> (با مخرج <InlineMath math="N" /> و اریب) است.</>,
    ],
  },

  {
    id: 'map-and-conjugate-priors',
    number: 21,
    title: 'تخمین بیشینه‌احتمال پسین (MAP) و پیشین مزدوج بتا',
    groupId: 'bayesian-density',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <p>
          در درس قبل دیدیم که MLE در نمونه‌های اندک (مثل ۳ بار شیر آمدن پیاپی) ممکن است دچار بیش‌برازش شدید شود زیرا هیچ باور اولیه‌ای درباره پارامتر ندارد. راه‌حل این مشکل، وارد کردن دانش یا باور قبلی به کمک <strong>تخمین بیشینه‌احتمال پسین (MAP)</strong> است.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۱. تعریف MAP و قضیه بیز
        </h2>
        <p>
          روش MLE تنها به داده‌های مشاهده‌شده نگاه می‌کند. در مقابل، <strong>تخمین بیشینه‌احتمال پسین (Maximum A Posteriori یا MAP)</strong> به ما امکان می‌دهد یک <strong>توزیع پیشین (Prior Distribution)</strong> موسوم به <InlineMath math="p(\theta)" /> را که نشان‌دهنده دانش یا باور قبلی ما درباره پارامترهاست وارد مدل کنیم. طبق{' '}
          <MathHint
            title="قضیه بیز و علت حذف مخرج p(D)"
            explanation={
              <>
                در کسر <InlineMath math="\frac{p(\mathcal{D}\mid\theta)p(\theta)}{p(\mathcal{D})}" />، مخرج به پارامتر <InlineMath math="\theta" /> بستگی ندارد و فقط نقش عدد ثابت نرمال‌ساز را دارد؛ پس برای بیشینه‌سازی روی <InlineMath math="\theta" /> کافی است صورت کسر را بیشینه کنیم.
              </>
            }
            mathTopicId="math-bayes-lagrange-integrals"
            mathTopicLabel="قضیه بیز و نماد تناسب"
          >
            قضیه بیز
          </MathHint>
          :
        </p>
        <MathBlock math="p(\theta \mid \mathcal{D}) = \frac{p(\mathcal{D} \mid \theta) \, p(\theta)}{p(\mathcal{D})} \propto p(\mathcal{D} \mid \theta) \, p(\theta)" />
        <p>
          چون مخرج کسر (<InlineMath math="p(\mathcal{D})" />) به <InlineMath math="\theta" /> وابستگی ندارد، تخمین‌گر MAP نقطه‌ای است که تابع <strong>پسین (Posterior)</strong> را بیشینه کند:
        </p>
        <MathBlock math="\hat{\theta}_{MAP} = \arg\max_{\theta} p(\theta \mid \mathcal{D}) = \arg\max_{\theta} \left[ p(\mathcal{D} \mid \theta) \, p(\theta) \right] = \arg\max_{\theta} \left[ \ln p(\mathcal{D} \mid \theta) + \ln p(\theta) \right]" />
        <p>
          می‌بینیم که صورت لگاریتمی MAP دقیقاً مانند MLE است، با این تفاوت که جمله <InlineMath math="\ln p(\theta)" /> نیز به عنوان باور پیشین (یا نوعی جمله جریمه/منظم‌ساز) وارد بهینه‌سازی می‌شود.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۲. تخمین MAP برای میانگین گاوسی با پیشین گاوسی
        </h2>
        <p>
          فرض کنید داده‌ها از توزیع نرمال <InlineMath math="p(x \mid \mu) \sim \mathcal{N}(\mu, \sigma^2)" /> با واریانس معلوم <InlineMath math="\sigma^2" /> می‌آیند. باور پیشین ما درباره میانگین <InlineMath math="\mu" /> نیز خودش یک توزیع نرمال است:
        </p>
        <MathBlock math="p(\mu) \sim \mathcal{N}(\mu_0, \sigma_0^2)" />
        <p>
          که در آن <InlineMath math="\mu_0" /> میانگین اولیه و <InlineMath math="\sigma_0^2" /> عدم قطعیت اولیه ماست. با مشتق‌گیری از لگاریتم عبارت پسین:
        </p>
        <MathBlock math="\frac{d}{d\mu} \left[ \ln p(\mu) + \sum_{i=1}^{N} \ln p(x^{(i)} \mid \mu) \right] = 0" />
        <MathBlock math="-\frac{1}{\sigma_0^2}(\mu - \mu_0) + \sum_{i=1}^{N} \frac{1}{\sigma^2}(x^{(i)} - \mu) = 0" />
        <p>با ساده‌سازی جبری، تخمین‌گر MAP به دست می‌آید:</p>
        <MathBlock math="\hat{\mu}_{MAP} = \frac{\mu_0 + \frac{\sigma_0^2}{\sigma^2} \sum_{i=1}^{N} x^{(i)}}{1 + \frac{\sigma_0^2}{\sigma^2} N} = \frac{\frac{\sigma^2}{N}}{\sigma_0^2 + \frac{\sigma^2}{N}}\mu_0 + \frac{\sigma_0^2}{\sigma_0^2 + \frac{\sigma^2}{N}}\hat{\mu}_{ML} = \frac{\sigma^2}{N\sigma_0^2 + \sigma^2}\mu_0 + \frac{N\sigma_0^2}{N\sigma_0^2 + \sigma^2}\hat{\mu}_{ML}" />
        <p>
          این رابطه را می‌توان بسیار زیباتر بر حسب <strong>دقت‌ها (Precision)</strong> یعنی عکس واریانس (<InlineMath math="\lambda_D = \frac{N}{\sigma^2}" /> و <InlineMath math="\lambda_0 = \frac{1}{\sigma_0^2}" />) نوشت:
        </p>
        <MathBlock math="\hat{\mu}_{MAP} = \frac{\frac{N}{\sigma^2}\hat{\mu}_{ML} + \frac{1}{\sigma_0^2}\mu_0}{\frac{N}{\sigma^2} + \frac{1}{\sigma_0^2}}" />
        <p>
          به زبان ساده، برآورد MAP میانگین وزن‌دار میانگین پیشین <InlineMath math="\mu_0" /> و میانگین داده‌ها <InlineMath math="\hat{\mu}_{ML}" /> است که وزن هرکدام متناسب با دقت آن (عکس واریانس) تعیین می‌شود!
        </p>
        <p><strong>تحلیل رفتار حدی:</strong></p>
        <ol className="list-decimal pr-6 space-y-1.5">
          <li>
            اگر تعداد داده‌ها بسیار زیاد شود (<InlineMath math="N \to \infty" />) یا واریانس پیشین بسیار بزرگ باشد (<InlineMath math="\sigma_0^2 \gg \sigma^2" />)، اثر باور پیشین محو شده و تخمین MAP دقیقاً بر تخمین MLE منطبق می‌شود:
            <MathBlock math="\lim_{N \to \infty} \hat{\mu}_{MAP} = \hat{\mu}_{ML}" />
          </li>
          <li>
            اگر داده‌ای نداشته باشیم (<InlineMath math="N = 0" />)، تخمین‌گر صرفاً همان میانگین پیشین خواهد بود: <InlineMath math="\hat{\mu}_{MAP} = \mu_0" />.
          </li>
        </ol>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۳. توزیع‌های پیشین مزدوج و پیشین مزدوج برنولی (توزیع بتا)
        </h2>
        <p>
          توزیع پیشینی را <strong>مزدوج (Conjugate)</strong> برای یک تابع احتمال می‌نامند اگر توزیع پسین به‌دست‌آمده، متعلق به همان خانواده توزیع پیشین باشد:
        </p>
        <MathBlock math="\forall \alpha, \mathcal{D} \quad \exists \alpha' : \quad P(\theta \mid \alpha') \propto P(\mathcal{D} \mid \theta) \, P(\theta \mid \alpha)" />
        <p>این خاصیت فرمول‌بندی تحلیلی را به شدت ساده کرده و نیاز به انتگرال‌گیری‌های پیچیده را از بین می‌برد.</p>

        <p><strong>پیشین مزدوج برای توزیع برنولی: توزیع بتا (Beta)</strong></p>
        <p>برای یک پارامتر <InlineMath math="\theta \in [0, 1]" />، توزیع بتا به صورت زیر تعریف می‌شود:</p>
        <MathBlock math="\text{Beta}(\theta \mid \alpha_1, \alpha_0) = \frac{\Gamma(\alpha_1 + \alpha_0)}{\Gamma(\alpha_1)\Gamma(\alpha_0)} \theta^{\alpha_1 - 1}(1 - \theta)^{\alpha_0 - 1} \propto \theta^{\alpha_1 - 1}(1 - \theta)^{\alpha_0 - 1}" />
        <p>
          در این فرمول،{' '}
          <MathHint
            title="تابع گاما Γ و تفاوت امید ریاضی و مد"
            explanation={
              <>
                تابع <InlineMath math="\Gamma(n)=(n-1)!" /> ثابت نرمال‌سازی مساحت بتا (معادل <InlineMath math="\frac{1}{B(\alpha_1,\alpha_0)}" />) را می‌سازد. همچنین برای یک توزیع نامتقارن، محل قله (مد) با میانگین انتگرالی (امید ریاضی) کمی متفاوت است.
              </>
            }
            mathTopicId="math-bayes-lagrange-integrals"
            mathTopicLabel="تابع گاما، امید ریاضی و مد"
          >
            ثابت نرمال‌ساز <InlineMath math="\Gamma" />
          </MathHint>{' '}
          مساحت کل زیر نمودار را برابر ۱ می‌کند و دو ویژگی کلیدی توزیع بتا عبارتند از:
        </p>
        <ul className="list-disc pr-6 space-y-1.5">
          <li><strong>امید ریاضی:</strong> <InlineMath math="\mathbb{E}[\theta] = \frac{\alpha_1}{\alpha_1 + \alpha_0}" /></li>
          <li><strong>مد (محتمل‌ترین مقدار یا Mode، برای <InlineMath math="\alpha_1, \alpha_0 > 1" />):</strong> <InlineMath math="\hat{\theta} = \frac{\alpha_1 - 1}{\alpha_1 + \alpha_0 - 2}" /></li>
        </ul>
        <p>
          پارامترهای <InlineMath math="\alpha_1" /> و <InlineMath math="\alpha_0" /> به عنوان <strong>شبه‌شمارش‌ها (Pseudo-counts)</strong> تفسیر می‌شوند؛ گویی پیش از شروع آزمایش، ما پیشاپیش <InlineMath math="\alpha_1 - 1" /> بار شیر و <InlineMath math="\alpha_0 - 1" /> بار خط دیده‌ایم!
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۴. به‌روزرسانی پسین در بتا-برنولی و حل مثال سکه
        </h2>
        <p>
          اگر داده‌ها شامل <InlineMath math="m" /> شیر و <InlineMath math="N - m" /> خط باشند، حاصل‌ضرب درستنمایی برنولی در پیشین بتا به شکل زیر درمی‌آید:
        </p>
        <MathBlock math="p(\theta \mid \mathcal{D}) \propto \left[\theta^m (1 - \theta)^{N - m}\right] \cdot \left[\theta^{\alpha_1 - 1}(1 - \theta)^{\alpha_0 - 1}\right] = \theta^{(\alpha_1 + m) - 1}(1 - \theta)^{(\alpha_0 + N - m) - 1}" />
        <p>این رابطه مستقیماً یک توزیع بتا با هایپرپارامترهای به‌روزشده است:</p>
        <MathBlock math="p(\theta \mid \mathcal{D}) = \text{Beta}(\theta \mid \alpha_1', \alpha_0'), \qquad \begin{cases} \alpha_1' = \alpha_1 + m \\ \alpha_0' = \alpha_0 + N - m \end{cases}" />
        <p>
          در نتیجه برآوردگر MAP برابر با <strong>مد</strong> این توزیع پسین است (وقتی <InlineMath math="\alpha_1 + m > 1" /> و <InlineMath math="\alpha_0 + N - m > 1" />):
        </p>
        <MathBlock math="\hat{\theta}_{MAP} = \frac{\alpha_1' - 1}{\alpha_1' + \alpha_0' - 2} = \frac{\alpha_1 + m - 1}{\alpha_1 + \alpha_0 + N - 2}" />

        <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-5 text-[15.5px] text-slate-900 leading-8 space-y-2">
          <div className="font-bold text-amber-900">حل مثال سکه با MAP (در برابر بیش‌برازش MLE):</div>
          <p>
            اگر پیشین یکنواخت و ملایم <InlineMath math="\alpha_1 = \alpha_0 = 2" /> را در نظر بگیریم و داده‌های ما <InlineMath math="\mathcal{D} = \{1, 1, 1\}" /> (<InlineMath math="N = 3, m = 3" />) باشد:
          </p>
          <div dir="ltr" className="text-center py-1">
            <InlineMath math="\hat{\theta}_{MAP} = \frac{2 + 3 - 1}{2 + 2 + 3 - 2} = \frac{4}{5} = 0.8 \qquad \text{اما} \qquad \hat{\theta}_{ML} = 1.0" />
          </div>
          <p>
            مشاهده می‌شود که روش MAP به خوبی مانع از بیش‌برازش شده و به دلیل باور قبلی، هنوز احتمال خط آمدن سکه در پرتاب‌های بعدی را صفر در نظر نمی‌گیرد.
          </p>
        </div>

        <MapAndBetaConjugateSim />
      </div>
    ),
    summaryPoints: [
      <>تخمین‌گر MAP از قضیه بیز استفاده می‌کند و نقطه بیشینه پسین را می‌یابد: <InlineMath math="\hat{\theta}_{MAP} = \arg\max_\theta [\ln p(\mathcal{D}\mid\theta) + \ln p(\theta)]" />.</>,
      <>در میانگین گوسی با پیشین گوسی، <InlineMath math="\hat{\mu}_{MAP}" /> میانگین وزن‌دار بر حسب دقت‌ها (عکس واریانس) است؛ با <InlineMath math="N\to\infty" /> به <InlineMath math="\hat{\mu}_{ML}" /> و در <InlineMath math="N=0" /> به <InlineMath math="\mu_0" /> میل می‌کند.</>,
      <>توزیع بتا پیشین مزدوج برنولی است: پس از <InlineMath math="m" /> شیر و <InlineMath math="N-m" /> خط، پسین برابر <InlineMath math="\text{Beta}(\alpha_1+m, \alpha_0+N-m)" /> می‌شود و <InlineMath math="\hat{\theta}_{MAP}=\frac{\alpha_1+m-1}{\alpha_1+\alpha_0+N-2}" /> از بیش‌برازش جلوگیری می‌کند.</>,
    ],
  },

  {
    id: 'bayesian-inference-and-comparison',
    number: 22,
    title: 'استنتاج بیزی کامل، توزیع پیش‌بین و مقایسه روش‌ها',
    groupId: 'bayesian-density',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <p>
          در دو درس گذشته دیدیم که چگونه هم MLE و هم MAP در نهایت یک عدد واحد (یک نقطه مشخص مثل <InlineMath math="\hat{\theta}_{MAP} = 0.8" />) به عنوان خروجی تحویل می‌دهند. اما اگر حجم داده‌ها بسیار کم باشد، آیا اطمینان کامل داشتن به فقط یک نقطه و نادیده گرفتن سایر مقادیر ممکنِ <InlineMath math="\theta" /> کار درستی است؟ اینجاست که <strong>استنتاج بیزی کامل (Full Bayesian Inference)</strong> وارد میدان می‌شود.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۱. استنتاج بیزی کامل و توزیع پیش‌بین
        </h2>
        <p>
          در هر دو روش MLE و MAP، خروجی نهایی یک <strong>تخمین نقطه‌ای (Point Estimate)</strong> برای پارامتر ناشناخته است. در رویکرد بیزی کامل سه تغییر بنیادی رخ می‌دهد:
        </p>
        <ol className="list-decimal pr-6 space-y-2">
          <li>پارامتر <InlineMath math="\theta" /> یک ثابت ناشناخته نیست، بلکه یک <strong>متغیر تصادفی کامل</strong> است.</li>
          <li>ما به دنبال یک مقدار منفرد نیستیم؛ بلکه <strong>کل توزیع پسین <InlineMath math="p(\theta \mid \mathcal{D})" /></strong> را حفظ می‌کنیم (که تمام عدم قطعیت ما درباره <InlineMath math="\theta" /> را نگه می‌دارد).</li>
          <li>
            هدف اصلی، پیش‌بینی نمونه‌های جدید <InlineMath math="x" /> از طریق{' '}
            <MathHint
              title="انتگرال حاشیه‌سازی (Marginalization) چگونه کار می‌کند؟"
              explanation={
                <>
                  به جای آنکه فقط یک <InlineMath math="\hat{\theta}" /> را داخل <InlineMath math="P(x\mid\theta)" /> بگذاریم، روی تمام مقادیر ممکن <InlineMath math="\theta" /> با وزن توزیع پسین <InlineMath math="P(\theta\mid\mathcal{D})" /> انتگرال (میانگین وزن‌دار پیوسته) می‌گیریم.
                </>
              }
              mathTopicId="math-bayes-lagrange-integrals"
              mathTopicLabel="انتگرال، حاشیه‌سازی و امید ریاضی"
            >
              میانگین‌گیری روی تمام مقادیر ممکن <InlineMath math="\theta" />
            </MathHint>{' '}
            بر اساس توزیع پسین است که به آن <strong>توزیع پیش‌بین (Predictive Distribution)</strong> می‌گویند:
            <MathBlock math="P(x \mid \mathcal{D}) = \int P(x, \theta \mid \mathcal{D}) \, d\theta = \int P(x \mid \theta, \mathcal{D}) \, P(\theta \mid \mathcal{D}) \, d\theta = \int P(x \mid \theta) \, P(\theta \mid \mathcal{D}) \, d\theta" />
          </li>
        </ol>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۲. پیش‌بینی برای احتمال برنولی و قاعده جانشینی لاپلاس
        </h2>
        <p>
          اگر بخواهیم احتمال اینکه نمونه بعدی شیر باشد (<InlineMath math="x = 1" />) را در چارچوب بیزی پیش‌بینی کنیم، در انتگرال پیش‌بین <InlineMath math="P(x = 1 \mid \theta) = \theta" /> قرار می‌گیرد:
        </p>
        <MathBlock math="P(x = 1 \mid \mathcal{D}) = \int_{0}^{1} P(x = 1 \mid \theta) \, p(\theta \mid \mathcal{D}) \, d\theta = \int_{0}^{1} \theta \cdot p(\theta \mid \mathcal{D}) \, d\theta = \mathbb{E}_{p(\theta \mid \mathcal{D})}[\theta]" />
        <p>
          از آنجا که توزیع پسین برابر با <InlineMath math="\text{Beta}(\alpha_1 + m, \, \alpha_0 + N - m)" /> است، امید ریاضی آن مستقیماً به دست می‌آید:
        </p>
        <MathBlock math="P(x = 1 \mid \mathcal{D}) = \frac{\alpha_1 + m}{\alpha_1 + \alpha_0 + N}" />
        <p>
          این فرمول مشهور (<strong>قاعده جانشینی لاپلاس یا Laplace&apos;s Rule of Succession</strong>) به طور طبیعی اثر داده‌ها و باور اولیه را در پیش‌بینی ادغام می‌کند. توجه کنید که در اینجا برخلاف <InlineMath math="\hat{\theta}_{MAP}" /> دیگر منهای ۱ و منهای ۲ وجود ندارد، پس حتی اگر پیشین یکنواخت <InlineMath math="\text{Beta}(1, 1)" /> داشته باشیم و هر دو پرتاب شیر بیاید (<InlineMath math="m=2, N=2" />)، پیش‌بینی بیزی عدد متعادل <InlineMath math="\frac{3}{4} = 0.75" /> را می‌دهد و مثل MLE و MAP روی عدد افراطی ۱ قفل نمی‌شود!
        </p>

        <BayesianPredictiveComparatorSim />

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۳. مقایسه جامع MLE، MAP و استنتاج بیزی کامل
        </h2>
        <p>جدول زیر تفاوت کلیدی سه رویکرد را در ۶ محور اصلی خلاصه می‌کند:</p>

        <div className="overflow-x-auto rounded-xl border border-stone-200 bg-white">
          <table className="w-full text-right text-[14.5px] leading-7 border-collapse">
            <thead>
              <tr className="bg-amber-50 border-b border-stone-200 text-stone-900 font-bold">
                <th className="py-3 px-4">مشخصه / رویکرد</th>
                <th className="py-3 px-4">بیشینه‌احتمال (MLE)</th>
                <th className="py-3 px-4">بیشینه‌احتمال پسین (MAP)</th>
                <th className="py-3 px-4">استنتاج بیزی (Bayesian)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200 text-slate-800">
              <tr>
                <td className="py-3 px-4 font-bold">دیدگاه به پارامتر <InlineMath math="\theta" /></td>
                <td className="py-3 px-4">پارامتر ثابت و قطعی (نامعلوم)</td>
                <td className="py-3 px-4">متغیر تصادفی، اما به دنبال نقطه اوج پسین</td>
                <td className="py-3 px-4">متغیر تصادفی با توزیع احتمال کامل</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-bold">نوع برآورد</td>
                <td className="py-3 px-4">تخمین نقطه‌ای (Point Estimate)</td>
                <td className="py-3 px-4">تخمین نقطه‌ای (Point Estimate)</td>
                <td className="py-3 px-4">توزیع پسین کامل و توزیع پیش‌بین</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-bold">استفاده از پیشین <InlineMath math="p(\theta)" /></td>
                <td className="py-3 px-4">خیر (تنها داده‌ها)</td>
                <td className="py-3 px-4">بله</td>
                <td className="py-3 px-4">بله</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-bold">حساسیت به کمبود داده</td>
                <td className="py-3 px-4">بسیار بالا (مستعد بیش‌برازش شدید)</td>
                <td className="py-3 px-4">مقاوم‌تر (کنترل‌شده توسط پیشین)</td>
                <td className="py-3 px-4">مقاوم‌ترین رویکرد (نمایش کامل عدم قطعیت)</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-bold">پیچیدگی محاسباتی</td>
                <td className="py-3 px-4">پایین (معمولاً حل عددی / بهینه‌سازی)</td>
                <td className="py-3 px-4">متوسط (بهینه‌سازی با ترم جریمه / منظم‌ساز)</td>
                <td className="py-3 px-4">بالا (نیازمند انتگرال‌گیری چندبعدی، MCMC و ...)</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-bold">تفسیرپذیری</td>
                <td className="py-3 px-4">شهودی و ساده</td>
                <td className="py-3 px-4">شهودی و ساده</td>
                <td className="py-3 px-4">نیازمند درک آماری و تحلیلی بالاتر</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۴. قضایای همگرایی حدی و جمع‌بندی انتخاب روش
        </h2>
        <ul className="list-disc pr-6 space-y-2.5">
          <li>
            <strong>انطباق بیزی و MAP:</strong> اگر توزیع پسین <InlineMath math="p(\theta \mid \mathcal{D})" /> در نقطه مد دارای قله‌ای بسیار تیز باشد (شبیه{' '}
            <MathHint
              title="چرا در قله بسیار تیز، انتگرال برابر نقطه قله می‌شود؟"
              explanation={
                <>
                  تابع دلتای دیراک <InlineMath math="\delta(\theta - \hat{\theta})" /> تمام وزن احتمال را روی یک نقطه متمرکز می‌کند؛ پس در انتگرال <InlineMath math="\int P(x\mid\theta)\delta(\theta-\hat{\theta})d\theta" /> فقط مقدار تابع در همان نقطه باقی می‌ماند.
                </>
              }
              mathTopicId="math-bayes-lagrange-integrals"
              mathTopicLabel="تابع دلتای دیراک δ"
            >
              تابع دلتای دیراک
            </MathHint>{' '}
            <InlineMath math="p(\theta \mid \mathcal{D}) \approx \delta(\theta - \hat{\theta})" />)، آنگاه استنتاج بیزی و MAP بر یکدیگر منطبق می‌شوند:
            <MathBlock math="P(x \mid \mathcal{D}) \approx P(x \mid \hat{\theta}_{MAP})" />
          </li>
          <li>
            <strong>انطباق با MLE در نمونه‌های نامتناهی (<InlineMath math="N \to \infty" />):</strong> با افزایش تعداد نمونه‌ها، وزن داده‌ها بر وزن اطلاعات پیشین چیره می‌شود و هر سه روش (MLE، MAP و Bayesian) به یک تخمین و پیش‌بینی یکسان میل می‌کنند. (البته همگرایی دقیق به فرض‌های مدل و شرایط مسئله بستگی دارد.)
          </li>
          <li>
            <strong>جمع‌بندی انتخاب روش:</strong> برای برآورد ساده و سریع از <strong>MLE</strong>، برای وارد کردن باور پیشین و کنترل برآوردهای افراطی (معادل{' '}
            <MathHint
              title="ارتباط MAP و رگولاریزاسیون"
              explanation={
                <>
                  بیشینه‌کردن <InlineMath math="\ln p(\mathcal{D}\mid\theta) + \ln p(\theta)" /> معادل کمینه‌کردن خطای MLE به علاوه جریمه <InlineMath math="-\ln p(\theta)" /> است؛ مثلاً پیشین گوسی معادل رگولاریزاسیون <InlineMath math="L_2" /> (Ridge) است!
                </>
              }
              lessonId="probabilistic-linear-regression"
              lessonLabel="تفاسیر احتمالاتی رگرسیون خطی"
            >
              رگولاریزاسیون
            </MathHint>
            ) از <strong>MAP</strong>، و برای حفظ عدم قطعیت و انجام پیش‌بینی احتمالاتی از <strong>استنتاج بیزی کامل</strong> استفاده می‌شود.
          </li>
        </ul>
      </div>
    ),
    summaryPoints: [
      <>در استنتاج بیزی کامل، <InlineMath math="\theta" /> یک متغیر تصادفی است و کل توزیع پسین <InlineMath math="p(\theta\mid\mathcal{D})" /> را نگه می‌داریم تا توزیع پیش‌بین <InlineMath math="P(x\mid\mathcal{D}) = \int P(x\mid\theta)P(\theta\mid\mathcal{D})d\theta" /> ساخته شود.</>,
      <>برای مدل بتا-برنولی، احتمال پیش‌بین بیزی برابر امید ریاضی پسین (قاعده جانشینی لاپلاس) است: <InlineMath math="P(x=1\mid\mathcal{D}) = \frac{\alpha_1 + m}{\alpha_1 + \alpha_0 + N}" />.</>,
      <>وقتی پسین بسیار تیز شود (<InlineMath math="\delta(\theta-\hat{\theta})" />) روش بیزی روی MAP منطبق می‌شود و با <InlineMath math="N \to \infty" /> هر سه روش MLE، MAP و بیزی به یک تخمین یکسان میل می‌کنند.</>,
    ],
  },
  // ==================== CHEAT SHEET 6 ====================
  {
    id: 'bayesian-density-cheat-sheet',
    number: 106,
    groupId: 'bayesian-density',
    title: 'چیت‌شیت بخش ۶: تخمین چگالی، MLE، MAP و استنتاج بیزی',
    content: () => (
      <div className="space-y-6">
        <div className="rounded-xl border border-amber-300 bg-amber-50/70 p-4 text-sm text-amber-950 leading-7">
          <strong>تصویر بزرگ بخش ۶:</strong> از روی داده‌های i.i.d می‌خواهیم توزیع یا پارامتر <InlineMath math="\theta" /> را تخمین بزنیم. در <strong>MLE</strong> فقط داده حرف می‌زند؛ در <strong>MAP</strong> باور قبلی (<InlineMath math="p(\theta)" />) نیز وارد می‌شود؛ و در <strong>استنتاج بیزی کامل</strong> به‌جای یک نقطه، روی کل توزیع پسین <InlineMath math="p(\theta\mid\mathcal{D})" /> انتگرال می‌گیریم تا عدم قطعیت حفظ شود.
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-1">
          ۱. فرمول‌های مرجع تخمین پارامترها
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100 text-slate-800">
              <tr>
                <th className="border border-slate-200 px-3 py-2 text-right">مفهوم / مدل</th>
                <th className="border border-slate-200 px-3 py-2 text-right">فرمول کلیدی</th>
                <th className="border border-slate-200 px-3 py-2 text-right">نکته امتحانی و کاربرد</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">درست‌نمایی i.i.d و لگاریتم آن</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="p(\mathcal{D}\mid\theta)=\prod_{i=1}^N p(x^{(i)}\mid\theta),\quad \mathcal{L}(\theta)=\sum_{i=1}^N \ln p(x^{(i)}\mid\theta)" /></td>
                <td className="border border-slate-200 px-3 py-2">تبدیل ضرب به جمع؛ بهینه با شرط <InlineMath math="\nabla_\theta \mathcal{L}(\theta)=0" /></td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">MLE برنولی</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="\hat{\theta}_{ML} = \frac{m}{N}" /></td>
                <td className="border border-slate-200 px-3 py-2">روی داده کم مثل <InlineMath math="\{1,1,1\}" /> دچار Overfitting و تخمین افراطی ۱ می‌شود</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">MLE چندجمله‌ای (Multinomial)</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="\hat{\theta}_k = \frac{N_k}{N},\quad \sum_{k=1}^K \theta_k = 1" /></td>
                <td className="border border-slate-200 px-3 py-2">با نمایش One-Hot و ضریب لاگرانژ روی قید جمع احتمالات به دست می‌آید</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">MLE گوسی (نرمال)</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="\hat{\mu}_{ML}=\frac{1}{N}\sum_{i=1}^N x^{(i)},\quad \hat{\sigma}^2_{ML}=\frac{1}{N}\sum_{i=1}^N(x^{(i)}-\hat{\mu}_{ML})^2" /></td>
                <td className="border border-slate-200 px-3 py-2">واریانس MLE مخرج <InlineMath math="N" /> دارد و کمی بایاس به سمت کم‌برآوردی است</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">تخمین MAP</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="\hat{\theta}_{MAP}=\arg\max_\theta\big[\ln p(\mathcal{D}\mid\theta)+\ln p(\theta)\big]" /></td>
                <td className="border border-slate-200 px-3 py-2">با پیشین یکنواخت به MLE تبدیل می‌شود؛ پیشین نقش رگولاریزاسیون دارد</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">گوسی–گوسی (MAP میانگین)</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="\hat{\mu}_{MAP}=\frac{\frac{N}{\sigma^2}\hat{\mu}_{ML}+\frac{1}{\sigma_0^2}\mu_0}{\frac{N}{\sigma^2}+\frac{1}{\sigma_0^2}}" /></td>
                <td className="border border-slate-200 px-3 py-2">میانگین وزن‌دار بر اساس دقت‌ها (<InlineMath math="1/\sigma^2" /> و <InlineMath math="1/\sigma_0^2" />)</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">مزدوج بتا–برنولی</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="\theta\mid\mathcal{D}\sim\text{Beta}(\alpha_1+m,\,\alpha_0+N-m),\quad \hat{\theta}_{MAP}=\frac{\alpha_1+m-1}{\alpha_1+\alpha_0+N-2}" /></td>
                <td className="border border-slate-200 px-3 py-2">شبه-تعدادهای پیشین <InlineMath math="(\alpha_1,\alpha_0)" /> به مشاهدات اضافه می‌شوند</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">پیش‌بینی بیزی و قانون لاپلاس</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="P(x\mid\mathcal{D})=\int P(x\mid\theta)P(\theta\mid\mathcal{D})d\theta,\quad P(x=1\mid\mathcal{D})=\frac{\alpha_1+m}{\alpha_1+\alpha_0+N}" /></td>
                <td className="border border-slate-200 px-3 py-2">مقدار پیش‌بین بیزی برابر امید ریاضی پسین است (نه مد آن)</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۲. مقایسه سه‌گانه MLE، MAP و استنتاج بیزی کامل
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100 text-slate-800">
              <tr>
                <th className="border border-slate-200 px-3 py-2 text-right">روش</th>
                <th className="border border-slate-200 px-3 py-2 text-right">نگاه به پارامتر <InlineMath math="\theta" /></th>
                <th className="border border-slate-200 px-3 py-2 text-right">رفتار در <InlineMath math="N" /> کم</th>
                <th className="border border-slate-200 px-3 py-2 text-right">رفتار در <InlineMath math="N\to\infty" /></th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-slate-200 px-3 py-1.5 font-semibold">MLE</td>
                <td className="border border-slate-200 px-3 py-1.5">پارامتر ثابتِ مجهول (تخمین نقطه‌ای)</td>
                <td className="border border-slate-200 px-3 py-1.5">مستعد Overfitting شدید (مثال سکه <InlineMath math="\{1,1,1\}" />)</td>
                <td className="border border-slate-200 px-3 py-1.5">همگرا به مقدار واقعی</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-1.5 font-semibold">MAP</td>
                <td className="border border-slate-200 px-3 py-1.5">متغیر تصادفی؛ انتخاب مدِ پسین (تخمین نقطه‌ای)</td>
                <td className="border border-slate-200 px-3 py-1.5">پیشین از مقادیر افراطی جلوگیری می‌کند</td>
                <td className="border border-slate-200 px-3 py-1.5">اثر پیشین محو و به MLE منطبق می‌شود</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-1.5 font-semibold">Bayesian</td>
                <td className="border border-slate-200 px-3 py-1.5">متغیر تصادفی؛ حفظ کل توزیع پسین و انتگرال‌گیری</td>
                <td className="border border-slate-200 px-3 py-1.5">حفظ کامل عدم قطعیت؛ بیشترین پایداری</td>
                <td className="border border-slate-200 px-3 py-1.5">پسین به <InlineMath math="\delta(\theta-\hat{\theta})" /> میل کرده و با MAP و MLE یکی می‌شود</td>
              </tr>
            </tbody>
          </table>
        </div>

        <CheatSheetCardDeck
          cards={[
            {
              id: 'bd-1',
              category: 'مدل‌سازی PDF',
              title: 'تفاوت روش پارامتریک و ناپارامتریک در تخمین چگالی',
              summary: 'در پارامتریک شکل توزیع را مفروض می‌گیریم (مثل گاوسی) و تعداد پارامترها ثابت است؛ در ناپارامتریک (مثل هیستوگرام یا KDE) شکل از پیش تعیین‌شده‌ای فرض نمی‌شود.',
            },
            {
              id: 'bd-2',
              category: 'مزدوج بودن',
              title: 'چرا توزیع بتا برای برنولی «مزدوج» نامیده می‌شود؟',
              formula: '\\text{Prior: Beta}(\\alpha_1,\\alpha_0) \\xrightarrow{m\\text{ از }N} \\text{Posterior: Beta}(\\alpha_1+m,\\,\\alpha_0+N-m)',
              summary: 'چون پسین دقیقاً از همان خانواده توزیع بتا به دست می‌آید و به‌روزرسانی فقط با جمع تعداد موفقیت‌ها و شکست‌ها انجام می‌شود.',
            },
            {
              id: 'bd-3',
              category: 'قاعده لاپلاس',
              title: 'اختلاف مخرج ۱- و ۲- بین MAP و بیزی در بتا–برنولی',
              formula: '\\hat{\\theta}_{MAP}=\\frac{\\alpha_1+m-1}{\\alpha_1+\\alpha_0+N-2} \\quad \\text{vs} \\quad P(x=1\\mid\\mathcal{D})=\\frac{\\alpha_1+m}{\\alpha_1+\\alpha_0+N}',
              summary: 'تخمین MAP مدِ توزیع بتا را برمی‌گرداند (با ۱- و ۲-)، اما پیش‌بینی بیزی امید ریاضی توزیع بتا (قاعده جانشینی لاپلاس) را می‌دهد.',
            },
            {
              id: 'bd-4',
              category: 'همگرایی مجانبی',
              title: 'اثر افزایش حجم داده روی پیشین و پسین',
              summary: 'با بزرگ شدن N، واریانس پسین کوچک شده و به تابع دلتای دیراک δ(θ-θ̂) نزدیک می‌شود؛ در نتیجه اثر پیشین محو و هر سه روش به هم می‌رسند.',
            },
          ]}
        />
      </div>
    ),
    summaryPoints: [
      <>در MLE تنها <InlineMath math="\ln p(\mathcal{D}\mid\theta)" /> بیشینه می‌شود؛ در MAP عبارت <InlineMath math="\ln p(\theta)" /> اضافه می‌شود؛ و در بیزی کامل روی کل پسین <InlineMath math="p(\theta\mid\mathcal{D})" /> انتگرال گرفته می‌شود.</>,
      <>برای مدل بتا–برنولی پسین همواره <InlineMath math="\text{Beta}(\alpha_1+m,\alpha_0+N-m)" /> است و با <InlineMath math="N\to\infty" /> هر سه روش MLE، MAP و بیزی هم‌ارز می‌شوند.</>,
    ],
  },
];
