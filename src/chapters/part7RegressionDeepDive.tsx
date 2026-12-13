import React from 'react';
import { Lesson } from './types';
import { InlineMath, MathBlock } from '../components/MathText';
import { MathHint } from '../components/MathHint';
import { CheatSheetCardDeck } from '../components/CheatSheetCardDeck';
import {
  RegressionFormulationLab,
  ContourAndNonConvexExplorer,
  ErrorDecompositionLearningCurveSim,
} from '../components/diagrams/RegressionDeepDiveDiagrams';

export const part7Lessons: Lesson[] = [
  // ==================== LESSON 23 ====================
  {
    id: 'regression-formulation-and-hypothesis',
    number: 23,
    title: 'صورت‌بندی رگرسیون خطی، فضای فرضیه و تابع هزینه',
    groupId: 'regression-deep-dive',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-4 text-[15px] text-rose-950 leading-7">
          <strong>تطبیق نمادها با بخش‌های قبلی:</strong> در این بخش برای هماهنگی کامل با ادبیات رسمی رگرسیون و جبر خطی، بردار پارامترها را به جای <InlineMath math="\theta" /> با <InlineMath math="w" />، تعداد ویژگی‌ها را به جای <InlineMath math="n" /> با <InlineMath math="d" />، تعداد کل نمونه‌های آموزشی را به جای <InlineMath math="m" /> با <InlineMath math="n" /> و نرخ یادگیری را به جای <InlineMath math="\alpha" /> با <InlineMath math="\eta" /> نمایش می‌دهیم. مفاهیم ریاضی دقیقاً همان‌های بخش‌های دوم و سوم هستند.
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۱. مقدمه: پیش‌بینی یک مقدار عددی
        </h2>
        <p>
          بسیاری از مسئله‌های واقعی را می‌توان به شکل <strong>پیش‌بینی یک مقدار عددی</strong> بیان کرد. برای مثال، ممکن است بخواهیم با دانستن متراژ یک خانه، سن ساختمان و موقعیت جغرافیایی آن، قیمت خانه را تخمین بزنیم؛ یا با داشتن اطلاعاتی مانند سابقه کاری، میزان تحصیلات و نوع شغل، حقوق یک فرد را پیش‌بینی کنیم.
        </p>
        <p>
          <strong>رگرسیون (Regression)</strong> نامی کلی برای دسته‌ای از روش‌های یادگیری ماشین است که هدفشان پیش‌بینی یک کمیت عددی پیوسته است؛ کمیتی که می‌تواند، برای مثال، قیمت، دما، میزان فروش، زمان سفر یا مقدار مصرف انرژی باشد.
        </p>
        <p>
          در این درس، ابتدا مسئله رگرسیون را از پایه صورت‌بندی می‌کنیم، سپس مفهوم <strong>فضای فرضیه</strong>، <strong>تابع زیان و هزینه</strong> و <strong>خطای مربعی</strong> را معرفی می‌کنیم و در پایان نشان می‌دهیم که یادگیری مدل چگونه به یافتن پارامترهایی منجر می‌شود که خطای پیش‌بینی را کمینه می‌کنند.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۲. مسئله رگرسیون چیست و داده‌ها چگونه نمایش داده می‌شوند؟
        </h2>
        <p>
          فرض کنید برای هر نمونه، چند ویژگی در اختیار داریم و می‌خواهیم یک مقدار عددی را بر اساس آن‌ها پیش‌بینی کنیم:
        </p>
        <ul className="list-disc pr-6 space-y-1.5">
          <li>
            <InlineMath math="x" />: ورودی یا{' '}
            <MathHint
              title="بردار ویژگی‌ها (Feature Vector)"
              explanation="هر ستون از داده‌های ورودی یک ویژگی است و قرار دادن تمام ویژگی‌های یک نمونه زیر هم، یک بردار ستونی در فضای d بعدی می‌سازد."
              mathTopicId="math-vectors-matrices"
              mathTopicLabel="بردارها و ماتریس‌ها"
            >
              بردار ویژگی‌ها
            </MathHint>
          </li>
          <li>
            <InlineMath math="y" />: مقدار واقعی هدف (Target)
          </li>
          <li>
            <InlineMath math="\hat{y}" />: مقدار پیش‌بینی‌شده توسط مدل
          </li>
        </ul>
        <p>برای مثال، در مسئله پیش‌بینی قیمت خانه می‌توان نوشت:</p>
        <MathBlock math="x = \begin{bmatrix} \text{متراژ} \\ \text{سن ساختمان} \\ \text{کد منطقه} \end{bmatrix}, \qquad y = \text{قیمت واقعی خانه}" />
        <p>
          هدف، ساختن تابعی است که با دریافت ویژگی‌های خانه، قیمت آن را تخمین بزند: <InlineMath math="\hat{y} = f(x)" />. پس مسئله رگرسیون را می‌توان چنین خلاصه کرد: <em>یافتن تابعی که از روی ویژگی‌های ورودی، مقدار عددی هدف را تا حد امکان دقیق پیش‌بینی کند.</em>
        </p>

        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-sm text-right">
            <thead className="bg-slate-50 text-slate-800 border-b border-slate-200">
              <tr>
                <th className="py-2.5 px-4 font-bold">متراژ (متر مربع)</th>
                <th className="py-2.5 px-4 font-bold">سن بنا (سال)</th>
                <th className="py-2.5 px-4 font-bold">کد منطقه</th>
                <th className="py-2.5 px-4 font-bold">قیمت (۱۰⁶ تومان)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 tabular-nums">
              <tr>
                <td className="py-2.5 px-4">۱۰۰</td>
                <td className="py-2.5 px-4">۲</td>
                <td className="py-2.5 px-4">۵</td>
                <td className="py-2.5 px-4 font-semibold text-rose-700">۵۰۰</td>
              </tr>
              <tr>
                <td className="py-2.5 px-4">۸۰</td>
                <td className="py-2.5 px-4">۲۵</td>
                <td className="py-2.5 px-4">۳</td>
                <td className="py-2.5 px-4 font-semibold text-rose-700">۲۵۰</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-stone-600">
          هر ردیف، یک <strong>نمونه (Example)</strong> از داده‌هاست. ستون‌های ورودی، ویژگی‌ها هستند و ستون هدف، مقداری است که می‌خواهیم پیش‌بینی کنیم.
        </p>

        <p>در کاربردهای واقعی، داده‌ها معمولاً به شکل مجموعه‌ای از زوج‌های ورودی و خروجی نوشته می‌شوند:</p>
        <MathBlock math="D = \left\{ \left(x^{(i)}, y^{(i)}\right) \right\}_{i=1}^{n}" />
        <ul className="list-disc pr-6 space-y-1.5">
          <li><InlineMath math="D" /> مجموعه داده‌هاست.</li>
          <li><InlineMath math="n" /> تعداد کل نمونه‌هاست.</li>
          <li><InlineMath math="x^{(i)}" /> بردار ویژگی‌های نمونه <InlineMath math="i" />-ام است.</li>
          <li><InlineMath math="y^{(i)}" /> مقدار واقعی هدف برای نمونه <InlineMath math="i" />-ام است.</li>
          <li>
            بالانویس <InlineMath math="(i)" /> شماره نمونه را نشان می‌دهد و <strong>توان نیست</strong>.
          </li>
        </ul>
        <p>
          داده‌هایی که برای ساخت مدل در اختیار الگوریتم قرار می‌گیرند، <strong>مجموعه آموزشی (Training Set)</strong> نام دارند.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۳. یادگیری ماشین به عنوان یک فرایند سه‌مرحله‌ای
        </h2>
        <p>در یک مسئله یادگیری ماشین، معمولاً سه تصمیم یا مرحله اصلی وجود دارد که از نظر مفهومی از هم جدا هستند:</p>
        <ol className="list-decimal pr-6 space-y-2">
          <li>
            <strong>انتخاب فضای فرضیه:</strong> مشخص می‌کنیم مدل از چه نوع تابع‌هایی می‌تواند انتخاب شود؛ برای مثال، از میان تابع‌های خطی.
          </li>
          <li>
            <strong>یادگیری یا برآورد مدل:</strong> با استفاده از داده‌های آموزشی، پارامترهای تابع را به گونه‌ای تعیین می‌کنیم که خطای پیش‌بینی کم شود.
          </li>
          <li>
            <strong>ارزیابی مدل:</strong> بررسی می‌کنیم مدل روی نمونه‌هایی که در فرایند آموزش ندیده است، چقدر خوب عمل می‌کند.
          </li>
        </ol>
        <p>
          انتخاب یک تابع خطی، به‌تنهایی به این معنا نیست که مدل آموزش دیده است؛ برای آموزش باید پارامترهای تابع را با داده‌ها تنظیم کنیم. همچنین، خطای کم روی داده‌های آموزشی لزوماً تضمین نمی‌کند که مدل برای داده‌های جدید نیز عملکرد خوبی داشته باشد؛ به همین دلیل ارزیابی اهمیت دارد.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۴. فضای فرضیه چیست؟
        </h2>
        <p>
          پیش از آنکه مدل را آموزش دهیم، باید مشخص کنیم الگوریتم مجاز است از میان چه تابع‌هایی انتخاب کند. مجموعه این تابع‌های مجاز را <strong>فضای فرضیه (Hypothesis Space)</strong> می‌نامند. به‌طور کلی، یک فرضیه تابعی است که بردار ویژگی را به مقدار هدف نگاشت می‌کند:
        </p>
        <MathBlock math="f : x \longmapsto \hat{y}" />
        <p>انتخاب فضای فرضیه اهمیت زیادی دارد:</p>
        <ul className="list-disc pr-6 space-y-1.5">
          <li>
            اگر فضای فرضیه <strong>بیش از حد محدود</strong> باشد، ممکن است نتواند الگوی واقعی داده‌ها را به خوبی نمایش دهد.
          </li>
          <li>
            اگر <strong>بسیار پیچیده</strong> باشد، ممکن است مدل به جزئیات و نویز داده‌های آموزشی وابسته شود و روی داده‌های جدید ضعیف عمل کند.
          </li>
        </ul>
        <p>
          در رگرسیون خطی، نقطه شروع، خانواده تابع‌های خطی است. این خانواده نسبتاً ساده و تفسیرپذیر است و در بسیاری از مسائل پایه، عملکرد مناسبی دارد. همچنین ایده‌های آن به مدل‌های خطی تعمیم‌یافته و روش‌های پیچیده‌تر مرتبط است.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۵. رگرسیون خطی تک‌متغیره و چندمتغیره
        </h2>
        <p>
          در ساده‌ترین حالت، فقط یک ویژگی داریم که آن را <strong>رگرسیون خطی تک‌متغیره</strong> می‌نامند. اگر ویژگی را با <InlineMath math="x" /> و پارامترهای مدل را با <InlineMath math="w_0" /> و <InlineMath math="w_1" /> نشان دهیم، مدل به صورت زیر است:
        </p>
        <MathBlock math="f(x; w) = w_0 + w_1 x" />
        <p>که در آن{' '}
          <MathHint
            title="معادله خط راست در دستگاه دکارتی"
            explanation="در معادله y = w₀ + w₁x، عدد w₀ عرض از مبدأ (مقدار پیش‌بینی‌شده در x=0) و w₁ شیب خط (تغییر خروجی به ازای یک واحد افزایش x) است."
            mathTopicId="math-algebra-lines"
            mathTopicLabel="خط راست، شیب و عرض از مبدأ"
          >
            پارامترهای <InlineMath math="w_0" /> و <InlineMath math="w_1" />
          </MathHint>{' '}
          به ترتیب عرض از مبدأ (جمله ثابت) و ضریب ویژگی <InlineMath math="x" /> (شیب خط) هستند و <InlineMath math="w" /> مجموعه پارامترهای مدل را نشان می‌دهد.
        </p>
        <p>
          <strong>تفسیر پارامترها:</strong> <InlineMath math="w_0" /> مقدار پیش‌بینی‌شده مدل در <InlineMath math="x = 0" /> است، و <InlineMath math="w_1" /> نشان می‌دهد که با یک واحد افزایش در <InlineMath math="x" />، مقدار پیش‌بینی‌شده به طور متوسط چقدر تغییر می‌کند. این تفسیر وابسته به مقیاس و تعریف ویژگی است؛ برای مثال اگر <InlineMath math="x" /> بر حسب متر مربع و <InlineMath math="y" /> بر حسب میلیون تومان باشد، واحد <InlineMath math="w_1" /> «میلیون تومان به ازای هر متر مربع» خواهد بود.
        </p>

        <p>
          در بسیاری از مسائل، پیش‌بینی تنها با یک ویژگی ممکن نیست. اگر تعداد ویژگی‌ها <InlineMath math="d" /> باشد، ورودی را به صورت بردار <InlineMath math="x = [x_1, x_2, \dots, x_d]^T" /> و بردار پارامترها را به شکل <InlineMath math="w = [w_0, w_1, w_2, \dots, w_d]^T" /> نمایش می‌دهیم و مدل <strong>رگرسیون خطی چندمتغیره</strong> چنین نوشته می‌شود:
        </p>
        <MathBlock math="f(x; w) = w_0 + w_1 x_1 + w_2 x_2 + \dots + w_d x_d" />
        <p>
          این نمایش نشان می‌دهد که مدل با ترکیب خطی ویژگی‌ها و وزن‌های آن‌ها یک مقدار پیش‌بینی‌شده تولید می‌کند: <InlineMath math="\hat{y} = f(x; w)" />. نکته بسیار مهم این است که اصطلاح <strong>«خطی» در رگرسیون خطی به خطی بودن مدل نسبت به پارامترها (<InlineMath math="w" />) اشاره دارد</strong> (هرچند در شکل پایه، مدل نسبت به ویژگی‌ها نیز خطی است).
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۶. باقی‌مانده، تابع زیان خطای مربعی و دلایل توان دو
        </h2>
        <p>
          برای تعیین پارامترهای مناسب، باید کیفیت پیش‌بینی‌های مدل را با یک <strong>تابع خطا یا تابع زیان (Loss Function)</strong> اندازه‌گیری کنیم. اختلاف میان مقدار واقعی و پیش‌بینی‌شده برای یک نمونه را <strong>باقی‌مانده (Residual)</strong> می‌نامند:
        </p>
        <MathBlock math="e = y - \hat{y}" />
        <p>
          باقی‌مانده مثبت یعنی مقدار واقعی از پیش‌بینی بزرگ‌تر بوده است؛ باقی‌مانده منفی یعنی مدل مقدار را بیش از حد پیش‌بینی کرده است. یک انتخاب رایج برای سنجش خطای هر نمونه، <strong>خطای مربعی (Squared Error)</strong> است:
        </p>
        <MathBlock math="\text{Loss}\left(y^{(i)}, f(x^{(i)}; w)\right) = \left(y^{(i)} - f(x^{(i)}; w)\right)^2" />
        <p>چرا اختلاف را به توان دو می‌رسانیم؟ مربع کردن اختلاف سه ویژگی کلیدی دارد:</p>
        <ol className="list-decimal pr-6 space-y-1.5">
          <li>
            <strong>خطاهای مثبت و منفی خنثی نمی‌شوند:</strong> اگر خطاهای علامت‌دار را مستقیماً جمع کنیم، ممکن است خطاهای مثبت و منفی همدیگر را خنثی کنند در حالی که پیش‌بینی‌ها همچنان نادرست باشند.
          </li>
          <li>
            <strong>خطاهای بزرگ جریمه بیشتری می‌گیرند:</strong> خطایی با اندازه ۱۰، در معیار مربعی <InlineMath math="100" /> واحد سهم دارد؛ اما خطایی با اندازه ۲، فقط <InlineMath math="4" /> واحد سهم دارد. <em>محدودیت این ویژگی:</em> اگر داده پرت (Outlier) وجود داشته باشد، سهم آن در تابع هزینه بسیار زیاد می‌شود.
          </li>
          <li>
            <strong>تابع حاصل پیوسته و مشتق‌پذیر است:</strong> و برای بهینه‌سازی ریاضی (یافتن کمینه با مشتق‌گیری) بسیار مناسب است.
          </li>
        </ol>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۷. تابع هزینه SSE، معیار MSE، قرارداد و هدف یادگیری
        </h2>
        <p>
          تابع زیان خطای یک نمونه را می‌سنجد؛ برای ارزیابی کل مجموعه آموزشی، با استفاده از{' '}
          <MathHint
            title="نماد جمع‌زنی سیگما"
            explanation="عبارت ∑ᵢ₌₁ⁿ یعنی مقدار داخل را برای همه نمونه‌های i=1 تا n حساب کرده و با هم جمع کن."
            mathTopicId="math-sigma-product"
            mathTopicLabel="نمادهای سیگما (∑) و پی (∏)"
          >
            نماد جمع (<InlineMath math="\sum" />)
          </MathHint>{' '}
          <strong>مجموع مربعات خطا (Sum of Squared Errors یا SSE)</strong> را تعریف می‌کنیم:
        </p>
        <MathBlock math="J(w) = \sum_{i=1}^{n} \left(y^{(i)} - f(x^{(i)}; w)\right)^2" />
        <p>در برخی متون به جای SSE از <strong>میانگین مربعات خطا (MSE)</strong> یا قرارداد <InlineMath math="\frac{1}{2n}" /> استفاده می‌شود:</p>
        <MathBlock math="\text{MSE} = \frac{1}{n}\sum_{i=1}^{n}\left(y^{(i)} - \hat{y}^{(i)}\right)^2, \qquad J(w) = \frac{1}{2n}\sum_{i=1}^{n}\left(y^{(i)} - f(x^{(i)}; w)\right)^2" />
        <p>
          ضریب‌های <InlineMath math="\frac{1}{n}" /> و <InlineMath math="\frac{1}{2}" /> مقدار عددی تابع هزینه را تغییر می‌دهند، اما تا زمانی که هدف یافتن پارامترهای بهینه <InlineMath math="\hat{w}" /> روی یک مجموعه داده ثابت باشد، <strong>محل نقطه کمینه را تغییر نمی‌دهند</strong> (ضریب <InlineMath math="\frac{1}{2}" /> فقط برای ساده شدن عدد ۲ هنگام مشتق‌گیری می‌آید).
        </p>
        <p>به این ترتیب، هدف یادگیری رگرسیون خطی یک مسئله بهینه‌سازی است:</p>
        <MathBlock math="\hat{w} = \arg\min_{w} J(w), \qquad \hat{f}(x) = f(x; \hat{w})" />

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۸. نگاه هندسی به خطای مربعی و سطح کاسه‌ای تابع هزینه
        </h2>
        <p>
          در نمودار پراکندگی، هر نمونه با یک نقطه نشان داده می‌شود. اختلاف <InlineMath math="e^{(i)} = y^{(i)} - f(x^{(i)}; w)" /> در <strong>راستای عمودی محور خروجی (<InlineMath math="y" />)</strong> اندازه‌گیری می‌شود. بنابراین بهترین خط در روش کمترین مربعات، خطی است که مجموع مربع فاصله‌های عمودی نقاط از آن را کمینه کند. <strong>نکته مهم:</strong> این تعریف را باید از «کمینه کردن کوتاه‌ترین فاصله هندسی عمود از نقطه تا خط» متمایز کرد؛ در رگرسیون خطی استاندارد، خطاها فقط در جهت متغیر هدف اندازه‌گیری می‌شوند.
        </p>
        <p>
          اگر به جای فضای داده‌ها، تابع هزینه <InlineMath math="J(w_0, w_1)" /> را به عنوان تابعی از دو پارامتر <InlineMath math="w_0" /> و <InlineMath math="w_1" /> رسم کنیم (در حالی که داده‌های <InlineMath math="x^{(i)}, y^{(i)}" /> ثابت هستند)، به دلیل{' '}
          <MathHint
            title="چرا سطح J(w₀, w₁) کاسه‌ای و محدب است؟"
            explanation="چون J(w) یک فرم درجه‌دوم نسبت به w است و ماتریس هسیان آن برابر 2XᵀX مثبت شبه‌معین/معین است، نمودار آن مثل یک کاسه رو به بالا (سهمی‌گون بیضوی محدب) تنها یک کمینه مطلق سراسری دارد."
            mathTopicId="math-convexity-hessian-combinatorics"
            mathTopicLabel="تحدب، ماتریس هسیان و ترکیبیات"
          >
            شکل کاسه‌ای محدب (Convex Paraboloid)
          </MathHint>
          ، پایین‌ترین نقطه سطح، پارامترهای بهینه را نشان می‌دهد و <strong>خطوط هم‌هزینه (Contour Plots)</strong> منحنی‌های بیضوی هم‌مرکزی را نمایش می‌دهند که یادگیری را به شکل «یافتن نقطه‌ای با کمترین هزینه در فضای پارامترها» به تصویر می‌کشند.
        </p>

        <RegressionFormulationLab />

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۹. الگوریتم یادگیری، ارزیابی تعمیم و محدودیت‌های رگرسیون خطی
        </h2>
        <p>
          برای ساخت الگوریتم یادگیری رگرسیون خطی دو تصمیم بنیادین وجود دارد: (۱) انتخاب معیار خطا (خطای مربعی) و (۲) یافتن <InlineMath math="\hat{w} = \arg\min_w J(w)" /> با روش‌هایی مثل <strong>معادله نرمال (Normal Equation)</strong> یا <strong>گرادیان نزولی (Gradient Descent)</strong>. تفاوت این دو روش در شیوه رسیدن به پارامترهاست، نه در تعریف پایه مدل و تابع هزینه.
        </p>
        <p>
          پس از یادگیری روی <strong>داده آموزشی</strong>، عملکرد مدل را روی <strong>داده آزمون (Test Set)</strong> (که در زمان تنظیم مدل هرگز دیده نشده و باید کاملاً مستقل بماند) ارزیابی می‌کنیم تا میزان <strong>تعمیم (Generalization)</strong> آن سنجیده شود. در مسائل جدی‌تر از <strong>مجموعه اعتبارسنجی (Validation Set)</strong> نیز برای انتخاب تنظیمات مدل استفاده می‌شود.
        </p>
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2">
          <div className="font-bold text-slate-900">پنج فرض و محدودیت پایه‌ای رگرسیون خطی:</div>
          <ol className="list-decimal pr-6 space-y-1 text-sm">
            <li><strong>رابطه مدل‌شده خطی است:</strong> اگر رابطه واقعی پیچیده و غیرخطی باشد، خط ساده نمی‌تواند آن را به خوبی بازنمایی کند.</li>
            <li><strong>کیفیت ویژگی‌ها اهمیت دارد:</strong> مدل نمی‌تواند از اطلاعاتی که در ویژگی‌های ورودی نیست استفاده کند.</li>
            <li><strong>واحد و مقیاس ویژگی‌ها بر تفسیر ضرایب اثر می‌گذارد:</strong> هنگام مقایسه ضرایب باید به واحد اندازه‌گیری دقت کرد.</li>
            <li><strong>خطای مربعی به داده‌های پرت حساس است:</strong> یک خطای بسیار بزرگ پس از توان دو سهم عظیمی در هزینه پیدا می‌کند.</li>
            <li><strong>کمینه کردن هزینه آموزشی تضمین‌کننده تعمیم نیست:</strong> عملکرد روی داده‌های دیده‌نشده باید جداگانه ارزیابی شود.</li>
          </ol>
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۱۰. جدول جامع واژگان کلیدی صورت‌بندی رگرسیون
        </h2>
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-sm text-right">
            <thead className="bg-slate-50 text-slate-800 border-b border-slate-200">
              <tr>
                <th className="py-2.5 px-4 font-bold">اصطلاح</th>
                <th className="py-2.5 px-4 font-bold">معنا</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr><td className="py-2 px-4 font-semibold">ویژگی (Feature)</td><td className="py-2 px-4">اطلاعات ورودی‌ای که برای پیش‌بینی به مدل داده می‌شود (<InlineMath math="x" />)</td></tr>
              <tr><td className="py-2 px-4 font-semibold">هدف (Target)</td><td className="py-2 px-4">مقدار واقعی‌ای که می‌خواهیم پیش‌بینی کنیم (<InlineMath math="y" />)</td></tr>
              <tr><td className="py-2 px-4 font-semibold">نمونه (Example)</td><td className="py-2 px-4">یک ردیف از داده‌ها شامل ویژگی‌ها و مقدار هدف</td></tr>
              <tr><td className="py-2 px-4 font-semibold">مجموعه آموزشی (Training set)</td><td className="py-2 px-4">داده‌هایی که برای یادگیری پارامترهای مدل استفاده می‌شوند</td></tr>
              <tr><td className="py-2 px-4 font-semibold">فضای فرضیه (Hypothesis space)</td><td className="py-2 px-4">مجموعه تابع‌هایی که مدل مجاز است از میان آن‌ها انتخاب کند</td></tr>
              <tr><td className="py-2 px-4 font-semibold">پارامتر (Parameter)</td><td className="py-2 px-4">مقدار قابل آموزشی مانند <InlineMath math="w_0" /> یا <InlineMath math="w_1" /></td></tr>
              <tr><td className="py-2 px-4 font-semibold">پیش‌بینی <InlineMath math="\hat{y}" /></td><td className="py-2 px-4">خروجی تخمینی مدل برای یک ورودی (<InlineMath math="\hat{y} = f(x;w)" />)</td></tr>
              <tr><td className="py-2 px-4 font-semibold">باقی‌مانده (Residual)</td><td className="py-2 px-4">اختلاف مقدار واقعی و مقدار پیش‌بینی‌شده (<InlineMath math="e^{(i)} = y^{(i)} - \hat{y}^{(i)}" />)</td></tr>
              <tr><td className="py-2 px-4 font-semibold">تابع زیان (Loss)</td><td className="py-2 px-4">معیار خطای یک نمونه منفرد</td></tr>
              <tr><td className="py-2 px-4 font-semibold">تابع هزینه (Cost)</td><td className="py-2 px-4">معیار کلی خطای مدل روی مجموعه‌ای از نمونه‌ها (<InlineMath math="J(w)" />)</td></tr>
              <tr><td className="py-2 px-4 font-semibold">تعمیم (Generalization)</td><td className="py-2 px-4">توانایی مدل در عملکرد مناسب روی داده‌های دیده‌نشده</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    ),
    summaryPoints: [
      <>مسئله رگرسیون یعنی یافتن تابعی مانند <InlineMath math="f(x;w)" /> از فضای فرضیه تا روی داده‌های آموزشی <InlineMath math="D = \{(x^{(i)}, y^{(i)})\}_{i=1}^n" /> مقدار <InlineMath math="\hat{y}" /> را نزدیک به <InlineMath math="y" /> پیش‌بینی کند.</>,
      <>اصطلاح «خطی» در رگرسیون خطی به خطی بودن مدل نسبت به پارامترها (<InlineMath math="w" />) اشاره دارد؛ <InlineMath math="w_0" /> عرض از مبدأ و <InlineMath math="w_j" /> شیب وابسته به واحد ویژگی <InlineMath math="x_j" /> است.</>,
      <>باقی‌مانده <InlineMath math="e^{(i)} = y^{(i)} - \hat{y}^{(i)}" /> در راستای عمودی محور هدف اندازه‌گیری می‌شود و مربع کردن آن از خنثی‌شدن علامت‌ها جلوگیری کرده و تابع هموار SSE را می‌سازد (اما به داده پرت حساس است).</>,
      <>کمینه کردن هزینه آموزشی برای تضمین تعمیم کافی نیست و عملکرد مدل باید روی داده آزمون کاملاً مستقل سنجیده شود.</>,
    ],
  },

  // ==================== LESSON 24 ====================
  {
    id: 'gradient-descent-contours-nonconvex',
    number: 24,
    title: 'همگرایی گرادانت نزولی، کانتورها و سطوح غیرمحدب',
    groupId: 'regression-deep-dive',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <p>
          در این درس یاد می‌گیریم چگونه رفتار الگوریتم‌های بهینه‌سازی را روی نمودارهای دوگانه (فضای داده‌ها در کنار <strong>خطوط تراز یا Contour Plots</strong>) تفسیر کنیم، فرمول‌های تحلیلی و تکراری یافتن <InlineMath math="\mathbf{w}" /> را با نمادگذاری برداری مرور کنیم و تفاوت حیاتی سطوح <strong>محدب (Convex)</strong> و <strong>غیرمحدب (Non-convex)</strong> را ببینیم.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۱. تفسیر دو نمودار هم‌زمان در همگرایی گرادانت نزولی
        </h2>
        <p>
          در اسلایدهای کلاسیک رگرسیون خطی (اسلایدهای ۱۷ تا ۲۰ و ۳۶ تا ۴۳)، هم‌زمان دو نمودار در کنار هم نمایش داده می‌شوند تا پیوند میان «خط برازش در فضای داده» و «حرکت نقطه وزن‌ها در فضای پارامترها» کاملاً لمس شود:
        </p>
        <ul className="list-disc pr-6 space-y-2">
          <li>
            <strong>نمودار سمت چپ (فضای داده‌ها و خط فرضی):</strong> نقاط پراکنده داده‌های آموزشی (مثلاً قیمت خانه بر اساس متراژ) را در کنار خط آبی‌رنگ ممتد <InlineMath math="f(x; w_0, w_1) = w_0 + w_1 x" /> در هر مرحله از بهینه‌سازی نشان می‌دهد. با پیشروی گام‌های گرادانت نزولی، می‌بینیم که خط آبی به‌تدریج جابجا شده و شیب و عرض از مبدأ خود را طوری تنظیم می‌کند که بهترین برازش را روی داده‌ها پیدا کند.
          </li>
          <li>
            <strong>نمودار سمت راست (خطوط تراز تابع هزینه یا Contour Plots):</strong> این نمودار مقطع تابع هزینه <InlineMath math="J(w_0, w_1)" /> را به صورت خطوط تراز بیضوی (مشابه نقشه توپوگرافی کوهستان) نشان می‌دهد. محور افقی <InlineMath math="w_0" /> (عرض از مبدأ) و محور عمودی <InlineMath math="w_1" /> (شیب) هستند. هر نقطه روی یک بیضی، هزینه یکسانی دارد و هرچه به <strong>ستاره مرکزی</strong> (نقطه کمینه سراسری) نزدیک‌تر شویم، هزینه کاهش می‌یابد. ردپاهای قرمز کوچک مسیر حرکت بردار پارامترها را از مقدار اولیه تا رسیدن به مرکز نشان می‌دهند.
          </li>
        </ul>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۲. شرط لازم بهینگی، معادله نرمال و ماتریس شبه‌معکوس
        </h2>
        <p>
          برای یافتن پارامترهای بهینه، از{' '}
          <MathHint
            title="گرادیان و شرط لازم بهینگی"
            explanation="در یک نقطه کمینه یا اکسترمم هموار، شیب تابع در راستای همه متغیرها هم‌زمان صفر می‌شود؛ یعنی بردار گرادیان برابر بردار صفر می‌گردد."
            mathTopicId="math-calculus-derivatives"
            mathTopicLabel="مشتق، قاعده زنجیره‌ای و گرادیان"
          >
            مشتق‌گیری جزئی نسبت به بردار وزن‌ها و برابر صفر قرار دادن گرادیان
          </MathHint>{' '}
          استفاده می‌کنیم:
        </p>
        <MathBlock math="\nabla_{\mathbf{w}} J(\mathbf{w}) = \mathbf{0}" />
        <p>
          اگر تمام داده‌ها را در{' '}
          <MathHint
            title="جبر ماتریسی معادله نرمال"
            explanation="با قرار دادن بردارهای ویژگی در سطرهای ماتریس طراحی X و هدف‌ها در بردار y، تابع هزینه به فرم (Xw-y)ᵀ(Xw-y) درمی‌آید که مشتق ماتریسی آن معادله نرمال را می‌سازد."
            mathTopicId="math-matrix-algebra"
            mathTopicLabel="ترانهاده، معکوس و مشتق ماتریسی"
          >
            ماتریس طراحی <InlineMath math="X" /> و بردار خروجی <InlineMath math="\mathbf{y}" />
          </MathHint>{' '}
          قرار دهیم، پاسخ تحلیلی مستقیم (<strong>معادله نرمال / Normal Equation</strong>) به شرط معکوس‌پذیری <InlineMath math="X^T X" /> عبارت است از:
        </p>
        <MathBlock math="\mathbf{w} = (X^T X)^{-1} X^T \mathbf{y}, \qquad X^\dagger = (X^T X)^{-1} X^T" />
        <p>
          در این رابطه، <InlineMath math="X^\dagger" /> ماتریس <strong>شبه‌معکوس (Pseudoinverse)</strong> است که برای محاسبه مستقیم وزن‌ها در یک مرحله به کار می‌رود (برای مرور جزئیات عددی می‌توانید{' '}
          <MathHint
            title="مرور معادله نرمال"
            explanation="ماتریس‌های عددی XᵀX و مقایسه پیچیدگی محاسباتی آن با گرادیان نزولی در بخش سوم به تفصیل بررسی شده‌اند."
            lessonId="normal-equation"
            lessonLabel="درس ۱۱: معادله نرمال و حل تحلیلی"
          >
            درس معادله نرمال
          </MathHint>{' '}
          را ببینید).
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۳. گرادانت نزولی دسته‌ای در برابر گرادانت نزولی تصادفی
        </h2>
        <p>
          هنگامی که ابعاد ویژگی‌ها یا تعداد داده‌ها زیاد باشد، به جای محاسبه معکوس ماتریس از الگوریتم تکرارشونده مرتبه اول <strong>گرادانت نزولی (Gradient Descent)</strong> استفاده می‌کنیم که در خلاف جهت بردار گرادیان حرکت می‌کند:
        </p>
        <MathBlock math="\mathbf{w}^{t+1} = \mathbf{w}^t - \eta \nabla_{\mathbf{w}} J(\mathbf{w}^t)" />
        <p>
          در این فرمول، <InlineMath math="\eta" /> <strong>نرخ یادگیری (Learning Rate)</strong> یا اندازه گام در به‌روزرسانی وزن‌هاست:
        </p>
        <ul className="list-disc pr-6 space-y-1.5">
          <li>اگر <InlineMath math="\eta" /> <strong>خیلی کوچک</strong> باشد، سرعت همگرایی بسیار کند خواهد بود.</li>
          <li>اگر <InlineMath math="\eta" /> <strong>خیلی بزرگ</strong> باشد، ممکن است الگوریتم از نقطه کمینه پرش کرده و دچار نوسان شدید یا واگرایی شود.</li>
        </ul>

        <p>
          در <strong>حالت دسته‌ای (Batch Mode)</strong>، در هر گام کل مجموعه داده‌ها پردازش می‌شود. در مقابل، در روش <strong>گرادانت نزولی تصادفی / قانون حداقل میانگین مربعات (SGD / LMS یا Widrow-Hoff)</strong>، پارامترها به‌صورت برخط و متوالی (Online/Sequential) به ازای هر نمونه منفرد <InlineMath math="i" />-ام دریافتی به‌روزرسانی می‌شوند:
        </p>
        <MathBlock math="\mathbf{w}^{t+1} = \mathbf{w}^t + \eta \left(y^{(i)} - \mathbf{w}^T \mathbf{x}^{(i)}\right)\mathbf{x}^{(i)}" />
        <p>
          چرا علامت اینجا مثبت است؟ چون مشتق <InlineMath math="\frac{1}{2}(y^{(i)} - \mathbf{w}^T \mathbf{x}^{(i)})^2" /> یک علامت منفی از داخل پرانتز تولید می‌کند که در منفیِ فرمول گرادانت نزولی ضرب شده و علامت «<InlineMath math="+" />» می‌سازد. به دلیل تکیه هر گام روی یک نمونه تنها، مسیر SGD پرنوسان و زیگزاگی است اما برای جریان‌های داده‌ای لحظه‌ای و دیتاست‌های بسیار بزرگ بسیار کارآمد عمل می‌کند.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۴. سطوح غیرمحدب و دام کمینه محلی
        </h2>
        <p>
          در بسیاری از مدل‌های پیچیده‌تر یادگیری ماشین، سطح تابع هزینه به جای یک کاسه ساده، پر از پستی‌بلندی‌ها، تپه‌ها و چندین چاه است که هر چاه کم‌عمق را یک <strong>کمینه محلی (Local Minimum)</strong> می‌نامیم.
        </p>
        <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-4 text-slate-900 leading-8">
          <strong>نکته کلیدی:</strong> اگر تابع هزینه <strong>غیرمحدب (Non-convex)</strong> باشد، <strong>نقطه شروع الگوریتم تعیین‌کننده است!</strong> یعنی ممکن است الگوریتم به جای رسیدن به عمیق‌ترین دره (<strong>کمینه سراسری / Global Minimum</strong>)، در یکی از دره‌های کم‌عمق اطراف (کمینه محلی کاذب) گیر افتاده و متوقف شود. در مقابل، برای تابع هزینه خطای مربعی (<InlineMath math="\text{SSE}" />) در رگرسیون خطی که فرم{' '}
          <MathHint
            title="تحدب قطعی تابع SSE"
            explanation="ماتریس هسیان SSE برابر 2XᵀX مثبت معین است (در صورت استقلال ستون‌ها)؛ بنابراین تابع کاملاً محدب بوده و هیچ کمینه محلی کاذبی وجود ندارد."
            mathTopicId="math-convexity-hessian-combinatorics"
            mathTopicLabel="تحدب، ماتریس هسیان و ترکیبیات"
          >
            محدب (Convex)
          </MathHint>{' '}
          دارد، تمام کمینه‌های محلی برابر با همان یک کمینه سراسری هستند.
        </div>

        <ContourAndNonConvexExplorer />
      </div>
    ),
    summaryPoints: [
      <>نمودار خطوط تراز (Contour Plot) سطح تابع هزینه <InlineMath math="J(w_0, w_1)" /> را به صورت بیضی‌های هم‌مرکز نشان می‌دهد و گرادیان در هر نقطه عمود بر این خطوط است.</>,
      <>معادله نرمال <InlineMath math="\mathbf{w} = (X^TX)^{-1}X^T\mathbf{y}" /> با شبه‌معکوس <InlineMath math="X^\dagger" /> پاسخ تحلیلی مستقیم می‌دهد؛ در حالی که گرادانت نزولی <InlineMath math="\mathbf{w}^{t+1} = \mathbf{w}^t - \eta \nabla J(\mathbf{w}^t)" /> با نرخ یادگیری <InlineMath math="\eta" /> به صورت تکراری همگرا می‌شود.</>,
      <>در SGD / LMS وزن‌ها با تک‌تک نمونه‌ها طبق رابطه <InlineMath math="\mathbf{w}^{t+1} = \mathbf{w}^t + \eta(y^{(i)} - \mathbf{w}^T\mathbf{x}^{(i)})\mathbf{x}^{(i)}" /> به‌روزرسانی می‌شوند و مسیر زیگزاگی ولی سریع می‌سازند.</>,
      <>در توابع غیرمحدب نقطه شروع <InlineMath math="\mathbf{w}^{(0)}" /> سرنوشت‌ساز است، اما در SSE رگرسیون خطی هر کمینه محلی برابر با کمینه سراسری است.</>,
    ],
  },

  // ==================== LESSON 25 ====================
  {
    id: 'learning-curves-and-error-decomposition',
    number: 25,
    title: 'منحنی یادگیری، تجزیه خطا و خطای ساختاری در برابر تقریب',
    groupId: 'regression-deep-dive',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <p>
          یکی از پرسش‌های بنیادین در علم داده این است: <em>«اگر هزاران یا میلیون‌ها داده آموزشی بیشتر جمع‌آوری کنیم، آیا خطای رگرسیون خطی سرانجام به صفر می‌رسد؟»</em> پاسخ منفی است! در این درس با بررسی <strong>منحنی یادگیری (Learning Curve)</strong> و فرمول دقیق <strong>تجزیه خطا (Error Decomposition)</strong> دلیل این موضوع را کشف می‌کنیم.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۱. نمودار رفتار خطای مدل بر اساس حجم داده‌های آموزشی
        </h2>
        <p>
          در نمودارهای رفتار خطا بر حسب حجم داده (<strong>Learning Curve: MSE vs. Number of Training Data</strong>)، محور افقی نشان‌دهنده تعداد داده‌های آموزشی (<InlineMath math="n" />) و محور عمودی نشان‌دهنده میانگین مربعات خطا (<InlineMath math="\text{MSE}" />) روی داده‌های آزمون است. روند نمودار سه مرحله مشخص دارد:
        </p>
        <ul className="list-disc pr-6 space-y-2">
          <li>
            <strong>در تعداد داده‌های بسیار کم (<InlineMath math="n = 10, 20" />):</strong> خطای مدل بسیار نوسانی و شدید است، چون تخمین پارامترها از چند نمونه محدود به شدت تحت تأثیر شانس و نویز نمونه‌برداری قرار می‌گیرد.
          </li>
          <li>
            <strong>با افزایش تعداد نمونه‌های آموزشی (<InlineMath math="n = 50, 100, \dots" />):</strong> خطای آزمون به سرعت کاهش می‌یابد زیرا مدل دید پایدارتری نسبت به روند واقعی پیدا می‌کند (در مقابل، خطای آموزش معمولاً با بیشتر شدن داده کمی بالا می‌آید چون برازش کامل روی نقاط بیشتر سخت‌تر است).
          </li>
          <li>
            <strong>رسیدن به سطح ثابت (Plateau):</strong> پس از یک حد مشخص، خطا دیگر کاهش نمی‌یابد و هر دو خطای آموزش و آزمون به یک سطح پایدار و هموار می‌رسند.
          </li>
        </ul>
        <p>
          <strong>دلیل توقف کاهش خطا چیست؟</strong> چرا خطای مدل پس از یک حد مشخص با اضافه کردن داده بیشتر کاهش نمی‌یابد؟ پاسخ در مفهوم <strong>خطای ساختاری (Structural Error)</strong> نهفته است؛ زیرا مدل ما محدود به کلاس توابع خطی است و اگر رابطه واقعی داده‌ها کاملاً خطی نباشد (مثلاً منحنی باشد)، حتی با بی‌نهایت داده نیز نمی‌توان خطای ناشی از محدودیت ساختار مدل را از بین برد.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۲. زیان تجربی در برابر زیان انتظاری
        </h2>
        <p>برای تحلیل نظری تعمیم، دو نوع میانگین خطا را از هم تفکیک می‌کنیم:</p>
        <ul className="list-disc pr-6 space-y-2">
          <li>
            <strong>زیان تجربی (Empirical Loss):</strong> میانگین خطای مدل روی داده‌های محدود موجود در مجموعه آموزشی (<InlineMath math="n" /> نمونه):
            <MathBlock math="\hat{L}(w) = \frac{1}{n} \sum_{i=1}^{n} \text{Loss}\left(y^{(i)}, f(x^{(i)}; w)\right)" />
          </li>
          <li>
            <strong>زیان انتظاری (Expected Loss):</strong>{' '}
            <MathHint
              title="عملگر امید ریاضی Eₓ,ᵧ روی توزیع واقعی"
              explanation="امید ریاضی یعنی میانگین نظری خطا روی کل جهان داده‌های واقعی (بی‌نهایت نمونه ممکن که از توزیع واقعی تولید می‌شوند)، نه فقط داده‌های آموزشی فعلی."
              mathTopicId="math-convexity-hessian-combinatorics"
              mathTopicLabel="تحدب، ترکیبیات و امید ریاضی خطا"
            >
              امید ریاضی
            </MathHint>{' '}
            خطای مدل روی توزیع واقعی و تمام داده‌های جدید و دیده‌نشده:
            <MathBlock math="L(w) = E_{x,y}\left[\text{Loss}\left(y, f(x; w)\right)\right]" />
          </li>
        </ul>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۳. فرمول تجزیه خطا: خطای ساختاری + خطای تقریب
        </h2>
        <p>
          فرض کنید <InlineMath math="\mathbf{w}^*" /> بهترین بردار وزن ممکن درون فضای فرضیه خطی باشد (فرضیه‌ای که اگر بی‌نهایت داده داشتیم یاد می‌گرفتیم و گاهی با <InlineMath math="h^*" /> نیز نمایش داده می‌شود) و <InlineMath math="\hat{\mathbf{w}}" /> (یا <InlineMath math="h_n" />) بردار وزنی باشد که فقط از <InlineMath math="n" /> نمونه محدود آموزشی برآورد شده است. در این صورت خطای کل تعمیم مدل را می‌توان دقیقاً به مجموع دو مؤلفه مستقل تجزیه کرد:
        </p>
        <MathBlock math="E_{x,y}\left[(y - \hat{\mathbf{w}}^T \mathbf{x})^2\right] \;=\; \underbrace{E_{x,y}\left[(y - {\mathbf{w}^*}^T \mathbf{x})^2\right]}_{\text{خطای ساختاری (Structural Error)}} \;+\; \underbrace{E_x\left[({\mathbf{w}^*}^T \mathbf{x} - \hat{\mathbf{w}}^T \mathbf{x})^2\right]}_{\text{خطای تقریب (Approximation Error)}}" />
        <p>و به زبان کلاس‌های فرضیه (<InlineMath math="\mathcal{H}" />) و تابع هدف واقعی <InlineMath math="f" />:</p>
        <MathBlock math="\text{Error}_{\text{structural}} = \text{Loss}(h^*, f), \qquad \text{Error}_{\text{estimation}} = \text{Loss}(h_n, h^*)" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 space-y-2">
            <div className="font-bold text-amber-900">۱. خطای ساختاری (Structural Error / Bias)</div>
            <p className="text-sm text-stone-700 leading-7">
              ناشی از <strong>محدود بودن فضای فرضیه</strong> است (فاصله بهترین مدل خطی ممکن <InlineMath math="h^*" /> با واقعیت <InlineMath math="f" />). این خطا به دلیل سادگی معماری مدل رخ می‌دهد و <strong>حتی با داشتن بی‌نهایت داده هم از بین نمی‌رود</strong>. بزرگ‌تر کردن فضای فرضیه (مثلاً افزودن جملات چندجمله‌ای درجه ۵) خطای ساختاری را کاهش می‌دهد.
            </p>
          </div>
          <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-4 space-y-2">
            <div className="font-bold text-indigo-900">۲. خطای تقریب / تخمین (Approximation Error / Variance)</div>
            <p className="text-sm text-stone-700 leading-7">
              ناشی از <strong>کم بودن تعداد داده‌های آموزشی (<InlineMath math="n" />)</strong> و تخمین ناپارامترها بر اساس نمونه‌های محدود و تصادفی است (اختلاف <InlineMath math="h_n" /> و <InlineMath math="h^*" />). با افزایش <InlineMath math="n" /> به سمت صفر میل می‌کند؛ اما با پیچیده‌تر کردن مدل و افزایش تعداد پارامترها، به داده‌های بیشتری نیاز است و در <InlineMath math="n" /> کم بالا می‌رود (خطر بیش‌برازش).
            </p>
          </div>
        </div>

        <ErrorDecompositionLearningCurveSim />
      </div>
    ),
    summaryPoints: [
      <>در منحنی یادگیری، با افزایش حجم داده <InlineMath math="n" /> خطای آزمون کاهش می‌یابد تا سرانجام روی یک سطح ثابت (Plateau) متوقف شود.</>,
      <>زیان تجربی میانگین خطا روی <InlineMath math="n" /> نمونه آموزش است (<InlineMath math="\frac{1}{n}\sum \text{Loss}" />) و زیان انتظاری امید ریاضی خطا روی توزیع واقعی جهان (<InlineMath math="E_{x,y}[\text{Loss}]" />) است.</>,
      <>خطای کل به مجموع <strong>خطای ساختاری</strong> (<InlineMath math="E_{x,y}[(y - {\mathbf{w}^*}^T\mathbf{x})^2]" />) و <strong>خطای تقریب</strong> (<InlineMath math="E_x[({\mathbf{w}^*}^T\mathbf{x} - \hat{\mathbf{w}}^T\mathbf{x})^2]" />) تجزیه می‌شود.</>,
      <>افزایش پیچیدگی مدل (مثلاً چندجمله‌ای درجه بالا) خطای ساختاری را کم و خطای تقریب را زیاد می‌کند؛ اما افزایش حجم داده (<InlineMath math="n \to \infty" />) فقط خطای تقریب را از بین می‌برد.</>,
    ],
  },
  // ==================== CHEAT SHEET 7 ====================
  {
    id: 'regression-deep-dive-cheat-sheet',
    number: 107,
    groupId: 'regression-deep-dive',
    title: 'چیت‌شیت بخش ۷: رگرسیون چندمتغیره، بهینه‌سازی و تجزیه خطا',
    content: () => (
      <div className="space-y-6">
        <div className="rounded-xl border border-rose-300 bg-rose-50/70 p-4 text-sm text-rose-950 leading-7">
          <strong>تصویر بزرگ بخش ۷:</strong> در رگرسیون، بردار پارامترها را با <InlineMath math="\mathbf{w}" />، تعداد ویژگی‌ها را با <InlineMath math="d" />، تعداد نمونه‌ها را با <InlineMath math="n" /> و نرخ یادگیری را با <InlineMath math="\eta" /> نشان می‌دهیم. هدف کمینه‌سازی <InlineMath math="J(\mathbf{w})" /> است و در تحلیل خطا، خطای کل به <strong>خطای ساختاری</strong> (محدودیت کلاس فرضیه) و <strong>خطای تقریب</strong> (محدودیت داده <InlineMath math="n" />) تجزیه می‌شود.
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-1">
          ۱. جدول فرمول‌های مرجع رگرسیون و بهینه‌سازی
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100 text-slate-800">
              <tr>
                <th className="border border-slate-200 px-3 py-2 text-right">مفهوم</th>
                <th className="border border-slate-200 px-3 py-2 text-right">فرمول ریاضی</th>
                <th className="border border-slate-200 px-3 py-2 text-right">نکته کلیدی</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">مدل خطی و باقی‌مانده</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="f(x;\mathbf{w})=w_0+\sum_{j=1}^d w_j x_j = \mathbf{w}^T\mathbf{x},\quad e=y-\hat{y}" /></td>
                <td className="border border-slate-200 px-3 py-2">با افزودن <InlineMath math="x_0=1" /> بایاس در <InlineMath math="\mathbf{w}" /> ادغام می‌شود</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">توابع هزینه SSE و MSE</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="J(\mathbf{w})=\sum_{i=1}^n\big(y^{(i)}-f(x^{(i)};\mathbf{w})\big)^2,\quad \text{MSE}=\frac{1}{n}J(\mathbf{w})" /></td>
                <td className="border border-slate-200 px-3 py-2">مقیاس <InlineMath math="\frac{1}{n}" /> مکان بهینه را تغییر نمی‌دهد</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">معادله نرمال و شبه‌معکوس</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="\mathbf{w}=(X^T X)^{-1}X^T\mathbf{y} = X^\dagger \mathbf{y}" /></td>
                <td className="border border-slate-200 px-3 py-2">راه‌حل تحلیلی یک‌مرحله‌ای؛ در ابعاد بسیار بالا پرهزینه است</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">گرادیان کاهشی (Batch GD)</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="\mathbf{w}^{t+1}=\mathbf{w}^t-\eta\,\nabla J(\mathbf{w}^t)" /></td>
                <td className="border border-slate-200 px-3 py-2">حرکت در خلاف جهت گرادیان روی کل <InlineMath math="n" /> نمونه</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">قانون LMS (Widrow-Hoff / SGD)</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="\mathbf{w}^{t+1}=\mathbf{w}^t+\eta\big(y^{(i)}-\mathbf{w}^T\mathbf{x}^{(i)}\big)\mathbf{x}^{(i)}" /></td>
                <td className="border border-slate-200 px-3 py-2">به‌روزرسانی تک‌نمونه‌ای و مقیاس‌پذیر برای داده‌های بزرگ</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">زیان تجربی در برابر انتظاری</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="\hat{L}(\mathbf{w})=\frac{1}{n}\sum_{i=1}^n \text{Loss}(y^{(i)},\hat{y}^{(i)}),\quad L(\mathbf{w})=E_{x,y}[\text{Loss}]" /></td>
                <td className="border border-slate-200 px-3 py-2">منحنی یادگیری با رشد <InlineMath math="n" /> کاهش یافته و روی Plateau می‌ایستد</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">تجزیه خطا (Structural + Approximation)</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="E_{x,y}[(y-\hat{\mathbf{w}}^T\mathbf{x})^2]=E_{x,y}[(y-{\mathbf{w}^*}^T\mathbf{x})^2] + E_x[({\mathbf{w}^*}^T\mathbf{x}-\hat{\mathbf{w}}^T\mathbf{x})^2]" /></td>
                <td className="border border-slate-200 px-3 py-2">جمله اول خطای ساختاری (<InlineMath math="\text{Loss}(h^*,f)" />) و دومی تقریب (<InlineMath math="\text{Loss}(h_n,h^*)" />)</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۲. اهرم‌های کنترل دو بخش خطا
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100 text-slate-800">
              <tr>
                <th className="border border-slate-200 px-3 py-2 text-right">اقدام</th>
                <th className="border border-slate-200 px-3 py-2 text-right">اثر بر خطای ساختاری (<InlineMath math="h^* \text{ vs } f" />)</th>
                <th className="border border-slate-200 px-3 py-2 text-right">اثر بر خطای تقریب (<InlineMath math="h_n \text{ vs } h^*" />)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-slate-200 px-3 py-1.5 font-semibold">افزایش حجم داده (<InlineMath math="n\to\infty" />)</td>
                <td className="border border-slate-200 px-3 py-1.5">ثابت می‌ماند (کف Plateau)</td>
                <td className="border border-slate-200 px-3 py-1.5">به سمت صفر میل می‌کند (<InlineMath math="h_n \to h^*" />)</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-1.5 font-semibold">افزایش پیچیدگی مدل (درجه بالاتر)</td>
                <td className="border border-slate-200 px-3 py-1.5">کاهش می‌یابد (توانایی بیان بالاتر)</td>
                <td className="border border-slate-200 px-3 py-1.5">در <InlineMath math="n" /> ثابت افزایش می‌یابد (ریسک بیش‌برازش)</td>
              </tr>
            </tbody>
          </table>
        </div>

        <CheatSheetCardDeck
          cards={[
            {
              id: 'rd-1',
              category: 'محدب بودن',
              title: 'تفاوت سطح خطای محدب (Convex) و غیرمحدب',
              summary: 'در تابع محدب (مثل SSE خطی) هر کمینه محلی برابر کمینه سراسری است؛ اما در توابع غیرمحدب نقطه شروع w⁰ تعیین می‌کند در کدام کمینه محلی گیر بیفتیم.',
            },
            {
              id: 'rd-2',
              category: 'قانون LMS',
              title: 'علامت مثبت در فرمول به‌روزرسانی LMS از کجا می‌آید؟',
              formula: '\\mathbf{w}^{t+1}=\\mathbf{w}^t+\\eta(y^{(i)}-\\mathbf{w}^T\\mathbf{x}^{(i)})\\mathbf{x}^{(i)}',
              summary: 'چون گرادیان ½(y - wᵀx)² برابر -(y - wᵀx)x است، منفیِ فرمول گرادیان کاهشی در منفی گرادیان ضرب شده و علامت مثبت می‌سازد.',
            },
            {
              id: 'rd-3',
              category: 'خطای ساختاری',
              title: 'چرا منحنی یادگیری روی یک سقف مثبت متوقف می‌شود؟',
              summary: 'حتی با بی‌نهایت داده فقط خطای تقریب صفر می‌شود و مدل به بهترین فرضیه درون کلاس خودش (h*) می‌رسد؛ اختلاف h* با تابع واقعی جهان f همان خطای ساختاری است.',
            },
            {
              id: 'rd-4',
              category: 'معادله نرمال',
              title: 'چه زمانی به جای معادله نرمال به سراغ GD/SGD می‌رویم؟',
              summary: 'وقتی تعداد ویژگی‌ها d یا حجم n بسیار بزرگ باشد، محاسبه معکوس ماتریس d×d هزینه O(d³) دارد و روش‌های تکراری مثل LMS/SGD به‌صرفه‌ترند.',
            },
          ]}
        />
      </div>
    ),
    summaryPoints: [
      <>پارامتر بهینه رگرسیون خطی با معادله نرمال <InlineMath math="(X^TX)^{-1}X^T\mathbf{y}" /> یا الگوریتم تکراری LMS به‌روزرسانی <InlineMath math="\mathbf{w}+\eta(y^{(i)}-\mathbf{w}^T\mathbf{x}^{(i)})\mathbf{x}^{(i)}" /> به دست می‌آید.</>,
      <>خطای تعمیم از مجموع <strong>خطای ساختاری</strong> (محدودیت فضای فرضیه) و <strong>خطای تقریب</strong> (محدودیت تعداد نمونه <InlineMath math="n" />) تشکیل می‌شود.</>,
    ],
  },
];
