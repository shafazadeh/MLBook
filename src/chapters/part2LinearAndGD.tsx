import React from 'react';
import { Lesson } from './types';
import { InlineMath, MathBlock } from '../components/MathText';
import { MathHint } from '../components/MathHint';
import { CheatSheetCardDeck } from '../components/CheatSheetCardDeck';
import { LinearHypothesisPlot } from '../components/diagrams/LinearHypothesisPlot';
import {
  CostFunctionSyncedPlot,
  ConvexVsNonConvexDiagram,
} from '../components/diagrams/CostFunctionSyncedPlot';
import {
  DerivativeTangentPlot,
  GradientDescentSim,
} from '../components/diagrams/GradientDescentSim';
import { BatchVsSgdPlot } from '../components/diagrams/BatchVsSgdPlot';

export const part2Lessons: Lesson[] = [
  {
    id: 'linear-regression-basics',
    number: 4,
    title: 'مبانی رگرسیون خطی',
    groupId: 'linear-gd',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <p>
          فرض کنید فقط چند نقطه داده از متراژ و قیمت خانه‌ها داریم و می‌خواهیم قیمت یک خانه جدید (مثلاً با متراژ ۱۰۵ متر) را پیش‌بینی کنیم. اگر هیچ محدودیتی روی شکل تابع پیش‌بینی نگذاریم، بی‌نهایت منحنی عجیب‌و‌غریب وجود دارند که می‌توانند دقیقاً از همه نقاط آموزشی ما عبور کنند، اما برای خانه جدید پاسخ‌های کاملاً پرت و بی‌ربط بدهند!
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          مسئله بدطرح (Ill-posed Problem) و سوگیری استقرایی (Inductive Bias)
        </h2>
        <p>
          به مسئله‌ای که داده‌ها به تنهایی برای تعیین یک پاسخ یکتا کافی نباشند، یک <strong>مسئله بدطرح (Ill-posed Problem)</strong> می‌گوییم. یادگیری ماشین بدون هیچ فرض اولیه‌ای ناممکن است؛ زیرا از چند نقطه متناهی نمی‌توان یک تابع یکتا در کل فضای پیوسته ساخت.
        </p>
        <p>
          برای حل این مشکل، ما یک فرض ساده و معقول درباره شکل رابطه میان ورودی و خروجی می‌گذاریم؛ به این فرض اولیه <strong>سوگیری استقرایی (Inductive Bias)</strong> گفته می‌شود. ساده‌ترین و بنیادی‌ترین سوگیری استقرایی این است که فرض کنیم رابطه میان متراژ و قیمت تقریباً یک <strong>خط راست</strong> است.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          تابع فرضیه (Hypothesis) و رگرسیون خطی تک‌متغیره
        </h2>
        <p>
          در <strong>رگرسیون خطی تک‌متغیره (Univariate Linear Regression)</strong> تنها یک ویژگی ورودی (<InlineMath math="x" />) داریم و می‌خواهیم یک مقدار پیوسته (<InlineMath math="y" />) را پیش‌بینی کنیم. مدلی که این نگاشت خطی را انجام می‌دهد، <strong>تابع فرضیه (Hypothesis)</strong> نام دارد و با <InlineMath math="h_\theta(x)" /> نمایش داده می‌شود:
        </p>

        <MathBlock
          math="h_\theta(x) = \theta_0 + \theta_1 x"
          caption="معادله استاندارد رگرسیون خطی تک‌متغیره"
        />

        <p>بیایید تک‌تک اجزای این فرمول را بررسی کنیم:</p>
        <ul className="list-disc pr-6 space-y-2">
          <li>
            <strong>ورودی (<InlineMath math="x" />):</strong> مقدار ویژگی نمونه (مثلاً متراژ خانه).
          </li>
          <li>
            <strong>خروجی (<InlineMath math="h_\theta(x)" />):</strong> پیش‌بینی مدل برای مقدار هدف <InlineMath math="y" />.
          </li>
          <li>
            <strong>پارامترها (Parameters: <InlineMath math="\theta_0, \theta_1" />):</strong> اعدادی هستند که الگوریتم یادگیری باید آن‌ها را تنظیم کند تا بهترین خط را پیدا کند.
          </li>
          <li>
            <strong>
              <MathHint
                title="عرض از مبدأ در معادله خط"
                explanation={
                  <>
                    نقطه‌ای که خط محور عمودی <InlineMath math="y" /> را قطع می‌کند (مقدار خروجی به ازای <InlineMath math="x=0" />).
                  </>
                }
                mathTopicId="math-algebra-lines"
                mathTopicLabel="معادله خط، شیب و عرض از مبدأ"
              >
                عرض از مبدأ (Intercept: <InlineMath math="\theta_0" />)
              </MathHint>
              :
            </strong> مقدار پیش‌بینی مدل وقتی <InlineMath math="x = 0" /> است. تغییر <InlineMath math="\theta_0" /> کل خط را به صورت موازی به بالا یا پایین جابه‌جا می‌کند.
          </li>
          <li>
            <strong>
              <MathHint
                title="شیب خط در دستگاه مختصات"
                explanation={
                  <>
                    نسبت تغییر عمودی به تغییر افقی (<InlineMath math="\frac{\Delta y}{\Delta x}" />). نشان می‌دهد به ازای ۱ واحد حرکت روی محور <InlineMath math="x" />، خط چقدر بالا یا پایین می‌رود.
                  </>
                }
                mathTopicId="math-algebra-lines"
                mathTopicLabel="معادله خط، شیب و عرض از مبدأ"
              >
                شیب خط (Slope: <InlineMath math="\theta_1" />)
              </MathHint>
              :
            </strong> نشان می‌دهد به ازای هر ۱ واحد افزایش در <InlineMath math="x" />، مقدار خروجی <InlineMath math="h_\theta(x)" /> چقدر تغییر می‌کند. تغییر <InlineMath math="\theta_1" /> زاویه یا شیب خط را می‌چرخاند.
          </li>
        </ul>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          مثال عددی ساده
        </h2>
        <p>
          فرض کنید پس از بررسی بازار مسکن به پارامترهای <InlineMath math="\theta_0 = 0.75" /> و <InlineMath math="\theta_1 = 1.09" /> رسیده‌ایم (که در آن <InlineMath math="x" /> متراژ بر حسب ۱۰۰ متر و <InlineMath math="y" /> قیمت به میلیارد تومان است). حال برای یک خانه با <InlineMath math="x = 2" /> (یعنی ۲۰۰ متر):
        </p>
        <MathBlock math="h_\theta(2) = 0.75 + 1.09 \times 2 = 0.75 + 2.18 = 2.93" />
        <p>
          در نمودار تعاملی زیر، مقادیر <InlineMath math="\theta_0" /> و <InlineMath math="\theta_1" /> را تغییر دهید و ببینید خط چگونه جابه‌جا می‌شود و فاصله عمودی آن تا نقاط واقعی (خطوط نقطه‌چین قرمز) چه تغییری می‌کند.
        </p>

        <LinearHypothesisPlot />
      </div>
    ),
    summaryPoints: [
      <>چون از چند نقطه متناهی نمی‌توان تابع یکتا ساخت (مسئله بدطرح)، به یک فرض اولیه یا سوگیری استقرایی نیاز داریم.</>,
      <>در رگرسیون خطی تک‌متغیره فرض می‌کنیم رابطه ورودی و خروجی یک خط راست به شکل <InlineMath math="h_\theta(x)=\theta_0+\theta_1x" /> است.</>,
      <>پارامتر <InlineMath math="\theta_0" /> عرض از مبدأ (جابه‌جایی عمودی خط) و <InlineMath math="\theta_1" /> شیب خط (میزان تغییر خروجی به ازای یک واحد تغییر ورودی) است.</>,
    ],
  },
  {
    id: 'cost-function',
    number: 5,
    title: 'تابع هزینه (Cost Function)',
    groupId: 'linear-gd',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <p>
          در فصل قبل دیدیم که با تغییر <InlineMath math="\theta_0" /> و <InlineMath math="\theta_1" /> می‌توانیم بی‌نهایت خط مختلف رسم کنیم. اما کامپیوتر چگونه بفهمد کدام خط «بهترین» است؟ برای این کار به یک معیار عددی دقیق نیاز داریم که میزان بد بودن یا خطای کل هر انتخاب از <InlineMath math="(\theta_0, \theta_1)" /> را با یک عدد واحد اندازه‌گیری کند. این معیار را <strong>تابع هزینه (Cost Function)</strong> می‌نامیم.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          از خطای تک‌نمونه تا تابع هزینه میانگین مربعات خطا
        </h2>
        <p>
          برای نمونه <InlineMath math="i" />-ام، مدل ما مقدار <InlineMath math="h_\theta(x^{(i)})" /> را پیش‌بینی می‌کند، در حالی که پاسخ واقعی <InlineMath math="y^{(i)}" /> است. تفاضل این دو، <strong>خطای پیش‌بینی (Prediction Error)</strong> نام دارد: <InlineMath math="h_\theta(x^{(i)}) - y^{(i)}" />. اگر این خطا را به توان ۲ برسانیم، <strong>خطای مربعی (Squared Error)</strong> به دست می‌آید و اگر روی همه نمونه‌ها میانگین بگیریم، به فرمول استاندارد تابع هزینه در رگرسیون خطی می‌رسیم:
        </p>

        <MathBlock
          math="J(\theta_0, \theta_1) = \frac{1}{2m} \sum_{i=1}^{m} \left( h_\theta(x^{(i)}) - y^{(i)} \right)^2"
          caption="تابع هزینه میانگین نصف مربعات خطا (Mean Squared Error با ضریب ۱/۲)"
        />

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          چرا این فرمول دقیقاً به این شکل نوشته شده است؟
        </h2>
        <p>هر جزء این فرمول یک دلیل ریاضی و مهندسی روشن دارد:</p>
        <ul className="list-disc pr-6 space-y-2.5">
          <li>
            <strong>چرا اختلاف پیش‌بینی و مقدار واقعی محاسبه می‌شود؟</strong> این اختلاف مستقیماً فاصله عمودی خط مدل تا نقطه واقعی را نشان می‌دهد. هدف ما این است که این فاصله برای همه داده‌ها تا حد ممکن کوچک باشد.
          </li>
          <li>
            <strong>چرا خطا به توان دو می‌رسد؟</strong> دو دلیل مهم دارد: اول اینکه اگر خطاهای مثبت (پیش‌بینی بالاتر از واقعیت) و منفی (پیش‌بینی پایین‌تر از واقعیت) را با هم جمع کنیم، همدیگر را خنثی می‌کنند و ممکن است یک خط افتضاح جمع خطای صفر بدهد! توان دو همه خطاها را نامنفی می‌کند. دوم اینکه خطاهای بزرگ را به شدت جریمه می‌کند (خطای ۴، ۱۶ برابر خطای ۱ نیست بلکه ۱۶ واحد جریمه دارد، در حالی که خطای ۱ فقط ۱ واحد است) و علاوه بر این، تابع توان دو در همه جا هموار و مشتق‌پذیر است (برخلاف قدر مطلق که در نقطه صفر گوشه تیز دارد).
          </li>
          <li>
            <strong>
              چرا خطاها با نماد{' '}
              <MathHint
                title="نماد جمع سیگما (Σ)"
                explanation={
                  <>
                    علامت <InlineMath math="\sum_{i=1}^m a_i" /> یعنی از نمونه ۱ تا نمونه <InlineMath math="m" /> همه مقادیر را با هم جمع کن.
                  </>
                }
                mathTopicId="math-sigma-product"
                mathTopicLabel="نماد سیگما (Σ) و میانگین"
              >
                <InlineMath math="\sum" />
              </MathHint>{' '}
              جمع می‌شوند؟
            </strong> تا عملکرد مدل روی تمام <InlineMath math="m" /> نمونه موجود را به صورت یکجا بسنجیم، نه فقط روی یک نقطه خاص.
          </li>
          <li>
            <strong>چرا بر تعداد نمونه‌ها (<InlineMath math="m" />) تقسیم می‌کنیم؟</strong> تا <strong>میانگین مربعات خطا (MSE)</strong> به دست آید؛ بدون تقسیم بر <InlineMath math="m" />، یک دیتاست با ۱۰۰۰ داده همیشه هزینه بزرگ‌تری از یک دیتاست ۱۰ تایی داشت، حتی اگر مدل دقیق‌تر بود.
          </li>
          <li>
            <strong>چرا ضریب <InlineMath math="\frac{1}{2}" /> وجود دارد؟</strong> این ضریب صرفاً برای زیبایی و راحتی محاسبات است! هنگام مشتق‌گیری در الگوریتم Gradient Descent، توان <InlineMath math="2" /> به پشت پرانتز می‌آید و دقیقاً با <InlineMath math="\frac{1}{2}" /> ساده می‌شود (<InlineMath math="2 \times \frac{1}{2} = 1" />). توجه کنید که ضرب کردن یک تابع در عدد مثبت <InlineMath math="\frac{1}{2}" /> جای نقطه کمینه را هیچ تغییری نمی‌دهد.
          </li>
        </ul>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          مثال عددی حل‌شده روی سه نقطه داده
        </h2>
        <p>
          فرض کنید فقط <InlineMath math="m = 3" /> نقطه داده داریم: <InlineMath math="(1,1), (2,2), (3,3)" />. بیایید برای دو خط مختلف مقدار تابع هزینه <InlineMath math="J(\theta_0, \theta_1)" /> را حساب کنیم:
        </p>
        <p>
          <strong>حالت اول:</strong> اگر <InlineMath math="\theta_0 = 0" /> و <InlineMath math="\theta_1 = 0.5" /> باشد، خط فرضیه می‌شود <InlineMath math="h_\theta(x) = 0.5x" />. پیش‌بینی‌ها برای <InlineMath math="x=1,2,3" /> به ترتیب <InlineMath math="0.5, 1.0, 1.5" /> هستند:
        </p>
        <MathBlock math="J(0, 0.5) = \frac{1}{2 \times 3} \left[ (0.5 - 1)^2 + (1.0 - 2)^2 + (1.5 - 3)^2 \right] = \frac{1}{6} \left[ 0.25 + 1 + 2.25 \right] = \frac{3.5}{6} \approx 0.583" />
        <p>
          <strong>حالت دوم:</strong> اگر <InlineMath math="\theta_0 = 0" /> و <InlineMath math="\theta_1 = 1" /> باشد، خط فرضیه می‌شود <InlineMath math="h_\theta(x) = x" />. پیش‌بینی‌ها دقیقاً برابر <InlineMath math="1, 2, 3" /> هستند:
        </p>
        <MathBlock math="J(0, 1) = \frac{1}{6} \left[ (1 - 1)^2 + (2 - 2)^2 + (3 - 3)^2 \right] = \frac{0}{6} = 0" />
        <p>
          از آنجا که تابع هزینه هرگز منفی نمی‌شود، <InlineMath math="J(0, 1) = 0" /> کمترین مقدار ممکن است. پس کمینه‌سازی تابع هزینه به ما می‌گوید بهترین پارامترها <InlineMath math="(0, 1)" /> هستند.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          تفاوت نمودار Hypothesis و نمودار Cost Function (سطح سه‌بعدی و کانتور)
        </h2>
        <p>
          بسیار مهم است این دو فضا را با هم اشتباه نگیرید:
        </p>
        <ul className="list-disc pr-6 space-y-2">
          <li>
            <strong>نمودار Hypothesis:</strong> محور افقی <InlineMath math="x" /> و محور عمودی <InlineMath math="y" /> است. هر انتخاب از <InlineMath math="(\theta_0, \theta_1)" /> یک <em>خط راست</em> در این فضا می‌سازد.
          </li>
          <li>
            <strong>نمودار Cost Function:</strong> محورهای افقی <InlineMath math="\theta_0" /> و <InlineMath math="\theta_1" /> و محور ارتفاع <InlineMath math="J(\theta_0, \theta_1)" /> است. کل آن خط راستِ قبلی، در این فضا فقط به <em>یک نقطه</em> روی یک کاسه سه‌بعدی (<strong>Cost Surface</strong>) تبدیل می‌شود! اگر این کاسه سه‌بعدی را از بالا به صورت حلقه‌های هم‌تراز برش بزنیم (شبیه نقشه توپوگرافی ارتفاع کوه)، یک <strong>Contour Plot</strong> به دست می‌آید که هر بیضی آن نقاطی با هزینه برابر را نشان می‌دهد.
          </li>
        </ul>

        <CostFunctionSyncedPlot />

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          تابع محدب (Convex Function)، کمینه محلی و کمینه سراسری
        </h2>
        <p>
          وقتی به شکل سه‌بعدی <InlineMath math="J(\theta_0, \theta_1)" /> نگاه می‌کنید، می‌بینید که یک کاسه صاف و یکنواخت بدون هیچ فرورفتگی اضافی است. در ریاضیات به چنین تابعی <strong>تابع محدب (Convex Function)</strong> می‌گویند. خاصیت طلایی تابع محدب این است که تنها یک <strong>کمینه سراسری (Global Minimum)</strong> دارد و هیچ <strong>کمینه محلی (Local Minimum)</strong> گمراه‌کننده‌ای در آن وجود ندارد. بنابراین از هر نقطه‌ای که حرکت به سمت پایین را شروع کنیم، مطمئن هستیم در نهایت به بهترین پاسخ ممکن می‌رسیم.
        </p>

        <ConvexVsNonConvexDiagram />
      </div>
    ),
    summaryPoints: [
      <>تابع هزینه <InlineMath math="J(\theta)" /> کیفیت یک خط را با میانگین نصف مربعات خطاهای پیش‌بینی می‌سنجد.</>,
      <>توان دو خطاها را نامنفی می‌کند، خطاهای بزرگ را بیشتر جریمه می‌کند و تابع را هموار و مشتق‌پذیر می‌سازد.</>,
      <>ضریب <InlineMath math="\frac{1}{2}" /> جای نقطه کمینه را عوض نمی‌کند و فقط هنگام مشتق‌گیری با توان ۲ ساده می‌شود.</>,
      <>نمودار Hypothesis یک خط در فضای <InlineMath math="(x, y)" /> است، اما همان خط در فضای هزینه <InlineMath math="(\theta_0, \theta_1, J)" /> تنها یک نقطه است.</>,
      <>تابع هزینه رگرسیون خطی محدب (Convex) است و تنها یک کمینه سراسری دارد بدون آنکه کمینه محلی گمراه‌کننده‌ای داشته باشد.</>,
    ],
  },
  {
    id: 'gradient-descent',
    number: 6,
    title: 'الگوریتم Gradient Descent',
    groupId: 'linear-gd',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <p>
          در فصل قبل دیدیم که پیدا کردن بهترین مدل یعنی پیدا کردن کف کاسه تابع هزینه <InlineMath math="J(\theta)" />. اما در مسائل واقعی ما هزاران یا میلیون‌ها پارامتر داریم و نمی‌توانیم همه مقادیر ممکن را با آزمون و خطا یا رسم نمودار امتحان کنیم. الگوریتم <strong>کاهش گرادیان (Gradient Descent)</strong> روشی خودکار و گام‌به‌گام است که مثل کوهنوردی در مه غلیظ، در هر قدم شیب زمین زیر پایش را لمس می‌کند و به سمت پایین گام برمی‌دارد تا به کف دره برسد.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          پیش‌نیاز ریاضی: مشتق، مشتق جزئی و گرادیان
        </h2>
        <p>
          اگر پایه ریاضی محکمی ندارید، نگران نباشید؛ تمام چیزی که از حساب دیفرانسیل لازم داریم در سه مفهوم ساده خلاصه می‌شود:
        </p>
        <ul className="list-disc pr-6 space-y-2.5">
          <li>
            <strong>
              <MathHint
                title="مفهوم پایه مشتق"
                explanation="مشتق یک تابع در هر نقطه برابر شیب خط مماس بر نمودار در همان نقطه است و نشان می‌دهد تابع در حال افزایش است یا کاهش."
                mathTopicId="math-calculus-derivatives"
                mathTopicLabel="مشتق، مشتق جزئی و قاعده زنجیره‌ای"
              >
                مشتق (Derivative) و شیب خط مماس
              </MathHint>
              :
            </strong> مشتق یک تابع تک‌متغیره در هر نقطه یعنی «شیب خط مماس» بر منحنی در آن نقطه. اگر شیب خط مماس <em>مثبت</em> باشد، یعنی با افزایش <InlineMath math="\theta" /> هزینه بالا می‌رود (پس برای پایین آمدن باید <InlineMath math="\theta" /> را کم کنیم). اگر شیب <em>منفی</em> باشد، یعنی هزینه به سمت راست در حال سقوط است (پس باید <InlineMath math="\theta" /> را زیاد کنیم). در نقطه کمینه، خط مماس کاملاً افقی است و <strong>مشتق برابر صفر</strong> است.
          </li>
          <li>
            <strong>مشتق جزئی (Partial Derivative):</strong> وقتی تابع هزینه به چند پارامتر مثل <InlineMath math="\theta_0" /> و <InlineMath math="\theta_1" /> وابسته است، برای فهمیدن شیب در جهت فقط <InlineMath math="\theta_1" />، بقیه پارامترها (<InlineMath math="\theta_0" />) را موقتاً عدد ثابت فرض می‌کنیم و نسبت به <InlineMath math="\theta_1" /> مشتق می‌گیریم؛ این را با نماد <InlineMath math="\frac{\partial J}{\partial \theta_1}" /> می‌نویسیم.
          </li>
          <li>
            <strong>گرادیان (Gradient):</strong> برداری متشکل از تمام مشتق‌های جزئی تابع هزینه نسبت به هرکدام از پارامترها (<InlineMath math="\nabla J(\theta)" />). گرادیان همیشه جهت تندترین صعود (بالا رفتن) را نشان می‌دهد؛ پس حرکت در خلاف جهت آن (<InlineMath math="-\nabla J(\theta)" />)، جهت تندترین فرود است!
          </li>
          <li>
            <strong>
              <MathHint
                title="قاعده زنجیره‌ای در مشتق‌گیری"
                explanation={
                  <>
                    برای مشتق گرفتن از تابع تو در تو مثل <InlineMath math="(g(\theta))^2" />، ابتدا مشتق توان بیرونی (<InlineMath math="2g(\theta)" />) را می‌گیریم و سپس در مشتق داخل پرانتز (<InlineMath math="g'(\theta)" />) ضرب می‌کنیم.
                  </>
                }
                mathTopicId="math-calculus-derivatives"
                mathTopicLabel="مشتق، مشتق جزئی و قاعده زنجیره‌ای"
              >
                قاعده زنجیره‌ای (Chain Rule)
              </MathHint>
              :
            </strong> وقتی یک تابع درون تابع دیگری قرار دارد، مثل <InlineMath math="f(g(\theta)) = (g(\theta))^2" />، مشتق آن برابر است با مشتق لایه بیرونی ضربدر مشتق لایه درونی: <InlineMath math="2 \cdot g(\theta) \cdot g'(\theta)" />.
          </li>
        </ul>

        <DerivativeTangentPlot />

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          قانون اصلی به‌روزرسانی Gradient Descent
        </h2>
        <p>
          در هر تکرار (گام)، هر پارامتر <InlineMath math="\theta_j" /> را به صورت زیر به‌روزرسانی می‌کنیم:
        </p>

        <MathBlock
          math="\theta_j := \theta_j - \alpha \frac{\partial J(\theta_0, \theta_1)}{\partial \theta_j}"
          caption="فرمول به‌روزرسانی پارامترها در Gradient Descent (علامت := یعنی مقداردهی مجدد)"
        />

        <p>
          در اینجا <InlineMath math="\alpha" /> (آلفا) یک عدد مثبت به نام <strong>نرخ یادگیری (Learning Rate)</strong> است که اندازه قدم‌های ما را کنترل می‌کند:
        </p>
        <ul className="list-disc pr-6 space-y-2">
          <li>
            اگر <InlineMath math="\alpha" /> خیلی کوچک باشد، حرکت بسیار ایمن اما به‌شدت کند است و به تکرارهای فراوانی برای <strong>همگرایی (Convergence)</strong> نیاز دارد.
          </li>
          <li>
            اگر <InlineMath math="\alpha" /> بیش از حد بزرگ باشد، قدم‌ها آن‌قدر بلند می‌شوند که از روی کف دره به دیواره مقابل می‌پرند (<strong>Overshooting</strong>) و حتی ممکن است در هر قدم ارتفاع بیشتر و بیشتر شود و الگوریتم به سمت بی‌نهایت برود (<strong>Divergence یا واگرایی</strong>).
          </li>
        </ul>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          نکته حیاتی: به‌روزرسانی هم‌زمان (Simultaneous Update)
        </h2>
        <p>
          در پیاده‌سازی، باید مقادیر جدید <InlineMath math="\theta_0" /> و <InlineMath math="\theta_1" /> را ابتدا در متغیرهای موقت محاسبه کنیم و سپس هر دو را هم‌زمان جایگزین کنیم:
        </p>
        <MathBlock math="\text{temp}_0 := \theta_0 - \alpha \frac{\partial J}{\partial \theta_0}, \qquad \text{temp}_1 := \theta_1 - \alpha \frac{\partial J}{\partial \theta_1} \quad \Longrightarrow \quad \theta_0 := \text{temp}_0, \; \theta_1 := \text{temp}_1" />
        <p>
          اگر اول <InlineMath math="\theta_0" /> را تغییر دهید و بلافاصله با مقدار جدید <InlineMath math="\theta_0" /> مشتق <InlineMath math="\theta_1" /> را حساب کنید، دیگر گرادیان واقعی نقطه فعلی را حساب نکرده‌اید و این کار در الگوریتم استاندارد غلط است.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          محاسبه گام‌به‌گام مشتق تابع هزینه (با قاعده زنجیره‌ای)
        </h2>
        <p>
          بیایید مشتق جزئی <InlineMath math="J(\theta_0, \theta_1)" /> را بدون جا انداختن هیچ مرحله‌ای استخراج کنیم. یادآوری فرمول هزینه:
        </p>
        <MathBlock math="J(\theta_0, \theta_1) = \frac{1}{2m} \sum_{i=1}^{m} \left( \theta_0 + \theta_1 x^{(i)} - y^{(i)} \right)^2" />
        <p>
          ابتدا مشتق نسبت به <InlineMath math="\theta_0" /> را حساب می‌کنیم. با استفاده از خطی بودن مشتق (مشتق جمع برابر جمع مشتق‌هاست) و قاعده زنجیره‌ای، توان <InlineMath math="2" /> بیرون می‌آید و با <InlineMath math="\frac{1}{2}" /> خط می‌خورد؛ مشتق عبارت درونی <InlineMath math="(\theta_0 + \theta_1 x^{(i)} - y^{(i)})" /> نسبت به <InlineMath math="\theta_0" /> برابر با <InlineMath math="1" /> است:
        </p>
        <MathBlock math="\frac{\partial J}{\partial \theta_0} = \frac{1}{2m} \sum_{i=1}^{m} 2 \left( \theta_0 + \theta_1 x^{(i)} - y^{(i)} \right) \cdot \frac{\partial}{\partial \theta_0}\left(\theta_0 + \theta_1 x^{(i)} - y^{(i)}\right) = \frac{1}{m} \sum_{i=1}^{m} \left( h_\theta(x^{(i)}) - y^{(i)} \right)" />
        <p>
          حالا مشتق نسبت به <InlineMath math="\theta_1" /> را می‌گیریم. این بار مشتق عبارت درونی نسبت به <InlineMath math="\theta_1" /> برابر ضریب آن یعنی <InlineMath math="x^{(i)}" /> است:
        </p>
        <MathBlock math="\frac{\partial J}{\partial \theta_1} = \frac{1}{2m} \sum_{i=1}^{m} 2 \left( \theta_0 + \theta_1 x^{(i)} - y^{(i)} \right) \cdot x^{(i)} = \frac{1}{m} \sum_{i=1}^{m} \left( h_\theta(x^{(i)}) - y^{(i)} \right) x^{(i)}" />

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          مثال عددی کامل از به‌روزرسانی پارامترها
        </h2>
        <p>
          دوباره داده‌های <InlineMath math="(1,1), (2,2), (3,3)" /> را با <InlineMath math="m=3" /> در نظر بگیرید. فرض کنید از نقطه شروع <InlineMath math="\theta_0 = 0" /> و <InlineMath math="\theta_1 = 0" /> و با نرخ یادگیری <InlineMath math="\alpha = 0.1" /> حرکت را آغاز می‌کنیم:
        </p>
        <p>
          در گام صفر، برای هر سه نمونه <InlineMath math="h_\theta(x^{(i)}) = 0 + 0 \cdot x^{(i)} = 0" /> است. پس خطاها برابر <InlineMath math="-1, -2, -3" /> می‌شوند. گرادیان‌ها را حساب می‌کنیم:
        </p>
        <MathBlock math="\frac{\partial J}{\partial \theta_0} = \frac{1}{3} \left[ (0 - 1) + (0 - 2) + (0 - 3) \right] = \frac{-6}{3} = -2" />
        <MathBlock math="\frac{\partial J}{\partial \theta_1} = \frac{1}{3} \left[ (-1)(1) + (-2)(2) + (-3)(3) \right] = \frac{-1 - 4 - 9}{3} = \frac{-14}{3} \approx -4.667" />
        <p>اکنون هر دو پارامتر را به صورت هم‌زمان به‌روزرسانی می‌کنیم:</p>
        <MathBlock math="\theta_0^{\text{new}} = 0 - 0.1 \times (-2) = 0.2, \qquad \theta_1^{\text{new}} = 0 - 0.1 \times (-4.667) = 0.4667" />
        <p>
          می‌بینید که در همان گام اول <InlineMath math="\theta_1" /> از <InlineMath math="0" /> به <InlineMath math="0.4667" /> جهش کرد و هزینه نیز کاهش یافت. در شبیه‌ساز متحرک زیر، می‌توانید برای حالت <InlineMath math="\theta_0 = 0" /> نرخ یادگیری <InlineMath math="\alpha" /> را تغییر دهید و همگرایی، نوسان و واگرایی را زنده ببینید:
        </p>

        <GradientDescentSim />
      </div>
    ),
    summaryPoints: [
      <>مشتق در هر نقطه شیب خط مماس است و گرادیان جهت تندترین افزایش را نشان می‌دهد؛ پس حرکت در جهت منفی گرادیان هزینه را کم می‌کند.</>,
      <>فرمول به‌روزرسانی Gradient Descent برابر <InlineMath math="\theta_j := \theta_j - \alpha \frac{\partial J}{\partial \theta_j}" /> است.</>,
      <>نرخ یادگیری (<InlineMath math="\alpha" />) خیلی کوچک باعث کندی همگرایی و خیلی بزرگ باعث پرش از کمینه (Overshooting) و واگرایی می‌شود.</>,
      <>تمام پارامترهای <InlineMath math="\theta_0" /> و <InlineMath math="\theta_1" /> باید در هر گام به صورت هم‌زمان (Simultaneous Update) تغییر کنند.</>,
    ],
  },
  {
    id: 'batch-vs-sgd',
    number: 7,
    title: 'Batch و Stochastic Gradient Descent',
    groupId: 'linear-gd',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <p>
          الگوریتم Gradient Descent که در فصل قبل دیدیم، برای انجام حتی <em>یک</em> قدم کوچک، مجبور بود روی تمام <InlineMath math="m" /> نمونه داده حلقه بزند و میانگین خطاها را حساب کند. اگر دیتاست ما ۱۰ هزار یا ۱۰ میلیون سطر داشته باشد، حساب کردن یک قدم ساده ممکن است بسیار کند شود! برای حل این گلوگاه محاسباتی، روش <strong>کاهش گرادیان تصادفی (Stochastic Gradient Descent)</strong> معرفی شد.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          تفاوت فرمول و زمان به‌روزرسانی پارامترها
        </h2>
        <p>
          در <strong>Batch Gradient Descent</strong> در هر تکرار از تمام <InlineMath math="m" /> نمونه استفاده می‌کنیم و سپس یک بار پارامترها را تغییر می‌دهیم:
        </p>
        <MathBlock math="\text{Batch GD:} \qquad \theta_j := \theta_j - \alpha \cdot \frac{1}{m} \sum_{i=1}^{m} \left( h_\theta(x^{(i)}) - y^{(i)} \right) x_j^{(i)}" />
        <p>
          در مقابل، در <strong>Stochastic Gradient Descent (SGD)</strong> اصلاً صبر نمی‌کنیم کل دیتاست خوانده شود! به محض دیدن تنها <strong>یک نمونه</strong> <InlineMath math="(x^{(i)}, y^{(i)})" />، گرادیان را فقط روی همان تک‌نمونه حساب می‌کنیم و فوراً پارامترها را تغییر می‌دهیم:
        </p>
        <MathBlock math="\text{SGD:} \qquad \theta_j := \theta_j - \alpha \left( h_\theta(x^{(i)}) - y^{(i)} \right) x_j^{(i)}" />

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          Epoch در برابر Iteration و تأثیر ترتیب نمونه‌ها
        </h2>
        <p>
          اینجا لازم است دو مفهوم کلیدی در آموزش مدل‌ها را از هم تفکیک کنیم:
        </p>
        <ul className="list-disc pr-6 space-y-2">
          <li>
            <strong>Iteration (تکرار / گام به‌روزرسانی):</strong> هر یک بار که پارامترهای <InlineMath math="\theta" /> تغییر می‌کنند. در Batch GD هر Iteration معادل بررسی کل <InlineMath math="m" /> نمونه است، اما در SGD هر Iteration فقط با بررسی ۱ نمونه انجام می‌شود.
          </li>
          <li>
            <strong>Epoch (دور کامل):</strong> یک بار عبور کامل الگوریتم از روی تمام <InlineMath math="m" /> نمونه دیتاست. بنابراین اگر <InlineMath math="m = 1000" /> باشد، در Batch GD یک Epoch شامل ۱ گام به‌روزرسانی است، اما در SGD یک Epoch شامل ۱۰۰۰ گام به‌روزرسانی است!
          </li>
        </ul>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          چرا SGD نوسان دارد و چرا ترتیب نمونه‌ها مهم است؟
        </h2>
        <p>
          از آنجا که در SGD هر قدم بر اساس تنها یک نقطه داده برداشته می‌شود، ممکن است یک نقطه خاص کمی پرت یا نویزی باشد و پارامتر را لحظه‌ای در جهتی غیر از میانگین کل بکشاند؛ به همین دلیل مسیر SGD به جای خط مستقیمِ هموار، به صورت زیگزاگی و با نوسان به سمت کمینه می‌رود و در نزدیکی کمینه نیز همچنان دور آن می‌چرخد.
        </p>
        <p>
          همچنین <strong>ترتیب نمونه‌ها</strong> در SGD اهمیت زیادی دارد: اگر داده‌ها بر اساس قیمت یا متراژ مرتب شده باشند، الگوریتم ابتدا مدت زیادی فقط خانه‌های ارزان را می‌بیند و به سمت آن‌ها منحرف می‌شود، سپس با دیدن خانه‌های گران ناگهان جهتش را عوض می‌کند. به همین دلیل در عمل، پیش از هر Epoch ترتیب نمونه‌ها را به صورت تصادفی بُر می‌زنیم (Shuffle).
        </p>

        <BatchVsSgdPlot />
      </div>
    ),
    summaryPoints: [
      <>Batch GD در هر گام میانگین گرادیان کل <InlineMath math="m" /> نمونه را حساب می‌کند، اما SGD پس از دیدن هر تک‌نمونه پارامتر را تغییر می‌دهد.</>,
      <>یک Epoch یعنی یک بار عبور کامل از کل دیتاست و هر Iteration معادل یک بار به‌روزرسانی پارامترهاست.</>,
      <>مسیر SGD به دلیل اتکا به تک‌نمونه‌ها نوسان دارد و در نزدیکی کمینه نیز همچنان می‌چرخد، ولی در دیتاست‌های بزرگ بسیار سریع‌تر است.</>,
      <>بُر زدن تصادفی ترتیب نمونه‌ها پیش از هر Epoch از انحراف الگوریتم SGD به سمت ترتیب خاص داده‌ها جلوگیری می‌کند.</>,
    ],
  },
  {
    id: 'linear-gd-cheat-sheet',
    number: 102,
    title: 'Cheat Sheet: برگه تقلب رگرسیون خطی و کاهش گرادیان',
    groupId: 'linear-gd',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-4 text-[15px] text-sky-950 leading-7">
          <strong>مرور سریع فصل دوم (درس‌های ۴ تا ۷):</strong> فرمول‌های تابع فرضیه، تابع هزینه میانگین نصف مربعات خطا، تحدب، مشتق‌های جزئی، به‌روزرسانی هم‌زمان و تفاوت Batch GD با SGD.
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۱. جدول جامع فرمول‌های رگرسیون تک‌متغیره و Gradient Descent
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100 text-slate-800">
              <tr>
                <th className="border border-slate-200 px-3 py-2 text-right">مفهوم</th>
                <th className="border border-slate-200 px-3 py-2 text-right">فرمول دقیق</th>
                <th className="border border-slate-200 px-3 py-2 text-right">نکته کلیدی</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">تابع فرضیه خطی</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="h_\theta(x) = \theta_0 + \theta_1 x" /></td>
                <td className="border border-slate-200 px-3 py-2"><InlineMath math="\theta_0" /> عرض از مبدأ و <InlineMath math="\theta_1" /> شیب خط (سوگیری استقرایی خطی)</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">تابع هزینه (MSE/2)</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="J(\theta_0,\theta_1) = \frac{1}{2m}\sum_{i=1}^m (h_\theta(x^{(i)}) - y^{(i)})^2" /></td>
                <td className="border border-slate-200 px-3 py-2">تابع محدب (Convex)؛ ضریب <InlineMath math="\frac{1}{2}" /> برای ساده‌شدن توان ۲ در مشتق</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">قانون به‌روزرسانی GD</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="\theta_j := \theta_j - \alpha \frac{\partial J(\theta_0,\theta_1)}{\partial \theta_j}" /></td>
                <td className="border border-slate-200 px-3 py-2">نرخ یادگیری <InlineMath math="\alpha" /> اندازه گام است؛ علامت منفی یعنی جهت کاهش شیب</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">گرادیان <InlineMath math="\theta_0" /></td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="\frac{\partial J}{\partial \theta_0} = \frac{1}{m}\sum_{i=1}^m (h_\theta(x^{(i)}) - y^{(i)})" /></td>
                <td className="border border-slate-200 px-3 py-2">مشتق درونی نسبت به <InlineMath math="\theta_0" /> برابر ۱ است</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">گرادیان <InlineMath math="\theta_1" /></td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="\frac{\partial J}{\partial \theta_1} = \frac{1}{m}\sum_{i=1}^m (h_\theta(x^{(i)}) - y^{(i)}) x^{(i)}" /></td>
                <td className="border border-slate-200 px-3 py-2">با قاعده زنجیره‌ای ضریب <InlineMath math="x^{(i)}" /> بیرون می‌آید</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">گام SGD (تک‌نمونه)</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="\theta_j := \theta_j - \alpha (h_\theta(x^{(i)}) - y^{(i)}) x_j^{(i)}" /></td>
                <td className="border border-slate-200 px-3 py-2">به‌روزرسانی فوری پس از هر تک‌نمونه؛ مسیر زیگزاگی و سریع</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۲. مقایسه Batch Gradient Descent و SGD
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100 text-slate-800">
              <tr>
                <th className="border border-slate-200 px-3 py-2 text-right">ویژگی</th>
                <th className="border border-slate-200 px-3 py-2 text-right">Batch GD</th>
                <th className="border border-slate-200 px-3 py-2 text-right">Stochastic GD (SGD)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">تعداد نمونه در هر Iteration</td><td className="border border-slate-200 px-3 py-1.5">کل <InlineMath math="m" /> نمونه</td><td className="border border-slate-200 px-3 py-1.5">فقط ۱ نمونه (پشت سر هم)</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">تعداد Iteration در ۱ Epoch</td><td className="border border-slate-200 px-3 py-1.5">۱ گام به‌روزرسانی</td><td className="border border-slate-200 px-3 py-1.5"><InlineMath math="m" /> گام به‌روزرسانی</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">مسیر همگرایی</td><td className="border border-slate-200 px-3 py-1.5">هموار و مستقیم عمود بر کانتورها</td><td className="border border-slate-200 px-3 py-1.5">نوسانی، زیگزاگی و چرخان دور کمینه</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">نیاز به Shuffle</td><td className="border border-slate-200 px-3 py-1.5">ندارد (روی کل داده‌ها میانگین می‌گیرد)</td><td className="border border-slate-200 px-3 py-1.5">ضروری پیش از هر Epoch</td></tr>
            </tbody>
          </table>
        </div>

        <CheatSheetCardDeck
          cards={[
            {
              id: 'lgd-1',
              category: 'مفاهیم پایه',
              title: 'مسئله بدطرح و سوگیری استقرایی',
              summary: 'از نقاط محدود نمی‌توان یک تابع پیوسته یکتا ساخت (Ill-posed)؛ پس فرض می‌کنیم رابطه خطی است (Inductive Bias).',
            },
            {
              id: 'lgd-2',
              category: 'بهینه‌سازی',
              title: 'به‌روزرسانی هم‌زمان (Simultaneous Update)',
              formula: '\\text{temp}_0 := \\theta_0 - \\alpha \\frac{\\partial J}{\\partial \\theta_0},\\quad \\text{temp}_1 := \\theta_1 - \\alpha \\frac{\\partial J}{\\partial \\theta_1}',
              summary: 'هر دو پارامتر باید با مقادیر قبلی محاسبه شده و سپس هم‌زمان جایگزین شوند.',
              examTip: 'استفاده از θ₀ جدید در محاسبه مشتق θ₁ اشتباه رایج امتحانی است!',
            },
            {
              id: 'lgd-3',
              category: 'نرخ یادگیری',
              title: 'اثر نرخ یادگیری α',
              summary: 'α خیلی کوچک باعث کندی همگرایی می‌شود و α خیلی بزرگ سبب پرش از کف دره (Overshooting) و واگرایی می‌گردد.',
            },
            {
              id: 'lgd-4',
              category: 'فضاهای نمودار',
              title: 'تفاوت نمودار Hypothesis و Cost Surface',
              summary: 'یک خط راست کامل در فضای (x,y)، معادل فقط یک نقطه روی کاسه سه‌بعدی یا نقشه کانتور در فضای (θ₀, θ₁) است.',
            },
          ]}
        />
      </div>
    ),
    summaryPoints: [
      <>تابع هزینه رگرسیون خطی <InlineMath math="J(\theta_0,\theta_1)" /> محدب است و تنها یک کمینه سراسری دارد.</>,
      <>در Gradient Descent به‌روزرسانی هم‌زمان پارامترها و انتخاب نرخ یادگیری مناسب <InlineMath math="\alpha" /> حیاتی است؛ Batch GD و SGD به ترتیب با <InlineMath math="m" /> نمونه و ۱ نمونه در هر گام حرکت می‌کنند.</>,
    ],
  },
];
