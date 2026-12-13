import React from 'react';
import { Lesson } from './types';
import { InlineMath, MathBlock } from '../components/MathText';
import { MathHint } from '../components/MathHint';
import { CheatSheetCardDeck } from '../components/CheatSheetCardDeck';
import {
  ProbabilisticCurveNoiseLab,
  MleLikelihoodAndNoiseLab,
  MapPriorShrinkageLab,
  BayesianPredictiveUncertaintyLab,
} from '../components/diagrams/ProbabilisticRegressionDiagrams';

export const part9Lessons: Lesson[] = [
  // ==================== LESSON 30 ====================
  {
    id: 'probabilistic-curve-fitting-and-noise',
    number: 30,
    title: 'برازش منحنی احتمالاتی، نویز گاوسی و دلیل بهترین بودن میانگین',
    groupId: 'probabilistic-regression-bayesian',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-4 text-[15px] text-indigo-950 leading-7">
          <strong>مسیر یادگیری بخش نهم (بر اساس اسلایدهای ۱ تا ۲۰ درس ML شریف):</strong> در رگرسیون معمولی می‌پرسیم «کدام منحنی خطای کمتری دارد؟»؛ اما در دیدگاه احتمالاتی می‌پرسیم «با توجه به داده‌ها، چقدر به این پیش‌بینی اطمینان داریم؟» مسیر کامل ما از <strong>داده مشاهده‌شده</strong> ← <strong>تابع + نویز گاوسی</strong> ← <strong>توزیع احتمالاتی و درستنمایی</strong> به سه قله <strong>MLE</strong>، <strong>MAP</strong> و <strong>Bayesian</strong> می‌رسد.
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۱. رگرسیون و برازش منحنی از صفر
        </h2>
        <p>
          فرض کنید می‌خواهیم نمره یک دانشجو (<InlineMath math="y" />) را از روی ساعت مطالعه (<InlineMath math="x" />) پیش‌بینی کنیم و داده‌های زیر را داریم: <InlineMath math="\{(1, 3), (2, 5), (3, 8)\}" />. یک مدل ساده انتخاب می‌کنیم:
        </p>
        <MathBlock math="f(x; w) = w_0 + w_1 x" />
        <p>
          در اینجا <InlineMath math="x" /> ورودی (Feature)، <InlineMath math="y" /> خروجی واقعی (Target)، <InlineMath math="w_0" /> عرض از مبدأ (Intercept)، <InlineMath math="w_1" /> شیب خط (Slope) و <InlineMath math="w" /> مجموعه پارامترهای مدل است. <strong>نکته مهم:</strong> ساختار تابع را ما انتخاب می‌کنیم، ولی ضرایب آن را الگوریتم از داده‌ها یاد می‌گیرد.
        </p>
        <p>
          مثلاً اگر به عنوان مدل آزمایشی <InlineMath math="f(x; w) = 1 + 2x" /> را امتحان کنیم، برای <InlineMath math="x=1, 2" /> دقیقاً <InlineMath math="3, 5" /> را پیش‌بینی می‌کند اما برای <InlineMath math="x=3" /> مقدار <InlineMath math="7" /> می‌دهد در حالی که نمره واقعی <InlineMath math="8" /> است (اختلاف برابر <InlineMath math="1" />). اگر رابطه خطی نباشد نیز می‌توانیم خانواده چندجمله‌ای <InlineMath math="f(x;w) = w_0 + w_1 x + w_2 x^2" /> را برگزینیم که با وجود منحنی بودن نسبت به <InlineMath math="x" />، همچنان نسبت به ضرایب <InlineMath math="w" /> خطی است.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۲. چرا به نویز نیاز داریم و فرض نویز گاوسی چیست؟
        </h2>
        <p>
          دو دانشجو ممکن است هر دو ۳ ساعت مطالعه کنند ولی یکی نمره ۷ و دیگری ۸ بگیرد؛ زیرا عوامل پنهانی مثل کیفیت مطالعه، خستگی و خطای اندازه‌گیری نتیجه را تغییر می‌دهند. بنابراین فرض می‌کنیم خروجی مشاهده‌شده دو بخش دارد:
        </p>
        <MathBlock math="y = f(x; w) + \epsilon, \qquad \epsilon \sim \mathcal{N}(0, \sigma^2)" />
        <p>
          در اینجا <InlineMath math="f(x;w)" /> بخش قابل توضیح توسط مدل، و <InlineMath math="\epsilon" /> بخش تصادفی یا <strong>نویز (Noise)</strong> است (دقت کنید Residual یعنی اختلاف پیش‌بینی مدل فعلی و داده مشاهده‌شده است، اما Noise واقعی مستقیماً دیده نمی‌شود چون تابع حقیقی را نمی‌دانیم). فرض اسلایدها این است که خطا دارای{' '}
          <MathHint
            title="توزیع نرمال (گاوسی) و قانون ۶۸٪ / ۹۵٪"
            explanation="علامت ~ یعنی «از این توزیع پیروی می‌کند». عدد ۰ یعنی میانگین خطاها صفر است و σ² واریانس پراکندگی خطاهاست. در هر توزیع گاوسی حدود ۶۸٪ خطاها در [-σ, +σ] و ۹۵٪ در [-1.96σ, +1.96σ] قرار می‌گیرند."
            mathTopicId="math-completing-square-gaussian-sum"
            mathTopicLabel="چگالی گاوسی و قانون ۶۸٪ / ۹۵٪"
          >
            توزیع نرمال صفرمیانگین <InlineMath math="\mathcal{N}(0, \sigma^2)" />
          </MathHint>{' '}
          است (که به صورت یکسان برای همه ورودی‌ها فرض شده است).
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۳. نمودار یادگیری با هدف نویزی و توزیع شرطی
        </h2>
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-sm text-right">
            <thead className="bg-slate-50 text-slate-900 border-b border-slate-200">
              <tr>
                <th className="py-2 px-4 font-bold">اصطلاح</th>
                <th className="py-2 px-4 font-bold">توضیح ساده</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr><td className="py-2 px-4 font-semibold"><InlineMath math="\mathcal{X}, \mathcal{Y}" /></td><td className="py-2 px-4">فضای ورودی‌ها (ساعت مطالعه) و فضای خروجی‌های ممکن (نمره)</td></tr>
              <tr><td className="py-2 px-4 font-semibold"><InlineMath math="P(x)" /> و <InlineMath math="P(y\mid x)" /></td><td className="py-2 px-4">توزیع ورودی‌ها و توزیع شرطی خروجی در یک ورودی مشخص؛ داده‌ها از توزیع مشترک <InlineMath math="P(x,y) = P(x)P(y\mid x)" /> می‌آیند</td></tr>
              <tr><td className="py-2 px-4 font-semibold"><InlineMath math="\mathcal{D}" /> و <InlineMath math="\mathcal{H}" /></td><td className="py-2 px-4">مجموعه نمونه‌های آموزشی مشاهده‌شده و مجموعه فرضیه‌های مجاز</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          برای یک ورودی مشخص، <InlineMath math="f(x;w)" /> یک عدد ثابت است و{' '}
          <MathHint
            title="جابجایی میانگین گاوسی با عدد ثابت"
            explanation="اضافه کردن عدد ثابت f(x;w) به متغیر تصادفی نرمال ε فقط میانگین آن را از 0 به f(x;w) منتقل می‌کند و واریانس σ² را تغییر نمی‌دهد."
            mathTopicId="math-completing-square-gaussian-sum"
            mathTopicLabel="تکمیل مربع و جمع متغیرهای گاوسی"
          >
            اضافه کردن عدد ثابت به متغیر نرمال
          </MathHint>{' '}
          فقط میانگین آن را جابجا می‌کند:
        </p>
        <MathBlock math="y \mid x, w, \sigma^2 \sim \mathcal{N}\!\left(f(x; w),\; \sigma^2\right)" />

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۴. چرا بهترین پیش‌بینی در خطای مربعی، میانگین شرطی است؟
        </h2>
        <p>
          طبق{' '}
          <MathHint
            title="امید ریاضی شرطی و خطی بودن امید ریاضی"
            explanation="علامت E[y|x] میانگین نظری y در یک x ثابت است. چون میانگین شرطی نویز صفر فرض شده (E[ε|x]=0)، امید خروجی دقیقاً برابر f(x;w) می‌شود."
            mathTopicId="math-norms-eigen-cond-expectation"
            mathTopicLabel="امید ریاضی شرطی و واریانس"
          >
            امید ریاضی شرطی
          </MathHint>{' '}
          داریم <InlineMath math="\mathbb{E}[y\mid x] = f(x;w) + \mathbb{E}[\epsilon\mid x] = f(x;w)" />. اگر معیار خطا <strong>خطای مربعی (Squared Error)</strong> باشد، بهترین پیش‌بینی نقطه‌ای برای هر ورودی دقیقاً میانگین شرطی است (مثلاً بین اعداد هم‌احتمال <InlineMath math="4, 6, 8" />، میانگین یعنی <InlineMath math="6" /> کمترین میانگین مربع خطا <InlineMath math="2.67" /> را دارد، در برابر <InlineMath math="6.67" /> برای اعداد ۴ و ۸؛ توجه کنید که برای معیار قدرمطلق خطا، «میانه» بهترین انتخاب است).
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۵. سه رویکرد برای یادگیری پارامترهای مدل
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5">
            <div className="font-bold text-emerald-950 mb-1">۱. برآورد درستنمایی بیشینه (MLE)</div>
            <p className="text-slate-700 leading-6">کدام پارامترها داده‌های مشاهده‌شده را محتمل‌تر می‌کنند؟</p>
          </div>
          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5">
            <div className="font-bold text-amber-950 mb-1">۲. بیشینه پسین (MAP)</div>
            <p className="text-slate-700 leading-6">با در نظر گرفتن باور اولیه (Prior) و داده‌ها، کدام پارامترها محتمل‌ترند؟</p>
          </div>
          <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-3.5">
            <div className="font-bold text-indigo-950 mb-1">۳. رویکرد بیزی (Bayesian)</div>
            <p className="text-slate-700 leading-6">کل توزیع احتمالاتی پارامترها پس از دیدن داده‌ها چیست و چگونه عدم قطعیت را پیش‌بینی کنیم؟</p>
          </div>
        </div>

        <ProbabilisticCurveNoiseLab />
      </div>
    ),
    summaryPoints: [
      <>در دیدگاه احتمالاتی رگرسیون، خروجی به شکل <InlineMath math="y = f(x;w) + \epsilon" /> با نویز گاوسی <InlineMath math="\epsilon \sim \mathcal{N}(0, \sigma^2)" /> مدل می‌شود، یعنی <InlineMath math="y\mid x,w,\sigma^2 \sim \mathcal{N}(f(x;w), \sigma^2)" />.</>,
      <>بهترین پیش‌بینی نقطه‌ای تحت خطای مربعی، میانگین شرطی <InlineMath math="\mathbb{E}[y\mid x] = f(x;w)" /> است.</>,
      <>سه رویکرد یادگیری عبارتند از: MLE (فقط داده)، MAP (داده + باور اولیه نقطه‌ای) و Bayesian (توزیع کامل پسین + پیش‌بینی همراه با عدم قطعیت).</>,
    ],
  },

  // ==================== LESSON 31 ====================
  {
    id: 'mle-least-squares-and-noise-variance',
    number: 31,
    title: 'برآورد MLE، اثبات رسیدن به کمترین مربعات و تخمین واریانس نویز',
    groupId: 'probabilistic-regression-bayesian',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <p>
          در Probability پارامترها معلوم‌اند و می‌پرسیم داده چه توزیعی دارد؛ اما در <strong>درستنمایی (Likelihood)</strong> داده را ثابت می‌گیریم و می‌پرسیم کدام پارامترها بهتر آن را توضیح می‌دهند. اگر در <InlineMath math="x=3" /> مقدار واقعی <InlineMath math="8" /> باشد، مدلی که <InlineMath math="7" /> پیش‌بینی کند بسیار سازگارتر از مدلی است که <InlineMath math="3" /> پیش‌بینی کند.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۱. فرمول چگالی گاوسی و تابع درستنمایی کل داده‌ها
        </h2>
        <p>
          با جایگذاری میانگین <InlineMath math="\mu = f(x;w)" /> در فرمول{' '}
          <MathHint
            title="توزیع نرمال و تفاوت چگالی با احتمال"
            explanation="چون y پیوسته است، p(y|x,w,σ²) چگالی احتمال (PDF) را می‌دهد و عامل 1/(√(2π)σ) برای نرمال‌سازی مساحت کل به عدد ۱ آمده است."
            mathTopicId="math-exp-log-prob"
            mathTopicLabel="تابع نمایی، لگاریتم و توزیع نرمال"
          >
            چگالی احتمال نرمال
          </MathHint>{' '}
          داریم:
        </p>
        <MathBlock math="p(y \mid x, w, \sigma^2) = \frac{1}{\sqrt{2\pi}\,\sigma} \exp\!\left(-\frac{(y - f(x; w))^2}{2\sigma^2}\right)" />
        <p>
          هرچه فاصله واقعی از پیش‌بینی بیشتر شود، چگالی به سرعت افت می‌کند (مثلاً با <InlineMath math="\sigma=1" />، در فاصله ۰ چگالی <InlineMath math="0.399" />، در فاصله ۱ برابر <InlineMath math="0.242" />، در فاصله ۲ برابر <InlineMath math="0.054" /> و در فاصله ۵ تنها <InlineMath math="0.00000149" /> است). با فرض استقلال شرطی نمونه‌ها (i.i.d.)، تابع درستنمایی مجموعه داده <InlineMath math="\mathcal{D} = \{(x^{(i)}, y^{(i)})\}_{i=1}^n" /> حاصل‌ضرب چگالی‌هاست:
        </p>
        <MathBlock math="L(\mathcal{D}; \theta) = \prod_{i=1}^{n} p(y^{(i)} \mid x^{(i)}, \theta), \qquad \hat{w}_{ML} = \arg\max_{w} L(\mathcal{D}; w, \sigma^2)" />
        <p>
          (در مثال داده‌های مطالعه، خط <InlineMath math="A: 1+2x" /> درستنمایی <InlineMath math="L_A \approx 0.0385" /> و خط <InlineMath math="B: 2x" /> درستنمایی <InlineMath math="L_B \approx 0.00316" /> دارد؛ یعنی <InlineMath math="A" /> حدود ۱۲ برابر سازگارتر است).
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۲. چرا Log-Likelihood می‌گیریم و چگونه MLE به کمترین مربعات می‌رسد؟
        </h2>
        <p>
          ضرب هزاران عدد کوچک باعث Underflow عددی می‌شود و مشتق‌گیری از حاصل‌ضرب سخت است. با استفاده از{' '}
          <MathHint
            title="ویژگی لگاریتم طبیعی و صعودی بودن"
            explanation="لگاریتم ضرب را به جمع تبدیل می‌کند (ln(ab)=ln a+ln b) و توان نمایی exp را آزاد می‌کند (ln(e^a)=a). چون ln اکیداً صعودی است، نقطه بیشینه را تغییر نمی‌دهد."
            mathTopicId="math-exp-log-prob"
            mathTopicLabel="خواص نمایی و لگاریتم طبیعی"
          >
            لگاریتم طبیعی (<InlineMath math="\ln" />)
          </MathHint>
          ، با تعریف باقی‌مانده <InlineMath math="r_i = y^{(i)} - f(x^{(i)}; w)" /> داریم:
        </p>
        <MathBlock math="\ln L = \sum_{i=1}^{n} \ln p_i = -n\ln\sigma - \frac{n}{2}\ln(2\pi) - \frac{1}{2\sigma^2}\sum_{i=1}^{n} \left(y^{(i)} - f(x^{(i)}; w)\right)^2" />
        <p>
          وقتی <InlineMath math="\sigma^2" /> ثابت باشد، دو جمله اول ثابت و ضریب <InlineMath math="\frac{1}{2\sigma^2}" /> مثبت است؛ پس بیشینه‌سازی <InlineMath math="\ln L" /> (یا کمینه‌سازی <strong>Negative Log-Likelihood / NLL</strong> یعنی <InlineMath math="-\ln L" />) دقیقاً معادل کمینه کردن <strong>SSE</strong> و <strong>MSE</strong> است:
        </p>
        <MathBlock math="\hat{w}_{ML} = \arg\min_{w} \sum_{i=1}^{n} \left(y^{(i)} - f(x^{(i)}; w)\right)^2" />
        <p>
          <strong>نتیجه کلیدی:</strong> انتخاب مربع خطا در رگرسیون سلیقه‌ای نیست؛ دقیقاً نتیجه مستقیم فرض نویز مستقل گاوسی با واریانس ثابت است! برای داده‌های مثال مطالعه، کمینه‌سازی <InlineMath math="SSE(w_0, w_1)" /> با مشتق صفر یا فرم ماتریسی <InlineMath math="\hat{w} = (X^TX)^{-1}X^Ty" /> ضرایب بهینه <InlineMath math="\hat{w}_0 = \frac{1}{3}" /> و <InlineMath math="\hat{w}_1 = \frac{5}{2}" /> (خط <InlineMath math="\hat{y} = \frac{1}{3} + 2.5x" /> با <InlineMath math="SSE = \frac{1}{6}" />) را می‌دهد.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۳. تخمین واریانس نویز و پیوند Likelihood با تابع زیان
        </h2>
        <p>
          اگر واریانس <InlineMath math="v = \sigma^2" /> نیز مجهول باشد، با مشتق‌گیری از <InlineMath math="\ell(w, v)" /> نسبت به <InlineMath math="v" /> و مساوی صفر قرار دادن (<InlineMath math="-\frac{n}{2v} + \frac{SSE}{2v^2} = 0" />)، برآورد MLE برای واریانس نویز برابر MSE روی داده‌های آموزشی می‌شود:
        </p>
        <MathBlock math="\hat{\sigma}_{ML}^2 = \frac{1}{n}\sum_{i=1}^{n}\left(y^{(i)} - f(x^{(i)}; \hat{w})\right)^2 = \frac{SSE}{n}" />
        <p>
          (در مثال مطالعه: <InlineMath math="\hat{\sigma}^2 = \frac{1/6}{3} = \frac{1}{18} \approx 0.0556" /> و <InlineMath math="\hat{\sigma} \approx 0.236" />؛ نکته علمی: این برآورد با تقسیم بر <InlineMath math="n-p" /> برای برآوردگر بدون تورش متفاوت است و اگر <InlineMath math="SSE=0" /> شود تکین می‌گردد). همچنین به‌طور کلی هر تابع زیان از NLL می‌آید:
        </p>
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-sm text-right">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr><th className="py-2 px-4 font-bold">فرض توزیع احتمالاتی</th><th className="py-2 px-4 font-bold">تابع زیان حاصل (<InlineMath math="-\ln p" />)</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr><td className="py-2 px-4">Gaussian با واریانس ثابت</td><td className="py-2 px-4 font-semibold">Squared Error (MSE)</td></tr>
              <tr><td className="py-2 px-4">Laplace با مقیاس ثابت</td><td className="py-2 px-4 font-semibold">Absolute Error (MAE)</td></tr>
              <tr><td className="py-2 px-4">Bernoulli برای خروجی ۰ و ۱</td><td className="py-2 px-4 font-semibold">Binary Cross-Entropy</td></tr>
            </tbody>
          </table>
        </div>

        <MleLikelihoodAndNoiseLab />
      </div>
    ),
    summaryPoints: [
      <>تحت فرض نویز گاوسی مستقل با واریانس ثابت، بیشینه‌سازی Log-Likelihood دقیقاً معادل کمینه‌سازی <InlineMath math="SSE" /> و <InlineMath math="MSE" /> است.</>,
      <>برآورد MLE برای واریانس نویز برابر میانگین مربعات باقی‌مانده‌هاست: <InlineMath math="\hat{\sigma}_{ML}^2 = \frac{SSE}{n}" />.</>,
      <>به‌صورت کلی تابع زیان از Negative Log-Likelihood (<InlineMath math="-\ln p" />) به دست می‌آید (گاوسی ← MSE، لاپلاس ← MAE، برنولی ← Cross-Entropy).</>,
    ],
  },

  // ==================== LESSON 32 ====================
  {
    id: 'map-gaussian-prior-and-l2-ridge',
    number: 32,
    title: 'تخمین MAP، باور پیشین گاوسی، منظم‌سازی L2 و مثال عددی مشترک',
    groupId: 'probabilistic-regression-bayesian',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <p>
          MLE فقط به سازگاری مدل با داده‌های مشاهده‌شده نگاه می‌کند؛ بنابراین اگر داده کم یا مدل خیلی انعطاف‌پذیر باشد، دچار <strong>بیش‌برازش (Overfitting)</strong> می‌شود. در رویکرد <strong>بیشینه پسین (Maximum A Posteriori یا MAP)</strong> یک باور اولیه (Prior) روی پارامترها نیز وارد محاسبه می‌کنیم.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۱. قانون بیز، باور پیشین گاوسی و تفاوت MLE با MAP
        </h2>
        <p>
          با{' '}
          <MathHint
            title="قانون بیز در تخمین پارامترها"
            explanation="p(w) باور اولیه پیش از دیدن داده، p(D|w) درستنمایی داده‌ها و p(w|D) توزیع پسین پس از مشاهده داده است. چون p(D) به w وابسته نیست در بیشینه‌سازی حذف می‌شود."
            mathTopicId="math-bayes-lagrange-integrals"
            mathTopicLabel="قانون بیز، MAP و پیشین گاوسی"
          >
            قانون بیز
          </MathHint>{' '}
          داریم <InlineMath math="p(w \mid \mathcal{D}) = \frac{p(\mathcal{D}\mid w)p(w)}{p(\mathcal{D})} \propto p(\mathcal{D}\mid w)p(w)" />؛ بنابراین برآورد MAP عبارت است از:
        </p>
        <MathBlock math="\hat{w}_{MAP} = \arg\max_{w} p(\mathcal{D}\mid w)\, p(w)" />
        <p>
          اگر برای <InlineMath math="d+1" /> پارامتر مدل یک <strong>پیشین گاوسی صفرمیانگین</strong> <InlineMath math="p(w) = \mathcal{N}(0, \alpha^2 I)" /> در نظر بگیریم (که فرض می‌کند ضرایب حول صفر توزیع شده‌اند و <InlineMath math="\alpha" /> میزان تحمل ما برای بزرگ بودن ضرایب است):
        </p>
        <MathBlock math="p(w) = \left(\frac{1}{\sqrt{2\pi}\,\alpha}\right)^{d+1} \exp\!\left(-\frac{w^T w}{2\alpha^2}\right)" />

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۲. اثبات رسیدن MAP به منظم‌سازی L2 و رابطه ضریب ریج
        </h2>
        <p>
          با گرفتن لگاریتم طبیعی <InlineMath math="\ln p(\mathcal{D}\mid w) + \ln p(w)" />، بخش وابسته به <InlineMath math="w" /> برابر مجموع <InlineMath math="-\frac{1}{2\sigma^2}SSE(w)" /> و <InlineMath math="-\frac{1}{2\alpha^2}w^Tw" /> می‌شود. با منفی‌کردن تابع و ضرب در <InlineMath math="2\sigma^2" /> دقیقاً به هدف <strong>L2 Regularization / Ridge Regression</strong> می‌رسیم:
        </p>
        <MathBlock math="\hat{w}_{MAP} = \arg\min_{w} \left[SSE(w) + \lambda w^T w\right], \qquad \lambda = \frac{\sigma^2}{\alpha^2}" />
        <p>
          این رابطه نسبت <InlineMath math="\lambda = \frac{\sigma^2}{\alpha^2}" /> معنای بسیار شهودی دارد: هرچه داده‌ها نویزی‌تر باشند (<InlineMath math="\sigma^2" /> بزرگ‌تر) یا باور اولیه سخت‌گیرانه‌تر و باریک‌تر باشد (<InlineMath math="\alpha^2" /> کوچک‌تر)، ضریب جریمه <InlineMath math="\lambda" /> بزرگ‌تر شده و ضرایب بیشتر به سمت صفر کشیده می‌شوند (نکته عملی: اگر هدف بر حسب <InlineMath math="MSE" /> نوشته شود، ضریب متناظر <InlineMath math="\lambda' = \lambda/n" /> خواهد بود).
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۳. مثال عددی مشترک برای مقایسه MLE و MAP
        </h2>
        <p>
          مدل ثابت تک‌پارامتری <InlineMath math="f(x;w) = w" /> را با دو مشاهده <InlineMath math="y_1 = 4, \; y_2 = 6" /> و واریانس نویز <InlineMath math="\sigma^2 = 1" /> در نظر بگیرید:
        </p>
        <ul className="list-disc pr-6 space-y-2">
          <li>
            <strong>در MLE:</strong> تابع هدف <InlineMath math="J_{ML}(w) = (4-w)^2 + (6-w)^2" /> است که با صفر کردن مشتق <InlineMath math="4w - 20 = 0" /> دقیقاً میانگین داده‌ها یعنی <InlineMath math="\hat{w}_{ML} = 5" /> به دست می‌آید.
          </li>
          <li>
            <strong>در MAP با پیشین <InlineMath math="w \sim \mathcal{N}(0, 1)" /> (<InlineMath math="\alpha^2 = 1 \implies \lambda = 1" />):</strong> تابع هدف <InlineMath math="J_{MAP}(w) = (4-w)^2 + (6-w)^2 + w^2" /> است؛ مشتق آن یعنی <InlineMath math="6w - 20 = 0" /> مقدار <InlineMath math="\hat{w}_{MAP} = \frac{10}{3} \approx 3.33" /> را می‌دهد که بین داده‌ها (۵) و مرکز پیشین (۰) متعادل شده است!
          </li>
        </ul>

        <MapPriorShrinkageLab />
      </div>
    ),
    summaryPoints: [
      <>تفاوت MLE و MAP تنها در ضرب شدن باور اولیه <InlineMath math="p(w)" /> است: <InlineMath math="\hat{w}_{MAP} = \arg\max_w p(\mathcal{D}\mid w)p(w)" />.</>,
      <>با پیشین گاوسی <InlineMath math="\mathcal{N}(0, \alpha^2 I)" /> و نویز گاوسی <InlineMath math="\sigma^2" />، تخمین MAP دقیقاً همان رگرسیون ریج (<InlineMath math="L_2" />) با ضریب <InlineMath math="\lambda = \frac{\sigma^2}{\alpha^2}" /> است.</>,
      <>در مثال مشترک <InlineMath math="y_1=4, y_2=6" /> با <InlineMath math="\sigma^2=\alpha^2=1" />، مقدار MLE برابر ۵ و مقدار MAP برابر <InlineMath math="\frac{10}{3} \approx 3.33" /> است.</>,
    ],
  },

  // ==================== LESSON 33 ====================
  {
    id: 'bayesian-regression-uncertainty-and-comparison',
    number: 33,
    title: 'رگرسیون بیزی، عدم قطعیت پیش‌بین، مثال سینوس و مقایسه جامع',
    groupId: 'probabilistic-regression-bayesian',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <p>
          بر خلاف MLE و MAP که فقط یک نقطه (<InlineMath math="\hat{w}" />) را انتخاب می‌کنند، <strong>رویکرد بیزی (Bayesian Approach)</strong> کل توزیع پسین پارامترها <InlineMath math="p(w\mid\mathcal{D})" /> را نگه می‌دارد و هنگام پیش‌بینی برای یک ورودی جدید، روی تمام مقادیر ممکن <InlineMath math="w" /> میانگین‌گیری وزن‌دار (انتگرال‌گیری) انجام می‌دهد.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۱. توزیع پیش‌بین بیزی و ادامه مثال عددی
        </h2>
        <MathBlock math="p(y \mid x, \mathcal{D}) = \int p(y \mid x, w)\, p(w \mid \mathcal{D})\, dw" />
        <p>
          (به‌عنوان مثال شهودی گسسته: اگر سه مدل با پیش‌بینی‌های ۴، ۶ و ۸ و احتمال پسین ۲۰٪، ۵۰٪ و ۳۰٪ داشته باشیم، MAP مدل دوم یعنی ۶ را انتخاب می‌کند، اما میانگین پیش‌بینی بیزی <InlineMath math="4(0.2)+6(0.5)+8(0.3)=6.2" /> می‌شود).
        </p>
        <p>
          در ادامه مثال عددی قبلی (<InlineMath math="y_1=4, y_2=6" />، <InlineMath math="\sigma^2=1" />، پیشین <InlineMath math="\mathcal{N}(0,1)" />)، با{' '}
          <MathHint
            title="تکمیل مربع و جمع دو متغیر گاوسی مستقل"
            explanation="با تکمیل مربع 3w²-20w+52 = 3(w-10/3)²+56/3 توزیع پسین w|D~N(10/3, 1/3) خوانده می‌شود. برای مشاهده جدید y_new = w + ε_new واریانس‌ها با هم جمع شده و 1/3 + 1 = 4/3 را می‌سازند."
            mathTopicId="math-completing-square-gaussian-sum"
            mathTopicLabel="تکمیل مربع و جمع متغیرهای گاوسی"
          >
            تکمیل مربع در نمای پسین
          </MathHint>{' '}
          داریم <InlineMath math="(4-w)^2 + (6-w)^2 + w^2 = 3\left(w - \frac{10}{3}\right)^2 + \frac{56}{3}" />؛ پس توزیع پسین پارامتر و توزیع پیش‌بین عبارتند از:
        </p>
        <MathBlock math="w \mid \mathcal{D} \sim \mathcal{N}\!\left(\frac{10}{3},\; \frac{1}{3}\right), \qquad y_{\text{new}} \mid \mathcal{D} \sim \mathcal{N}\!\left(\frac{10}{3},\; \underbrace{1}_{\text{Observation noise}} + \underbrace{\frac{1}{3}}_{\text{Parameter uncertainty}} = \frac{4}{3}\right)" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-4 space-y-1">
            <div className="font-bold text-rose-950">عدم قطعیت تصادفی / ذاتی (Aleatoric)</div>
            <p className="text-slate-700 leading-6">پراکندگی ذاتی خروجی‌ها یا نویز مشاهده (<InlineMath math="\sigma^2" />) حتی وقتی پارامترها را دقیقاً بدانیم؛ با داده بیشتر الزاماً کم نمی‌شود.</p>
          </div>
          <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-4 space-y-1">
            <div className="font-bold text-sky-950">عدم قطعیت معرفتی (Epistemic)</div>
            <p className="text-slate-700 leading-6">ناشی از دانش محدود ما درباره مدل و پارامترها (<InlineMath math="1/3" />) که با افزودن داده‌های مفید کاهش می‌یابد.</p>
          </div>
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۲. فرمول کلی رگرسیون خطی-گاوسی بیزی و نمودارهای سینوسی
        </h2>
        <p>
          برای مدل کلی <InlineMath math="f(x;w) = w^T\boldsymbol{\phi}(x)" /> با ماتریس ویژگی‌های تبدیل‌یافته <InlineMath math="X" />، پیشین <InlineMath math="\mathcal{N}(0,\alpha^2 I)" /> و واریانس نویز معلوم <InlineMath math="\sigma^2" />:
        </p>
        <MathBlock math="S_N = \left(\frac{1}{\alpha^2}I + \frac{1}{\sigma^2}X^TX\right)^{-1}, \qquad m_N = \frac{1}{\sigma^2}S_N X^T y, \qquad p(w\mid\mathcal{D}) = \mathcal{N}(w\mid m_N, S_N)" />
        <MathBlock math="p(y \mid x, \mathcal{D}) = \mathcal{N}\!\left(y \mid m_N^T \boldsymbol{\phi}(x),\; \sigma^2 + \boldsymbol{\phi}(x)^T S_N \boldsymbol{\phi}(x)\right)" />
        <p>
          در نمودارهای اسلاید ۱۹ و ۲۰ با ۹ تابع پایه گاوسی روی الگوی سینوسی: منحنی سبز تابع واقعی، منحنی قرمز میانگین پیش‌بین و ناحیه صورتی باند <InlineMath math="\pm 1\sigma" /> (حدود ۶۸٪ احتمال) است که در محل نقاط آبی باریک و در نواحی خالی پهن می‌ماند. با نمونه‌برداری <InlineMath math="w^{(k)} \sim p(w\mid\mathcal{D})" /> (اسلاید ۲۰) می‌بینیم در داده‌های کم منحنی‌ها پراکنده و با داده بیشتر به هم نزدیک می‌شوند.
        </p>

        <BayesianPredictiveUncertaintyLab />

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۳. جدول مقایسه جامع سه روش و کد ساده پایتون
        </h2>
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-sm text-right">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="py-2 px-3 font-bold">ویژگی</th>
                <th className="py-2 px-3 font-bold">MLE</th>
                <th className="py-2 px-3 font-bold">MAP</th>
                <th className="py-2 px-3 font-bold">Bayesian</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr><td className="py-2 px-3 font-semibold">اطلاعات مورد استفاده</td><td className="py-2 px-3">داده‌ها و Likelihood</td><td className="py-2 px-3">داده‌ها و Prior</td><td className="py-2 px-3">داده‌ها و Prior</td></tr>
              <tr><td className="py-2 px-3 font-semibold">خروجی یادگیری</td><td className="py-2 px-3">تخمین نقطه‌ای پارامتر</td><td className="py-2 px-3">Mode توزیع Posterior</td><td className="py-2 px-3">کل توزیع Posterior</td></tr>
              <tr><td className="py-2 px-3 font-semibold">در فرض‌های گاوسی این درس</td><td className="py-2 px-3">Least Squares</td><td className="py-2 px-3">L2 Regularization (Ridge)</td><td className="py-2 px-3">Predictive Gaussian</td></tr>
              <tr><td className="py-2 px-3 font-semibold">عدم قطعیت پارامترها</td><td className="py-2 px-3">در نقطه تکی حفظ نمی‌شود</td><td className="py-2 px-3">در نقطه تکی حفظ نمی‌شود</td><td className="py-2 px-3 text-indigo-700 font-semibold">مستقیماً مدل می‌شود</td></tr>
            </tbody>
          </table>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-900 text-slate-100 p-4 text-xs sm:text-sm overflow-x-auto" dir="ltr">
          <pre className="leading-6 font-mono">{`import numpy as np
observations = np.array([4.0, 6.0]); n = len(observations)
sigma2, alpha2 = 1.0, 1.0
w_mle = observations.mean()                          # -> 5.000
lam = sigma2 / alpha2
w_map = observations.sum() / (n + lam)               # -> 3.333
post_var = 1 / (n / sigma2 + 1 / alpha2)             # -> 0.333
post_mean = post_var * observations.sum() / sigma2   # -> 3.333
pred_var = sigma2 + post_var                         # -> 1.333`}</pre>
        </div>

        <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-sm text-amber-950 leading-7">
          <strong>یادداشت دقت علمی درباره اسلایدها:</strong> (۱) عامل نرمال‌سازی استاندارد چگالی گاوسی <InlineMath math="1/(\sqrt{2\pi}\,\sigma)" /> است؛ (۲) در اسلاید ۱۴ به‌جای <InlineMath math="\max" /> باید نماد دقیق <InlineMath math="\arg\max" /> استفاده شود چون به خود پارامتر نیاز داریم؛ (۳) در رویکرد بیزی (اسلاید ۱۷ و ۱۸) بر خلاف یک عبارت مبهم در متن اسلاید، پارامتر بیشینه نمی‌شود بلکه روی توزیع پسین پارامترها انتگرال‌گیری (میانگین‌گیری) انجام می‌گیرد.
        </div>
      </div>
    ),
    summaryPoints: [
      <>توزیع پیش‌بین بیزی از انتگرال‌گیری روی کل توزیع پسین به دست می‌آید: <InlineMath math="p(y\mid x,\mathcal{D}) = \int p(y\mid x,w)p(w\mid\mathcal{D})\,dw" />.</>,
      <>واریانس کل پیش‌بینی مجموع عدم قطعیت مشاهده (<InlineMath math="\sigma^2" /> — Aleatoric) و عدم قطعیت پارامتر (<InlineMath math="\boldsymbol{\phi}^T S_N \boldsymbol{\phi}" /> — Epistemic) است؛ با داده مفید دومین بخش کاهش می‌یابد.</>,
      <>در مدل گاوسی با پیشین گاوسی، <InlineMath math="p(w\mid\mathcal{D}) = \mathcal{N}(m_N, S_N)" /> و میانگین پسین با مد (MAP) برابر است.</>,
    ],
  },
  // ==================== CHEAT SHEET 9 ====================
  {
    id: 'probabilistic-regression-cheat-sheet',
    number: 109,
    groupId: 'probabilistic-regression-bayesian',
    title: 'چیت‌شیت بخش ۹: تفاسیر احتمالاتی رگرسیون (MLE، MAP و بیزی)',
    content: () => (
      <div className="space-y-6">
        <div className="rounded-xl border border-indigo-300 bg-indigo-50/70 p-4 text-sm text-indigo-950 leading-7">
          <strong>تصویر بزرگ بخش ۹:</strong> با فرض نویز جمع‌شونده گوسی <InlineMath math="y=f(x;w)+\epsilon,\; \epsilon\sim\mathcal{N}(0,\sigma^2)" />، کمینه‌سازی خطای مربعات (MSE/SSE) دقیقاً معادل <strong>MLE</strong> است؛ رگرسیون Ridge دقیقاً معادل <strong>MAP</strong> با پیشین گوسی صفرمیانگین است؛ و <strong>رگرسیون بیزی</strong> با انتگرال‌گیری، عدم قطعیت مشاهده (<InlineMath math="\sigma^2" />) و پارامتر (<InlineMath math="\boldsymbol{\phi}^T S_N \boldsymbol{\phi}" />) را هم‌زمان مدل می‌کند.
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-1">
          ۱. فرمول‌های کلیدی و پل‌های احتمالاتی
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100 text-slate-800">
              <tr>
                <th className="border border-slate-200 px-3 py-2 text-right">رویکرد</th>
                <th className="border border-slate-200 px-3 py-2 text-right">فرمول ریاضی</th>
                <th className="border border-slate-200 px-3 py-2 text-right">هم‌ارز قطعی و نکته</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">مدل نویز و توزیع شرطی</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="y=f(x;w)+\epsilon,\; \epsilon\sim\mathcal{N}(0,\sigma^2) \implies y\mid x,w,\sigma^2\sim\mathcal{N}(f(x;w),\sigma^2)" /></td>
                <td className="border border-slate-200 px-3 py-2">بهترین تخمینگر تحت خطای مربعات: <InlineMath math="\mathbb{E}[y\mid x]=f(x;w)" /></td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">لگاریتم درست‌نمایی و MLE</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="\ln L = -n\ln\sigma-\frac{n}{2}\ln(2\pi)-\frac{1}{2\sigma^2}\text{SSE}(w),\quad \hat{\sigma}_{ML}^2=\frac{\text{SSE}(\hat{w}_{ML})}{n}" /></td>
                <td className="border border-slate-200 px-3 py-2">بیشینه‌سازی درست‌نمایی گوسی دقیقاً با کمینه‌سازی SSE/MSE یکی است</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">MAP و هم‌ارزی با Ridge</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="p(w)=\mathcal{N}(0,\alpha^2 I) \implies \min_w \big[\text{SSE}(w)+\lambda w^T w\big],\quad \lambda=\frac{\sigma^2}{\alpha^2}" /></td>
                <td className="border border-slate-200 px-3 py-2">برای تابع هدف MSE (تقسیم بر <InlineMath math="n" />) ضریب جریمه <InlineMath math="\lambda'=\frac{\sigma^2}{n\alpha^2}" /> است</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">پسین گاوسی پارامترها</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="p(w\mid\mathcal{D})=\mathcal{N}(m_N, S_N),\; S_N^{-1}=\frac{1}{\alpha^2}I+\frac{1}{\sigma^2}X^T X,\; m_N=\frac{1}{\sigma^2}S_N X^T y" /></td>
                <td className="border border-slate-200 px-3 py-2">در توزیع گوسی میانگین پسین (<InlineMath math="m_N" />) دقیقاً برابر مد (<InlineMath math="\hat{w}_{MAP}" />) است</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">توزیع پیش‌بین بیزی</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="p(y\mid x,\mathcal{D})=\mathcal{N}\big(m_N^T\boldsymbol{\phi}(x),\; \sigma^2 + \boldsymbol{\phi}(x)^T S_N \boldsymbol{\phi}(x)\big)" /></td>
                <td className="border border-slate-200 px-3 py-2">واریانس کل = عدم قطعیت ذاتی (<InlineMath math="\sigma^2" />) + عدم قطعیت پارامتر</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۲. جدول نگاشت توزیع نویز به تابع زیان (NLL) و مثال عددی
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100 text-slate-800">
              <tr>
                <th className="border border-slate-200 px-3 py-2 text-right">توزیع احتمالاتی</th>
                <th className="border border-slate-200 px-3 py-2 text-right">تابع زیان هم‌ارز (NLL)</th>
                <th className="border border-slate-200 px-3 py-2 text-right">تخمین بهینه نقطه پیش‌بینی</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">نویز گوسی (<InlineMath math="\mathcal{N}" />)</td><td className="border border-slate-200 px-3 py-1.5">MSE / SSE (مربعات خطا)</td><td className="border border-slate-200 px-3 py-1.5">میانگین شرطی <InlineMath math="\mathbb{E}[y\mid x]" /></td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">نویز لاپلاس (<InlineMath math="\text{Laplace}" />)</td><td className="border border-slate-200 px-3 py-1.5">MAE (قدر مطلق خطا)</td><td className="border border-slate-200 px-3 py-1.5">میانه شرطی (مقاوم در برابر نقاط پرت)</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">برچسب برنولی (<InlineMath math="\text{Bernoulli}" />)</td><td className="border border-slate-200 px-3 py-1.5">BCE (آنتروپی متقاطع باینری)</td><td className="border border-slate-200 px-3 py-1.5">احتمال کلاس مثبت <InlineMath math="P(y=1\mid x)" /></td></tr>
            </tbody>
          </table>
        </div>

        <CheatSheetCardDeck
          cards={[
            {
              id: 'pr-1',
              category: 'مثال عددی اسلاید',
              title: 'نتیجه مشاهدات y₁=4, y₂=6 با σ²=1 و پیشین N(0,1)',
              formula: '\\hat{w}_{ML}=5 \\quad\\text{vs}\\quad \\hat{w}_{MAP}=\\frac{10}{3},\\quad w\\mid\\mathcal{D}\\sim\\mathcal{N}\\Big(\\frac{10}{3},\\frac{1}{3}\\Big),\\quad y_{\\text{new}}\\mid\\mathcal{D}\\sim\\mathcal{N}\\Big(\\frac{10}{3},\\frac{4}{3}\\Big)',
              summary: 'پیشین N(0,1) میانگین را از ۵ به ۳.۳۳ به سمت صفر می‌کشد؛ و واریانس پیش‌بینی ۱.۳۳ مجموع واریانس نویز (۱) و واریانس پسین پارامتر (⅓) است.',
            },
            {
              id: 'pr-2',
              category: 'نسبت نویز به پیشین',
              title: 'رابطه دقیق ضریب منظم‌سازی ریج λ با واریانس‌ها',
              formula: '\\lambda = \\frac{\\sigma^2}{\\alpha^2}',
              summary: 'هرچه نویز داده (σ²) بیشتر یا اطمینان به پیشین (۱/α²) قوی‌تر باشد، λ بزرگ‌تر شده و وزن‌ها بیشتر به سمت صفر منقبض می‌شوند.',
            },
            {
              id: 'pr-3',
              category: 'دو نوع عدم قطعیت',
              title: 'تفاوت Aleatoric و Epistemic در پیش‌بینی بیزی',
              formula: '\\text{Var}(y\\mid x,\\mathcal{D}) = \\underbrace{\\sigma^2}_{\\text{Aleatoric}} + \\underbrace{\\boldsymbol{\\phi}(x)^T S_N \\boldsymbol{\\phi}(x)}_{\\text{Epistemic}}',
              summary: 'بخش اول ناشی از نویز ذاتی مشاهده است و با داده بیشتر کم نمی‌شود؛ بخش دوم ناشی از ناآگاهی درباره w است که در نواحی پرداده کوچک می‌شود.',
            },
            {
              id: 'pr-4',
              category: 'میانگین یا مد',
              title: 'چرا در مدل گاوسی m_N با w_MAP یکی است؟',
              summary: 'چون توزیع پسین w یک توزیع نرمال چندمتغیره متقارن است که در آن قله (مد) و مرکز ثقل (میانگین) روی یک نقطه قرار می‌گیرند.',
            },
          ]}
        />
      </div>
    ),
    summaryPoints: [
      <>تحت فرض نویز گوسی، کمینه‌سازی SSE برابر MLE است و افزودن پیشین گوسی <InlineMath math="\mathcal{N}(0,\alpha^2 I)" /> دقیقاً رگرسیون Ridge را با <InlineMath math="\lambda=\sigma^2/\alpha^2" /> نتیجه می‌دهد.</>,
      <>در پیش‌بینی بیزی، واریانس کل برابر <InlineMath math="\sigma^2 + \boldsymbol{\phi}(x)^T S_N \boldsymbol{\phi}(x)" /> است و هر دو عدم قطعیت مشاهده و پارامتر را لحاظ می‌کند.</>,
    ],
  },
];
