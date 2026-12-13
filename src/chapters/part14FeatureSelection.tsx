import React from 'react';
import { Lesson } from './types';
import { InlineMath, MathBlock } from '../components/MathText';
import { MathHint } from '../components/MathHint';
import {
  SelectionVsExtractionAndTypesLab,
  PearsonMiKlAndXorLab,
  SubsetSearchAndFilterCriteriaLab,
  SfsSbeAndLeakagePipelineLab,
  FeatureSelectionCheatSheetLab,
} from '../components/diagrams/FeatureSelectionDiagrams';

export const part14Lessons: Lesson[] = [
  // ==================== LESSON 50 ====================
  {
    id: 'feature-selection-intro-types-univariate',
    number: 50,
    title: 'مبانی انتخاب ویژگی، تفاوت Selection و Extraction، انواع ویژگی و دسته‌بندی Filter/Wrapper/Embedded',
    groupId: 'feature-selection',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <div className="rounded-xl border border-pink-200 bg-pink-50/70 p-4 text-[15px] text-pink-950 leading-7">
          <strong>مسیر یادگیری بخش چهاردهم (بر اساس ۲۷ صفحه جزوه 14-Feature-Selection، درس CE-725 دانشگاه شریف، پاییز ۲۰۱۶):</strong> همیشه برای یادگیری بهتر، داشتنِ ستون‌های بیشتر کمک‌کننده نیست؛ بلکه به ستون‌هایی نیاز داریم که درباره هدف اطلاعات مفید و مکمل داشته باشند. در این بخش گام‌به‌گام می‌بینیم چرا حذف ستون‌های اضافی مهم است و روش‌های انتخاب ویژگی چگونه دسته‌بندی می‌شوند (صفحات ۱ تا ۹ و ۲۰).
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۱. مسئله اصلی چیست؟ نمادهای استاندارد ماتریس داده (صفحات ۳ تا ۶)
        </h2>
        <p>
          فرض کنید می‌خواهیم تشخیص دهیم یک ایمیل <strong>Spam</strong> است یا نه. برای هر ایمیل (یعنی هر ردیف یا <strong>Sample</strong>) چهار ویژگی (<strong>Feature</strong>) ثبت شده است و متغیر هدف (<strong>Label / Target</strong>) نیز ستون Spam است:
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse border border-slate-200 rounded-lg overflow-hidden text-center">
            <thead className="bg-slate-100 text-slate-800">
              <tr>
                <th className="border border-slate-200 px-3 py-2">تعداد لینک</th>
                <th className="border border-slate-200 px-3 py-2">تعداد کلمات تبلیغاتی</th>
                <th className="border border-slate-200 px-3 py-2">طول متن</th>
                <th className="border border-slate-200 px-3 py-2">شماره ردیف</th>
                <th className="border border-slate-200 px-3 py-2">Spam (هدف)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border border-slate-200 px-3 py-1.5">8</td><td className="border border-slate-200 px-3 py-1.5">12</td><td className="border border-slate-200 px-3 py-1.5">100</td><td className="border border-slate-200 px-3 py-1.5 text-rose-700 font-mono">1</td><td className="border border-slate-200 px-3 py-1.5 font-semibold text-rose-700">Yes</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5">0</td><td className="border border-slate-200 px-3 py-1.5">1</td><td className="border border-slate-200 px-3 py-1.5">150</td><td className="border border-slate-200 px-3 py-1.5 text-rose-700 font-mono">2</td><td className="border border-slate-200 px-3 py-1.5 font-semibold text-emerald-700">No</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5">7</td><td className="border border-slate-200 px-3 py-1.5">10</td><td className="border border-slate-200 px-3 py-1.5">90</td><td className="border border-slate-200 px-3 py-1.5 text-rose-700 font-mono">3</td><td className="border border-slate-200 px-3 py-1.5 font-semibold text-rose-700">Yes</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5">1</td><td className="border border-slate-200 px-3 py-1.5">0</td><td className="border border-slate-200 px-3 py-1.5">200</td><td className="border border-slate-200 px-3 py-1.5 text-rose-700 font-mono">4</td><td className="border border-slate-200 px-3 py-1.5 font-semibold text-emerald-700">No</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          در این جدول، ستون <strong>شماره ردیف</strong> معمولاً هیچ اطلاعات معناداری درباره اسپم بودن ایمیل ندارد؛ اما اگر آن را نگه داریم، ممکن است مدل روی داده‌های آموزشی به‌اشتباه یک الگوی تصادفی از روی شماره ردیف یاد بگیرد که روی ایمیل‌های آینده اصلاً برقرار نیست. <strong>انتخاب ویژگی (Feature Selection)</strong> یعنی تصمیم بگیریم کدام <em>ستون‌های ورودی</em> را نگه داریم (<InlineMath math="d' &lt; d" />) و کدام را کنار بگذاریم؛ دقت کنید هدف حذف ردیف‌ها (نمونه‌ها) نیست!
        </p>
        <MathBlock math="X = \begin{bmatrix} x_1^{(1)} & \cdots & x_d^{(1)} \\ \vdots & \ddots & \vdots \\ x_1^{(N)} & \cdots & x_d^{(N)} \end{bmatrix} \in \mathbb{R}^{N \times d} \xrightarrow{\text{انتخاب } d' \text{ ستون}} \mathbb{R}^{N \times d'}" />
        <p className="text-[15px]">
          <strong>نمادهای استاندارد جزوه:</strong> <InlineMath math="N" /> یا <InlineMath math="n" /> تعداد نمونه‌ها (ردیف‌ها)؛ <InlineMath math="d" /> تعداد ویژگی‌های اولیه؛ <InlineMath math="d'" /> تعداد ویژگی‌های انتخاب‌شده (<InlineMath math="d' &lt; d" />)؛ <InlineMath math="x^{(i)}" /> بردار ویژگی‌های نمونه <InlineMath math="i" />؛ <InlineMath math="x_k^{(i)}" /> مقدار ویژگی <InlineMath math="k" /> در نمونه <InlineMath math="i" />؛ <InlineMath math="X_k" /> متغیر تصادفی مربوط به ستون <InlineMath math="k" />؛ <InlineMath math="Y" /> متغیر هدف؛ و <InlineMath math="S" /> زیرمجموعه‌ای از ویژگی‌ها (نه زیرمجموعه ردیف‌ها). مثلاً اگر ۱۰۰۰ ایمیل و ۲۰۰ ویژگی داشته باشیم (<InlineMath math="1000 \times 200" />) و ۳۰ ستون انتخاب کنیم، ماتریس جدید <InlineMath math="1000 \times 30" /> می‌شود؛ یعنی تعداد نمونه‌ها ثابت می‌ماند.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۲. کاهش ابعاد: تفاوت Feature Selection و Feature Extraction (صفحه ۴)
        </h2>
        <p>
          <strong>کاهش ابعاد (Dimensionality Reduction)</strong> به معنای نمایش داده در فضایی با ابعاد کمتر است و دو مسیر اصلی دارد: در <strong>Feature Selection</strong> زیرمجموعه‌ای از همان ستون‌های واقعی قبلی را نگه می‌داریم (مثلاً از <code>[age, income, city, debt]</code> فقط <code>income</code> و <code>debt</code> را انتخاب می‌کنیم؛ <InlineMath math="[x_1, x_2, x_3, x_4] \to [x_1, x_3]" />). اما در <strong>Feature Extraction</strong> از ترکیب یا تبدیل ستون‌های قبلی، ویژگی‌های جدید می‌سازیم (مثل نمونه آموزشی تبدیل خطی <InlineMath math="z_1 = 0.5x_1 + 0.5x_2" /> و <InlineMath math="z_2 = x_3 - x_4" />؛ یا در روش‌هایی مانند PCA و{' '}
          <MathHint
            title="Fisher LDA به‌عنوان Feature Extraction"
            explanation="در بخش ۱۰ با یافتن جهت w و ساخت ویژگی جدید wᵀx ابعاد را کاهش دادیم که نمونه‌ای کلاسیک از Feature Extraction است، زیرا یک ویژگی ترکیبی جدید می‌سازد."
            mathTopicId="math-projection-outer-rayleigh"
            mathTopicLabel="تصویر برداری و Fisher LDA"
          >
            Fisher LDA
          </MathHint>{' '}
          که ضرایب را طبق معیار خودشان بهینه می‌کنند):
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100 text-slate-800">
              <tr>
                <th className="border border-slate-200 px-3 py-2 text-right">معیار مقایسه (صفحه ۴)</th>
                <th className="border border-slate-200 px-3 py-2 text-right">Feature Selection</th>
                <th className="border border-slate-200 px-3 py-2 text-right">Feature Extraction</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">خروجی</td><td className="border border-slate-200 px-3 py-1.5">بخشی از همان ستون‌های اصلی (<InlineMath math="[x_1, x_3]" />)</td><td className="border border-slate-200 px-3 py-1.5">ستون‌های ترکیبی جدید (<InlineMath math="[z_1, z_2]" />)</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">نمونه معروف</td><td className="border border-slate-200 px-3 py-1.5">انتخاب درآمد و بدهی</td><td className="border border-slate-200 px-3 py-1.5">PCA یا Fisher LDA (<InlineMath math="w^T x" />)</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">تفسیرپذیری و تبدیل مقادیر</td><td className="border border-slate-200 px-3 py-1.5">معمولاً آسان‌تر؛ خود عمل انتخاب مقدارها را تبدیل نمی‌کند</td><td className="border border-slate-200 px-3 py-1.5">ممکن است تفسیرش سخت‌تر باشد؛ مقادیر وارد ترکیب جدید می‌شوند</td></tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۳. چرا حذف ویژگی مفید است؟ شکل SVM صفحه ۷ و کنترل Overfitting (صفحات ۳ تا ۷)
        </h2>
        <p>سه انگیزه اصلی برای حذف ویژگی‌های اضافی در اسلایدها مطرح می‌شود:</p>
        <ul className="list-disc pr-6 space-y-2">
          <li>
            <strong>بهبود تعمیم‌پذیری (Generalization):</strong> کمک به مدل برای یادگیری الگوهای واقعی به‌جای نویز و کاهش خطر Overfitting. برای مثال اگر تنها <InlineMath math="N=100" /> نمونه و <InlineMath math="d=10000" /> ویژگی داشته باشیم (<InlineMath math="d/N = 100" />، مثل متن‌کاوی که تعداد کلمات واژگان بسیار بیشتر از تعداد اسناد است)، مدل آزادی بیش‌ازحد برای یافتن روابط اتفاقی دارد. همچنین طبق <em>نفرین ابعاد (Curse of Dimensionality)</em> در بخش قبل، با ۱۰ بازه در هر محور، فضای ۶بعدی یک میلیون (<InlineMath math="10^6" />) خانه دارد و ویژگی‌های بی‌ربط تخمین همسایگی و چگالی را تخریب می‌کنند. در <strong>شکل SVM صفحه ۷</strong> نیز اگر <InlineMath math="x_1" /> ویژگی مفید و <InlineMath math="x_2" /> نویز باشد، SVM ممکن است برای استفاده از نوسان‌های تصادفی <InlineMath math="x_2" /> مرز تصمیم را کج کند که حذف <InlineMath math="x_2" /> می‌تواند مرز را ساده‌تر و خطای Test را کمتر کند (هرچند این بهبود تضمینِ قطعی برای همه داده‌ها نیست).
          </li>
          <li>
            <strong>کارایی (Efficiency):</strong> کاهش هزینه محاسباتی آموزش و پیش‌بینی، و حتی کاهش هزینه جمع‌آوری داده‌های گران‌قیمت (مثل آزمایش‌های پزشکی اضافی).
          </li>
          <li>
            <strong>تفسیرپذیری (Interpretability):</strong> ساده‌تر شدن توضیح اینکه تصمیم مدل دقیقاً به کدام اطلاعات وابسته است.
          </li>
        </ul>
        <p className="text-[15px]">
          در صفحه ۳ جزوه، Feature Selection در کنار سه ابزار دیگر برای کنترل Overfitting یادآوری شده است: <strong>Structural Risk Minimization</strong> (تعادل میان خطای آموزشی و پیچیدگی خانواده مدل)، <strong>Regularization</strong> (جریمه کردن بزرگی ضرایب)، و <strong>Cross-validation</strong> (سنجش عملکرد روی بخشی از داده که مدل در آن مرحله ندیده است؛ دقت کنید CV به‌خودی‌خود مدل را ساده نمی‌کند بلکه ابزاری برای انتخاب و ارزیابی مدل است).
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۴. نقش ویژگی‌ها (مفید، نامرتبط، تکراری، مکمل)، دسته‌بندی روش‌ها و Univariate Filter (صفحات ۵، ۸، ۹ و ۲۰)
        </h2>
        <p>
          فرض کنید هر دو ستون <code>income_monthly</code> و <code>income_yearly = 12 × income_monthly</code> را در داده داریم. هر دو برای هدف مفیدند، اما کنار هم اطلاعات تازه‌ای اضافه نمی‌کنند. به‌طور کلی ویژگی‌ها چهار نقش دارند: <strong>Relevant</strong> (درباره هدف اطلاعات دارد)، <strong>Irrelevant</strong> (در معنای مورد بررسی اطلاعاتی درباره هدف ندارد)، <strong>Redundant</strong> (اطلاعاتش با ویژگی‌های دیگر قابل جایگزینی است) و <strong>Complementary</strong> (در کنار ویژگی دیگر اطلاعات جدیدی می‌سازد، مثل XOR؛ بنابراین نامرتبط بودن به‌تنهایی به معنای بی‌فایده بودن در ترکیب نیست!).
        </p>
        <p>برای طبقه‌بندی روش‌های انتخاب ویژگی، <strong>دو محور کاملاً مستقل</strong> داریم که نباید با هم اشتباه گرفته شوند:</p>
        <ul className="list-disc pr-6 space-y-1.5 text-[15px]">
          <li><strong>بر اساس تعداد ویژگی‌های بررسی‌شده:</strong> در <strong>Univariate</strong> هر ستون جداگانه امتیاز می‌گیرد، ولی در <strong>Multivariate</strong> چند ویژگی به‌صورت یک مجموعه با هم سنجیده می‌شوند.</li>
          <li><strong>بر اساس نقش مدل (Classifier):</strong> به سه دسته <strong>Filter</strong>، <strong>Wrapper</strong> و <strong>Embedded</strong> تقسیم می‌شوند (توجه کنید Filter الزاماً Univariate نیست و می‌تواند با معیارهای مشترک Multivariate باشد؛ اکثر Wrapperها Multivariate هستند ولی این دو دسته‌بندی مترادف نیستند).</li>
        </ul>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100 text-slate-800">
              <tr>
                <th className="border border-slate-200 px-3 py-2 text-right">روش (بر اساس نقش مدل)</th>
                <th className="border border-slate-200 px-3 py-2 text-right">معیار انتخاب</th>
                <th className="border border-slate-200 px-3 py-2 text-right">مثال</th>
                <th className="border border-slate-200 px-3 py-2 text-right">هزینه معمول</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">Filter</td><td className="border border-slate-200 px-3 py-1.5">خصوصیات آماری داده، مستقل از classifier</td><td className="border border-slate-200 px-3 py-1.5">Pearson، MI</td><td className="border border-slate-200 px-3 py-1.5">کم</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">Wrapper</td><td className="border border-slate-200 px-3 py-1.5">عملکرد واقعی classifier روی زیرمجموعه</td><td className="border border-slate-200 px-3 py-1.5">SFS با Cross-validation</td><td className="border border-slate-200 px-3 py-1.5">زیاد</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">Embedded</td><td className="border border-slate-200 px-3 py-1.5">مکانیزم انتخاب داخل فرایند آموزش مدل</td><td className="border border-slate-200 px-3 py-1.5">L1 Regularization</td><td className="border border-slate-200 px-3 py-1.5">وابسته به مدل</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-[15px]">
          <strong>Univariate Filter در عمل (صفحه ۹):</strong> اگر برای پنج ویژگی اسپم امتیازهایی مانند <code>تعداد لینک: 0.85</code>، <code>کلمات تبلیغاتی: 0.72</code>، <code>علائم نگارشی: 0.30</code>، <code>طول متن: 0.25</code> و <code>شماره ردیف: 0.03</code> به دست آوریم و <InlineMath math="k=2" /> بخواهیم، دو امتیاز برتر را برمی‌داریم. اما از کجا بدانیم <InlineMath math="k=2" /> بهتر از <InlineMath math="k=1" /> یا <InlineMath math="k=3" /> است؟ برای انتخاب مقدار بهینه <InlineMath math="k" /> باید گزینه‌های مختلف را با <strong>Cross-validation</strong> مقایسه کنیم و امتیازها و انتخاب <InlineMath math="k" /> را فقط روی داده‌های آموزشی هر Fold محاسبه نماییم.
        </p>

        <SelectionVsExtractionAndTypesLab />
      </div>
    ),
    summaryPoints: [
      <>Feature Selection زیرمجموعه‌ای از ستون‌های اصلی (<InlineMath math="N\times d \to N\times d'" />) را بدون تغییر مقادیر نگه می‌دارد، در حالی که Feature Extraction (مانند PCA و Fisher LDA) ویژگی‌های ترکیبی جدید می‌سازد.</>,
      <>دو دسته‌بندی مستقل داریم: تک‌متغیره در برابر چندمتغیره (Univariate/Multivariate)، و بر اساس نقش مدل یعنی Filter، Wrapper و Embedded.</>,
      <>یک ویژگی به‌تنهایی می‌تواند ظاهراً بی‌ربط (Irrelevant) باشد اما در کنار ویژگی‌های دیگر مکمل (Complementary) عمل کند.</>,
    ],
  },

  // ==================== LESSON 51 ====================
  {
    id: 'feature-selection-pearson-mi-kl-xor',
    number: 51,
    title: 'ضریب همبستگی پیرسون، اطلاعات متقابل (MI)، واگرایی KL دوطرفه و علت شکست فیلترهای تک‌متغیره (XOR)',
    groupId: 'feature-selection',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <div className="rounded-xl border border-pink-200 bg-pink-50/70 p-4 text-[15px] text-pink-950 leading-7">
          چگونه بدون آموزش دادن یک طبقه‌بند، سودمندی آماری هر ستون را بسنجیم؟ در این درس سه معیار بنیادی <strong>Pearson Correlation</strong>، <strong>Mutual Information</strong> و <strong>KL Divergence</strong> را با محاسبات دستی کامل حل می‌کنیم و می‌بینیم چرا بررسی تکی ستون‌ها در برابر Redundancy و تعامل‌هایی مثل XOR شکست می‌خورد (صفحات ۱۰ تا ۱۵).
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۱. ضریب همبستگی پیرسون (Pearson Correlation Coefficient، صفحه ۱۰)
        </h2>
        <p>
          ضریب{' '}
          <MathHint
            title="پیرسون به‌عنوان کسینوس بردار مرکززدایی‌شده"
            explanation="با کم کردن میانگین از X_k و Y، ضریب r دقیقاً کسینوس زاویه دو بردار انحراف بوده و مستقل از واحد اندازه‌گیری در [-1, +1] قرار می‌گیرد."
            mathTopicId="math-pearson-kl-combinatorics"
            mathTopicLabel="پیرسون، KL و ترکیبیات"
          >
            همبستگی پیرسون
          </MathHint>{' '}
          قدرت رابطه <strong>خطی</strong> دو متغیر عددی را می‌سنجد و در داده‌های نمونه چنین تعریف می‌شود:
        </p>
        <MathBlock math="r_k = \frac{\operatorname{cov}(X_k, Y)}{\sqrt{\operatorname{var}(X_k)\operatorname{var}(Y)}} = \frac{\sum_{i=1}^N (x_k^{(i)}-\bar x_k)(y^{(i)}-\bar y)}{\sqrt{\sum_{i=1}^N (x_k^{(i)}-\bar x_k)^2}\sqrt{\sum_{i=1}^N (y^{(i)}-\bar y)^2}}" />
        <p className="text-[15px]">
          <strong>چرا فرمول این شکل را دارد؟</strong> ۱) با کم کردن میانگین (<InlineMath math="x_k^{(i)}-\bar x_k" />)، فاصله هر مقدار از مرکز داده را می‌سنجیم نه مقدار مطلق را. ۲) ضرب انحراف‌ها اگر هر دو هم‌زمان بالا یا پایین بروند مثبت و اگر خلاف هم بروند منفی می‌شود. ۳) مخرج با تقسیم بر طول بردار انحراف‌ها (جذر مجموع مربعات)، واحد اندازه‌گیری را حذف می‌کند (تغییر متر به سانتی‌متر مقدار <InlineMath math="r_k" /> را عوض نمی‌کند!) و نتیجه را همیشه در بازه <InlineMath math="[-1, +1]" /> نگه می‌دارد. اگر واریانس یکی از متغیرها صفر باشد (ستون ثابت)، مخرج صفر و همبستگی تعریف‌نشده است.
        </p>
        <p><strong>مثال عددی کامل:</strong> داده چهارنمونه‌ای زیر را در نظر بگیرید که <InlineMath math="\bar y = 0.5" /> و مجموع مربعات انحراف هدف برابر <InlineMath math="\sum (y^{(i)}-0.5)^2 = 4 \times 0.25 = 1" /> است:</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse border border-slate-200 rounded-lg overflow-hidden text-center font-mono">
            <thead className="bg-slate-100 text-slate-800 font-sans">
              <tr>
                <th className="border border-slate-200 px-3 py-1.5">نمونه</th>
                <th className="border border-slate-200 px-3 py-1.5">X₁</th>
                <th className="border border-slate-200 px-3 py-1.5">X₂</th>
                <th className="border border-slate-200 px-3 py-1.5">X₃ = 5−X₁</th>
                <th className="border border-slate-200 px-3 py-1.5">Y</th>
                <th className="border border-slate-200 px-3 py-1.5">x₁ − 2.5</th>
                <th className="border border-slate-200 px-3 py-1.5">y − 0.5</th>
                <th className="border border-slate-200 px-3 py-1.5">حاصل‌ضرب</th>
                <th className="border border-slate-200 px-3 py-1.5">(x₁ − 2.5)²</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border border-slate-200 px-2 py-1">1</td><td className="border border-slate-200 px-2 py-1">1</td><td className="border border-slate-200 px-2 py-1">1</td><td className="border border-slate-200 px-2 py-1">4</td><td className="border border-slate-200 px-2 py-1">0</td><td className="border border-slate-200 px-2 py-1">-1.5</td><td className="border border-slate-200 px-2 py-1">-0.5</td><td className="border border-slate-200 px-2 py-1">0.75</td><td className="border border-slate-200 px-2 py-1">2.25</td></tr>
              <tr><td className="border border-slate-200 px-2 py-1">2</td><td className="border border-slate-200 px-2 py-1">2</td><td className="border border-slate-200 px-2 py-1">2</td><td className="border border-slate-200 px-2 py-1">3</td><td className="border border-slate-200 px-2 py-1">0</td><td className="border border-slate-200 px-2 py-1">-0.5</td><td className="border border-slate-200 px-2 py-1">-0.5</td><td className="border border-slate-200 px-2 py-1">0.25</td><td className="border border-slate-200 px-2 py-1">0.25</td></tr>
              <tr><td className="border border-slate-200 px-2 py-1">3</td><td className="border border-slate-200 px-2 py-1">3</td><td className="border border-slate-200 px-2 py-1">2</td><td className="border border-slate-200 px-2 py-1">2</td><td className="border border-slate-200 px-2 py-1">1</td><td className="border border-slate-200 px-2 py-1">0.5</td><td className="border border-slate-200 px-2 py-1">0.5</td><td className="border border-slate-200 px-2 py-1">0.25</td><td className="border border-slate-200 px-2 py-1">0.25</td></tr>
              <tr><td className="border border-slate-200 px-2 py-1">4</td><td className="border border-slate-200 px-2 py-1">4</td><td className="border border-slate-200 px-2 py-1">1</td><td className="border border-slate-200 px-2 py-1">1</td><td className="border border-slate-200 px-2 py-1">1</td><td className="border border-slate-200 px-2 py-1">1.5</td><td className="border border-slate-200 px-2 py-1">0.5</td><td className="border border-slate-200 px-2 py-1">0.75</td><td className="border border-slate-200 px-2 py-1">2.25</td></tr>
              <tr className="bg-pink-50 font-bold"><td className="border border-slate-200 px-2 py-1 font-sans">مجموع</td><td className="border border-slate-200 px-2 py-1" colSpan={4}>r₁ = 2 / (√5·√1) ≈ +0.8944 · r₂ = 0 · r₃ = −0.8944</td><td className="border border-slate-200 px-2 py-1">0</td><td className="border border-slate-200 px-2 py-1">0</td><td className="border border-slate-200 px-2 py-1">2.0</td><td className="border border-slate-200 px-2 py-1">5.0</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-[15px]">
          در انتخاب ویژگی معمولاً از قدر مطلق <InlineMath math="|r|" /> (یا مربع <InlineMath math="r^2" />) استفاده می‌کنیم، زیرا رابطه منفی قوی (<InlineMath math="-0.8944" />) نیز دقیقاً به اندازه رابطه مثبت مفید است. اما توجه کنید که <InlineMath math="X_1" /> و <InlineMath math="X_3" /> کاملاً تکراری‌اند و انتخاب هر دو در Univariate Filter محدودیت این روش را نشان می‌دهد! برای هدف دودویی <InlineMath math="0/1" />، پیرسون همان <em>Point-biserial correlation</em> است، اما برای کلاس‌های اسمی چندگانه کدگذاری شماره‌ای دلخواه با پیرسون گمراه‌کننده است و MI گزینه مناسب‌تری است.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۲. اطلاعات متقابل (Mutual Information) برای روابط خطی و غیرخطی (صفحات ۱۱ و ۱۲)
        </h2>
        <p>
          با یادآوری{' '}
          <MathHint
            title="آنتروپی و اطلاعات متقابل بر حسب bit"
            explanation="I(X;Y)=H(Y)-H(Y|X) میزان کاهش عدم قطعیت Y پس از دانستن X است و وقتی مستقل باشند صفر می‌شود."
            mathTopicId="math-entropy-log2-logic"
            mathTopicLabel="لگاریتم پایه ۲ و آنتروپی"
          >
            اطلاعات متقابل (MI)
          </MathHint>
          ، تعریف معادل امید ریاضی در اسلاید ۱۱ عبارت است از:
        </p>
        <MathBlock math="I(X; Y) = H(Y) - H(Y\mid X) = \mathbb{E}_{X,Y}\!\left[\log\frac{p(X,Y)}{p(X)p(Y)}\right] = \sum_x \sum_y p(x,y)\log_2\frac{p(x,y)}{p(x)p(y)}" />
        <p className="text-[15px]">
          <strong>چرا این نسبت؟</strong> اگر <InlineMath math="X" /> و <InlineMath math="Y" /> مستقل باشند، <InlineMath math="p(x,y) = p(x)p(y)" /> است؛ پس نسبت برابر ۱ و لگاریتم آن صفر می‌شود! اما وقتی مستقل نیستند، احتمال مشترک با حاصل‌ضرب حاشیه‌ها فرق دارد و MI میانگین وزن‌دار این اختلاف لگاریتمی را می‌سنجد (لگاریتم پایه ۲ واحد <code>bit</code> و لگاریتم طبیعی واحد <code>nat</code> می‌دهد). MI متقارن و نامنفی است (گرچه تک‌جمله‌ها می‌توانند منفی شوند ولی جمع کل همیشه <InlineMath math="\ge 0" /> است، و برای خانه با <InlineMath math="p(x,y)=0" /> سهم را صفر می‌گیریم).
        </p>
        <ul className="list-disc pr-6 space-y-2 text-[15px]">
          <li><strong>مثال ۱ (ویژگی کاملاً مفید):</strong> اگر در ۴ نمونه <InlineMath math="X" /> و <InlineMath math="Y" /> همیشه برابر باشند (<InlineMath math="p(0,0)=p(1,1)=0.5" /> و حاشیه‌ها ۰٫۵)، پیش از دیدن <InlineMath math="X" /> یک بیت عدم قطعیت داشتیم و پس از آن صفر: <InlineMath math="I(X;Y) = 0.5\log_2\frac{0.5}{0.25} + 0.5\log_2\frac{0.5}{0.25} = 1\text{ bit}" />.</li>
          <li><strong>مثال ۲ (ویژگی مستقل):</strong> اگر هر چهار خانه احتمال ۰٫۲۵ داشته باشند، حاصل‌ضرب حاشیه‌ها نیز ۰٫۲۵ و همه لگاریتم‌ها صفرند: <InlineMath math="I(X;Y)=0" />.</li>
          <li><strong>مثال ۳ (رابطه غیرخطی که پیرسون نمی‌بیند):</strong> اگر <InlineMath math="X \in \{-2,-1,1,2\}" /> با احتمال مساوی و <InlineMath math="Y=X^2 \in \{1,4\}" /> باشد، میانگین <InlineMath math="X" /> صفر و حاصل‌ضرب انحراف‌ها خنثی می‌شود (<InlineMath math="r=0" />)، ولی چون با دانستن <InlineMath math="X" /> مقدار <InlineMath math="Y" /> قطعی است، <InlineMath math="I(X;Y)=1\text{ bit}" />! (در شکل صفحه ۱۲ نیز هم‌پوشانی هیستوگرام دو کلاس روی محور <InlineMath math="x_2" /> کمتر از <InlineMath math="x_1" /> است؛ برای متغیر پیوسته تخمین MI با binning یا همسایه‌ها انجام می‌شود و در نمونه کم می‌تواند ناپایدار باشد).</li>
        </ul>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100 text-slate-800">
              <tr>
                <th className="border border-slate-200 px-3 py-1.5 text-right">Pearson Correlation</th>
                <th className="border border-slate-200 px-3 py-1.5 text-right">Mutual Information</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border border-slate-200 px-3 py-1.5">فقط رابطه خطی را می‌بیند</td><td className="border border-slate-200 px-3 py-1.5">وابستگی خطی یا غیرخطی را تشخیص می‌دهد</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5">دارای جهت مثبت و منفی (<InlineMath math="[-1, +1]" />)</td><td className="border border-slate-200 px-3 py-1.5">نامنفی و بدون جهت (<InlineMath math="\ge 0" />)</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5">محاسبه بسیار سریع و ساده</td><td className="border border-slate-200 px-3 py-1.5">تخمین آن روی داده‌های پیوسته پیچیده‌تر است</td></tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۳. بی‌ربطی (Irrelevance) و واگرایی KL دوطرفه (صفحه ۱۳)
        </h2>
        <p>
          اگر توزیع شرطی یک ویژگی برای هر دو کلاس دقیقاً یکسان باشد (<InlineMath math="P(X_k\mid Y=1) = P(X_k\mid Y=-1)" />)، آن ویژگی به‌تنهایی هیچ قدرت تفکیکی ندارد. برای اندازه‌گیری اختلاف دو توزیع شرطی <InlineMath math="P = P(X_k\mid Y=1)" /> و <InlineMath math="Q = P(X_k\mid Y=-1)" />، اسلاید ۱۳ جمع دوطرفه <strong>KL Divergence</strong> را معرفی می‌کند:
        </p>
        <MathBlock math="D_{KL}(P \Vert Q) = \sum_x p(x)\log_2\frac{p(x)}{q(x)}, \qquad d(k) = D_{KL}(P \Vert Q) + D_{KL}(Q \Vert P), \qquad I(X;Y)=D_{KL}(P_{X,Y}\Vert P_X P_Y)" />
        <p className="text-[15px]">
          <strong>مثال دستی:</strong> فرض کنید برای یک ویژگی باینری، در کلاس مثبت <InlineMath math="P = [0.8, 0.2]" /> و در کلاس منفی <InlineMath math="Q = [0.2, 0.8]" /> باشد. آنگاه:
        </p>
        <MathBlock math="D_{KL}(P\Vert Q) = 0.8\log_2\!\left(\frac{0.8}{0.2}\right) + 0.2\log_2\!\left(\frac{0.2}{0.8}\right) = 0.8(2) + 0.2(-2) = 1.2\text{ bits}" />
        <p className="text-[15px]">
          به دلیل تقارن این مثال عددی، <InlineMath math="D_{KL}(Q\Vert P)=1.2\text{ bits}" /> نیز همین مقدار می‌شود و بنابراین <InlineMath math="d(k) = 2.4\text{ bits}" /> است (در حالی که اگر <InlineMath math="P=Q=[0.5, 0.5]" /> باشند، هر دو KL صفر می‌شوند). اگر در نقطه‌ای <InlineMath math="p(x) &gt; 0" /> و <InlineMath math="q(x) = 0" /> باشد KL بی‌نهایت می‌شود و باید از هموارسازی (Smoothing) استفاده کرد؛ همچنین <InlineMath math="d(k)" /> با اینکه متقارن است، متریک هندسی به معنای دقیق نیست.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۴. چرا ارزیابی تک‌متغیره شکست می‌خورد؟ Redundancy و تعامل XOR (صفحات ۱۴ و ۱۵)
        </h2>
        <ul className="list-disc pr-6 space-y-2 text-[15px]">
          <li>
            <strong>مشکل اول (Redundancy):</strong> وجود همبستگی زیاد الزاماً به معنای تکراری بودن کامل نیست! مثلاً اگر <code>X₁ = signal + noise₁</code> و <code>X₂ = signal + noise₂</code> دارای نویزهای مستقل باشند، با هم همبسته‌اند اما میانگین یا ترکیبشان تخمین دقیق‌تری می‌سازد. تنها زمانی که <InlineMath math="|r|=1" /> (تبدیل خطی دقیق با واریانس مثبت) یکی کاملاً قابل جایگزینی با دیگری است.
          </li>
          <li>
            <strong>مشکل دوم (تعامل ویژگی‌ها، مثال XOR و شکل صفحه ۱۵):</strong> اگر <InlineMath math="Y = X_1 \oplus X_2" /> باشد، به ازای هر مقدار <InlineMath math="X_1 \in \{0,1\}" /> هم خروجی ۰ و هم خروجی ۱ با احتمال مساوی دیده می‌شود! پس به‌تنهایی <InlineMath math="I(X_1;Y)=0" /> و <InlineMath math="I(X_2;Y)=0" /> است و فیلتر تک‌متغیره هر دو را حذف می‌کند؛ اما در کنار هم جدول XOR کاملاً قطعی است و <InlineMath math="I((X_1,X_2);Y) = H(Y) - H(Y\mid X_1,X_2) = 1 - 0 = 1\text{ bit}" /> به دست می‌آید! در شکل سمت چپ صفحه ۱۵ نیز دو کلاس روی یک خط مورب کاملاً جدا می‌شوند ولی تصویرشان روی تک‌محورها هم‌پوشانی دارد. توجه کنید حتی Wrapper اگر مدل آن خطی باشد یا SFS با اولین عدم بهبود متوقف شود، ممکن است نتواند XOR را کشف کند.
          </li>
        </ul>

        <PearsonMiKlAndXorLab />
      </div>
    ),
    summaryPoints: [
      <>ضریب پیرسون تنها رابطه خطی را با <InlineMath math="|r|\in[0,1]" /> می‌سنجد و در وابستگی غیرخطی متقارن (مثل <InlineMath math="Y=X^2" />) صفر می‌شود، اما اطلاعات متقابل <InlineMath math="I(X;Y)" /> وابستگی غیرخطی را نیز آشکار می‌کند.</>,
      <>واگرایی دوطرفه KL (<InlineMath math="D_{KL}(P\|Q)+D_{KL}(Q\|P)" />) اختلاف توزیع شرطی ویژگی بین دو کلاس را اندازه می‌گیرد و در تساوی توزیع‌ها صفر است.</>,
      <>فیلترهای تک‌متغیره نه ویژگی‌های تکراری (مثل <InlineMath math="X_1" /> و <InlineMath math="X_3=5-X_1" />) را حذف می‌کنند و نه تعامل‌های چندویژگی مثل XOR را تشخیص می‌دهند.</>,
    ],
  },

  // ==================== LESSON 52 ====================
  {
    id: 'feature-selection-multivariate-filter-wrapper-embedded',
    number: 52,
    title: 'انتخاب زیرمجموعه چندمتغیره، مقایسه عمیق Filter و Wrapper، روش Embedded با L1 و معیارهای ارزیابی Filter',
    groupId: 'feature-selection',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <div className="rounded-xl border border-pink-200 bg-pink-50/70 p-4 text-[15px] text-pink-950 leading-7">
          به‌جای امتیاز دادن به تک‌تک ستون‌ها، چگونه یک <strong>ترکیب (زیرمجموعه)</strong> از ویژگی‌ها را ارزیابی کنیم؟ در این درس اندازه فضای جست‌وجوی <InlineMath math="2^d" />، چرخه چهارمرحله‌ای اسلاید ۱۸، مقایسه دقیق Filter و Wrapper، پیوستگی L1 در روش Embedded و چهار معیار کلاسیک Filter را بررسی می‌کنیم (صفحات ۸، ۱۶ تا ۲۲ و ۲۷).
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۱. فضای جست‌وجوی 2ᵈ، شبکه زیرمجموعه‌ها و روند چهارمرحله‌ای (صفحات ۱۶ تا ۱۹)
        </h2>
        <p>
          برای <InlineMath math="d" /> ویژگی، هر ستون دو حالت دارد: انتخاب شود (<code>1</code>) یا انتخاب نشود (<code>0</code>). پس تعداد کل زیرمجموعه‌ها برابر <InlineMath math="2^d" /> (شامل مجموعه تهی <code>0000</code>) و تعداد زیرمجموعه‌های با اندازه ثابت <InlineMath math="k" /> برابر <InlineMath math="\binom{d}{k}=\frac{d!}{k!(d-k)!}" /> است. مثلاً برای <InlineMath math="d=4" /> مجموعاً ۱۶ حالت داریم که سطح دوویژگی آن <InlineMath math="\binom{4}{2}=6" /> حالت است (<code>1100, 1010, 1001, 0110, 0101, 0011</code> که در آن <code>1010</code> یعنی ویژگی اول و سوم):
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse border border-slate-200 rounded-lg overflow-hidden text-center font-mono">
            <thead className="bg-slate-100 text-slate-800 font-sans">
              <tr>
                <th className="border border-slate-200 px-3 py-1.5">تعداد ویژگی (d)</th>
                <th className="border border-slate-200 px-3 py-1.5">4</th>
                <th className="border border-slate-200 px-3 py-1.5">10</th>
                <th className="border border-slate-200 px-3 py-1.5">20</th>
                <th className="border border-slate-200 px-3 py-1.5">30</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-slate-200 px-3 py-1.5 font-sans font-semibold">تعداد کل زیرمجموعه‌ها (2ᵈ)</td>
                <td className="border border-slate-200 px-3 py-1.5">16</td>
                <td className="border border-slate-200 px-3 py-1.5">1,024</td>
                <td className="border border-slate-200 px-3 py-1.5">1,048,576</td>
                <td className="border border-slate-200 px-3 py-1.5 text-rose-700 font-bold">1,073,741,824</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          بنابراین امتحان کردن تک‌تک زیرمجموعه‌ها هم از نظر محاسباتی ناممکن است و هم با آزمودن میلیون‌ها گزینه روی داده محدود، خطر پیدا کردن یک ترکیب ظاهراً عالی ولی کاملاً تصادفی (Overfitting) را بالا می‌برد. به همین دلیل طبق <strong>فلوچارت اسلاید ۱۸–۱۹</strong>، فرایند عمومی انتخاب ویژگی چهار جزء مجزا دارد:
        </p>
        <ol className="list-decimal pr-6 space-y-1.5 text-[15px]">
          <li><strong>Subset Generation (با Search Strategy):</strong> تولید یک ترکیب پیشنهادی جدید، مثلاً <code>{'{age, income}'}</code> (تصمیم می‌گیرد کدام زیرمجموعه بعدی بررسی شود).</li>
          <li><strong>Subset Evaluation (با Evaluation Criterion):</strong> سنجش کیفیت زیرمجموعه پیشنهادی با معیار آماری یا دقت مدل (تصمیم می‌گیرد این زیرمجموعه چقدر خوب است).</li>
          <li><strong>Stopping Criterion:</strong> بررسی پایان جست‌وجو با یکی از چهار شرط صفحه ۱۹: رسیدن به تعداد مشخص ویژگی، رسیدن به تعداد مشخص تکرار، نبود بهبود با افزودن/حذف ویژگی، یا رسیدن به جواب بهینه طبق معیار ارزیابی (توقف یک روش Greedy تضمینی به بهینه سراسری نیست).</li>
          <li><strong>Validation:</strong> آزمودن زیرمجموعه نهایی روی داده مستقل یا با طرح اعتبارسنجی مناسب.</li>
        </ol>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۲. مقایسه نزدیک Filter و Wrapper، یکنواختی MI و روش Embedded با جریمه L1 (صفحات ۸، ۲۰، ۲۱ و ۲۷)
        </h2>
        <p>
          در <strong>Filter</strong> امتیازدهی آماری مستقل از مدل انجام می‌شود (<code>همه ویژگی‌ها ← امتیازدهی آماری ← ویژگی‌های منتخب ← آموزش Classifier</code>). اما در <strong>Wrapper</strong> برای هر زیرمجموعه پیشنهادی، خود مدل (مثلاً درخت تصمیم) آموزش می‌بیند و امتیاز CV آن معیار انتخاب است؛ مثلاً اگر میانگین Accuracy در CV برابر باشد با <code>{'{A}: 0.70'}</code>، <code>{'{B}: 0.75'}</code>، <code>{'{A,B}: 0.83'}</code>، <code>{'{A,C}: 0.79'}</code> و <code>{'{A,B,C}: 0.81'}</code>، ترکیب <code>{'{A,B}'}</code> برنده است (اگر مدل یا معیار عوض شود ممکن است برنده هم تغییر کند).
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100 text-slate-800">
              <tr>
                <th className="border border-slate-200 px-3 py-1.5 text-right">جنبه مقایسه</th>
                <th className="border border-slate-200 px-3 py-1.5 text-right">Filter</th>
                <th className="border border-slate-200 px-3 py-1.5 text-right">Wrapper</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">سرعت و هزینه</td><td className="border border-slate-200 px-3 py-1.5">معمولاً زیاد (سریع)</td><td className="border border-slate-200 px-3 py-1.5">معمولاً کمتر (سنگین‌تر)</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">وابستگی به مدل</td><td className="border border-slate-200 px-3 py-1.5">در امتیازدهی به classifier وابسته نیست</td><td className="border border-slate-200 px-3 py-1.5">کاملاً وابسته به classifier انتخابی</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">تعامل ویژگی‌ها</td><td className="border border-slate-200 px-3 py-1.5">در نوع Multivariate قابل بررسی است</td><td className="border border-slate-200 px-3 py-1.5">بسته به روش جست‌وجو و توان مدل</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">خطر Overfitting</td><td className="border border-slate-200 px-3 py-1.5">وجود دارد</td><td className="border border-slate-200 px-3 py-1.5">وجود دارد، به‌ویژه با گزینه‌های زیاد</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">کاربرد مناسب</td><td className="border border-slate-200 px-3 py-1.5">ابعاد زیاد، غربال اولیه</td><td className="border border-slate-200 px-3 py-1.5">تعداد ویژگی قابل مدیریت و مدل مشخص</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          <strong>چرا Filterها گاهی به سمت زیرمجموعه‌های بزرگ تمایل دارند؟ (صفحه ۲۷):</strong> برای اطلاعات متقابل واقعی، اضافه کردن ویژگی جدید <InlineMath math="X" /> به مجموعه <InlineMath math="S" /> هرگز MI را کاهش نمی‌دهد زیرا <InlineMath math="I(X;Y\mid S)\ge 0" /> است:
        </p>
        <MathBlock math="I((S, X); Y) = I(S; Y) + I(X; Y \mid S) \ge I(S; Y)" />
        <p className="text-[15px]">
          پس اگر هدف تنها بیشینه‌سازی MI بدون محدودیت <InlineMath math="k" /> یا جریمه اندازه باشد، نگه داشتن همه ویژگی‌ها می‌تواند بهینه شود (البته همه معیارهای Filter الزاماً یکنواخت نیستند).
        </p>
        <p>
          <strong>Embedded Method و جریمه L1 (توضیح تکمیلی اسلاید ۸):</strong> در مدل خطی <InlineMath math="f(x)=w_1x_1+\dots+w_dx_d+b" />، اگر <InlineMath math="w_3=0" /> شود تغییر <InlineMath math="x_3" /> دیگر هیچ اثری بر خروجی ندارد. با استفاده از{' '}
          <MathHint
            title="هندسه لوزی L1 در برابر L2 و تولید بردار Sparse"
            explanation="جریمه مجموع قدرمطلق ضرایب |w_j| گوشه‌های تیز روی محورهای مختصات دارد و برعکس L2 بسیاری از وزن‌ها را دقیقاً صفر می‌کند؛ پیش از L1 باید ویژگی‌ها مقیاس‌بندی شوند."
            mathTopicId="math-pearson-kl-combinatorics"
            mathTopicLabel="هندسه نُرم L1 و L2"
          >
            جریمه L1
          </MathHint>{' '}
          تابع هدف به شکل <InlineMath math="\min_{w, b}\big[\mathcal{L}(w, b) + \lambda\sum_{j=1}^d |w_j|\big]" /> نوشته می‌شود که <InlineMath math="\mathcal{L}" /> خطای مدل (مثل SSE یا Logistic Loss) و <InlineMath math="\lambda" /> شدت جریمه است. برای مثال اگر ضرایب <InlineMath math="[1.8, 0, -0.7, 0]" /> شوند، مدل تنها ستون‌های ۱ و ۳ را فعال نگه می‌دارد (باید <InlineMath math="\lambda" /> با اعتبارسنجی تنظیم شود و داده‌ها پیش از L1 استانداردسازی شوند تا تفاوت واحدها باعث جریمه ناعادلانه نشود).
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۳. چهار معیار ارزیابی Filter در صفحه ۲۲
        </h2>
        <ul className="list-disc pr-6 space-y-2">
          <li>
            <strong>الف) Distance / Class Separability:</strong> نمونه‌های هم‌کلاس به هم نزدیک و کلاس‌های متفاوت از هم دور باشند. برای مثال با کلاس <InlineMath math="A=[1,2]" /> و <InlineMath math="B=[8,9]" /> (<InlineMath math="\mu_A=1.5,\; \mu_B=8.5" /> و مجموع مربعات انحراف درون‌کلاسی <InlineMath math="s_A^2=s_B^2=0.5" />)، یک معیار آموزشی الهام‌گرفته از Fisher LDA می‌دهد: <InlineMath math="J = \frac{(\mu_A-\mu_B)^2}{s_A^2+s_B^2} = \frac{49}{0.5+0.5}=49" /> (این فرمول خاص برای ملموس شدن ایده اضافه شده و عیناً روی اسلاید ۲۲ چاپ نشده است).
          </li>
          <li>
            <strong>ب) Information Gain:</strong> تعریف‌شده به‌صورت <InlineMath math="IG(S,Y)=H(Y)-H(Y\mid S)" /> برای کل مجموعه <InlineMath math="S" />؛ مثلاً <InlineMath math="IG(S_1,Y)=0.7" /> از <InlineMath math="IG(S_2,Y)=0.4" /> بهتر است (تخمین MI مشترک در ابعاد زیاد دشوار است).
          </li>
          <li>
            <strong>ج) Dependency / Correlation:</strong> ایده اکتشافیِ ارتباط زیاد با Target و همبستگی کم میان ویژگی‌های داخل مجموعه: اگر <InlineMath math="A" /> و <InlineMath math="B" /> هر دو با هدف ۰٫۹ همبستگی داشته باشند ولی بین خودشان همبستگی ۰٫۹۹ باشد، ویژگی <InlineMath math="C" /> با همبستگی ۰٫۶۵ با هدف ولی وابستگی کمتر به <InlineMath math="A" /> می‌تواند مکمل بهتری باشد.
          </li>
          <li>
            <strong>د) Consistency:</strong> هیچ دو نمونه‌ای با مقادیر یکسان در <InlineMath math="S" /> نباید برچسب متفاوت داشته باشند. مثلاً در دو سطر <code>(A=a, B=b → C1)</code> و <code>(A=a, B=c → C2)</code>، زیرمجموعه <code>{'{A}'}</code> ناسازگار است اما <code>{'{A,B}'}</code> و <code>{'{B}'}</code> سازگارند و معیار <strong>Min-features Bias</strong> کوچک‌ترین مجموعه سازگار یعنی <code>{'{B}'}</code> را ترجیح می‌دهد (در داده‌های نویزی یا ویژگی‌های پیوسته، مقایسه برابری دقیق به‌تنهایی ضعیف است).
          </li>
        </ul>

        <SubsetSearchAndFilterCriteriaLab />
      </div>
    ),
    summaryPoints: [
      <>تعداد زیرمجموعه‌های ممکن <InlineMath math="2^d" /> است و به‌همین دلیل باید از چرخه چهارمرحله‌ای (تولید، ارزیابی، شرط توقف، اعتبارسنجی) استفاده کرد.</>,
      <>به علت نامنفی بودن <InlineMath math="I(X;Y\mid S)" />، برخی معیارهای Filter بدون محدودیت <InlineMath math="k" /> یا جریمه اندازه به انتخاب همه ویژگی‌ها گرایش دارند.</>,
      <>چهار معیار کلاسیک Filter عبارت‌اند از تفکیک‌پذیری (Distance)، بهره اطلاعاتی (IG)، وابستگی/همبستگی و سازگاری (Consistency با سوگیری کمینه‌سازی ویژگی).</>,
    ],
  },

  // ==================== LESSON 53 ====================
  {
    id: 'feature-selection-search-leakage-python-notes',
    number: 53,
    title: 'استراتژی‌های جست‌وجو (SFS، SBE، Floating، SA و GA)، جلوگیری از Data Leakage در CV و کد کامل Python',
    groupId: 'feature-selection',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <div className="rounded-xl border border-pink-200 bg-pink-50/70 p-4 text-[15px] text-pink-950 leading-7">
          اگر بررسی همه <InlineMath math="2^d" /> زیرمجموعه غیرممکن است، چگونه به‌صورت هوشمند و سریع یک ترکیب خوب پیدا کنیم؟ در این درس جهت‌ها و الگوریتم‌های جست‌وجو را می‌شناسیم، مثال عددی گام‌به‌گام <strong>SFS</strong> و <strong>SBE</strong> را حل می‌کنیم، راه صحیح جلوگیری از <strong>Data Leakage</strong> را در Cross-validation و Nested CV می‌بینیم و در پایان پیاده‌سازی کامل <strong>NumPy</strong> و <strong>scikit-learn</strong> را خط‌به‌خط بررسی می‌کنیم (صفحات ۹، ۱۸، ۲۱، ۲۳، ۲۴ و ۲۷؛ و بخش‌های ۲۰ و ۲۱ جزوه).
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۱. جهت جست‌وجو و خانواده کامل استراتژی‌های Search (صفحات ۲۳ و ۲۴)
        </h2>
        <p>
          الگوریتم‌های جست‌وجوی زیرمجموعه ابتدا بر اساس <strong>نقطه شروع و جهت حرکت</strong> به سه دسته تقسیم می‌شوند:
        </p>
        <ul className="list-disc pr-6 space-y-1.5 text-[15px]">
          <li><strong>Forward (رو به جلو):</strong> از مجموعه خالی (<InlineMath math="S=\varnothing" />) شروع می‌کنیم و گام‌به‌گام ویژگی اضافه می‌کنیم.</li>
          <li><strong>Backward (رو به عقب):</strong> از مجموعه کامل شامل همه <InlineMath math="d" /> ویژگی شروع می‌کنیم و گام‌به‌گام ویژگی حذف می‌کنیم.</li>
          <li><strong>Random (تصادفی):</strong> زیرمجموعه‌ها را با سازوکارهای احتمالاتی و تکاملی تولید می‌کنیم تا از گیر افتادن در بهینه‌های محلی فرار کنیم.</li>
        </ul>
        <p>در ادامه، ده روش اصلی معرفی‌شده در اسلایدهای ۲۳ و ۲۴ را با ایده و وضعیت تضمین بهینه سراسری آن‌ها مقایسه می‌کنیم:</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100 text-slate-800">
              <tr>
                <th className="border border-slate-200 px-3 py-2 text-right">روش جست‌وجو</th>
                <th className="border border-slate-200 px-3 py-2 text-right">ایده اصلی الگوریتم</th>
                <th className="border border-slate-200 px-3 py-2 text-right">تضمین بهترین زیرمجموعه؟</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">Exhaustive Search</td><td className="border border-slate-200 px-3 py-1.5">آزمودن تمام <InlineMath math="2^d" /> یا <InlineMath math="\binom{d}{k}" /> ترکیب ممکن</td><td className="border border-slate-200 px-3 py-1.5 text-emerald-700 font-semibold">بله، برای معیار و فضای تعریف‌شده</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">Branch &amp; Bound</td><td className="border border-slate-200 px-3 py-1.5">شاخه و کران: حذف شاخه‌هایی که با کران معتبر نمی‌توانند بهتر از بهترین جواب فعلی شوند</td><td className="border border-slate-200 px-3 py-1.5">با کران معتبر و شرایط لازم، بله</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">Best-first Search</td><td className="border border-slate-200 px-3 py-1.5">گسترش امیدوارکننده‌ترین گره داخل یک صف اولویت</td><td className="border border-slate-200 px-3 py-1.5">وابسته به شرایط و نبود توقف زودهنگام</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">Sequential Forward Selection (SFS)</td><td className="border border-slate-200 px-3 py-1.5">شروع از تهی و افزودن بهترین تک‌ویژگی در هر گام</td><td className="border border-slate-200 px-3 py-1.5 text-rose-700">خیر (حریصانه)</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">Sequential Backward Elimination (SBE)</td><td className="border border-slate-200 px-3 py-1.5">شروع از کل ویژگی‌ها و حذف کم‌فایده‌ترین عضو در هر گام</td><td className="border border-slate-200 px-3 py-1.5 text-rose-700">خیر (حریصانه)</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">Plus-l Minus-r</td><td className="border border-slate-200 px-3 py-1.5">انجام <InlineMath math="l" /> افزودن و <InlineMath math="r" /> حذف پیاپی برای جبران اشتباهات قبلی</td><td className="border border-slate-200 px-3 py-1.5 text-rose-700">خیر</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">Bidirectional Search</td><td className="border border-slate-200 px-3 py-1.5">جست‌وجوی هم‌زمان از دو جهت Forward و Backward تا تلاقی</td><td className="border border-slate-200 px-3 py-1.5 text-rose-700">عموماً خیر</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">Sequential Floating Selection (SFFS/SFBS)</td><td className="border border-slate-200 px-3 py-1.5">تغییر تطبیقی تعداد مراحل اصلاحی (افزودن/حذف) با شرط بهبود معیار</td><td className="border border-slate-200 px-3 py-1.5 text-rose-700">خیر</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">Simulated Annealing (SA)</td><td className="border border-slate-200 px-3 py-1.5">پذیرش احتمالی حرکت‌های بدتر در دمای بالا برای خروج از بهینه محلی</td><td className="border border-slate-200 px-3 py-1.5 text-rose-700">در اجرای محدود، خیر</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">Genetic Algorithm (GA)</td><td className="border border-slate-200 px-3 py-1.5">تکامل رشته‌های بیتی (مثل <code>1010</code>) با انتخاب، ترکیب و جهش</td><td className="border border-slate-200 px-3 py-1.5 text-rose-700">خیر</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-[14.5px] text-stone-700">
          <strong>نکته دقیق درباره اسلاید ۲۳:</strong> اسلاید ۲۳ روش‌های Branch &amp; Bound و Best-first را در گروه Complete آورده است. این دسته‌بندی را باید <em>مشروط</em> خواند: Best-first به‌خودی‌خود با توقف زودهنگام تضمینی برای کامل یا بهینه بودن ندارد، و Branch &amp; Bound نیز تنها زمانی بهینه را تضمین می‌کند که کران بالایی/پایینی معتبر (مانند شرط یکنواختی در مسائل کاهشی/افزایشی) برقرار باشد.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۲. ردیابی عددی کامل SFS و SBE، تله حریصانه و روش‌های اصلاحی و تصادفی
        </h2>
        <p>
          بیایید با یک مثال آموزشی شفاف روی چهار ویژگی <code>A, B, C, D</code> و هدف انتخاب دقیقاً <strong>۲ ویژگی</strong> (با امتیاز فرضی CV مدل)، دقیقاً ببینیم <strong>SFS</strong> و <strong>SBE</strong> چطور گام‌به‌گام تصمیم می‌گیرند:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
            <div className="font-bold text-pink-900">الف) Sequential Forward Selection (SFS)</div>
            <p className="text-[13.5px] leading-6">
              از مجموعه تهی <InlineMath math="S=\varnothing" /> آغاز می‌کنیم. در <strong>گام ۱</strong> هر ۴ ویژگی تک‌عضوی را می‌سنجیم و بهترین یعنی <code>B</code> را برمی‌داریم (<InlineMath math="S=\{B\}" />). در <strong>گام ۲</strong> تنها سه ویژگی باقیمانده را به <code>{'{B}'}</code> اضافه می‌کنیم که بهترین ترکیب <code>{'{B, C}'}</code> با امتیاز <code>0.91</code> است و با رسیدن به ۲ ویژگی متوقف می‌شویم:
            </p>
            <div className="grid grid-cols-2 gap-2 text-center font-mono text-xs">
              <table className="border-collapse border border-slate-200">
                <thead className="bg-slate-100 font-sans"><tr><th className="border border-slate-200 px-2 py-1">گام ۱</th><th className="border border-slate-200 px-2 py-1">امتیاز</th></tr></thead>
                <tbody>
                  <tr><td className="border border-slate-200 px-2 py-1">{'{A}'}</td><td className="border border-slate-200 px-2 py-1">0.72</td></tr>
                  <tr className="bg-pink-50 font-bold text-pink-800"><td className="border border-slate-200 px-2 py-1">{'{B}'} ★</td><td className="border border-slate-200 px-2 py-1">0.79</td></tr>
                  <tr><td className="border border-slate-200 px-2 py-1">{'{C}'}</td><td className="border border-slate-200 px-2 py-1">0.74</td></tr>
                  <tr><td className="border border-slate-200 px-2 py-1">{'{D}'}</td><td className="border border-slate-200 px-2 py-1">0.62</td></tr>
                </tbody>
              </table>
              <table className="border-collapse border border-slate-200">
                <thead className="bg-slate-100 font-sans"><tr><th className="border border-slate-200 px-2 py-1">گام ۲</th><th className="border border-slate-200 px-2 py-1">امتیاز</th></tr></thead>
                <tbody>
                  <tr><td className="border border-slate-200 px-2 py-1">{'{B,A}'}</td><td className="border border-slate-200 px-2 py-1">0.83</td></tr>
                  <tr className="bg-pink-50 font-bold text-pink-800"><td className="border border-slate-200 px-2 py-1">{'{B,C}'} ★</td><td className="border border-slate-200 px-2 py-1">0.91</td></tr>
                  <tr><td className="border border-slate-200 px-2 py-1">{'{B,D}'}</td><td className="border border-slate-200 px-2 py-1">0.80</td></tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
            <div className="font-bold text-pink-900">ب) Sequential Backward Elimination (SBE)</div>
            <p className="text-[13.5px] leading-6">
              این بار از کل مجموعه <code>{'{A,B,C,D}'}</code> شروع می‌کنیم (با اعداد مستقل فرضی). در <strong>گام ۱</strong> با حذف هر یک از ۴ ویژگی، بیشترین امتیاز مربوط به باقی ماندن <code>{'{A,B,C}'}</code> (حذف <code>D</code>) است. در <strong>گام ۲</strong> با حذف یکی از ۳ ویژگی، <code>{'{B,C}'}</code> بالاترین امتیاز (<code>0.91</code>) را می‌گیرد و <code>A</code> حذف می‌شود:
            </p>
            <div className="grid grid-cols-2 gap-2 text-center font-mono text-xs">
              <table className="border-collapse border border-slate-200">
                <thead className="bg-slate-100 font-sans"><tr><th className="border border-slate-200 px-2 py-1">پس از حذف</th><th className="border border-slate-200 px-2 py-1">امتیاز</th></tr></thead>
                <tbody>
                  <tr><td className="border border-slate-200 px-2 py-1">{'{B,C,D}'}</td><td className="border border-slate-200 px-2 py-1">0.87</td></tr>
                  <tr><td className="border border-slate-200 px-2 py-1">{'{A,C,D}'}</td><td className="border border-slate-200 px-2 py-1">0.82</td></tr>
                  <tr><td className="border border-slate-200 px-2 py-1">{'{A,B,D}'}</td><td className="border border-slate-200 px-2 py-1">0.85</td></tr>
                  <tr className="bg-pink-50 font-bold text-pink-800"><td className="border border-slate-200 px-2 py-1">{'{A,B,C}'} ★</td><td className="border border-slate-200 px-2 py-1">0.90</td></tr>
                </tbody>
              </table>
              <table className="border-collapse border border-slate-200">
                <thead className="bg-slate-100 font-sans"><tr><th className="border border-slate-200 px-2 py-1">گام ۲</th><th className="border border-slate-200 px-2 py-1">امتیاز</th></tr></thead>
                <tbody>
                  <tr className="bg-pink-50 font-bold text-pink-800"><td className="border border-slate-200 px-2 py-1">{'{B,C}'} ★</td><td className="border border-slate-200 px-2 py-1">0.91</td></tr>
                  <tr><td className="border border-slate-200 px-2 py-1">{'{A,C}'}</td><td className="border border-slate-200 px-2 py-1">0.84</td></tr>
                  <tr><td className="border border-slate-200 px-2 py-1">{'{A,B}'}</td><td className="border border-slate-200 px-2 py-1">0.83</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <p className="text-[15px]">
          <strong>تعداد ارزیابی‌های SFS و تله حریصانه:</strong> در مثال بالا تنها <InlineMath math="4+3=7" /> زیرمجموعه ارزیابی شد! به‌طور کلی تعداد ارزیابی‌های SFS تا انتخاب <InlineMath math="k" /> ویژگی از <InlineMath math="d" /> ویژگی برابر است با{' '}
          <MathHint
            title="اثبات تصاعد حسابی ارزیابی‌های SFS"
            explanation="مجموع d + (d-1) + ... + (d-k+1) یک تصاعد حسابی با k جمله است که با زوج‌سازی گاوس برابر k(2d-k+1)/2 می‌شود."
            mathTopicId="math-pearson-kl-combinatorics"
            mathTopicLabel="فرمول شمارش SFS"
          >
            <InlineMath math="d+(d-1)+\dots+(d-k+1)=\frac{k(2d-k+1)}{2}" />
          </MathHint>
          . دقت کنید این عدد تعداد <em>ارزیابی زیرمجموعه‌ها</em> است نه تعداد <em>fitهای مدل</em>؛ اگر هر ارزیابی با CV پنج‌فولد انجام شود، در همین مثال کوچک <InlineMath math="7 \times 5 = 35" /> بار مدل آموزش داده می‌شود! همچنین محدودیت بزرگ روش حریصانه این است که شاید مجموعه <code>{'{A,D}'}</code> امتیاز واقعی <code>0.95</code> داشته باشد، اما چون <code>B</code> در گام اول برنده شد، SFS هرگز آن را بررسی نمی‌کند! از طرف دیگر SBE چون از کل ویژگی‌ها شروع می‌کند از همان ابتدا تعامل همه ستون‌ها را می‌بیند، اما آموزش مدل با ابعاد اولیه بزرگ ممکن است بسیار پرهزینه باشد و لازم نیست همیشه جواب SFS و SBE یکسان شود.
        </p>
        <p className="text-[15px]">
          <strong>چگونه محدودیت «تصمیم غیرقابل بازگشت» را کمتر کنیم؟</strong> در <strong>SFS ساده</strong> هر ویژگی که وارد شد دیگر حذف نمی‌شود و در <strong>SBE</strong> ویژگی حذف‌شده برنمی‌گردد (پدیده Nesting). برای رفع این مشکل:
        </p>
        <ul className="list-disc pr-6 space-y-1.5 text-[15px]">
          <li><strong>Plus-l Minus-r:</strong> مثلاً در جهت Forward، هر بار <InlineMath math="l=3" /> ویژگی اضافه و سپس <InlineMath math="r=1" /> ویژگی (ضعیف‌ترین عضو فعلی) را حذف می‌کنیم؛ شرط پیشرفت در جهت Forward آن است که <InlineMath math="l &gt; r" /> باشد.</li>
          <li><strong>Floating Selection (SFFS / SFBS):</strong> به‌جای مقادیر ثابت <InlineMath math="l" /> و <InlineMath math="r" />، پس از هر افزودن به‌صورت تطبیقی تا جایی که معیار ارزیابی بهبود یابد، حذف‌های اصلاحی انجام می‌دهد و بدین ترتیب انعطاف بیشتری برای بازنگری دارد.</li>
          <li><strong>Simulated Annealing و Genetic Algorithm:</strong> در Annealing در ابتدای کار (دمای بالا) احتمال پذیرش یک زیرمجموعه کمی ضعیف‌تر وجود دارد تا جست‌وجو از بهینه محلی بیرون بپرد و به‌تدریج با کاهش دما این احتمال کم می‌شود. در Genetic Algorithm هر زیرمجموعه به‌صورت یک رشته بیتی (مثل <code>1010</code>) کدگذاری می‌شود و مجموعه‌های با Fitness بالاتر با عملگرهای انتخاب (Selection)، ترکیب (Crossover) و جهش (Mutation) نسل بعدی را می‌سازند؛ هر دو روش به بودجه محاسباتی، تنظیمات ابرپارامتر و تصادف حساس‌اند.</li>
        </ul>

        <SfsSbeAndLeakagePipelineLab />

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۳. Cross-validation صحیح، Nested CV و جلوگیری از Data Leakage (صفحات ۹، ۱۸، ۲۱ و ۲۷)
        </h2>
        <p>
          <strong>یک اشتباه بسیار رایج اما ویرانگر:</strong> اگر ابتدا روی <em>کل Dataset</em> با استفاده از برچسب‌ها (مثلاً محاسبه MI یا Pearson) ستون‌های برتر را انتخاب کنیم و <em>سپس</em> داده‌ها را به Train و Test تقسیم کنیم (یا Cross-validation اجرا کنیم)، برچسب‌های بخش آزمون در تصمیم‌گیری انتخاب ستون‌ها دخیل بوده‌اند! به این خطا <strong>Data Leakage (نشت داده)</strong> می‌گویند؛ در چنین حالتی حتی اگر طبقه‌بند مستقیماً ردیف‌های Test را ندیده باشد، ارزیابی دیگر مستقل و قابل اعتماد نیست و امتیاز روی داده جدید دنیای واقعی افت شدید خواهد داشت.
        </p>
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 text-[14.5px] space-y-2 leading-7">
          <div className="font-bold text-emerald-950">خط لوله استاندارد و بدون Leakage (گام‌به‌گام):</div>
          <ol className="list-decimal pr-5 space-y-1">
            <li><strong>جداسازی Test دست‌نخورده:</strong> کل Dataset را به دو بخش <code>Development Data</code> و <code>Untouched Test Data</code> تقسیم کنید و تا پایان کار به Test دست نزنید.</li>
            <li><strong>اجرای CV روی داده Development:</strong> در <strong>هر Fold</strong>، انتخاب‌گر ویژگی (و هر پیش‌پردازش یادگیرنده مثل <code>StandardScaler</code>) را <em>فقط</em> با استفاده از Training Fold همان مرحله <code>fit</code> کنید.</li>
            <li><strong>آموزش و ارزیابی Fold:</strong> طبقه‌بند را فقط روی ستون‌های منتخب Training Fold آموزش دهید و سپس Validation Fold را با همان انتخاب‌گر و مقیاس‌گذار تبدیل کرده و امتیاز بگیرید.</li>
            <li><strong>Refit و آزمون نهایی:</strong> پس از انتخاب بهترین پیکربندی (تعداد ویژگی <InlineMath math="k" /> و مدل)، Pipeline کامل را روی کل داده Development برازش دهید و یک بار روی Test نهایی ارزیابی کنید (Test را برای تنظیم دوباره پارامترها استفاده نکنید!).</li>
          </ol>
          <p className="text-[13.5px] text-emerald-900 pt-1">
            <strong>Nested Cross-validation چیست؟</strong> اگر داده کم باشد و نخواهید یک Test جداگانه کنار بگذارید ولی بخواهید عملکرد کل فرایند تنظیم پارامتر و انتخاب ویژگی را بدون سوگیری تخمین بزنید، از دو حلقه تو در تو استفاده می‌کنید: <em>حلقه داخلی</em> برای انتخاب ویژگی/ابرپارامتر و <em>حلقه بیرونی</em> برای تخمین عملکرد تعمیم. به‌خاطر داشته باشید Wrapper و CV خطر Overfitting را کم می‌کنند اما کاملاً حذف نمی‌کنند؛ جست‌وجوی بیش‌ازحد گسترده روی یک CV ثابت می‌تواند به همان CV بیش‌برازش کند!
          </p>
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۴. پیاده‌سازی کامل Python: از صفر با NumPy و مقایسه روش‌ها با scikit-learn (بخش‌های ۲۰ و ۲۱)
        </h2>
        <p>
          کد نخست (بخش ۲۰ جزوه) فقط به <code>NumPy</code> نیاز دارد و ضریب پیرسون، اطلاعات متقابل گسسته و مثال XOR را روی داده‌های این درس محاسبه می‌کند:
        </p>
        <div dir="ltr" className="rounded-xl bg-slate-900 text-slate-100 p-4 text-xs font-mono overflow-x-auto leading-6">
          <pre>{`import numpy as np

def pearson(x, y):
    a = np.asarray(x, dtype=float)
    b = np.asarray(y, dtype=float)
    a = a - a.mean()
    b = b - b.mean()
    denom = np.linalg.norm(a) * np.linalg.norm(b)
    return float(a @ b / denom) if denom > 0 else np.nan

def mutual_information(x, y):
    # فقط برای متغیرهای گسسته؛ برای پیوسته باید binning یا روش مبتنی بر همسایه انجام شود
    x, y = np.asarray(x), np.asarray(y)
    _, xi = np.unique(x, return_inverse=True)
    _, yi = np.unique(y, return_inverse=True)
    table = np.zeros((xi.max() + 1, yi.max() + 1))
    np.add.at(table, (xi, yi), 1)
    p = table / table.sum()
    independent = p.sum(axis=1, keepdims=True) @ p.sum(axis=0, keepdims=True)
    mask = p > 0
    return float(np.sum(p[mask] * np.log2(p[mask] / independent[mask])))

X = np.array([[1, 1, 4], [2, 2, 3], [3, 2, 2], [4, 1, 1]])
y = np.array([0, 0, 1, 1])
for j in range(X.shape[1]):
    print(f'X{j+1}: r={pearson(X[:, j], y):.4f}')

x1 = np.array([0, 0, 1, 1])
x2 = np.array([0, 1, 0, 1])
y_xor = x1 ^ x2
pair = 2 * x1 + x2  # کدگذاری زوج (x1, x2) به چهار حالت 00, 01, 10, 11
print('MI(X1; Y):', mutual_information(x1, y_xor))
print('MI(X2; Y):', mutual_information(x2, y_xor))
print('MI((X1, X2); Y):', mutual_information(pair, y_xor))

# خروجی مورد انتظار:
# X1: r=0.8944 | X2: r=0.0000 | X3: r=-0.8944
# MI(X1; Y): 0.0 | MI(X2; Y): 0.0 | MI((X1, X2); Y): 1.0`}</pre>
        </div>
        <p className="text-[14.5px] text-stone-700">
          <strong>چطور این کد را بخوانیم؟</strong> در <code>pearson</code> ابتدا میانگین هر ستون را کم می‌کنیم تا بردار مرکززدایی‌شده ساخته شود و سپس ضرب داخلی را بر حاصل‌ضرب طول دو بردار تقسیم می‌کنیم (اگر واریانس صفر باشد <code>np.nan</code> برمی‌گردد). در <code>mutual_information</code> جدول فراوانی مشترک را می‌سازیم، به احتمال مشترک <code>p</code> تقسیم می‌کنیم، جدول استقلال <code>p(x)p(y)</code> را با ضرب بیرونی می‌سازیم و فقط روی خانه‌های با احتمال مثبت (<code>mask = p &gt; 0</code>) جمع می‌زنیم تا خطای لگاریتم صفر رخ ندهد؛ دقت کنید روی داده‌های پیوسته منحصربه‌فرد بدون دسته‌بندی قبلی (binning) نباید خام اجرا شود.
        </p>

        <p>
          کد دوم (بخش ۲۱ جزوه) سه رویکرد <strong>Filter</strong>، <strong>Wrapper</strong> و <strong>Embedded (L1)</strong> را در قالب <code>Pipeline</code> امن و بدون Data Leakage روی یک داده مصنوعی (با ۱۲ ویژگی که ۴ تای آن مفید و ۲ تای آن تکراری است) مقایسه می‌کند:
        </p>
        <div dir="ltr" className="rounded-xl bg-slate-900 text-slate-100 p-4 text-xs font-mono overflow-x-auto leading-6">
          <pre>{`import sklearn
from packaging.version import Version
from sklearn.datasets import make_classification
from sklearn.feature_selection import SelectKBest, f_classif, SequentialFeatureSelector, SelectFromModel
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split, StratifiedKFold, cross_val_score
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler

X, y = make_classification(
    n_samples=600, n_features=12, n_informative=4,
    n_redundant=2, random_state=42, shuffle=False
)
X_dev, X_test, y_dev, y_test = train_test_split(
    X, y, test_size=0.25, stratify=y, random_state=42
)
outer_cv = StratifiedKFold(n_splits=4, shuffle=True, random_state=42)
inner_cv = StratifiedKFold(n_splits=3, shuffle=True, random_state=7)

def classifier():
    return LogisticRegression(max_iter=2000, random_state=42)

# تغییر API جریمه L1 در scikit-learn نسخه 1.8 به بعد
l1_options = ({'l1_ratio': 1.0} if Version(sklearn.__version__) >= Version('1.8')
              else {'penalty': 'l1'})

# مقیاس‌گذاری باید داخل برآوردگر Wrapper هم قرار بگیرد تا در CV درونی نشت ندهد
wrapper_estimator = Pipeline([('scale', StandardScaler()), ('clf', classifier())])

models = {
    'Baseline': Pipeline([('scale', StandardScaler()), ('clf', classifier())]),
    'Filter': Pipeline([
        ('select', SelectKBest(f_classif, k=5)),
        ('scale', StandardScaler()), ('clf', classifier())
    ]),
    'Wrapper': Pipeline([
        ('select', SequentialFeatureSelector(
            wrapper_estimator, n_features_to_select=5,
            direction='forward', cv=inner_cv, scoring='accuracy'
        )),
        ('scale', StandardScaler()), ('clf', classifier())
    ]),
    'Embedded': Pipeline([
        ('scale', StandardScaler()),
        ('select', SelectFromModel(LogisticRegression(
            solver='liblinear', C=0.1,
            max_iter=2000, random_state=42, **l1_options
        ), threshold=1e-8)),
        ('clf', classifier())
    ])
}

scores = {}
for name, pipeline in models.items():
    scores[name] = cross_val_score(pipeline, X_dev, y_dev, cv=outer_cv, scoring='accuracy').mean()
    print(f'{name}: CV accuracy = {scores[name]:.3f}')

best_name = max(scores, key=scores.get)
best_model = models[best_name].fit(X_dev, y_dev)
print('Selected method:', best_name)
print('Selected columns:', best_model.named_steps['select'].get_support(indices=True))
print('Final test accuracy:', round(best_model.score(X_test, y_test), 3))

# نمونه خروجی محیط مرجع:
# Baseline: 0.704 | Filter: 0.691 | Wrapper: 0.662 | Embedded: 0.713
# Selected columns: [0 1 2 9 10 11] | Final test accuracy: 0.647`}</pre>
        </div>
        <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4 text-[14.5px] leading-7 space-y-1.5">
          <div className="font-bold text-amber-950">پنج نکته مهم برای فهم خروجی این کد:</div>
          <ul className="list-disc pr-5 space-y-1">
            <li>در بخش <strong>Filter</strong> از <code>f_classif</code> (آماره F آزمون ANOVA، یک معیار تکمیلی غیرموجود در اسلاید) برای مقایسه میانگین کلاس‌ها نسبت به پراکندگی درون کلاس استفاده شده است.</li>
            <li>در بخش <strong>Wrapper</strong>، خود <code>StandardScaler</code> هم داخل <code>wrapper_estimator</code> گذاشته شده تا حتی در CV داخلی هم نشت داده رخ ندهد.</li>
            <li>مقادیر <code>k=5</code> و <code>C=0.1</code> فقط برای نمونه آزمایش انتخاب شده‌اند؛ در پروژه واقعی باید روی داده Development تنظیم شوند و حتی ممکن است L1 با <code>C</code> خیلی کوچک هیچ ستونی را نگه ندارد که باید مدیریت شود.</li>
            <li>خروجی نشان می‌دهد حتی روش Embedded ممکن است چند ستون نویزی (<code>9, 10, 11</code>) را نگه دارد و امتیاز آن در CV (<code>0.713</code>) روی Test نهایی به <code>0.647</code> افت کند؛ این تفاوت یادآوری می‌کند که هیچ روشی تضمین قطعی ندارد و ارزیابی مستقل Test ضروری است.</li>
            <li>در داده‌های نامتوازن به‌جای Accuracy صرف، حتماً معیارهای F1، Recall یا معیار متناسب با هزینه خطا را بررسی کنید.</li>
          </ul>
        </div>
      </div>
    ),
    summaryPoints: [
      <>SFS و SBE روش‌های حریصانه سریع‌اند (<InlineMath math="\frac{k(2d-k+1)}{2}" /> ارزیابی در SFS) ولی بهترین ترکیب سراسری را تضمین نمی‌کنند؛ Plus-l Minus-r و Floating امکان بازنگری می‌دهند و SA و GA جست‌وجوی تصادفی انجام می‌دهند.</>,
      <>برای جلوگیری از Data Leakage، انتخاب ویژگی (و Scaler) حتماً باید داخل Pipeline هر Fold روی داده Training fit شود، نه پیش از تقسیم داده؛ در نبود Test مستقل از Nested CV استفاده می‌شود.</>,
      <>نتیجه آزمایش عملی نشان می‌دهد حتی بهترین امتیاز CV تضمین‌کننده برتری قطعی روی Test یا بازیابی بدون خطای ویژگی‌های مفید نیست.</>,
    ],
  },

  // ==================== LESSON 54: CHEAT SHEET ====================
  {
    id: 'feature-selection-cheat-sheet',
    number: 54,
    title: 'Cheat Sheet: برگه تقلب جامع انتخاب ویژگی (فرمول‌ها، راهنمای انتخاب روش، نکات علمی و مرجع صفحات)',
    groupId: 'feature-selection',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <div className="rounded-xl border border-pink-200 bg-pink-50/70 p-4 text-[15px] text-pink-950 leading-7">
          <strong>مرور سریع شب امتحان و خلاصه جامع فصل انتخاب ویژگی (بخش‌های ۲۲ تا ۲۵ جزوه):</strong> این صفحه تمام فرمول‌های کلیدی، جدول تصمیم «چه زمانی کدام روش را انتخاب کنیم؟»، هشدارهای ظریف علمی اسلایدها و تطبیق کامل بخش‌ها با ۲۷ صفحه PDF را یک‌جا در اختیار شما می‌گذارد.
        </div>

        <div className="rounded-xl border-2 border-pink-300 bg-white p-5 space-y-2 shadow-xs">
          <div className="font-bold text-pink-900 text-base">سه رکن مفهومی و جمله طلایی کل فصل</div>
          <p className="text-[15px]">
            <strong>Relevance</strong> یعنی ویژگی درباره هدف اطلاعات مفید دارد؛ <strong>Redundancy</strong> یعنی اطلاعاتش تکراری و قابل جایگزینی با سایر ویژگی‌هاست؛ و <strong>Interaction</strong> یعنی ارزش یک ویژگی ممکن است تنها در کنار ویژگی‌های دیگر ظاهر شود (مثل XOR). انتخاب ویژگی باید میان این سه موضوع، هزینه/پیچیدگی و عملکرد روی داده ندیده تعادل برقرار کند.
          </p>
          <p className="text-pink-950 font-semibold text-[15px] bg-pink-50/80 rounded-lg px-3 py-2 border border-pink-200">
            قانون طلایی: بهترین ویژگی‌های منفرد لزوماً بهترین مجموعه ویژگی‌ها را تشکیل نمی‌دهند!
          </p>
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۱. Cheat Sheet کامل فرمول‌ها و نمادها (بخش ۲۳ و مرور فرمول‌های فصل)
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100 text-slate-800">
              <tr>
                <th className="border border-slate-200 px-3 py-2 text-right">مفهوم</th>
                <th className="border border-slate-200 px-3 py-2 text-right">فرمول کلیدی</th>
                <th className="border border-slate-200 px-3 py-2 text-right">هدف و نکته محاسباتی</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">ماتریس داده و کاهش بعد</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="X\in\mathbb{R}^{N\times d}\;\longrightarrow\;\mathbb{R}^{N\times d'}\;\;(d'&lt;d)" /></td>
                <td className="border border-slate-200 px-3 py-2">کاهش تعداد ستون‌ها بدون تغییر تعداد نمونه‌ها (<InlineMath math="N" /> ثابت)</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">ضریب همبستگی پیرسون</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="r=\frac{\operatorname{cov}(X,Y)}{\sigma_X\sigma_Y}=\frac{\tilde x^T \tilde y}{\|\tilde x\|\|\tilde y\|}\in[-1,1]" /></td>
                <td className="border border-slate-200 px-3 py-2">قدرت رابطه <strong>خطی</strong>؛ رتبه‌بندی با <InlineMath math="|r|" />؛ در واریانس صفر تعریف‌نشده است</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">آنتروپی (Entropy)</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="H(Y)=-\sum_y p(y)\log_2 p(y)" /></td>
                <td className="border border-slate-200 px-3 py-2">سنجش عدم قطعیت پیش از دیدن ویژگی (برای باینری متعادل = <InlineMath math="1\text{ bit}" />)</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">اطلاعات متقابل (MI)</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="I(X;Y)=H(Y)-H(Y\mid X)=\mathbb{E}\!\left[\log_2\frac{p(X,Y)}{p(X)p(Y)}\right]" /></td>
                <td className="border border-slate-200 px-3 py-2">اطلاعات درباره هدف (خطی و غیرخطی)؛ نامنفی، متقارن، در استقلال کامل صفر</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">واگرایی KL</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="D_{KL}(P\Vert Q)=\sum_x p(x)\log_2\frac{p(x)}{q(x)}" /></td>
                <td className="border border-slate-200 px-3 py-2">اختلاف توزیع <InlineMath math="P" /> از <InlineMath math="Q" /> (نامتقارن؛ همچنین <InlineMath math="I(X;Y)=D_{KL}(P_{X,Y}\Vert P_X P_Y)" />)</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">معیار دوطرفه KL</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="d(k)=D_{KL}(P\Vert Q)+D_{KL}(Q\Vert P)" /></td>
                <td className="border border-slate-200 px-3 py-2">تفکیک دو توزیع شرطی کلاس (اسلاید ۱۳)؛ متقارن ولی متریک هندسی نیست</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">تعداد کل زیرمجموعه‌ها</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="\#\text{subsets}=2^d" /></td>
                <td className="border border-slate-200 px-3 py-2">تعداد تمام ترکیب‌های ممکن از <InlineMath math="d" /> ویژگی (رشد نمایی)</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">انتخاب دقیقاً k ویژگی</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="\binom{d}{k}=\frac{d!}{k!(d-k)!}" /></td>
                <td className="border border-slate-200 px-3 py-2">تعداد زیرمجموعه‌های با اندازه ثابت <InlineMath math="k" /></td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">ارزیابی‌های SFS تا k ویژگی</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="\sum_{j=0}^{k-1}(d-j)=\frac{k(2d-k+1)}{2}" /></td>
                <td className="border border-slate-200 px-3 py-2">تعداد ارزیابی زیرمجموعه در SFS (برای کل fitهای CV در تعداد Fold ضرب شود)</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">یکنواختی MI مجموعه‌ها</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="I((S,X);Y)=I(S;Y)+I(X;Y\mid S)\ge I(S;Y)" /></td>
                <td className="border border-slate-200 px-3 py-2">علت گرایش برخی معیارهای Filter به مجموعه‌های بزرگ بدون محدودیت <InlineMath math="k" /></td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">Embedded با جریمه L1</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="\mathcal{L}(w,b)+\lambda\sum_{j=1}^d |w_j|" /></td>
                <td className="border border-slate-200 px-3 py-2">جریمه مجموع قدرمطلق ضرایب و امکان دقیقاً صفر شدن وزن‌ها (نیازمند Scaling)</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">معیار آموزشی تفکیک‌پذیری</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="J=\frac{(\mu_A-\mu_B)^2}{s_A^2+s_B^2}" /></td>
                <td className="border border-slate-200 px-3 py-2">سنجش فاصله بین کلاس‌ها نسبت به پراکندگی درون آن‌ها (الهام از Fisher LDA)</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۲. چه زمانی کدام روش را انتخاب کنیم؟ (بخش ۲۲، صفحات ۲۵ و ۲۷)
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100 text-slate-800">
              <tr>
                <th className="border border-slate-200 px-3 py-2 text-right">وضعیت مسئله</th>
                <th className="border border-slate-200 px-3 py-2 text-right">نقطه شروع مناسب</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border border-slate-200 px-3 py-1.5">تعداد ویژگی بسیار زیاد نسبت به نمونه‌ها (<InlineMath math="d/N" /> بزرگ)</td><td className="border border-slate-200 px-3 py-1.5 font-semibold">Filter ساده و Regularization</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5">رابطه غیرخطی تک‌ویژگی (مثلاً <InlineMath math="Y=X^2" />)</td><td className="border border-slate-200 px-3 py-1.5 font-semibold">Mutual Information به‌جای اتکای صرف به Pearson</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5">احتمال تعامل میان ویژگی‌ها (Interaction مثل XOR)</td><td className="border border-slate-200 px-3 py-1.5 font-semibold">Multivariate Filter یا Wrapper با مدل غیرخطی مناسب</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5">تعداد ویژگی محدود و Classifier مشخص</td><td className="border border-slate-200 px-3 py-1.5 font-semibold">Wrapper (مانند SFS/SBE) همراه با اعتبارسنجی</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5">مدل خطی و نیاز به انتخاب خودکار ضمن آموزش</td><td className="border border-slate-200 px-3 py-1.5 font-semibold">Embedded با جریمه L1 (پس از استانداردسازی)</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5">نیاز به حفظ معنای واقعی ستون‌ها</td><td className="border border-slate-200 px-3 py-1.5 font-semibold">Feature Selection به‌جای Feature Extraction</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-[15px]">
          <strong>هیچ روش Universally Best وجود ندارد:</strong> اگر <InlineMath math="d/N" /> بزرگ باشد، روش ساده Univariate ممکن است به دلیل هزینه و خطای تخمین کمتر از جست‌وجوی پیچیده Multivariate بهتر عمل کند؛ اما اگر داده کافی و تعامل مهم وجود داشته باشد، بررسی ترکیبی مجموعه‌ها ارزش بیشتری دارد.
        </p>

        <FeatureSelectionCheatSheetLab />

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۳. نکات دقت علمی، تطبیق کامل با صفحات PDF و منابع اصلی (بخش ۲۵)
        </h2>
        <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4 text-[14px] leading-7 space-y-1.5">
          <p className="font-bold text-amber-950">موارد کلیدی برای جلوگیری از برداشت‌های اشتباه از ساده‌سازی‌های اسلایدها:</p>
          <ul className="list-disc pr-5 space-y-1">
            <li><strong>صفحه ۶:</strong> افزایش نسبت نمونه‌ها به پارامترها اغلب به تعمیم کمک می‌کند، اما تضمین همگانی نیست.</li>
            <li><strong>صفحه ۱۰:</strong> برای رتبه‌بندی شدت همبستگی خطی باید از قدر مطلق <InlineMath math="|r|" /> یا <InlineMath math="r^2" /> استفاده کرد؛ برای ویژگی ثابت پیرسون تعریف نشده است.</li>
            <li><strong>صفحه ۱۳:</strong> برابری توزیع‌های شرطی دو کلاس تنها بی‌فایده بودن <em>تک‌ویژگی</em> را نشان می‌دهد نه بی‌فایده بودن در ترکیب؛ همچنین <InlineMath math="d(k)" /> متقارن است اما لزوماً متریک هندسی نیست.</li>
            <li><strong>صفحه ۱۴:</strong> همبستگی بالا دقیقاً به معنای Redundancy کامل نیست (مانند دو ویژگی با سیگنال مشترک و نویز مستقل).</li>
            <li><strong>صفحات ۲۳–۲۴:</strong> بهینه بودن روش‌های Complete مشروط به نحوه جست‌وجو، اعتبار کران در Branch &amp; Bound و نبود توقف زودهنگام در Best-first است.</li>
            <li><strong>صفحه ۲۷:</strong> Cross-validation تضمین نمی‌کند Wrapper دچار Overfitting نشود، و هیچ تضمینی نیست Wrapper همیشه Accuracy بالاتری از Filter بدهد؛ همچنین برخی معیارهای Filter یکنواخت نیستند.</li>
          </ul>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs border-collapse border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100 text-slate-800">
              <tr>
                <th className="border border-slate-200 px-3 py-1.5 text-right">صفحات PDF</th>
                <th className="border border-slate-200 px-3 py-1.5 text-right">مبحث اسلاید</th>
                <th className="border border-slate-200 px-3 py-1.5 text-right">جایگاه در این اپلیکیشن</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border border-slate-200 px-3 py-1">۱ تا ۷</td><td className="border border-slate-200 px-3 py-1">تعریف مسئله، نمادها، Selection در برابر Extraction، کنترل Overfitting و شکل SVM</td><td className="border border-slate-200 px-3 py-1">درس ۵۰ (بخش‌های ۱ تا ۳)</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1">۸، ۹ و ۲۰</td><td className="border border-slate-200 px-3 py-1">نقش ویژگی‌ها، دسته‌بندی Filter/Wrapper/Embedded و Univariate Filter</td><td className="border border-slate-200 px-3 py-1">درس ۵۰ (بخش ۴) و درس ۵۲</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1">۱۰ تا ۱۵</td><td className="border border-slate-200 px-3 py-1">Pearson، Mutual Information، KL Divergence دوطرفه، Redundancy و XOR</td><td className="border border-slate-200 px-3 py-1">درس ۵۱ (بخش‌های ۱ تا ۴)</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1">۱۶ تا ۲۲ و ۲۷</td><td className="border border-slate-200 px-3 py-1">فضای <InlineMath math="2^d" />، چرخه ۴مرحله‌ای، Filter در برابر Wrapper، Embedded L1 و ۴ معیار Filter</td><td className="border border-slate-200 px-3 py-1">درس ۵۲ (بخش‌های ۱ تا ۳)</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1">۲۳–۲۴ و ۹/۱۸/۲۱/۲۷</td><td className="border border-slate-200 px-3 py-1">استراتژی‌های جست‌وجو (SFS/SBE/Floating/SA/GA)، Leakage، CV و کد Python</td><td className="border border-slate-200 px-3 py-1">درس ۵۳ (بخش‌های ۱ تا ۴)</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1">۲۵، ۲۶ و ۲۷</td><td className="border border-slate-200 px-3 py-1">راهنمای انتخاب روش، منابع اصلی و نکات علمی نهایی</td><td className="border border-slate-200 px-3 py-1">همین برگه (درس ۵۴ · Cheat Sheet)</td></tr>
            </tbody>
          </table>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-[13.5px] leading-6 space-y-1">
          <div className="font-bold text-slate-900">منابع اصلی معرفی‌شده در اسلاید ۲۶:</div>
          <ul className="list-disc pr-5 space-y-0.5" dir="ltr">
            <li>I. Guyon &amp; A. Elisseeff, <em>An Introduction to Variable and Feature Selection</em>, JMLR 3, 1157–1182, 2003.</li>
            <li>S. Theodoridis &amp; K. Koutroumbas, <em>Pattern Recognition</em>, 4th ed., 2008, Chapter 5.</li>
            <li>H. Liu &amp; L. Yu (2002), Feature Selection reference cited in the lecture slides.</li>
          </ul>
          <p className="text-[12.5px] text-slate-600 pt-1">
            پیشنهاد مرور: ابتدا مثال‌های دستی Pearson، MI، KL و SFS/SBE را یک بار روی کاغذ تکرار کنید و سپس نکات Data Leakage و جدول تصمیم بخش ۲۲ را مرور نمایید.
          </p>
        </div>
      </div>
    ),
    summaryPoints: [
      <>کل انتخاب ویژگی حول تعادل میان <strong>Relevance</strong>، <strong>Redundancy</strong>، <strong>Interaction</strong> و جلوگیری از <strong>Data Leakage</strong> می‌چرخد.</>,
      <>برای رابطه خطی از <InlineMath math="|r|" />، برای وابستگی غیرخطی از <InlineMath math="I(X;Y)" />، در <InlineMath math="d/N" /> بزرگ از Filter ساده یا L1، و در ابعاد محدود با تعامل از Wrapper با CV درونی استفاده کنید.</>,
      <>همواره به خاطر بسپارید: هیچ روشی به‌طور مطلق برتر نیست و بهترین ویژگی‌های منفرد لزوماً بهترین زیرمجموعه را نمی‌سازند.</>,
    ],
  },
];
