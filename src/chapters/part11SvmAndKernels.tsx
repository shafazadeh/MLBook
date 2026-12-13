import React from 'react';
import { Lesson } from './types';
import { InlineMath, MathBlock } from '../components/MathText';
import { MathHint } from '../components/MathHint';
import { CheatSheetCardDeck } from '../components/CheatSheetCardDeck';
import {
  SvmMarginAndDualLab,
  SoftMarginHingeAndCLab,
  KernelTrickAndRbfLab,
  KernelRidgeAndSetStringLab,
} from '../components/diagrams/SvmAndKernelDiagrams';

export const part11Lessons: Lesson[] = [
  // ==================== LESSON 38 ====================
  {
    id: 'svm-margin-hard-and-dual-kkt',
    number: 38,
    title: 'ماشین بردار پشتیبان (SVM)، حاشیه بیشینه، مسئله دوگان (Dual) و شرایط KKT',
    groupId: 'svm-and-kernel-methods',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <div className="rounded-xl border border-orange-200 bg-orange-50/70 p-4 text-[15px] text-orange-950 leading-7">
          <strong>مسیر یادگیری بخش یازدهم (بر اساس اسلایدهای ۱ تا ۸۴ درس ML شریف، CE-717):</strong> در بخش دهم دیدیم Perceptron صرفاً دنبال <em>یک</em> خط جداکننده می‌گردد. در <strong>Support Vector Machine (SVM)</strong> یاد می‌گیریم چگونه بهترین مرز با <strong>بیشترین حاشیه (Margin)</strong> را بیابیم، چطور آن را به مسئله <strong>دوگان (Dual)</strong> تبدیل کنیم تا با <strong>شرایط KKT</strong> بردارهای پشتیبان را بشناسیم، و در ادامه با <strong>Soft-Margin</strong>، <strong>Kernel Trick</strong> و <strong>Kernel Ridge Regression</strong> داده‌های غیرخطی و غیربرداری را مدل‌سازی کنیم.
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۱. از Perceptron به SVM: اصلاً مشکل چیست و جدول نمادها
        </h2>
        <p>
          در دسته‌بندی دودویی با برچسب‌های <InlineMath math="y_i \in \{-1, +1\}" /> از تابع امتیاز خطی زیر استفاده می‌کنیم (مثلاً ویژگی‌های ایمیل می‌توانند تعداد لینک‌ها و تعداد کلمات تبلیغاتی باشند و خروجی Spam یا Not Spam):
        </p>
        <MathBlock math="f(x) = w^T x + b, \qquad \hat{y} = \begin{cases} +1 & f(x) \ge 0 \\ -1 & f(x) < 0 \end{cases}" />
        <p>
          قرارداد ما برای امتیاز صفر انتخاب کلاس مثبت است؛ در مسائل عملی می‌توان قرارداد دیگری گذاشت. در Perceptron اگر داده‌ها خطی جدا شوند ممکن است صدها خط درست وجود داشته باشند. فرض کنید داده‌های یک‌بعدی زیر را داریم: کلاس منفی در <InlineMath math="\{0, 1\}" /> و کلاس مثبت در <InlineMath math="\{3, 4\}" />. سه مرز کاندید <InlineMath math="A=1.2" />، <InlineMath math="B=2" /> و <InlineMath math="C=2.8" /> هر سه تمام داده‌های فعلی را درست جدا می‌کنند؛ اما <InlineMath math="A" /> تنها <InlineMath math="0.2" /> واحد از <InlineMath math="x=1" /> فاصله دارد و <InlineMath math="C" /> تنها <InlineMath math="0.2" /> واحد از <InlineMath math="x=3" />، در حالی که مرز <InlineMath math="B=2" /> از نزدیک‌ترین نقاط هر دو کلاس ۱ واحد فاصله دارد!
        </p>
        <p>
          <strong>SVM به‌جای پذیرش هر مرز جداکننده، مرزی با بیشترین Margin پیدا می‌کند.</strong> Margin بزرگ‌تر می‌تواند به Generalization بهتر کمک کند؛ اما این تضمین نمی‌کند که خطای Test همیشه کمتر باشد. مقایسه با درس قبل: Perceptron یک جداکننده می‌خواهد؛ Fisher LDA جهتی با فاصله میانگین زیاد و پراکندگی کم می‌خواهد؛ و SVM مرزی با Margin بزرگ و کنترل نقض Margin در حالت Soft می‌جوید.
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100 text-slate-800">
              <tr>
                <th className="border border-slate-200 px-3 py-2 text-right">نماد</th>
                <th className="border border-slate-200 px-3 py-2 text-right">معنی در فرمول‌های SVM</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-mono" dir="ltr"><InlineMath math="x_i" /> یا <InlineMath math="x^{(i)}" /></td><td className="border border-slate-200 px-3 py-1.5">بردار ویژگی‌های نمونه شماره <InlineMath math="i" /> (با <InlineMath math="d" /> ویژگی و <InlineMath math="N" /> نمونه آموزشی)</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-mono" dir="ltr"><InlineMath math="y_i \in \{-1,+1\}" /></td><td className="border border-slate-200 px-3 py-1.5">کلاس واقعی نمونه <InlineMath math="i" /></td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-mono" dir="ltr"><InlineMath math="w,\; b\text{ (یا }w_0\text{)}" /></td><td className="border border-slate-200 px-3 py-1.5">بردار وزن‌ها با طول <InlineMath math="\|w\|" /> و Bias (جدا از <InlineMath math="w" /> تا وارد جریمه <InlineMath math="\|w\|^2" /> نشود)</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-mono" dir="ltr"><InlineMath math="f(x),\; \hat{y}" /></td><td className="border border-slate-200 px-3 py-1.5">امتیاز خام مدل (نه احتمال) و کلاس پیش‌بینی‌شده</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-mono" dir="ltr"><InlineMath math="\alpha_i,\; \xi_i,\; C" /></td><td className="border border-slate-200 px-3 py-1.5">ضریب لاگرانژ قید <InlineMath math="i" />، متغیر Slack نقض Margin و ضریب جریمه در Soft-Margin</td></tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۲. هندسه مرز تصمیم، فاصله نقطه و قرارداد مقیاس‌بندی Margin
        </h2>
        <p>
          مرز تصمیم <InlineMath math="w^T x + b = 0" /> در یک بعد یک نقطه، در دو بعد خط (مثلاً <InlineMath math="2x_1 - x_2 - 1 = 0 \Rightarrow x_2 = 2x_1 - 1" />)، در سه بعد صفحه و در <InlineMath math="d" /> بعد یک Hyperplane با <InlineMath math="d-1" /> بعد است (<InlineMath math="w \ne 0" />).{' '}
          <MathHint
            title="فاصله عمودی نقطه از ابرصفحه و چرایی تقسیم بر ||w||"
            explanation="اگر p نزدیک‌ترین نقطه روی مرز به x باشد، x = p + r(w/||w||) و چون wᵀp+b=0 است، داریم wᵀx+b = r||w||. تقسیم بر طول وزن باعث می‌شود مقیاس‌دهی x-2=0 به 10x-20=0 فاصله واقعی را تغییر ندهد."
            mathTopicId="math-projection-outer-rayleigh"
            mathTopicLabel="فاصله از ابرصفحه و نرم بردار"
          >
            فرمول فاصله عمودی نقطه تا مرز
          </MathHint>{' '}
          عبارت است از (مثال دوبعدی: برای <InlineMath math="w=(3,4),\; b=-5,\; x=(1,2)" /> داریم <InlineMath math="f(x)=6,\; \|w\|=5 \Rightarrow \operatorname{dist}=6/5=1.2" />):
        </p>
        <MathBlock math="\operatorname{dist}(x, H) = \frac{|w^T x + b|}{\|w\|}" />
        <p>
          چرا خطوط حاشیه را برابر <InlineMath math="+1" /> و <InlineMath math="-1" /> قرار می‌دهیم؟ چون برای هر <InlineMath math="k&gt;0" />، ضرب <InlineMath math="w" /> و <InlineMath math="b" /> در <InlineMath math="k" /> مرز <InlineMath math="w^Tx+b=0" /> را تغییر نمی‌دهد (مثلاً <InlineMath math="x-2=0" /> و <InlineMath math="3x-6=0" /> یکی هستند). SVM از این آزادی استفاده می‌کند و ضرایب را طوری مقیاس‌بندی می‌کند که کمترین امتیاز علامت‌دار نمونه‌های آموزش دقیقاً <InlineMath math="1" /> شود:
        </p>
        <MathBlock math="\min_i y_i(w^T x_i + b) = 1 \;\Longrightarrow\; \text{Margin planes: } w^T x + b = \pm 1, \quad \text{Margin width} = \frac{2}{\|w\|}" />
        <p>
          عدد ۱ یک <strong>قرارداد مقیاس‌بندی</strong> است (نه احتمال و نه فاصله فیزیکی ثابت). فاصله مرز تا هر سطح Margin برابر <InlineMath math="1/\|w\|" /> و پهنای کل نوار <InlineMath math="2/\|w\|" /> است (برخی منابع به فاصله یک‌طرفه Margin می‌گویند و برخی به پهنای کل؛ هدف بهینه‌سازی یکسان است).
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۳. Functional Margin و فرمول‌بندی Hard-Margin SVM (QP)
        </h2>
        <p>
          برای ترکیب شرط دو کلاس در یک نامساوی، امتیاز خام را در برچسب <InlineMath math="y_i \in \{-1,+1\}" /> ضرب می‌کنیم تا <strong>Functional Margin</strong> یعنی <InlineMath math="m_i = y_i f(x_i) = y_i(w^T x_i + b) \ge 1" /> ساخته شود (و فاصله علامت‌دار هندسی یا Geometric Margin برابر <InlineMath math="m_i / \|w\|" /> است). در Hard-Margin فرض می‌کنیم داده‌ها واقعاً Linearly Separable هستند و هیچ نقضی مجاز نیست:
        </p>
        <MathBlock math="\min_{w,b} \;\frac{1}{2}\|w\|^2 \qquad \text{s.t.} \quad y_i(w^T x_i + b) \ge 1, \quad i=1,\dots,N" />
        <p>
          چرا مربع و ضریب <InlineMath math="1/2" />؟ کمینه کردن <InlineMath math="\|w\|" /> همان بیشینه کردن <InlineMath math="2/\|w\|" /> است؛ مجذور <InlineMath math="\|w\|^2 = w^Tw" /> تابعی هموار و{' '}
          <MathHint
            title="تحدب تابع هدف و مشتق‌گیری"
            explanation="تابع ½||w||² یک سهمی‌گون اکیداً محدب نسبت به w است و مشتق آن نسبت به w بدون هیچ ضریب اضافه‌ای برابر خود w می‌شود."
            mathTopicId="math-convexity-hessian-combinatorics"
            mathTopicLabel="تحدب و هسین"
          >
            محدب
          </MathHint>{' '}
          می‌سازد؛ و ضریب <InlineMath math="1/2" /> مشتق را به <InlineMath math="w" /> ساده می‌کند. با قرار دادن <InlineMath math="z=[w; b]" /> این مسئله یک <strong>Quadratic Programming (QP)</strong> محدب با ماتریس مثبت نیمه‌معین <InlineMath math="Q" /> است (روی وزن‌ها همانی و روی Bias صفر؛ البته اگر داده‌ها خطی جدا نشوند، Hard-Margin جواب feasible ندارد).
        </p>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm space-y-2">
          <div className="font-bold text-slate-900">مثال کامل با دست روی <InlineMath math="\{0,1\}\to -1" /> و <InlineMath math="\{3,4\}\to +1" />:</div>
          <p>
            نزدیک‌ترین نقاط در <InlineMath math="x=1" /> و <InlineMath math="x=3" /> هستند؛ با اعمال شرط Margin روی آن‌ها داریم <InlineMath math="w(1)+b=-1" /> و <InlineMath math="w(3)+b=+1" />. با تفریق دو معادله، <InlineMath math="2w=2 \Rightarrow w=1,\; b=-2" /> به دست می‌آید؛ پس <InlineMath math="f(x)=x-2" />، پهنای Margin برابر <InlineMath math="2" /> و امتیاز علامت‌دار چهار نقطه به‌ترتیب <InlineMath math="2, 1, 1, 2" /> است.
          </p>
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۴. مسئله Primal در برابر Dual و استخراج ۵-مرحله‌ای با لاگرانژی
        </h2>
        <p>
          به‌جای حل مستقیم روی <InlineMath math="w, b" /> (Primal با حدود <InlineMath math="d" /> متغیر)، می‌توانیم برای هر نمونه آموزشی یک ضریب <InlineMath math="\alpha_i \ge 0" /> بیابیم (Dual با <InlineMath math="N" /> متغیر) که سه مزیت کلیدی دارد: ۱) شناخت Support Vectorها، ۲) ظاهر شدن داده‌ها فقط به‌صورت Dot Product <InlineMath math="x_i^T x_j" /> (زمینه Kernel Trick)، و ۳) مناسب بودن برای برخی ابعاد. به{' '}
          <MathHint
            title="لاگرانژی قیود نامساوی، دوگانگی قوی و مثال min u² s.t. u≥2"
            explanation="با تبدیل قید u≥2 به g(u)=2-u≤0 و ساخت L(u,α)=u²+α(2-u) با α≥0، تحت تحدب و شرط Slater مقدار بهینه Primal و Dual برابر می‌شوند (در مثال اسلاید ۱۵: α*=4, u*=2 و p*=d*=4)."
            mathTopicId="math-kkt-duality-gram-taylor"
            mathTopicLabel="دوگانگی لاگرانژ، KKT، PSD و تیلور"
          >
            دوگانگی لاگرانژ و شرط Slater
          </MathHint>{' '}
          تکیه می‌کنیم و Dual مسئله Hard-Margin را در پنج گام استخراج می‌کنیم:
        </p>
        <ol className="list-decimal pr-6 space-y-2 text-[15px]">
          <li>
            <strong>استانداردسازی قیود:</strong> <InlineMath math="1 - y_i(w^T x_i + b) \le 0" />.
          </li>
          <li>
            <strong>ساخت لاگرانژی:</strong> <InlineMath math="\mathcal{L}(w,b,\alpha) = \frac{1}{2}w^T w + \sum_{i=1}^N \alpha_i \big[1 - y_i(w^T x_i + b)\big]" /> با <InlineMath math="\alpha_i \ge 0" />.
          </li>
          <li>
            <strong>صفر کردن مشتق نسبت به <InlineMath math="w" /> و <InlineMath math="b" />:</strong>
            <MathBlock math="\nabla_w \mathcal{L} = w - \sum_i \alpha_i y_i x_i = 0 \implies w = \sum_i \alpha_i y_i x_i, \qquad \frac{\partial \mathcal{L}}{\partial b} = -\sum_i \alpha_i y_i = 0 \implies \sum_i \alpha_i y_i = 0" />
            اگر شرط دوم برقرار نباشد، لاگرانژی نسبت به <InlineMath math="b" /> بدون کران پایین به <InlineMath math="-\infty" /> می‌رود.
          </li>
          <li>
            <strong>جایگذاری در <InlineMath math="\mathcal{L}" />:</strong> جمله <InlineMath math="-b\sum \alpha_i y_i" /> صفر می‌شود و داریم <InlineMath math="\mathcal{L} = \sum_i \alpha_i - \frac{1}{2}w^T w" />؛ با جایگذاری <InlineMath math="w^Tw = \sum_i \sum_j \alpha_i \alpha_j y_i y_j x_i^T x_j" /> دو سیگما پدید می‌آید.
          </li>
          <li>
            <strong>فرم نهایی Dual و شکل ماتریسی QP (<InlineMath math="Q_{ij} = y_i y_j x_i^T x_j" />):</strong>
            <MathBlock math="\max_{\alpha}\; \sum_{i=1}^N \alpha_i - \frac{1}{2}\sum_{i=1}^N\sum_{j=1}^N \alpha_i \alpha_j y_i y_j x_i^T x_j \qquad \text{s.t.}\quad \sum_{i=1}^N \alpha_i y_i = 0, \quad \alpha_i \ge 0" />
            در فرم ماتریسی با <InlineMath math="Q = \operatorname{diag}(y) X X^T \operatorname{diag}(y)" /> (مثبت نیمه‌معین)، داریم <InlineMath math="\min_\alpha \frac{1}{2}\alpha^T Q\alpha - \mathbf{1}^T \alpha" />.
          </li>
        </ol>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۵. شرایط KKT، بردارهای پشتیبان (Support Vectors) و حل کامل مثال Dual
        </h2>
        <p>
          در مسئله محدب SVM تحت شرط Slater، چهار شرط KKT برای بهینگی لازم و کافی‌اند:
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100 text-slate-800">
              <tr>
                <th className="border border-slate-200 px-3 py-2 text-right">شرط KKT</th>
                <th className="border border-slate-200 px-3 py-2 text-right">فرمول</th>
                <th className="border border-slate-200 px-3 py-2 text-right">معنای عملی</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">Stationarity</td><td className="border border-slate-200 px-3 py-1.5" dir="ltr"><InlineMath math="w=\sum_i \alpha_i y_i x_i,\; \sum_i \alpha_i y_i = 0" /></td><td className="border border-slate-200 px-3 py-1.5">مشتق لاگرانژی نسبت به <InlineMath math="w,b" /> صفر است</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">Primal & Dual Feasibility</td><td className="border border-slate-200 px-3 py-1.5" dir="ltr"><InlineMath math="y_i f(x_i) \ge 1,\; \alpha_i \ge 0" /></td><td className="border border-slate-200 px-3 py-1.5">رعایت قیود اصلی و نامنفی بودن ضرایب</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">Complementary Slackness</td><td className="border border-slate-200 px-3 py-1.5" dir="ltr"><InlineMath math="\alpha_i [1 - y_i f(x_i)] = 0" /></td><td className="border border-slate-200 px-3 py-1.5">اگر <InlineMath math="y_i f(x_i)&gt;1" /> (غیرفعال)، حتماً <InlineMath math="\alpha_i=0" /> است؛ اگر <InlineMath math="\alpha_i&gt;0" /> باشد حتماً روی Margin است (برعکس در حالت تباهیده ممکن است <InlineMath math="\alpha_i=0" /> بماند)</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          نمونه‌های با <InlineMath math="\alpha_i &gt; 0" /> را <strong>Support Vector</strong> می‌نامیم؛ تنها آن‌ها در وزن <InlineMath math="w = \sum_{i:\alpha_i&gt;0}\alpha_i y_i x_i" /> و پیش‌بینی <InlineMath math="\hat{y}=\operatorname{sign}(b + \sum_{i:\alpha_i&gt;0}\alpha_i y_i x_i^T x)" /> شرکت دارند. برای یافتن Bias از هر Support Vector مثل <InlineMath math="x_s" /> (چون <InlineMath math="y_s^2=1" />) استفاده می‌کنیم: <InlineMath math="b = y_s - w^T x_s" /> (در عمل میانگین می‌گیرند).
        </p>
        <p>
          <strong>حل Dual مثال <InlineMath math="\{0,1,3,4\}" />:</strong> نقاط <InlineMath math="0,4" /> دور از حاشیه‌اند (<InlineMath math="\alpha_0=\alpha_4=0" />) و طبق <InlineMath math="-\alpha_1+\alpha_3=0" /> هر دو را <InlineMath math="a" /> می‌گیریم؛ پس <InlineMath math="w=a(-1)(1)+a(+1)(3)=2a" /> و <InlineMath math="D(a)=2a-\frac{1}{2}(2a)^2=2a-2a^2" /> که با <InlineMath math="D'(a)=2-4a=0" /> به <InlineMath math="a=0.5" /> می‌رسد. در نتیجه <InlineMath math="\alpha=(0, 0.5, 0.5, 0)" />، <InlineMath math="w=1" />، <InlineMath math="b=-1-1=-2" /> و مقدار بهینه Primal و Dual هر دو <InlineMath math="0.5" /> می‌شوند (پیش‌بینی برای <InlineMath math="x=2.6" /> برابر <InlineMath math="f(2.6)=-2 + 0.5(-1)(2.6) + 0.5(3)(2.6)=0.6 \Rightarrow +1" />).
        </p>

        <SvmMarginAndDualLab />
      </div>
    ),
    summaryPoints: [
      <>SVM در حالت خطی و تفکیک‌پذیر، با قرارداد مقیاس‌بندی <InlineMath math="\min_i y_i(w^Tx_i+b)=1" /> مسئله محدب <InlineMath math="\min \frac{1}{2}\|w\|^2" /> را حل می‌کند تا پهنای نوار <InlineMath math="2/\|w\|" /> بیشینه شود.</>,
      <>در فرم Dual با شرط <InlineMath math="\sum \alpha_i y_i=0" /> و <InlineMath math="\alpha_i \ge 0" />، داده‌ها فقط به‌صورت ضرب داخلی <InlineMath math="x_i^T x_j" /> ظاهر می‌شوند و <InlineMath math="w = \sum_i \alpha_i y_i x_i" /> به دست می‌آید.</>,
      <>طبق Complementary Slackness (<InlineMath math="\alpha_i[1-y_i f(x_i)]=0" />)، تنها نقاط روی حاشیه می‌توانند <InlineMath math="\alpha_i &gt; 0" /> داشته باشند (Support Vectors) و برای بازیابی بایاس داریم <InlineMath math="b = y_s - w^T x_s" />.</>,
    ],
  },

  // ==================== LESSON 39 ====================
  {
    id: 'soft-margin-slack-hinge-and-dual',
    number: 39,
    title: 'Soft-Margin SVM، متغیرهای Slack، تابع زیان Hinge و دوگان کران‌دار',
    groupId: 'svm-and-kernel-methods',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <div className="rounded-xl border border-orange-200 bg-orange-50/70 p-4 text-[15px] text-orange-950 leading-7">
          در دنیای واقعی داده‌ها همیشه خطی تفکیک‌پذیر نیستند (مثلاً دو نمونه با ویژگی یکسان و برچسب متفاوت به دلیل نویز). در این درس دو دلیل شکست مرز خطی، فرمول‌بندی <strong>Soft-Margin</strong> با متغیر <InlineMath math="\xi_i" /> و پارامتر <InlineMath math="C" />، هم‌ارزی کامل با <strong>Hinge Loss</strong>، و تغییر مهم قید Dual به <InlineMath math="0 \le \alpha_i \le C" /> را می‌آموزیم.
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۱. دو دلیل متفاوت برای شکست مرز خطی و متغیرهای Slack
        </h2>
        <p>
          نباید دو مشکل کاملاً متفاوت را با هم اشتباه بگیریم: ۱) <strong>هم‌پوشانی یا نویز</strong> در داده‌هایی که اساساً خطی‌اند (راه‌حل: <strong>Soft-Margin</strong>)، و ۲) <strong>ساختار ذاتاً غیرخطی</strong> مانند دایره‌های هم‌مرکز <InlineMath math="x_1^2 + x_2^2 = 1" /> که زیاد کردن <InlineMath math="C" /> حلش نمی‌کند (راه‌حل: <strong>Feature Transformation یا Kernel</strong>؛ و در نیاز هم‌زمان، Nonlinear Soft-Margin SVM).
        </p>
        <p>
          در Soft-Margin برای هر نمونه یک متغیر نقض حاشیه به نام <strong>Slack Variable</strong> (<InlineMath math="\xi_i \ge 0" />) تعریف می‌کنیم و برای <InlineMath math="C &gt; 0" /> تابع هدف را می‌نویسیم:
        </p>
        <MathBlock math="\min_{w,b,\xi}\;\frac{1}{2}\|w\|^2 + C\sum_{i=1}^N \xi_i \qquad \text{s.t.}\quad y_i(w^T x_i + b) \ge 1 - \xi_i,\quad \xi_i \ge 0" />
        <p>
          در پاسخ بهینه با <InlineMath math="C&gt;0" />، کوچک‌ترین مقدار ممکن برای Slack انتخاب می‌شود: <InlineMath math="\xi_i^* = \max(0,\, 1 - y_i f(x_i))" />. توجه کنید <InlineMath math="\xi_i" /> در مقیاس امتیاز مدل است (فاصله هندسی نقض برابر <InlineMath math="\xi_i / \|w\|" /> است اگر <InlineMath math="w \ne 0" />):
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100 text-slate-800">
              <tr>
                <th className="border border-slate-200 px-3 py-2 text-right"><InlineMath math="m_i = y_i f(x_i)" /></th>
                <th className="border border-slate-200 px-3 py-2 text-right">کوچک‌ترین <InlineMath math="\xi_i" /></th>
                <th className="border border-slate-200 px-3 py-2 text-right">وضعیت نمونه</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-mono" dir="ltr">2 (≥ 1)</td><td className="border border-slate-200 px-3 py-1.5 font-mono" dir="ltr">0</td><td className="border border-slate-200 px-3 py-1.5">درست و بیرون از حاشیه</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-mono" dir="ltr">1</td><td className="border border-slate-200 px-3 py-1.5 font-mono" dir="ltr">0</td><td className="border border-slate-200 px-3 py-1.5">درست و دقیقاً روی حاشیه</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-mono" dir="ltr">0.6 (0 &lt; m &lt; 1)</td><td className="border border-slate-200 px-3 py-1.5 font-mono" dir="ltr">0.4 (0 &lt; ξ &lt; 1)</td><td className="border border-slate-200 px-3 py-1.5">کلاس درست، ولی داخل حاشیه</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-mono" dir="ltr">0</td><td className="border border-slate-200 px-3 py-1.5 font-mono" dir="ltr">1</td><td className="border border-slate-200 px-3 py-1.5">دقیقاً روی مرز تصمیم</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-mono" dir="ltr">-0.3 (&lt; 0)</td><td className="border border-slate-200 px-3 py-1.5 font-mono" dir="ltr">1.3 (&gt; 1)</td><td className="border border-slate-200 px-3 py-1.5">اشتباه؛ در سمت نادرست مرز</td></tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۲. نقش پارامتر C، مثال عددی و ارتباط با Regularization رگرسیون
        </h2>
        <p>
          پارامتر <InlineMath math="C" /> یک Hyperparameter است (معمولاً با Cross-Validation انتخاب می‌شود) که تعادل بین کوچک نگه داشتن <InlineMath math="\|w\|^2" /> و جریمه <InlineMath math="\sum \xi_i" /> را تنظیم می‌کند: <strong>C کوچک</strong> = Regularization قوی‌تر و پذیرش نقض بیشتر؛ <strong>C بزرگ</strong> = جریمه سنگین‌تر برای نقض (ولی در داده غیرجداشدنی حتی با <InlineMath math="C \to \infty" /> نمی‌توان جواب Hard-Margin ساخت). در Soft-Margin برعکس Hard-Margin، همیشه نقطه <InlineMath math="w=0, b=0, \xi_i=1" /> شدنی است. اگر تابع هدف را بر <InlineMath math="CN" /> تقسیم کنیم:
        </p>
        <MathBlock math="\min_{w,b}\;\frac{1}{2CN}\|w\|^2 + \frac{1}{N}\sum_{i=1}^N \max(0,\, 1 - y_i f(x_i)) \quad\Longleftrightarrow\quad \lambda = \frac{1}{CN}" />
        <p>
          که دقیقاً توضیح می‌دهد چرا بزرگ‌تر شدن <InlineMath math="C" /> معادل ضعیف‌تر شدن جریمه <InlineMath math="\lambda" /> در Ridge/MAP است! در مثال عددی دو نقطه‌ای <InlineMath math="(x=-1, y=-1)" /> و <InlineMath math="(x=+1, y=+1)" /> با تقارن <InlineMath math="b=0" /> داریم <InlineMath math="J(w) = \frac{1}{2}w^2 + 2C\max(0, 1-w)" /> که کمینه آن برابر است با:
        </p>
        <MathBlock math="w^* = \min(2C, 1) \implies \begin{cases} C=0.1 \Rightarrow w^*=0.2,\; \xi=0.8,\; \text{width}=10 \\ C=0.25 \Rightarrow w^*=0.5,\; \xi=0.5,\; \text{width}=4 \\ C\ge 0.5 \Rightarrow w^*=1,\; \xi=0,\; \text{width}=2 \end{cases}" />
        <p>
          دقت کنید که با <InlineMath math="C=0.1" /> هم هر دو نمونه درست دسته‌بندی شده‌اند ولی داخل حاشیه افتاده‌اند؛ یعنی <strong>نقض Margin همیشه به معنای Classification Error نیست</strong>.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۳. Hinge Loss در برابر 0-1، Perceptron و SSE (اسلاید ۴۱ تا ۴۲)
        </h2>
        <p>
          با جایگذاری <InlineMath math="\xi_i = \max(0, 1 - y_i f(x_i))" /> در Soft-Margin، مسئله بدون قید به <strong>Hinge Loss</strong> تبدیل می‌شود که کران بالای محدب 0-1 Loss است (در <InlineMath math="m=1" /> مانند لولا می‌شکند و به‌جای مشتق کلاسیک از{' '}
          <MathHint
            title="ساب‌گرادیان در نقطه شکست"
            explanation="در m=1، شیب چپ Hinge برابر -1 و شیب راست آن 0 است؛ بنابراین زیرشیب (Subgradient) مجاز هر عددی در بازه [-1, 0] بوده و مانع بهینه‌سازی محدب نمی‌شود."
            mathTopicId="math-projection-outer-rayleigh"
            mathTopicLabel="فاصله از ابرصفحه و ساب‌گرادیان"
          >
            Subgradient
          </MathHint>{' '}
          استفاده می‌شود):
        </p>
        <MathBlock math="\ell_{\text{hinge}}(y, f(x)) = \max(0,\, 1 - y f(x)) = \max(0,\, 1 - m)" />
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100 text-slate-800">
              <tr>
                <th className="border border-slate-200 px-3 py-2 text-right">تابع زیان</th>
                <th className="border border-slate-200 px-3 py-2 text-right">فرمول بر حسب <InlineMath math="m=yf" /></th>
                <th className="border border-slate-200 px-3 py-2 text-right">تفاوت رفتاری</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">0-1 Loss</td><td className="border border-slate-200 px-3 py-1.5" dir="ltr"><InlineMath math="\mathbf{1}[m \le 0]" /></td><td className="border border-slate-200 px-3 py-1.5">پله‌ای با مشتق صفر و بهینه‌سازی سخت (NP-hard در حالت عمومی)</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">SSE روی امتیاز خام</td><td className="border border-slate-200 px-3 py-1.5" dir="ltr"><InlineMath math="(f-y)^2 = (m-1)^2" /></td><td className="border border-slate-200 px-3 py-1.5">حتی نقاط خیلی مطمئن (<InlineMath math="m=3 \Rightarrow 4" />) را جریمه می‌کند</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">Perceptron Loss</td><td className="border border-slate-200 px-3 py-1.5" dir="ltr"><InlineMath math="\max(0,-m)" /></td><td className="border border-slate-200 px-3 py-1.5">به‌محض <InlineMath math="m \ge 0" /> صفر می‌شود و حاشیه ایمن نمی‌خواهد</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">Hinge Loss</td><td className="border border-slate-200 px-3 py-1.5" dir="ltr"><InlineMath math="\max(0, 1-m)" /></td><td className="border border-slate-200 px-3 py-1.5">نقاط درست داخل حاشیه (<InlineMath math="0 &lt; m &lt; 1" />) را هم جریمه می‌کند و در <InlineMath math="m\ge 1" /> صفر است</td></tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۴. استخراج Soft-Margin Dual (α و β) و شرایط KKT کران‌دار (اسلاید ۴۳ تا ۴۷)
        </h2>
        <p>
          برای دو دسته قید <InlineMath math="1 - \xi_i - y_i(w^T x_i + b) \le 0" /> (ضریب <InlineMath math="\alpha_i \ge 0" />) و <InlineMath math="-\xi_i \le 0" /> (ضریب <InlineMath math="\beta_i \ge 0" /> یا <InlineMath math="\mu_i \ge 0" />) لاگرانژی می‌سازیم:
        </p>
        <MathBlock math="\mathcal{L}(w,b,\xi,\alpha,\beta) = \frac{1}{2}w^Tw + C\sum_{i=1}^N \xi_i + \sum_{i=1}^N \alpha_i\big[1-\xi_i-y_i(w^Tx_i+b)\big] - \sum_{i=1}^N \beta_i \xi_i" />
        <p>
          مشتق نسبت به <InlineMath math="w" /> و <InlineMath math="b" /> عیناً همان <InlineMath math="w=\sum \alpha_i y_i x_i" /> و <InlineMath math="\sum \alpha_i y_i = 0" /> را می‌دهد؛ اما مشتق جدید نسبت به <InlineMath math="\xi_i" /> تعیین‌کننده است:
        </p>
        <MathBlock math="\frac{\partial\mathcal{L}}{\partial\xi_i} = C - \alpha_i - \beta_i = 0 \implies \beta_i = C - \alpha_i \ge 0 \implies \boxed{0 \le \alpha_i \le C}" />
        <p>
          با جایگذاری، تمام جمله‌های شامل <InlineMath math="\xi_i" /> و <InlineMath math="\beta_i" /> حذف می‌شوند و <strong>تابع هدف Dual دقیقاً مثل Hard-Margin می‌ماند</strong>، فقط سقف <InlineMath math="C" /> به قید <InlineMath math="\alpha_i" /> اضافه می‌شود! دو شرط Complementary Slackness عبارت‌اند از <InlineMath math="\alpha_i[1 - \xi_i - y_i f(x_i)] = 0" /> و <InlineMath math="(C - \alpha_i)\xi_i = 0" />:
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100 text-slate-800">
              <tr>
                <th className="border border-slate-200 px-3 py-2 text-right">مقدار <InlineMath math="\alpha_i" /></th>
                <th className="border border-slate-200 px-3 py-2 text-right">نتیجه ریاضی (<InlineMath math="C&gt;0" />)</th>
                <th className="border border-slate-200 px-3 py-2 text-right">معنی و نقش در مدل</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border border-slate-200 px-3 py-1.5" dir="ltr"><InlineMath math="\alpha_i = 0" /></td><td className="border border-slate-200 px-3 py-1.5" dir="ltr"><InlineMath math="\xi_i = 0,\; y_i f(x_i) \ge 1" /></td><td className="border border-slate-200 px-3 py-1.5">در نمایش <InlineMath math="w" /> نقشی ندارد (معمولاً بیرون حاشیه)</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5" dir="ltr"><InlineMath math="0 &lt; \alpha_i &lt; C" /></td><td className="border border-slate-200 px-3 py-1.5" dir="ltr"><InlineMath math="\xi_i = 0,\; y_i f(x_i) = 1" /></td><td className="border border-slate-200 px-3 py-1.5"><strong>Margin Support Vector آزاد</strong> (مناسب برای محاسبه <InlineMath math="b = y_s - w^T x_s" />)</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5" dir="ltr"><InlineMath math="\alpha_i = C" /></td><td className="border border-slate-200 px-3 py-1.5" dir="ltr"><InlineMath math="y_i f(x_i) = 1 - \xi_i \le 1" /></td><td className="border border-slate-200 px-3 py-1.5">روی Margin (<InlineMath math="\xi=0" />)، داخل Margin (<InlineMath math="0&lt;\xi&lt;1" />) یا اشتباه (<InlineMath math="\xi&gt;1" />)؛ پس الزاماً خطا نیست!</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          در مثال دو نمونه <InlineMath math="(-1,-1)" /> و <InlineMath math="(+1,+1)" /> از دید Dual داریم <InlineMath math="D(a)=2a-2a^2" /> با سقف <InlineMath math="0 \le a \le C" /> که به پاسخ <InlineMath math="a^*=\min(C, 0.5)" /> می‌رسد (در <InlineMath math="C=0.25" /> داریم <InlineMath math="a^*=0.25, w=0.5, \xi=0.5" />). اگر هیچ Support Vector آزادی (<InlineMath math="0 &lt; \alpha_s &lt; C" />) وجود نداشته باشد، نباید <InlineMath math="b=y_s-w^Tx_s" /> را کورکورانه روی نقاط <InlineMath math="\alpha=C" /> زد بلکه Solver از کران‌های KKT استفاده می‌کند.
        </p>

        <SoftMarginHingeAndCLab />
      </div>
    ),
    summaryPoints: [
      <>در Soft-Margin متغیر <InlineMath math="\xi_i = \max(0, 1 - y_i f(x_i))" /> نقض Margin را در مقیاس امتیاز می‌سنجد و معادل Hinge Loss در مسئله بدون قید است.</>,
      <>تقسیم تابع هدف بر <InlineMath math="CN" /> رابطه <InlineMath math="\lambda = 1/(CN)" /> را می‌دهد؛ پس <InlineMath math="C" /> بزرگ‌تر معادل Regularization ضعیف‌تر است.</>,
      <>تفاوت Soft-Margin Dual با Hard-Margin تنها قید <InlineMath math="0 \le \alpha_i \le C" /> است؛ بایاس باید از Margin SVهای آزاد (<InlineMath math="0 &lt; \alpha_s &lt; C" />) بازیابی شود.</>,
    ],
  },

  // ==================== LESSON 40 ====================
  {
    id: 'kernel-trick-poly-rbf-and-gram',
    number: 40,
    title: 'Kernel Trick، کرنل‌های Polynomial و RBF، تنظیم C و γ و ماتریس گرام PSD',
    groupId: 'svm-and-kernel-methods',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <div className="rounded-xl border border-orange-200 bg-orange-50/70 p-4 text-[15px] text-orange-950 leading-7">
          وقتی مرز جداسازی ذاتاً غیرخطی است (مثل داده‌های دایره‌ای <InlineMath math="x_1^2 + x_2^2 = 1" />)، با نگاشت <InlineMath math="\phi(x)" /> داده‌ها را به فضای پربعدی می‌بریم تا خطی جدا شوند. اما اگر بعد جدید میلیون‌ها یا بی‌نهایت مؤلفه داشته باشد چطور؟ پاسخ، <strong>Kernel Trick</strong> است (اسلایدهای ۳۳–۳۵ و ۴۸–۷۴).
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۱. نگاشت ویژگی و Kernel Trick: محاسبه ضرب داخلی بدون ساخت فضای جدید
        </h2>
        <p>
          با تبدیل <InlineMath math="\phi(x_1, x_2) = (x_1^2, x_2^2)^T" /> دایره <InlineMath math="x_1^2 + x_2^2 = 1" /> در فضای <InlineMath math="z=\phi(x)" /> به خط <InlineMath math="z_1 + z_2 - 1 = 0" /> تبدیل می‌شود (مثلاً <InlineMath math="(0.3, 0.4) \mapsto (0.09, 0.16)" /> امتیاز <InlineMath math="-0.75" /> و <InlineMath math="(1,1) \mapsto (1,1)" /> امتیاز <InlineMath math="+1" /> می‌گیرد). در Dual، داده‌ها فقط به‌صورت <InlineMath math="\phi(x_i)^T \phi(x_j)" /> ظاهر می‌شوند:
        </p>
        <MathBlock math="K(x, z) = \phi(x)^T \phi(z) \implies \hat{y} = \operatorname{sign}\!\left(b + \sum_{i:\alpha_i &gt; 0}\alpha_i y_i K(x_i, x)\right)" />
        <p>
          در فرمول‌بندی ماتریسی Kernel SVM، ماتریس <InlineMath math="Q_{ij} = y_i y_j K(x_i, x_j)" /> جایگزین ضرب‌های دوتایی می‌شود و بایاس از یک Margin SV آزاد (<InlineMath math="0 &lt; \alpha_s &lt; C" />) با <InlineMath math="b = y_s - \sum_i \alpha_i y_i K(x_i, x_s)" /> بازیابی می‌شود. Kernel Trick یک تقریب نیست؛ اگر <InlineMath math="K" /> دقیقاً ضرب داخلی فضای ویژگی باشد، پاسخ ریاضی دقیقاً برابر است.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۲. Polynomial Kernel، چرایی ضرایب √۲ و مقایسه هزینه O(d) در برابر O(d²)
        </h2>
        <p>
          اگر برای دو بردار دوبعدی کرنل همگن درجه ۲ یعنی <InlineMath math="K(x,z) = (x^T z)^2" /> را باز کنیم، به نگاشت <InlineMath math="\phi(x)=(x_1^2, \sqrt{2}x_1 x_2, x_2^2)^T" /> می‌رسیم (برای <InlineMath math="x=(1,2),\; z=(3,4)" /> مقدار <InlineMath math="11^2=121" /> با هر دو روش برابر است). برای حالت ناهمگن <InlineMath math="K(x,z)=(1+x^Tz)^2" /> داریم:
        </p>
        <MathBlock math="(1+x_1 z_1 + x_2 z_2)^2 = 1 + 2x_1 z_1 + 2x_2 z_2 + x_1^2 z_1^2 + x_2^2 z_2^2 + 2x_1 x_2 z_1 z_2 \iff \phi(x) = [1,\, \sqrt{2}x_1,\, \sqrt{2}x_2,\, x_1^2,\, x_2^2,\, \sqrt{2}x_1 x_2]^T" />
        <p>
          برای <InlineMath math="x=(1,2),\; z=(3,4)" /> حاصل <InlineMath math="(1+11)^2 = 144" /> است. دلیل <InlineMath math="\sqrt{2}" /> این است که <InlineMath math="(\sqrt{2})(\sqrt{2})=2" /> جمله متقاطع را بسازد؛ پس کرنل <InlineMath math="K_0" /> اسلاید ۵۳ (با <InlineMath math="\phi_0" /> بدون <InlineMath math="\sqrt{2}" />) با <InlineMath math="(1+x^Tz)^2" /> فرق دارد. همچنین در اسلاید ۵۷ نگاشت جفت‌های مرتب <InlineMath math="m=1+d+d^2" /> ضرب داخلی <InlineMath math="1 + x^Tz + (x^Tz)^2" /> را می‌سازد که هزینه هر جفت را از <InlineMath math="O(d^2)" /> به <InlineMath math="O(d)" /> کاهش می‌دهد (این صرفه‌جویی برای یک جفت است؛ کل ماتریس گرام همچنان <InlineMath math="N^2" /> درایه دارد!). با{' '}
          <MathHint
            title="شمارش جملات چندجمله‌ای با ترکیب"
            explanation="تعداد تک‌جمله‌ای‌های یکتا تا درجه M روی d متغیر برابر ترکیب C(d+M, M) است؛ مثلاً برای d=100 و M=2 برابر (102×101)/2 = 5151 ویژگی."
            mathTopicId="math-convexity-hessian-combinatorics"
            mathTopicLabel="تحدب و ترکیبیات (شمارش ویژگی‌ها)"
          >
            فرمول <InlineMath math="\binom{d+M}{M}" />
          </MathHint>{' '}
          در <InlineMath math="d=100,\; M=2" /> به‌جای ساخت ۵۱۵۱ ویژگی، تنها با ضرب داخلی ۱۰۰ تایی و توان ۲ کار می‌کنیم. شکل عمومی: <InlineMath math="(\gamma x^Tz + r)^M" /> (<InlineMath math="\gamma&gt;0,\; r\ge 0" />).
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۳. کرنل RBF (Gaussian)، رابطه دقیق γ و σ، و اثبات بی‌نهایت‌بعدی از k=0
        </h2>
        <p>
          کرنل RBF شباهت دو نقطه را بر پایه فاصله مربعی اقلیدسی می‌سنجد (اگر <InlineMath math="x=z" /> مقدارش ۱ و با افزایش فاصله به‌سمت ۰ میل می‌کند):
        </p>
        <MathBlock math="K(x,z) = \exp\!\left(-\gamma\|x-z\|^2\right) = \exp\!\left(-\frac{\|x-z\|^2}{2\sigma^2}\right) = \exp\!\left(-\frac{\|x-z\|^2}{g}\right), \qquad \gamma = \frac{1}{2\sigma^2} = \frac{1}{g}" />
        <p>
          <strong>رفع ابهام نمادگذاری اسلایدهای ۵۸، ۶۳ و ۶۴:</strong> در اسلاید ۵۸–۵۹ نماد در مخرج بود (<InlineMath math="g" />)، در اسلاید ۶۴ مخرج <InlineMath math="2\sigma^2" /> است، و در `SVC` از پارامتر ضرب‌شونده <InlineMath math="\gamma" /> استفاده می‌شود؛ بنابراین <InlineMath math="\sigma = 0.25 \iff \gamma = 8" /> و <InlineMath math="\sigma = 0.1 \iff \gamma = 50" /> (ضرایب ۱، ۱۰ و ۱۰۰ روی نمودارهای اسلاید ۶۳ همان <InlineMath math="\gamma" /> هستند و Gaussian باریک‌تر مربوط به <InlineMath math="\gamma" /> بزرگ / <InlineMath math="\sigma" /> کوچک است!).
        </p>
        <p>
          چرا RBF واقعاً یک ضرب داخلی در فضای بی‌نهایت‌بعدی است؟ با استفاده از{' '}
          <MathHint
            title="سری تیلور تابع نمایی از k=0"
            explanation="در بسط eᵗ = Σ tᵏ/k! جمع حتماً از k=0 شروع می‌شود تا جمله ثابت t⁰/0! = 1 حفظ شود (شروع از k=1 در اسلاید ۵۸ خطای نمادگذاری است)."
            mathTopicId="math-kkt-duality-gram-taylor"
            mathTopicLabel="سری تیلور e^t و ماتریس گرام PSD"
          >
            سری تیلور <InlineMath math="e^t = \sum_{k=0}^\infty \frac{t^k}{k!}" />
          </MathHint>{' '}
          در حالت یک‌بعدی (<InlineMath math="\gamma=1" />):
        </p>
        <MathBlock math="e^{-(x-z)^2} = e^{-x^2}e^{-z^2}e^{2xz} = e^{-x^2}e^{-z^2}\sum_{k=0}^{\infty}\frac{2^k x^k z^k}{k!} = \sum_{k=0}^{\infty}\phi_k(x)\phi_k(z), \qquad \phi_k(x) = e^{-x^2}\sqrt{\frac{2^k}{k!}}\,x^k" />
        <p>
          مثال عددی پیش‌بینی یک‌بعدی: با دو SV فرضی <InlineMath math="x_1=-1, y_1=-1" /> و <InlineMath math="x_2=1, y_2=+1" /> (<InlineMath math="\alpha_1=\alpha_2=1,\; b=0,\; \gamma=1" />)، داریم <InlineMath math="f(x) = -e^{-(x+1)^2} + e^{-(x-1)^2}" /> و در <InlineMath math="x=0.5" /> امتیاز برابر <InlineMath math="-e^{-2.25}+e^{-0.25}\approx 0.6734 &gt; 0" /> می‌شود.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۴. تنظیم C و γ، مقایسه کرنل‌ها و اعتبار Gram Matrix (شرط مرسر / PSD)
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100 text-slate-800">
              <tr>
                <th className="border border-slate-200 px-3 py-2 text-right">کرنل</th>
                <th className="border border-slate-200 px-3 py-2 text-right">فرمول</th>
                <th className="border border-slate-200 px-3 py-2 text-right">ویژگی و نکته مهم</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">Linear</td><td className="border border-slate-200 px-3 py-1.5" dir="ltr"><InlineMath math="x^T z" /></td><td className="border border-slate-200 px-3 py-1.5">داده خطی یا پربعد پراکنده (ممکن است منفی شود)</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">Polynomial</td><td className="border border-slate-200 px-3 py-1.5" dir="ltr"><InlineMath math="(1+x^T z)^M" /></td><td className="border border-slate-200 px-3 py-1.5">تعامل ویژگی‌ها تا درجه <InlineMath math="M" /> (ممکن است بزرگ‌تر از ۱ شود)</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">RBF</td><td className="border border-slate-200 px-3 py-1.5" dir="ltr"><InlineMath math="e^{-\gamma\|x-z\|^2}" /></td><td className="border border-slate-200 px-3 py-1.5">مرزهای غیرخطی؛ <InlineMath math="\gamma" /> کوچک (پهن/نرم) در برابر <InlineMath math="\gamma" /> بزرگ (محلی/ریسک Overfitting). حساس به Feature Scaling!</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">Sigmoid</td><td className="border border-slate-200 px-3 py-1.5" dir="ltr"><InlineMath math="\tanh(ax^T z + b)" /></td><td className="border border-slate-200 px-3 py-1.5">هشدار: برای همه مقادیر <InlineMath math="a, b" /> تضمین PSD و کرنل معتبر ندارد!</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          <strong>از کجا بفهمیم یک کرنل معتبر است؟</strong> برای <strong>هر</strong> مجموعه متناهی <InlineMath math="N" /> نمونه، <strong>Gram Matrix</strong> با درایه‌های <InlineMath math="K_{ij} = k(x_i, x_j)" /> باید: ۱) متقارن (<InlineMath math="K^T = K" />) و ۲) <strong>Positive Semi-Definite (PSD)</strong> یعنی <InlineMath math="a^T K a \ge 0" /> (همه مقادیر ویژه نامنفی؛ صفر مجاز است) باشد؛ زیرا اگر ضرب داخلی وجود داشته باشد <InlineMath math="a^T K a = \|\sum_i a_i \phi(x_i)\|^2 \ge 0" />. همچنین در Dual ماتریس <InlineMath math="Q = YKY" /> داریم <InlineMath math="a^T Q a = (Ya)^T K (Ya) \ge 0" /> که تحدب مسئله بهینه‌سازی را تضمین می‌کند.
        </p>
        <p>
          تست <InlineMath math="K_{\text{rbf}} = \begin{bmatrix} 1 &amp; 0.5 \\ 0.5 &amp; 1 \end{bmatrix}" /> (مقادیر ویژه <InlineMath math="1.5,\; 0.5" />) PSD است، اما <InlineMath math="K_{\text{bad}} = \begin{bmatrix} 1 &amp; 2 \\ 2 &amp; 1 \end{bmatrix}" /> (مقادیر ویژه <InlineMath math="3,\; -1" /> و برای <InlineMath math="a=[1,-1]^T \Rightarrow a^T K_{\text{bad}} a = -2" />) نامعتبر است. توجه کنید مثبت نیمه‌معین بودن یک ماتریس متناهی فقط شاهد عددی برای همان داده است، نه اثبات عمومی روی همه نقاط!
        </p>

        <KernelTrickAndRbfLab />
      </div>
    ),
    summaryPoints: [
      <>با <InlineMath math="K(x,z)=\phi(x)^T\phi(z)" /> ضرب داخلی فضای جدید بدون ساخت صریح ویژگی‌ها حساب می‌شود؛ مثل <InlineMath math="(1+x^Tz)^2" /> با نگاشت ۶بعدی شامل <InlineMath math="\sqrt{2}" />.</>,
      <>در کرنل RBF داریم <InlineMath math="\gamma = \frac{1}{2\sigma^2}" />؛ <InlineMath math="\gamma" /> بزرگ (یا <InlineMath math="\sigma" /> کوچک) گاوسی باریک‌تر و مرز محلی‌تر می‌سازد و با سری تیلور از <InlineMath math="k=0" /> معادل ضرب داخلی بی‌نهایت‌بعدی است.</>,
      <>شرط اعتبار کرنل (مرسر)، متقارن و PSD بودن Gram Matrix (<InlineMath math="a^T K a \ge 0" /> برای هر مجموعه متناهی) است که مقعر ماندن تابع هدف Dual (<InlineMath math="Q=YKY" />) را هم تضمین می‌کند.</>,
    ],
  },

  // ==================== LESSON 41 ====================
  {
    id: 'kernelized-algorithms-krr-structured-and-code',
    number: 41,
    title: 'الگوریتم‌های کرنل‌شده (Minimum Distance و Kernel Ridge)، داده‌های غیربرداری، کدهای پایتون و نکات علمی',
    groupId: 'svm-and-kernel-methods',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <div className="rounded-xl border border-orange-200 bg-orange-50/70 p-4 text-[15px] text-orange-950 leading-7">
          Kernel Trick فقط مختص SVM نیست! هر الگوریتمی که محاسباتش را بتوان با ضرب داخلی بیان کرد، قابلیت Kernelize شدن دارد (مانند Kernel PCA، Kernel K-means، طبقه‌بند کمترین فاصله و Kernel Ridge Regression). در انتها، کرنل‌های مجموعه و رشته، سه کد عملی پایتون، راهنمای انتخاب مدل و جدول نکات علمی اسلایدها را مرور می‌کنیم (اسلایدهای ۷۵ تا ۸۴).
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۱. فاصله در فضای ویژگی و Kernelized Minimum Distance Classifier
        </h2>
        <p>
          فاصله مربعی بین دو تصویر <InlineMath math="\phi(x)" /> و <InlineMath math="\phi(z)" /> در فضای ویژگی مستقیماً با کرنل محاسبه می‌شود:
        </p>
        <MathBlock math="d^2(\phi(x), \phi(z)) = \|\phi(x) - \phi(z)\|^2 = K(x,x) + K(z,z) - 2K(x,z) \;\xrightarrow{\text{RBF}}\; 2 - 2K(x,z)" />
        <p>
          مثلاً در RBF با <InlineMath math="K(x,z)=0.8" /> داریم <InlineMath math="d^2 = 2 - 1.6 = 0.4 \Rightarrow d = \sqrt{0.4} \approx 0.6325" /> (فاصله در فضای ویژگی، نه فضای اقلیدسی اولیه). اگر طبقه‌بند Nearest Centroid را با میانگین <InlineMath math="\mu_c^\phi = \frac{1}{N_c}\sum_{i:y_i=c}\phi(x_i)" /> به فضای ویژگی ببریم (توجه: عموماً <InlineMath math="\mu_c^\phi \ne \phi(\mu_c)" /> است)، فاصله مربعی تا مرکز هر کلاس می‌شود:
        </p>
        <MathBlock math="D_c(x) = \|\phi(x) - \mu_c^\phi\|^2 = K(x,x) - \frac{2}{N_c}\sum_{i:y_i=c}K(x, x_i) + \frac{1}{N_c^2}\sum_{i,j:y_i=y_j=c} K(x_i, x_j)" />
        <p>
          <strong>مثال عددی (RBF با <InlineMath math="\gamma=1" />):</strong> کلاس <InlineMath math="A=\{0,1\}" /> و کلاس <InlineMath math="B=\{3,4\}" />؛ برای <InlineMath math="x=0" /> داریم <InlineMath math="D_A = 1 - (1 + e^{-1}) + \frac{2 + 2e^{-1}}{4} \approx 0.3161" /> و <InlineMath math="D_B = 1 - (e^{-9}+e^{-16}) + \frac{2+2e^{-1}}{4} \approx 1.6838" />؛ پس کلاس <InlineMath math="A" /> برنده می‌شود بدون ساخت بردار بی‌نهایت‌بعدی!
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۲. Kernel Ridge Regression: استخراج دوگانه، مثال عددی و مقایسه با SVM (اسلاید ۷۸–۸۰)
        </h2>
        <p>
          در رگرسیون خطی با جریمه L2 (فرم اسلاید بدون بایاس جدا، <InlineMath math="\lambda &gt; 0" />) داریم <InlineMath math="J(w) = \sum_{i=1}^N (w^T \phi(x_i) - y_i)^2 + \lambda\|w\|^2" />. با صفر کردن گرادیان <InlineMath math="\nabla_w J = 2\sum_i \phi(x_i)(w^T \phi(x_i) - y_i) + 2\lambda w = 0" /> و تعریف <InlineMath math="\alpha_i = \frac{y_i - w^T\phi(x_i)}{\lambda}" /> می‌بینیم <InlineMath math="w = \Phi^T \alpha" /> و <InlineMath math="\lambda\alpha = y - \Phi w = y - K\alpha" />:
        </p>
        <MathBlock math="\alpha = (K + \lambda I_N)^{-1} y, \qquad f(x) = \sum_{i=1}^N \alpha_i K(x_i, x) = k_x^T (K + \lambda I_N)^{-1} y" />
        <p>
          <strong>نکته مهم اسلاید ۷۹ (وقتی K تکین است):</strong> اگر از بازنویسی <InlineMath math="J(\alpha) = \|K\alpha - y\|^2 + \lambda\alpha^T K\alpha" /> مشتق بگیریم به <InlineMath math="2K[(K+\lambda I)\alpha - y] = 0" /> می‌رسیم؛ اگر <InlineMath math="K" /> تکین باشد نمی‌توان <InlineMath math="K" /> را خط زد، ولی جواب استاندارد <InlineMath math="(K+\lambda I)\alpha = y" /> از مسیر Primal همیشه برقرار و برای <InlineMath math="\lambda&gt;0" /> وارون‌پذیر است (در کد به‌جای معکوس صریح از <code>np.linalg.solve</code> استفاده می‌کنیم).
        </p>
        <p>
          <strong>مثال عددی کامل:</strong> داده‌ها <InlineMath math="(1,2)" /> و <InlineMath math="(2,4)" />، کرنل خطی، <InlineMath math="\lambda=1" />: ماتریس گرام <InlineMath math="K = \begin{bmatrix} 1 &amp; 2 \\ 2 &amp; 4 \end{bmatrix}" /> (تکین!)، <InlineMath math="K+I = \begin{bmatrix} 2 &amp; 2 \\ 2 &amp; 5 \end{bmatrix}" />، حل دستگاه به <InlineMath math="\alpha = [1/3,\, 2/3]^T" /> می‌رسد و برای <InlineMath math="x=3" /> داریم <InlineMath math="f(3) = \frac{1}{3}(3) + \frac{2}{3}(6) = 5" /> (درست مطابق Primal: <InlineMath math="w = \frac{10}{5+1} = \frac{5}{3} \Rightarrow f(3)=5" />؛ کمتر از ۶ به‌خاطر انقباض Regularization).
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100 text-slate-800">
              <tr>
                <th className="border border-slate-200 px-3 py-2 text-right">ویژگی</th>
                <th className="border border-slate-200 px-3 py-2 text-right">Kernel SVM (Classification)</th>
                <th className="border border-slate-200 px-3 py-2 text-right">Kernel Ridge Regression</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">خروجی و Loss</td><td className="border border-slate-200 px-3 py-1.5">کلاس (امتیاز خام + علامت)؛ Hinge Loss</td><td className="border border-slate-200 px-3 py-1.5">عدد پیوسته؛ Squared Error</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">ضرایب <InlineMath math="\alpha_i" /></td><td className="border border-slate-200 px-3 py-1.5">مقید <InlineMath math="0 \le \alpha_i \le C" /> و تنک (فقط SVها ناصفر)</td><td className="border border-slate-200 px-3 py-1.5">آزاد (می‌توانند منفی باشند و عموماً همه نمونه‌ها ناصفرند)</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">روش حل</td><td className="border border-slate-200 px-3 py-1.5">QP مقید</td><td className="border border-slate-200 px-3 py-1.5">یک دستگاه خطی <InlineMath math="(K+\lambda I)\alpha = y" /></td></tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۳. کرنل برای داده‌های غیربرداری: مجموعه (Set)، رشته (String) و گراف (اسلاید ۸۱–۸۳)
        </h2>
        <ul className="list-disc pr-6 space-y-2">
          <li>
            <strong>Set Kernel:</strong> فرمول <InlineMath math="k(A,B) = 2^{|A \cap B|}" /> شمارنده زیرمجموعه‌های مشترک دو مجموعه (از جمله مجموعه تهی) است. با تعریف ویژگی باینری <InlineMath math="\phi_S(A)=1" /> اگر <InlineMath math="S\subseteq A" />، این فرمول دقیقاً ضرب داخلی است؛ مثلاً برای <InlineMath math="A=\{a,b,c\}" /> و <InlineMath math="B=\{b,c,d\}" /> اشتراک ۲ عضو دارد پس <InlineMath math="k(A,B)=2^2=4" /> (و اگر اشتراک تهی باشد برابر <InlineMath math="2^0=1" />).
          </li>
          <li>
            <strong>String Kernel (نمونه ساده Bigram):</strong> دو رشته <InlineMath math="S_1=\text{ABABA}" /> (دارای ۲ بار AB و ۲ بار BA) و <InlineMath math="S_2=\text{ABAAC}" /> (دارای ۱ بار AB، ۱ بار BA، ۱ بار AA، ۱ بار AC) ضرب داخلی فراوانی برابر <InlineMath math="2(1) + 2(1) = 4" /> دارند (نسخه عمومی اسلاید زیرتوالی‌های مشترک با وزن طول را لحاظ می‌کند).
          </li>
          <li>
            <strong>Graph و Tree Kernel:</strong> با شمارش زیرساختارهای مشترک می‌توان بدون اجبار به بردار طول ثابت، کرنل معتبر ساخت.
          </li>
        </ul>

        <KernelRidgeAndSetStringLab />

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۴. تمرین عملی Python و راهنمای انتخاب مدل
        </h2>
        <p>
          در Scikit-learn ویژگی‌های <code>model.dual_coef_</code> در مسئله دودویی برابر <InlineMath math="\alpha_i y_i" /> است و <code>decision_function</code> امتیاز خام (نه احتمال) برمی‌گرداند. برای RBF و داده‌های چندمقیاسی همیشه <code>StandardScaler</code> را داخل <code>Pipeline</code> و فقط روی Train برازش دهید تا Data Leakage رخ ندهد:
        </p>
        <div dir="ltr" className="rounded-xl bg-slate-900 text-slate-100 p-4 text-xs font-mono overflow-x-auto leading-6">
          <pre>{`import numpy as np
from sklearn.svm import SVC
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

# 1) Hard-margin 1D example {0, 1, 3, 4} -> w=[1.], b=-2.0, dual_coef_=[-0.5, 0.5]
X = np.array([[0.0], [1.0], [3.0], [4.0]])
y = np.array([-1, -1, 1, 1])
m = SVC(kernel="linear", C=100.0, tol=1e-10).fit(X, y)

# 2) Kernel Ridge from scratch (x1=1->2, x2=2->4, lam=1 => alpha=[1/3, 2/3], pred(3)=5)
def fit_krr(X, y, kernel, lam=1.0):
    K = kernel(X, X)
    return np.linalg.solve(K + lam * np.eye(len(X)), y)

def predict_krr(X_tr, X_new, alpha, kernel):
    return kernel(X_new, X_tr) @ alpha

# 3) Non-linear circles: StandardScaler inside Pipeline prevents Data Leakage
rbf_clf = make_pipeline(StandardScaler(), SVC(kernel="rbf", C=1.0, gamma="scale"))`}</pre>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100 text-slate-800">
              <tr>
                <th className="border border-slate-200 px-3 py-2 text-right">وضعیت مسئله</th>
                <th className="border border-slate-200 px-3 py-2 text-right">گزینه پیشنهادی شروع</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border border-slate-200 px-3 py-1.5">جداشدنی با خط یا تقریباً خطی نویزی</td><td className="border border-slate-200 px-3 py-1.5">Linear Hard/Soft-Margin SVM</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5">مرز غیرخطی و داده کوچک/متوسط</td><td className="border border-slate-200 px-3 py-1.5">RBF SVM (تنظیم هم‌زمان <InlineMath math="C" /> و <InlineMath math="\gamma" /> با CV + Scaling)</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5">تعامل چندجمله‌ای یا داده بسیار بزرگ/Sparse</td><td className="border border-slate-200 px-3 py-1.5">Polynomial Kernel یا LinearSVC / SGD خطی (چون Gram Matrix <InlineMath math="N\times N" /> پرهزینه است)</td></tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۵. نکات علمی و دقت‌های اسلایدها + منابع اصلی درس
        </h2>
        <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4 text-[13.5px] leading-7 space-y-1.5">
          <ul className="list-disc pr-5 space-y-1">
            <li><strong>اسلاید ۸–۹:</strong> شرط <InlineMath math="|f(x_i)|\ge 1" /> به‌تنهایی برچسب درست را تضمین نمی‌کند؛ در بهینه‌سازی باید قید <InlineMath math="y_i f(x_i) \ge 1" /> را نگه داشت.</li>
            <li><strong>اسلاید ۱۹–۲۱:</strong> در مراحل جایگذاری تصویری، <InlineMath math="\sum \alpha_i" /> به‌تنهایی Dual نیست و جمله <InlineMath math="-\frac{1}{2}w^Tw" /> باید باقی بماند.</li>
            <li><strong>اسلاید ۳۶ و ۴۰:</strong> کمینه‌سازی خطای 0-1 در حالت عمومی دشوار (NP-hard) است؛ و <InlineMath math="C\to\infty" /> تنها برای داده‌های جداشدنی معادل Hard-Margin است.</li>
            <li><strong>اسلاید ۴۴ و ۴۶:</strong> بخشی از فرمول اسلاید ۴۴ بریده شده بود که با اسلاید ۴۳ و ۴۵ تکمیل شد؛ برای <InlineMath math="\alpha_i=C" /> نتیجه کلی <InlineMath math="y_i f(x_i)\le 1" /> است (نه لزوماً خطای دسته‌بندی).</li>
            <li><strong>اسلاید ۵۳–۶۳:</strong> ضریب <InlineMath math="\sqrt{2}" /> برای تطابق با <InlineMath math="(1+x^Tz)^2" /> حیاتی است؛ سری نمایی RBF حتماً از <InlineMath math="k=0" /> آغاز می‌شود؛ و <InlineMath math="\gamma" /> در مخرج اسلاید ۵۸ با <InlineMath math="\gamma" /> ضرب‌شونده در API و <InlineMath math="1/(2\sigma^2)" /> در اسلاید ۶۴ رابطه معکوس دارد.</li>
            <li><strong>اسلاید ۷۴ و ۸۱:</strong> PSD بودن (نه اکیداً مثبت معین PD) شرط لازم/کافی برای اعتبار روی مجموعه متناهی است، اما یک ماتریس PSD متناهی اعتبار کلی تابع روی همه ورودی‌ها را ثابت نمی‌کند.</li>
          </ul>
          <p className="pt-2 text-slate-700 font-medium">
            <strong>منابع معرفی‌شده در اسلاید ۸۴:</strong> Christopher M. Bishop (<em>PRML</em>, Ch. 6.1–6.2, 7.1)، Yaser S. Abu-Mostafa et al. (<em>Learning from Data</em>, Ch. 8)، و اسلایدهای درس CE-717 دانشگاه صنعتی شریف (M. Soleymani، پاییز ۲۰۱۶).
          </p>
        </div>
      </div>
    ),
    summaryPoints: [
      <>فاصله مربعی در فضای ویژگی برابر <InlineMath math="K(x,x)+K(z,z)-2K(x,z)" /> است که در RBF به <InlineMath math="2-2K(x,z)" /> ساده می‌شود و اساس Nearest Centroid کرنل‌شده است.</>,
      <>در Kernel Ridge Regression وزن <InlineMath math="w=\Phi^T\alpha" /> منجر به دستگاه خطی <InlineMath math="(K+\lambda I_N)\alpha = y" /> و پیش‌بینی <InlineMath math="f(x)=k_x^T(K+\lambda I_N)^{-1}y" /> می‌شود (همواره وارون‌پذیر برای <InlineMath math="\lambda&gt;0" /> حتی با <InlineMath math="K" /> تکین).</>,
      <>کرنل‌ها برای داده‌های ساختاریافته مثل مجموعه (<InlineMath math="2^{|A\cap B|}" />)، رشته (فراوانی زیررشته‌ها) و گراف نیز به شرط ساخت Gram Matrix متقارن و PSD معتبرند.</>,
    ],
  },
  // ==================== CHEAT SHEET 11 ====================
  {
    id: 'svm-kernels-cheat-sheet',
    number: 111,
    groupId: 'svm-and-kernel-methods',
    title: 'چیت‌شیت بخش ۱۱: ماشین بردار پشتیبان (SVM) و روش‌های کرنل',
    content: () => (
      <div className="space-y-6">
        <div className="rounded-xl border border-orange-300 bg-orange-50/70 p-4 text-sm text-orange-950 leading-7">
          <strong>تصویر بزرگ بخش ۱۱:</strong> SVM به‌جای یافتن یک مرز دلخواه، حاشیه (<InlineMath math="\frac{2}{\|w\|}" />) را بیشینه می‌کند. در فرم دوگان همه‌چیز فقط از طریق ضرب داخلی <InlineMath math="x_i^T x_j" /> بیان می‌شود؛ پس با جایگزینی <InlineMath math="K(x,z)=\phi(x)^T\phi(z)" /> (<strong>ترفند کرنل</strong>) می‌توانیم بدون محاسبه مستقیم نگاشت <InlineMath math="\phi(x)" />، مرزهای غیرخطی در ابعاد بالا یا حتی بی‌نهایت بسازیم.
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-1">
          ۱. فرمول‌های مرجع Hard-Margin، Soft-Margin و KKT
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100 text-slate-800">
              <tr>
                <th className="border border-slate-200 px-3 py-2 text-right">بخش / مفهوم</th>
                <th className="border border-slate-200 px-3 py-2 text-right">فرمول ریاضی</th>
                <th className="border border-slate-200 px-3 py-2 text-right">نکته کلیدی و تفسیر</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">فاصله نقطه و عرض حاشیه</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="\text{dist}(x)=\frac{|w^Tx+b|}{\|w\|},\qquad \text{Margin Width}=\frac{2}{\|w\|}" /></td>
                <td className="border border-slate-200 px-3 py-2">برای نقاط روی حاشیه داریم <InlineMath math="y_i(w^Tx_i+b)=1" /></td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">بهینه‌سازی اولیه Hard-Margin</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="\min_{w,b}\frac{1}{2}\|w\|^2 \quad\text{s.t.}\quad y_i(w^Tx_i+b)\ge 1" /></td>
                <td className="border border-slate-200 px-3 py-2">برنامه‌ریزی درجه دوم (QP) محدب با کمینه سراسری یکتا</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">مسئله دوگان (Dual SVM)</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="\max_\alpha \sum_{i=1}^N \alpha_i - \frac{1}{2}\sum_{i,j}\alpha_i\alpha_j y_i y_j K(x_i,x_j)" /></td>
                <td className="border border-slate-200 px-3 py-2">با قیدهای <InlineMath math="\sum \alpha_i y_i=0" /> و <InlineMath math="0\le \alpha_i\le C" /> (در Hard: <InlineMath math="C=\infty" />)</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">بردار وزن، پیش‌بینی و بایاس KKT</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="w=\sum_{i\in SV}\alpha_i y_i x_i,\quad b=y_s-\sum_{i\in SV}\alpha_i y_i K(x_i,x_s)" /></td>
                <td className="border border-slate-200 px-3 py-2">تنها نقاطی که <InlineMath math="\alpha_i &gt; 0" /> دارند (بردارهای پشتیبان) در جواب نقش دارند</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">Soft-Margin و زیان Hinge</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="\min \frac{1}{2}\|w\|^2+C\sum_{i=1}^N \xi_i,\quad \xi_i=\max(0,1-y_i f(x_i))" /></td>
                <td className="border border-slate-200 px-3 py-2">متناظر با Ridge + Hinge با رابطه <InlineMath math="\lambda=\frac{1}{CN}" />؛ <InlineMath math="C" /> بزرگ یعنی حاشیه سخت‌تر</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۲. جدول کرنل‌های معروف، Gram Matrix و Kernel Ridge
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100 text-slate-800">
              <tr>
                <th className="border border-slate-200 px-3 py-2 text-right">کرنل / مفهوم</th>
                <th className="border border-slate-200 px-3 py-2 text-right">فرمول</th>
                <th className="border border-slate-200 px-3 py-2 text-right">نکته امتحانی</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-slate-200 px-3 py-1.5 font-semibold">کرنل چندجمله‌ای</td>
                <td className="border border-slate-200 px-3 py-1.5" dir="ltr"><InlineMath math="K(x,z)=(1+x^T z)^M" /></td>
                <td className="border border-slate-200 px-3 py-1.5">درجه <InlineMath math="M" /> با بُعد <InlineMath math="\binom{d+M}{M}" />؛ در درجه ۲ ضرایب <InlineMath math="\sqrt{2}" /> برای تطابق ضرب لازم است</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-1.5 font-semibold">کرنل RBF (گوسی)</td>
                <td className="border border-slate-200 px-3 py-1.5" dir="ltr"><InlineMath math="K(x,z)=\exp(-\gamma\|x-z\|^2),\quad \gamma=\frac{1}{2\sigma^2}" /></td>
                <td className="border border-slate-200 px-3 py-1.5">بسط تیلور آن از <InlineMath math="k=0" /> آغاز شده و به فضای ویژگی بی‌نهایت‌بعدی نگاشت می‌دهد</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-1.5 font-semibold">ماتریس گرام (Mercer / PSD)</td>
                <td className="border border-slate-200 px-3 py-1.5" dir="ltr"><InlineMath math="K_{ij}=K(x_i,x_j),\quad K=K^T,\quad \forall a:\; a^T K a \ge 0" /></td>
                <td className="border border-slate-200 px-3 py-1.5">تقارن + نیمه‌مثبت معین بودن (PSD) شرط اعتبار کرنل روی داده متناهی است</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-1.5 font-semibold">فاصله در فضای ویژگی</td>
                <td className="border border-slate-200 px-3 py-1.5" dir="ltr"><InlineMath math="\|\phi(x)-\phi(z)\|^2 = K(x,x)+K(z,z)-2K(x,z)" /></td>
                <td className="border border-slate-200 px-3 py-1.5">برای کرنل RBF چون <InlineMath math="K(x,x)=1" /> است به <InlineMath math="2-2K(x,z)" /> ساده می‌شود</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-1.5 font-semibold">Kernel Ridge Regression</td>
                <td className="border border-slate-200 px-3 py-1.5" dir="ltr"><InlineMath math="\alpha=(K+\lambda I_N)^{-1}y,\quad f(x)=k_x^T(K+\lambda I_N)^{-1}y" /></td>
                <td className="border border-slate-200 px-3 py-1.5">برای <InlineMath math="\lambda &gt; 0" /> همیشه وارون‌پذیر است؛ برخلاف SVM جواب آن خلوت (Sparse) نیست</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-1.5 font-semibold">کرنل مجموعه و رشته</td>
                <td className="border border-slate-200 px-3 py-1.5" dir="ltr"><InlineMath math="K_{\text{set}}(A,B)=2^{|A\cap B|}" /></td>
                <td className="border border-slate-200 px-3 py-1.5">کرنل رشته با فراوانی زیررشته‌های مشترک و نرمال‌سازی روی <InlineMath math="\phi" /> تعریف می‌شود</td>
              </tr>
            </tbody>
          </table>
        </div>

        <CheatSheetCardDeck
          cards={[
            {
              id: 'svm-1',
              category: 'شرایط KKT',
              title: 'تفسیر سه بازه مختلف α_i در Soft-Margin SVM',
              formula: '\\alpha_i[1-\\xi_i-y_i f(x_i)]=0',
              summary: '۱) α_i=0: بیرون حاشیه و کاملاً درست (نقش ندارد)؛ ۲) 0<α_i<C: دقیقاً روی حاشیه (برای محاسبه b استفاده می‌شود)؛ ۳) α_i=C: داخل حاشیه یا اشتباه با شرط y_i f(x_i) ≤ 1 (نه لزوماً خطا!).',
            },
            {
              id: 'svm-2',
              category: 'مقدار C و γ',
              title: 'اثر افزایش بیش‌ازحد C یا γ بر پیچیدگی مرز SVM',
              summary: 'C خیلی بزرگ جریمه خطا را شدید کرده و حاشیه را تنگ می‌کند (ریسک Overfitting)؛ γ خیلی بزرگ در RBF شعاع اثر هر نقطه را بسیار کوچک و مرز را جزیره‌ای می‌کند.',
            },
            {
              id: 'svm-3',
              category: 'SVM vs Kernel Ridge',
              title: 'تفاوت اصلی جواب SVM دوگان با Kernel Ridge چیست؟',
              summary: 'در SVM به خاطر قیدهای نامساوی KKT، بخش بزرگی از α_iها دقیقاً صفرند (Sparsity و سرعت تست بالا)؛ اما در Kernel Ridge معمولاً همه α_iها غیرصفرند.',
            },
            {
              id: 'svm-4',
              category: 'شرط کرنل',
              title: 'چگونه معتبر بودن یک تابع کرنل را بسنجیم؟',
              summary: 'یا ثابت می‌کنیم K(x,z)=φ(x)ᵀφ(z) برای یک نگاشت مشخص است، یا ماتریس گرام باید متقارن و نیمه‌مثبت معین (PSD: aᵀKa ≥ 0) باشد (یا با ترکیب مجاز کرنل‌های معتبر ساخته شود).',
            },
          ]}
        />
      </div>
    ),
    summaryPoints: [
      <>SVM بیشینه‌ساز حاشیه <InlineMath math="2/\|w\|" /> است که در فرم دوگان با جایگزینی <InlineMath math="K(x_i,x_j)" /> غیرخطی می‌شود و تنها بردارهای پشتیبان (<InlineMath math="\alpha_i&gt;0" />) در جواب باقی می‌مانند.</>,
      <>شرط اعتبار کرنل تقارن و PSD بودن ماتریس گرام است و Kernel Ridge با <InlineMath math="(K+\lambda I_N)^{-1}y" /> مدل رگرسیون کرنل‌شده و غیرخلوت می‌سازد.</>,
    ],
  },
];
