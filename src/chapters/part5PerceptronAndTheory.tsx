import React from 'react';
import { Lesson } from './types';
import { InlineMath, MathBlock } from '../components/MathText';
import { MathHint } from '../components/MathHint';
import { CheatSheetCardDeck } from '../components/CheatSheetCardDeck';
import {
  EssenceAndExamplesExplorer,
  ParadigmAndFeedbackComparator,
  TargetToHypothesisFlowDiagram,
  PerceptronHyperplaneSimulator,
  PlaStepByStepSimulator,
  HandwrittenDigitFeatureSimulator,
} from '../components/diagrams/PerceptronAndTheoryDiagrams';

export const part5Lessons: Lesson[] = [
  {
    id: 'ml-essence-and-paradigms',
    number: 15,
    title: 'ذات یادگیری ماشین، پارادایم‌ها و امکان‌پذیری',
    groupId: 'perceptron-theory',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <p>
          در بخش‌های اول تا چهارم با مفاهیم پایه، رگرسیون خطی و مدل احتمالاتی آشنا شدیم. در این فصل نگاه دقیق‌تر و جامع‌تری به <strong>تعریف رسمی، ذات یادگیری ماشین، ساختار داده‌ها، پارادایم‌های یادگیری و مبانی نظری امکان‌پذیری یادگیری</strong> می‌اندازیم تا مسیرمان برای ورود به مدل‌های طبقه‌بندی مانند <strong>پرسپترون</strong> کاملاً روشن شود.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۱. مقدمه و جایگاه یادگیری ماشین در هوش مصنوعی
        </h2>
        <p>
          <strong>هوش مصنوعی (Artificial Intelligence یا AI)</strong> به عنوان یک حوزه کلان و گسترده، به دنبال خلق سیستم‌ها و ماشین‌هایی است که بتوانند وظایف نیازمند به هوش انسانی را انجام دهند. در این میان، <strong>یادگیری ماشین (Machine Learning یا ML)</strong> نخست به عنوان شاخه‌ای تخصصی از هوش مصنوعی متولد شد؛ اما امروزه اهمیت آن فراتر رفته و به عنوان رویکردی ترجیحی و پایه‌ای برای حل مسائل در سایر زیرشاخه‌های حیاتی هوش مصنوعی شناخته می‌شود.
        </p>
        <p>
          امروزه حوزه‌های پیشرفته‌ای نظیر <strong>بینایی ماشین (Computer Vision)</strong>، <strong>تشخیص گفتار (Speech Recognition)</strong>، <strong>پردازش زبان طبیعی (NLP)</strong> و <strong>رباتیک (Robotics)</strong> به‌شدت به یادگیری ماشین وابسته هستند. در واقع، یادگیری ماشین موتور محرک اصلی پیشرفت‌های چشمگیر اخیر در بینایی ماشین و پردازش زبان طبیعی به شمار می‌رود؛ زیرا به جای برنامه‌نویسی صریح و قانون‌محور، سیستم‌ها را قادر می‌سازد تا از طریق مواجهه با داده‌ها، الگوها را کشف کرده و استدلال کنند.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۲. تعریف رسمی تام میچل و مفهوم تجربه
        </h2>
        <p>
          برای اینکه بدانیم یک مسئله یا سیستم واقعاً «یاد می‌گیرد» یا خیر، به یک چارچوب علمی دقیق نیاز داریم. در سال ۱۹۹۸، <strong>تام میچل (Tom Mitchell)</strong> تعریف استاندارد و کلاسیک یادگیری ماشین را ارائه داد:
        </p>
        <div className="rounded-xl border border-cyan-200 bg-cyan-50/50 p-5 text-[15.5px] text-slate-800 leading-8">
          «یک برنامه کامپیوتری زمانی گفته می‌شود که از <strong>تجربه (<InlineMath math="E" /> - Experience)</strong> نسبت به برخی <strong>وظایف (<InlineMath math="T" /> - Task)</strong> و <strong>معیار کارایی (<InlineMath math="P" /> - Performance measure)</strong> یاد می‌گیرد، که کارایی آن در انجام وظیفه <InlineMath math="T" />، که با معیار <InlineMath math="P" /> اندازه‌گیری می‌شود، با تجربه <InlineMath math="E" /> بهبود یابد.»
        </div>
        <p>این تعریف سه رکن اساسی را مشخص می‌کند:</p>
        <ul className="list-disc pr-6 space-y-2">
          <li>
            <strong>وظیفه (<InlineMath math="T" />):</strong> کاری که سیستم قرار است انجام دهد (مانند دسته‌بندی ایمیل‌ها).
          </li>
          <li>
            <strong>تجربه (<InlineMath math="E" />):</strong> فرآیند یا داده‌هایی که سیستم از طریق آن‌ها آموزش می‌بیند (مانند مشاهده برچسب‌گذاری‌های کاربر بر روی ایمیل‌ها). پیش‌فرض بنیادین یادگیری در تعریف تجربه عبارت است از: <em>«استفاده از مجموعه‌ای از مشاهدات (Observations) برای کشف یک فرآیند زیربنایی و پنهان (Underlying Process).»</em>
          </li>
          <li>
            <strong>معیار کارایی (<InlineMath math="P" />):</strong> معیاری کمی برای سنجش میزان موفقیت مدل (مانند درصد ایمیل‌هایی که به درستی دسته‌بندی شده‌اند).
          </li>
        </ul>
        <p>
          هدف نهایی در این فرآیند، استفاده از داده‌های مشاهده‌شده برای گسترش و تصمیم‌گیری بهتر (<strong>Generalization</strong>) در مواجهه با داده‌های جدید و دیده‌نشده است.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۳. ذات یادگیری ماشین و مثال‌های دنیای واقعی
        </h2>
        <p>شکل‌گیری و کاربرد یادگیری ماشین در یک مسئله، نیازمند وجود <strong>سه شرط بنیادین</strong> است:</p>
        <ol className="list-decimal pr-6 space-y-2">
          <li>
            <strong>وجود یک الگو (A pattern exists):</strong> اگر هیچ نظم یا رابطه‌ای در داده‌ها وجود نداشته باشد، یادگیری معنایی نخواهد داشت.
          </li>
          <li>
            <strong>عدم آگاهی ریاضیاتی صریح (We do not know it mathematically):</strong> اگر بتوانیم رابطه پدیده‌ها را به سادگی و به صورت دقیق با فرمول‌های ریاضیِ شناخته‌شده یا تحلیل‌های سنتی فرموله کنیم، نیازی به یادگیری ماشین نخواهد بود.
          </li>
          <li>
            <strong>در دسترس بودن داده‌ها (We have data on it):</strong> یادگیری ماشین فرآیندی داده‌محور است؛ بنابراین وجود حجم مناسبی از داده‌های تاریخی یا نمونه برای کشف الگو الزامی است.
          </li>
        </ol>

        <p>در جزوه، سه مثال ملموس از دنیای واقعی بررسی شده است (در کاوشگر زیر هر سه را ببینید):</p>
        <ul className="list-disc pr-6 space-y-2">
          <li>
            <strong>الف) سیستم فیلتر هرزنامه (Spam Filter):</strong> وظیفه (<InlineMath math="T" />) دسته‌بندی ایمیل‌ها به هرز (Spam) یا غیرهرز (Not Spam)؛ تجربه (<InlineMath math="E" />) تماشای برچسب‌هایی که کاربر به ایمیل‌ها می‌زند؛ معیار کارایی (<InlineMath math="P" />) نسبت یا تعداد ایمیل‌هایی که به درستی و بدون خطا دسته‌بندی شده‌اند.
          </li>
          <li>
            <strong>ب) پیش‌بینی قیمت مسکن (Housing Price Prediction):</strong> تخمین قیمت خانه بر اساس مساحت آن بر حسب فوت مربع (برگرفته از اسلایدهای پروفسور اندرو انگ در دانشگاه استنفورد). محور افقی مساحت (<InlineMath math="\text{Size in feet}^2" />) و محور عمودی قیمت به هزار دلار (<InlineMath math="\text{Price (\$) in 1000's}" />) است که یک روند صعودی پیوسته را نشان می‌دهند.
          </li>
          <li>
            <strong>پ) اعتبارسنجی وام بانکی (Bank Loan Approval):</strong> متقاضی فرمی شامل اطلاعاتی نظیر <em>سن، جنسیت، حقوق سالانه، سابقه سکونت در محل، سابقه شغلی و بدهی فعلی</em> را پر می‌کند و سیستم با تحلیل این ویژگی‌ها خروجی تایید یا رد درخواست وام را صادر می‌کند.
          </li>
        </ul>

        <EssenceAndExamplesExplorer />

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۴. پارادایم‌های یادگیری، ساختار بازخورد و ماتریس داده‌ها
        </h2>
        <p>
          بر اساس نوع مشاهدات و بازخوردی که به سیستم داده می‌شود، یادگیری ماشین به سه دسته اصلی و چند زیرشاخه مهم تقسیم می‌شود:
        </p>
        <ul className="list-disc pr-6 space-y-2.5">
          <li>
            <strong>۱) یادگیری نظارت‌شده (Supervised Learning):</strong> ورودی شامل <InlineMath math="N" /> (یا <InlineMath math="m" />) جفت داده ورودی-خروجی برچسب‌دار به شکل{' '}
            <InlineMath math="\mathcal{D} = \{(x^{(1)}, y^{(1)}), \dots, (x^{(N)}, y^{(N)})\}" /> است و بازخورد آن از نوع <span dir="ltr" className="font-mono text-sm">(input, correct output)</span> می‌باشد. هدف، یادگیری نگاشت از <InlineMath math="x" /> به <InlineMath math="y" /> است و ماهیت متغیر هدف <InlineMath math="y" /> دو حالت می‌سازد:
            <ul className="list-circle pr-6 mt-1.5 space-y-1">
              <li>
                <strong>رگرسیون (Regression):</strong> پیش‌بینی متغیر هدف <em>پیوسته</em> (مانند قیمت مسکن در یک بازه یا <InlineMath math="y \in [0, 1]" /> یا مقادیر اعشاری بزرگ).
              </li>
              <li>
                <strong>دسته‌بندی (Classification):</strong> پیش‌بینی متغیر هدف <em>گسسته</em> یا طبقه‌ای (مانند تشخیص گربه <InlineMath math="0" /> و سگ <InlineMath math="1" /> بر اساس وزن، یا <InlineMath math="y \in \{1, 2, \dots, C\}" />).
              </li>
            </ul>
          </li>
          <li>
            <strong>۲) یادگیری بدون نظارت (Unsupervised Learning):</strong> ورودی فقط شامل بردارهای بدون برچسب{' '}
            <InlineMath math="\mathcal{D} = \{x^{(1)}, \dots, x^{(N)}\}" /> است (پاسخ صحیح نداریم). هدف، کشف ساختارها و الگوهای درونی داده‌ها مانند <strong>خوشه‌بندی (Clustering)</strong> است؛ مثلاً دسته‌بندی اسناد بر اساس شباهت در سایت گوگل نیوز، بخش‌بندی مشتریان بازار (Market Segmentation)، تحلیل شبکه‌های اجتماعی، و تقسیم داده‌ها بدون برچسب از پیش تعیین‌شده به خوشه‌هایی مانند Type I، Type II و Type III.
          </li>
          <li>
            <strong>۳) یادگیری تقویتی (Reinforcement Learning):</strong> بازخوردها به صورت <em>جزئی و غیرمستقیم (Indirect)</em> و در قالب <span dir="ltr" className="font-mono text-sm">(input, some output, a grade of reward for this output)</span> هستند و هیچ برچسب درستی وجود ندارد. معمولاً نیاز به یک توالی از تصمیمات دارد (مانند بازی تخته نرد یا شطرنج) که به سیستم در ازای حرکات، <strong>پاداش (Reward)</strong> داده می‌شود تا یک <strong>خط‌مشی (Policy)</strong> و توابع مطلوبیت (Utility Functions) را یاد بگیرد.
          </li>
          <li>
            <strong>۴) سایر پارادایم‌ها:</strong> شامل یادگیری نیمه‌نظارت‌شده (Semi-supervised Learning)، یادگیری فعال (Active Learning)، یادگیری آنلاین (Online Learning) و غیره.
          </li>
        </ul>

        <p>
          <strong>ساختار ماتریسی داده‌ها در یادگیری نظارت‌شده:</strong> به طور سنتی، داده‌ها در یادگیری ماشین به شکل یک{' '}
          <MathHint
            title="ارتباط جدول داده‌ها با ماتریس طراحی X"
            explanation={
              <>
                همان‌طور که در درس‌های رگرسیون چندمتغیره دیدیم، تمام سطرها و ستون‌های جدول داده در یک ماتریس <InlineMath math="X" /> با سطرهایی برابر تعداد نمونه‌ها (<InlineMath math="N" /> یا <InlineMath math="m" />) و ستون‌هایی برابر تعداد ویژگی‌ها (<InlineMath math="d" /> یا <InlineMath math="n" />) ذخیره می‌شوند.
              </>
            }
            mathTopicId="math-vectors-matrices"
            mathTopicLabel="بردارها و ضرب داخلی"
          >
            ماتریس یا جدول
          </MathHint>{' '}
          در نظر گرفته می‌شوند:
        </p>
        <ul className="list-disc pr-6 space-y-1.5">
          <li>
            <strong>ستون‌ها (<InlineMath math="x_1, x_2, \dots, x_d" />):</strong> نمایانگر ویژگی‌ها، صفت‌ها یا ابعاد (Features / Attributes / Dimensions).
          </li>
          <li>
            <strong>سطرها (<InlineMath math="\text{Sample } 1" /> تا <InlineMath math="\text{Sample } N" />):</strong> نمایانگر نمونه‌ها، داده‌ها یا مشاهدات (Data points / Instances / Examples / Samples).
          </li>
          <li>
            <strong>ستون نهایی (<InlineMath math="y" />):</strong> برچسب یا متغیر هدف (Target / Outcome / Response / Label).
          </li>
        </ul>
        <p className="text-[14.5px] text-slate-600">
          <em>نکته مهم:</em> فرض اینکه داده‌ها حتماً بردارهایی در یک فضای <InlineMath math="d" />-بعدی هستند، معمولاً برای اهداف آموزشی و تصویرسازی انجام می‌شود و در دنیای واقعی همیشه این‌گونه محدود نیست.
        </p>

        <ParadigmAndFeedbackComparator />

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۵. آیا یادگیری امکان‌پذیر است؟ تعمیم‌پذیری و سه گام اصلی
        </h2>
        <p>
          یک پرسش عمیق نظری وجود دارد: <strong>آیا یادگیری اصلاً امکان‌پذیر است (Is Learning Feasible?)</strong>
        </p>
        <ul className="list-disc pr-6 space-y-2">
          <li>
            <strong>یک اصل بنیادی:</strong> یادگیری یک تابع ناشناخته به صورت <strong>قطعی و مطلق غیرممکن است!</strong> چرا؟ زیرا تابع می‌تواند در خارج از نقاط داده‌ای که ما مشاهده کرده‌ایم (مانند یک ماتریس سیاه‌وسفید جدید با برچسب نامعلوم <InlineMath math="f = ?" /> در کاوشگر بالا)، هر مقدار دلخواه دیگری به خود بگیرد.
          </li>
          <li>
            <strong>راه‌حل:</strong> با این حال، یادگیری در <strong>معنای احتمالی (Probabilistic Sense)</strong> کاملاً امکان‌پذیر و قابل‌اعتماد است؛ به کمک نظریه‌های آماری مانند <strong>نظریه واپنیک-چروننکیس (Vapnik-Chervonenkis یا VC)</strong>.
          </li>
        </ul>

        <p>
          <strong>مفهوم تعمیم‌پذیری (Generalization) در برابر حفظ کردن (Memorization):</strong> ما به هیچ وجه به دنبال حفظ کردن طوطی‌وار داده‌های آموزشی نیستیم؛ بلکه هدف کشف الگو و قاعده کلی است. تعمیم‌پذیری یعنی توانایی یک الگوریتم یادگیری برای عملکرد دقیق و صحیح بر روی <strong>نمونه‌های جدید و دیده‌نشده (Unseen Examples)</strong> پس از طی کردن مرحله آموزش.
        </p>

        <p>طراحی و اجرای یک مسئله یادگیری ماشین معمولاً شامل <strong>سه گام اصلی (Main Steps of Learning Tasks)</strong> است:</p>
        <ol className="list-decimal pr-6 space-y-2">
          <li>
            <strong>انتخاب مجموعه فرضیه‌ها یا مشخص‌سازی مدل (Model / Hypothesis Set Selection):</strong> از چه کلاس یا خانواده‌ای از مدل‌ها و نگاشت‌ها (<InlineMath math="\mathcal{H}" />) باید برای داده‌های خود استفاده کنیم؟
          </li>
          <li>
            <strong>یادگیری و بهینه‌سازی (Learning):</strong> یافتن تابع نگاشت <InlineMath math="\hat{f}" /> از میان مجموعه فرضیه‌ها بر اساس داده‌های آموزشی، تعیین{' '}
            <MathHint
              title="تابع خطا یا زیان (Loss / Cost Function)"
              explanation="همان‌طور که در درس ۵ دیدیم، تابع خطا یا زیان معیار ریاضیِ سنجش اشتباه مدل است (مثل میانگین مربعات خطا در رگرسیون) و بهینه‌سازی آن بهترین پارامترها را پیدا می‌کند."
              lessonId="cost-function"
              lessonLabel="تابع هزینه و شهود کمینه‌سازی"
            >
              تابع خطا یا زیان مناسب (Loss Function)
            </MathHint>{' '}
            و انجام بهینه‌سازی روی تابع خطا برای استخراج مدل نهایی <InlineMath math="\hat{f}" />.
          </li>
          <li>
            <strong>ارزیابی (Evaluation):</strong> بررسی اینکه مدل <InlineMath math="\hat{f}" /> تا چه اندازه روی داده‌های دیده‌نشده به خوبی عمل می‌کند (میزان تعمیم‌پذیری) و اطمینان از اینکه خطای مدل روی داده‌های آینده به حداقل ممکن رسیده است.
          </li>
        </ol>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۶. کاربردهای واقعی یادگیری ماشین
        </h2>
        <p>کاربردهای یادگیری ماشین طیف وسیعی از صنایع و حوزه‌های واقعی را پوشش می‌دهد:</p>
        <ul className="list-disc pr-6 space-y-1.5">
          <li>تشخیص چهره، گفتار و کاراکترهای دست‌نویس (Face, speech, handwritten character recognition)</li>
          <li>دسته‌بندی اسناد و رتبه‌بندی در موتورهای جستجوی وب</li>
          <li>تگ‌گذاری خودکار عکس‌ها (Photo tagging)</li>
          <li>برنامه‌های شخصی‌سازی‌شونده یا سیستم‌های توصیه‌گر (Recommender systems مانند نتفلیکس یا آمازون)</li>
          <li>داده‌کاوی پایگاه داده (مانند پرونده‌های پزشکی)</li>
          <li>پیش‌بینی بازار (مانند قیمت سهام یا مسکن)</li>
          <li>زیست‌شناسی محاسباتی (مانند نشانه‌گذاری توالی‌های زیستی)</li>
        </ul>
      </div>
    ),
    summaryPoints: [
      <>طبق تعریف تام میچل (۱۹۹۸)، سیستم از تجربه (<InlineMath math="E" />) در انجام وظیفه (<InlineMath math="T" />) یاد می‌گیرد اگر معیار کارایی (<InlineMath math="P" />) آن با تجربه بهبود یابد.</>,
      <>سه شرط ذات ML: وجود یک الگو، عدم امکان بیان ساده و صریح با فرمول ریاضی، و در دسترس بودن داده‌ها.</>,
      <>یادگیری نظارت‌شده برچسب دارد (رگرسیون پیوسته و دسته‌بندی گسسته)، یادگیری بدون نظارت بدون برچسب است (خوشه‌بندی) و یادگیری تقویتی با پاداش جزئی خط‌مشی می‌آموزد.</>,
      <>یادگیری قطعی ناممکن اما یادگیری احتمالی (نظریه VC) ممکن است؛ هدف نهایی تعمیم‌پذیری (Generalization) است نه حفظ کردن (Memorization).</>,
    ],
  },

  {
    id: 'supervised-framework-and-perceptron',
    number: 16,
    title: 'چارچوب ریاضی نظارت‌شده و طبقه‌بند پرسپترون',
    groupId: 'perceptron-theory',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <p>
          در این درس، ساختار رسمی و ریاضی یادگیری نظارت‌شده را فرمول‌بندی می‌کنیم و سپس نخستین و مشهورترین مدل دسته‌بندی دوتایی یعنی <strong>طبقه‌بند پرسپترون (Perceptron Classifier)</strong> را به شکل کامل و شهودی می‌آموزیم.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۱. مبانی ریاضی و اجزای یادگیری نظارت‌شده
        </h2>
        <p>
          در یادگیری نظارت‌شده، هدف اصلی مدل‌سازی رابطه بین ورودی‌ها و خروجی‌ها با استفاده از جفت‌داده‌های آموزشی برچسب‌دار است. پنج جزء اصلی این چارچوب عبارتند از:
        </p>
        <ul className="list-disc pr-6 space-y-2.5">
          <li>
            <strong>تابع هدف ناشناخته (<MathHint
              title="خواندن نماد نگاشت f : X → Y"
              explanation={
                <>
                  این نماد می‌گوید تابع <InlineMath math="f" /> هر عضو از فضای ورودی <InlineMath math="\mathcal{X}" /> را می‌گیرد و یک خروجی در فضای <InlineMath math="\mathcal{Y}" /> تولید می‌کند.
                </>
              }
              mathTopicId="math-sign-hyperplane"
              mathTopicLabel="تابع نگاشت و تابع علامت"
            >
              <InlineMath math="f : \mathcal{X} \to \mathcal{Y}" />
            </MathHint>):</strong> در دنیای واقعی، یک رابطه پنهان و ایده‌آل وجود دارد که ورودی‌ها را به خروجی‌ها تبدیل می‌کند. ما این تابع واقعی را نمی‌دانیم و نامرئی است.
          </li>
          <li>
            <strong>فضای ورودی (<InlineMath math="\mathcal{X}" />) و فضای خروجی (<InlineMath math="\mathcal{Y}" />):</strong> مجموعه تمام بردارهای ویژگی ممکن (مثلاً <InlineMath math="\mathbb{R}^d" />) و برچسب‌های متناظر (مثلاً <InlineMath math="\{-1, +1\}" />).
          </li>
          <li>
            <strong>مجموعه داده‌های آموزشی (<InlineMath math="\mathcal{D}" />):</strong> نمونه‌های واقعی جمع‌آوری‌شده به صورت زوج‌های ورودی-خروجی:
            <MathBlock math="\mathcal{D} = \left\{(x^{(1)}, y^{(1)}), (x^{(2)}, y^{(2)}), \dots, (x^{(N)}, y^{(N)})\right\}" />
            که در آن <InlineMath math="x^{(n)}" /> (یا <InlineMath math="x^{(i)}" />) بردار ویژگی‌های ورودی نمونه و <InlineMath math="y^{(n)}" /> برچسب یا خروجی واقعی آن است.
          </li>
          <li>
            <strong>مجموعه فرضیه‌ها (<InlineMath math="\mathcal{H}" />):</strong> مجموعه‌ای از تمام فرمول‌ها یا مدل‌های نامزدی که الگوریتم یادگیری مجاز است از بین آن‌ها جستجو کند.
          </li>
          <li>
            <strong>فرضیه نهایی (<InlineMath math="g \approx f" />):</strong> الگوریتم یادگیری از میان مجموعه فرضیه‌ها <InlineMath math="\mathcal{H}" />، مدلی چون <InlineMath math="g" /> را انتخاب می‌کند که بهترین تقریب ممکن را از تابع واقعی ناشناخته <InlineMath math="f" /> ارائه دهد.
          </li>
        </ul>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۲. ساختار راه‌حل در یادگیری ماشین
        </h2>
        <p>
          همان‌طور که در نمودار تعاملی زیر می‌بینید، هر <strong>مدل یادگیری (Learning Model)</strong> از دو بخش اصلی تشکیل شده است:
        </p>
        <ol className="list-decimal pr-6 space-y-2">
          <li>
            <strong>مجموعه فرضیه‌ها (<InlineMath math="\mathcal{H}" />):</strong> خانواده‌ای از توابع یا مدل‌های ریاضی که ساختار رابطه را تعریف می‌کنند (مثلاً تمام خطوط یا ابرصفحه‌های جداکننده).
          </li>
          <li>
            <strong>الگوریتم یادگیری (<InlineMath math="\mathcal{A}" />):</strong> روش یا موتور بهینه‌سازی که با بررسی داده‌های آموزشی <InlineMath math="\mathcal{D}" />، بهترین تابع <InlineMath math="g" /> را از میان مجموعه فرضیه‌ها انتخاب می‌کند.
          </li>
        </ol>

        <TargetToHypothesisFlowDiagram />

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۳. طبقه‌بند پرسپترون و قانون آستانه
        </h2>
        <p>
          <strong>پرسپترون (Perceptron)</strong> یکی از ساده‌ترین و قدیمی‌ترین مدل‌های یادگیری ماشین برای مسائل <strong>دسته‌بندی دوتایی (Binary Classification)</strong> با برچسب‌های <InlineMath math="y \in \{-1, +1\}" /> است.
        </p>
        <ul className="list-disc pr-6 space-y-2">
          <li>
            <strong>ورودی:</strong> بردار ویژگی‌ها به صورت <InlineMath math="x = [x_1, x_2, \dots, x_d]^T" /> در یک فضای <InlineMath math="d" />-بعدی (دقت کنید اینجا <InlineMath math="d" /> همان تعداد ویژگی‌هاست که در درس‌های رگرسیون با <InlineMath math="n" /> نشان می‌دادیم).
          </li>
          <li>
            <strong>قانون تصمیم‌گیری کلاسیک:</strong> اگر{' '}
            <MathHint
              title="یادآوری نماد سیگما برای مجموع وزن‌دار"
              explanation={
                <>
                  عبارت <InlineMath math="\sum_{i=1}^d w_i x_i = w_1 x_1 + w_2 x_2 + \dots + w_d x_d" /> یعنی هر ویژگی را در وزن مربوط به خودش ضرب می‌کنیم و همه را با هم جمع می‌زنیم.
                </>
              }
              mathTopicId="math-sigma-product"
              mathTopicLabel="نماد سیگما و قوانین جمع"
            >
              مجموع وزن‌دار ویژگی‌ها
            </MathHint>{' '}
            از یک آستانه (Threshold) بیشتر شود، خروجی برابر با <InlineMath math="+1" /> (مثلاً تایید وام) و در غیر این صورت برابر با <InlineMath math="-1" /> (مثلاً رد وام) خواهد شد:
          </li>
        </ul>
        <MathBlock math="\text{If } \sum_{i=1}^{d} w_i x_i > \text{threshold} \implies \text{output } +1, \qquad \text{else} \implies -1" />
        <p>
          یا با کمک{' '}
          <MathHint
            title="تابع علامت (sign) چگونه کار می‌کند؟"
            explanation={
              <>
                تابع <InlineMath math="\text{sign}(u)" /> فقط مثبت یا منفی بودن عبارت <InlineMath math="u" /> را می‌سنجد: اگر <InlineMath math="u > 0" /> باشد خروجی <InlineMath math="+1" /> و اگر <InlineMath math="u < 0" /> باشد خروجی <InlineMath math="-1" /> می‌دهد.
              </>
            }
            mathTopicId="math-sign-hyperplane"
            mathTopicLabel="تابع علامت و تبدیل آستانه"
          >
            تابع علامت (<InlineMath math="\text{sign}" />)
          </MathHint>{' '}
          می‌توانیم قانون تصمیم را در یک خط بنویسیم:
        </p>
        <MathBlock math="h(x) = \text{sign}\left(\sum_{i=1}^{d} w_i x_i - \text{Threshold}\right)" />

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۴. ادغام بایاس، فرم برداری و ابرصفحه تصمیم‌گیری
        </h2>
        <p>
          برای اینکه با یک آستانه جداگانه سروکله نزنیم، آستانه را با علامت منفی به عنوان وزن ثابت یا <strong>بایاس (<InlineMath math="w_0 = -\text{Threshold}" />)</strong> وارد مجموعه پارامترها می‌کنیم. آنگاه فرمول خطی فرضیه <InlineMath math="g \in \mathcal{H}" /> به صورت زیر نوشته می‌شود:
        </p>
        <MathBlock math="g(x) = \text{sign}\left(\sum_{i=1}^{d} w_i x_i + w_0\right)" />
        <p>
          اکنون دقیقاً مانند ترفند{' '}
          <MathHint
            title="تشابه کامل با x₀ = 1 در رگرسیون چندمتغیره"
            explanation={
              <>
                در درس ۸ دیدیم با افزودن ویژگی ساختگی <InlineMath math="x_0 = 1" /> به ابتدای بردار ورودی، عبارت <InlineMath math="\theta_0 + \sum \theta_i x_i" /> تبدیل به ضرب داخلی <InlineMath math="\theta^T x" /> می‌شود. در پرسپترون هم به جای <InlineMath math="\theta" /> از بردار وزن <InlineMath math="w" /> استفاده می‌کنیم و همان ضرب داخلی <InlineMath math="w^T x" /> را به دست می‌آوریم!
              </>
            }
            lessonId="multiple-linear-regression"
            lessonLabel="رگرسیون خطی با چند ویژگی"
          >
            رگرسیون چندمتغیره
          </MathHint>
          ، با در نظر گرفتن یک مؤلفه ثابت <InlineMath math="x_0 = 1" /> برای ورودی‌ها و بردار وزن‌ها به شکل زیر:
        </p>
        <MathBlock math="x = [1, x_1, x_2, \dots, x_d]^T, \qquad w = [w_0, w_1, \dots, w_d]^T" />
        <p>فرمول پرسپترون به شکل بسیار فشرده و برداری زیر درمی‌آید:</p>
        <MathBlock math="g(x) = \text{sign}(w^T x)" caption="فرمول برداری فرضیه پرسپترون" />
        <p>
          <strong>تعبیر هندسی:</strong> معادله <InlineMath math="w^T x = 0" /> در فضای ویژگی‌ها یک{' '}
          <MathHint
            title="ابرصفحه (Hyperplane) چیست؟"
            explanation="در فضای دوبعدی یک خط راست، در فضای سه‌بعدی یک صفحه تخت، و در فضاهای با ابعاد بیشتر یک ابرصفحه است که کل فضا را به دو نیمه +1 و -1 تقسیم می‌کند."
            mathTopicId="math-sign-hyperplane"
            mathTopicLabel="ابرصفحه و مرز تصمیم"
          >
            ابرصفحه تصمیم‌گیری (Decision Hyperplane)
          </MathHint>{' '}
          ترسیم می‌کند که دو دسته داده <InlineMath math="+1" /> و <InlineMath math="-1" /> را از یکدیگر تفکیک می‌نماید.
        </p>

        <PerceptronHyperplaneSimulator />
      </div>
    ),
    summaryPoints: [
      <>پنج رکن چارچوب نظارت‌شده: تابع هدف ناشناخته <InlineMath math="f : \mathcal{X} \to \mathcal{Y}" />، فضاهای ورودی و خروجی، داده‌های آموزشی <InlineMath math="\mathcal{D}" />، مجموعه فرضیه‌ها <InlineMath math="\mathcal{H}" /> و فرضیه نهایی <InlineMath math="g \approx f" />.</>,
      <>مدل یادگیری از ترکیب مجموعه فرضیه‌ها (<InlineMath math="\mathcal{H}" />) و الگوریتم یادگیری (<InlineMath math="\mathcal{A}" />) ساخته می‌شود.</>,
      <>در پرسپترون، با تعریف بایاس <InlineMath math="w_0 = -\text{Threshold}" /> و ثابت <InlineMath math="x_0 = 1" />، قانون تصمیم به فرم فشرده <InlineMath math="g(x) = \text{sign}(w^T x)" /> ساده می‌شود.</>,
      <>معادله <InlineMath math="w^T x = 0" /> یک ابرصفحه جداکننده در فضای ویژگی‌هاست که نیمه مثبت را <InlineMath math="+1" /> و نیمه منفی را <InlineMath math="-1" /> دسته‌بندی می‌کند.</>,
    ],
  },

  {
    id: 'pla-and-pocket',
    number: 17,
    title: 'الگوریتم یادگیری پرسپترون (PLA) و الگوریتم پاکت',
    groupId: 'perceptron-theory',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <p>
          در درس قبل دیدیم که پرسپترون با یک بردار وزن <InlineMath math="w" /> فضای ویژگی‌ها را به دو بخش تقسیم می‌کند. اما پرسش اصلی این است: <strong>الگوریتم یادگیری (<InlineMath math="\mathcal{A}" />) چگونه وزن‌های درستِ <InlineMath math="w" /> را از روی داده‌ها پیدا کند؟</strong> پاسخ این پرسش، <strong>الگوریتم یادگیری پرسپترون (PLA)</strong> و نسخه مقاوم‌تر آن یعنی <strong>الگوریتم پاکت (Pocket Algorithm)</strong> است.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۱. شرط همگرایی و مراحل سه گانه الگوریتم PLA
        </h2>
        <p>
          برای <strong>داده‌های خطی تفکیک‌پذیر (Linearly Separable Data)</strong> — یعنی داده‌هایی که دست‌کم یک خط یا ابرصفحه وجود دارد که بتواند دو دسته <InlineMath math="+1" /> و <InlineMath math="-1" /> را بدون هیچ خطایی از هم جدا کند — الگوریتم PLA تضمین می‌کند که وزن‌ها را طوری تنظیم کند که تمام نقاط آموزشی به درستی دسته‌بندی شوند. روند تکرارشونده کار به شرح زیر است:
        </p>
        <ol className="list-decimal pr-6 space-y-2.5">
          <li>
            با مجموعه داده‌های آموزشی برچسب‌دار{' '}
            <InlineMath math="\mathcal{D} = \{(x^{(1)}, y^{(1)}), (x^{(2)}, y^{(2)}), \dots, (x^{(N)}, y^{(N)})\}" /> و یک بردار وزن اولیه (مثلاً بردار صفر یا تصادفی) آغاز می‌کنیم.
          </li>
          <li>
            تا زمانی که داده‌ای به اشتباه دسته‌بندی شود، این چرخه تکرار می‌شود: یک نقطه نادرست مانند <InlineMath math="(x^{(n)}, y^{(n)})" /> را پیدا می‌کنیم که در آن پیش‌بینی مدل با برچسب واقعی مخالف است، یعنی شرط زیر برقرار باشد:
            <MathBlock math="\text{sign}(w^T x^{(n)}) \neq y^{(n)}" />
            سپس بردار وزن‌ها را با استفاده از <strong>قانون به‌روزرسانی پرسپترون</strong> اصلاح می‌کنیم:
            <MathBlock math="w \leftarrow w + y^{(n)} x^{(n)}" caption="یا در فرم گام‌به‌گام: w⁽ᵗ⁺¹⁾ = w⁽ᵗ⁾ + yₙ xₙ" />
          </li>
          <li>
            این چرخه تا آنجا تکرار می‌شود که تمام نقاط داده‌های آموزشی به درستی توسط مدل <InlineMath math="g" /> دسته‌بندی شوند (خطا صفر شود).
          </li>
        </ol>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۲. تفسیر هندسی قانون به روزرسانی وزن‌ها
        </h2>
        <p>
          چرا فرمول ساده{' '}
          <MathHint
            title="جمع برداری در قانون به‌روزرسانی PLA"
            explanation={
              <>
                در جمع دو بردار <InlineMath math="w" /> و <InlineMath math="y^{(n)} x^{(n)}" />، هر مؤلفه <InlineMath math="w_j" /> با <InlineMath math="y^{(n)} x_j^{(n)}" /> جمع می‌شود. این کار جهت بردار <InlineMath math="w" /> را می‌چرخاند تا نقطه اشتباه در سمت درست ابرصفحه قرار بگیرد.
              </>
            }
            mathTopicId="math-sign-hyperplane"
            mathTopicLabel="جمع بردارها و تغییر زاویه"
          >
            <InlineMath math="w \leftarrow w + y^{(n)} x^{(n)}" />
          </MathHint>{' '}
          همیشه خطا را اصلاح می‌کند؟ بیایید هر دو حالت اشتباه را هندسی بررسی کنیم:
        </p>
        <ul className="list-disc pr-6 space-y-2">
          <li>
            <strong>حالت اول (<InlineMath math="y^{(n)} = +1" /> ولی مدل گفته <InlineMath math="-1" />):</strong> این یعنی <InlineMath math="w^T x^{(n)} < 0" /> بوده و زاویه بین <InlineMath math="w" /> و <InlineMath math="x^{(n)}" /> بیش از <InlineMath math="90^\circ" /> است. وقتی با فرمول به <InlineMath math="w" /> مقدار <InlineMath math="+x^{(n)}" /> را اضافه می‌کنیم (<InlineMath math="w + yx" />)، بردار <InlineMath math="w" /> به سمت <InlineMath math="x^{(n)}" /> کشیده می‌شود و زاویه‌شان کوچک‌تر می‌گردد تا <InlineMath math="w^T x^{(n)}" /> مثبت شود!
          </li>
          <li>
            <strong>حالت دوم (<InlineMath math="y^{(n)} = -1" /> ولی مدل گفته <InlineMath math="+1" />):</strong> این یعنی <InlineMath math="w^T x^{(n)} > 0" /> بوده و زاویه بین <InlineMath math="w" /> و <InlineMath math="x^{(n)}" /> کمتر از <InlineMath math="90^\circ" /> است. با اعمال فرمول (<InlineMath math="w - x^{(n)}" />)، بردار <InlineMath math="w" /> از <InlineMath math="x^{(n)}" /> دور می‌شود و زاویه‌شان بزرگ‌تر می‌گردد تا <InlineMath math="w^T x^{(n)}" /> منفی شود!
          </li>
        </ul>
        <p>
          اینکه ضرب داخلی جدید پس از به‌روزرسانی همواره به سمت علامت درست حرکت می‌کند را می‌توان در یک{' '}
          <MathHint
            title="اثبات کوتاه جبری کاهش اشتباه روی نقطه خطادار"
            explanation={
              <>
                <div dir="ltr" className="text-center py-1">
                  <InlineMath math="y^{(n)}(w_{\text{new}}^T x^{(n)}) = y^{(n)}(w + y^{(n)} x^{(n)})^T x^{(n)} = y^{(n)}(w^T x^{(n)}) + (y^{(n)})^2 \|x^{(n)}\|^2" />
                </div>
                <div>چون <InlineMath math="(y^{(n)})^2 = 1" /> و <InlineMath math="\|x^{(n)}\|^2 > 0" /> است، مقدار <InlineMath math="y^{(n)} w^T x^{(n)}" /> همواره افزایش می‌یابد!</div>
              </>
            }
            mathTopicId="math-vectors-matrices"
            mathTopicLabel="ضرب داخلی بردارها"
          >
            اثبات کوتاه ضرب داخلی
          </MathHint>{' '}
          نیز مشاهده کرد.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۳. الگوریتم پاکت برای داده‌های غیرقابل تفکیک خطی
        </h2>
        <p>
          در دنیای واقعی، داده‌ها معمولاً دارای نویز هستند و کاملاً به صورت خطی تفکیک‌پذیر نیستند (یا حتی یک نقطه پرت در سمت اشتباه قرار دارد). در این شرایط چه اتفاقی برای الگوریتم PLA می‌افتد؟
        </p>
        <ul className="list-disc pr-6 space-y-2">
          <li>
            <strong>نوسان PLA:</strong> اگر هیچ خطی با خطای صفر وجود نداشته باشد، الگوریتم PLA هرگز متوقف نمی‌شود و خط جداکننده مدام بین چند نقطه اشتباه <strong>نوسان</strong> می‌کند و ممکن است در لحظه‌ای از یک راه‌حل بسیار خوب به یک خط بد بپرد!
          </li>
          <li>
            <strong>راه‌حل — الگوریتم پاکت (Pocket Algorithm):</strong> نسخه اصلاح‌شده‌ای از پرسپترون برای داده‌های غیرتفکیک‌پذیر خطی است که بهترین بردار وزن به‌دست‌آمده تا آن لحظه (با کمترین تعداد خطا روی داده‌ها) را <strong>«در جیب خود نگه می‌دارد»</strong>. پس از تعداد تکرار مشخص، حتی اگر خطا صفر نشده باشد، به جای آخرین بردار وزن نوسانی، همان بهترین وزن ذخیره‌شده در جیب را به عنوان خروجی برمی‌گرداند.
          </li>
        </ul>

        <PlaStepByStepSimulator />
      </div>
    ),
    summaryPoints: [
      <>الگوریتم PLA تنها زمانی همگرا می‌شود که داده‌ها خطی تفکیک‌پذیر (Linearly Separable) باشند.</>,
      <>در هر گام PLA، برای یک نقطه اشتباه (<InlineMath math="\text{sign}(w^T x^{(n)}) \neq y^{(n)}" />) وزن با فرمول <InlineMath math="w \leftarrow w + y^{(n)} x^{(n)}" /> اصلاح می‌شود.</>,
      <>از نظر هندسی، وقتی <InlineMath math="y=+1" /> است بردار <InlineMath math="w" /> به سمت <InlineMath math="x" /> می‌چرخد و وقتی <InlineMath math="y=-1" /> است از <InlineMath math="x" /> دور می‌شود.</>,
      <>برای داده‌های نویزی و غیرتفکیک‌پذیر، الگوریتم پاکت (Pocket) بهترین وزن دیده‌شده تا کنون را نگه می‌دارد تا دچار نوسان نشود.</>,
    ],
  },

  {
    id: 'digit-recognition-case-study',
    number: 18,
    title: 'مطالعه موردی: تشخیص ارقام دست‌نویس و استخراج ویژگی',
    groupId: 'perceptron-theory',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <p>
          برای اینکه ببینیم تمام مفاهیمی که تا اینجا آموختیم — از نمایش برداری داده‌ها و استخراج ویژگی گرفته تا تفاوت الگوریتم PLA و پاکت — در یک پروژه واقعی چگونه کنار هم قرار می‌گیرند، یک <strong>مطالعه موردی جامع</strong> یعنی <strong>تشخیص ارقام دست‌نویس (Handwritten Digit Recognition)</strong> را بررسی می‌کنیم.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۱. داده‌ها و مساله ورودی خام ۲۵۶ بعدی
        </h2>
        <p>
          <strong>الف) داده‌ها (نمونه‌های برچسب‌دار / Labeled Samples):</strong> مجموعه‌ای از تصاویر سیاه‌وسفید کوچک (مثلاً دیتاست استاندارد <strong>MNIST</strong>) از ارقام ۰ تا ۹ در اختیار داریم که هر تصویر دارای برچسب مشخصی (مثلاً «عدد ۱» یا «عدد ۵») است.
        </p>
        <p>
          <strong>ب) نمایندگی ورودی (Input Representation) — روش ورودی خام:</strong> هر تصویر می‌تواند به عنوان یک بردار بزرگ از پیکسل‌ها در نظر گرفته شود. به طور مشخص، یک تصویر با ابعاد <InlineMath math="16 \times 16" /> پیکسل (با افزودن <InlineMath math="x_0 = 1" /> برای بایاس) منجر به یک بردار ورودی <strong>۲۵۶ بعدی</strong> می‌شود:
        </p>
        <MathBlock math="\text{raw input: } x = (x_0, x_1, x_2, \dots, x_{256})" />
        <p>
          در این حالت، یک مدل خطی ساده نیازمند یادگیری بردار وزن متناظر با <strong>۲۵۷ پارامتر</strong> خواهد بود:
        </p>
        <MathBlock math="\text{linear model: } (w_0, w_1, w_2, \dots, w_{256})" />
        <p>
          استفاده مستقیم از تک‌تک پیکسل‌های خام، ابعاد مسئله را بالا می‌برد، مدل‌سازی خطی را پیچیده و پرهزینه می‌کند و نیاز به داده‌های بسیار بیشتری برای جلوگیری از حفظ کردن (Overfitting) دارد.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۲. استخراج ویژگی: شدت روشنایی و تقارن تصویر
        </h2>
        <p>
          راه‌حل هوشمندانه‌تر <strong>استخراج ویژگی (Feature Extraction)</strong> است: به جای کار کردن با تک‌تک پیکسل‌های خام، اطلاعات مفید، فشرده و متمایزکننده را از تصویر استخراج می‌کنیم و ابعاد را به شدت کاهش می‌دهیم. برای تشخیص دو رقم متفاوت مثل <strong>عدد ۱</strong> و <strong>عدد ۵</strong>، می‌توانیم به جای ۲۵۶ پیکسل، تنها از دو ویژگی معنادار استفاده کنیم:
        </p>
        <ol className="list-decimal pr-6 space-y-2">
          <li>
            <strong>شدت روشنایی یا ضخامت خطوط (<InlineMath math="x_1 : \text{intensity}" />):</strong> میزان جوهر یا نسبت پیکسل‌های تیره در تصویر؛ معمولاً رقم ۵ نسبت به رقم ۱ خطوط و جوهر بیشتری دارد.
          </li>
          <li>
            <strong>تقارن تصویر (<InlineMath math="x_2 : \text{symmetry}" />):</strong> میزان تقارن هندسی تصویر؛ رقم ۱ معمولاً نسبت به رقم ۵ بسیار متقارن‌تر است.
          </li>
        </ol>
        <p>
          با این تبدیل هوشمندانه، بردار ورودی و مدل خطی ما از ۲۵۷ پارامتر به تنها <strong>۳ پارامتر</strong> در یک فضای دوبعدی ساده کاهش می‌یابد:
        </p>
        <MathBlock
          math="x = (x_0, x_1, x_2), \qquad \text{linear model: } (w_0, w_1, w_2)"
          caption="فشرده‌سازی تصویر ۱۶×۱۶ به دو ویژگی کلیدی شدت و تقارن همراه با بایاس"
        />

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۳. تصویرسازی فضا و مقایسه مرز PLA و پاکت
        </h2>
        <p>
          در نمودار فضای دوبعدی ویژگی‌ها، محور افقی شدت (<InlineMath math="x_1" />) و محور عمودی تقارن (<InlineMath math="x_2" />) را نشان می‌دهد. نمونه‌های ارقام مختلف (مانند عدد ۱ با دایره‌های آبی و عدد ۵ با ضربدرهای قرمز) در نقاط متفاوتی از این صفحه پراکنده می‌شوند و یک{' '}
          <MathHint
            title="رابطه ابرصفحه دوبعدی با خط جداکننده"
            explanation={
              <>
                در فضای دوبعدی (<InlineMath math="x_1, x_2" />)، ابرصفحه <InlineMath math="w_0 + w_1 x_1 + w_2 x_2 = 0" /> دقیقاً یک خط راست است که دایره‌های آبی (۱) را از ضربدرهای قرمز (۵) جدا می‌کند.
              </>
            }
            mathTopicId="math-sign-hyperplane"
            mathTopicLabel="ابرصفحه و مرز تصمیم"
          >
            ابرصفحه (خط) جداکننده
          </MathHint>{' '}
          می‌تواند آن‌ها را تفکیک کند.
        </p>
        <ul className="list-disc pr-6 space-y-2">
          <li>
            <strong>الگوریتم پرسپترون (PLA):</strong> از آنجا که همیشه ممکن است برخی ارقام دست‌نویس ۱ و ۵ شبیه هم نوشته شوند (داده‌ها کاملاً تفکیک‌پذیر خطی خالص نباشند)، خط جداکننده PLA ممکن است نوسان کند یا همگرا نشود.
          </li>
          <li>
            <strong>الگوریتم پاکت (Pocket Algorithm):</strong> با نگه داشتن بهترین بردار وزنِ دیده‌شده تا کنون (کمترین خطا روی داده‌های آموزشی) در جیب خود، حتی در حضور چند نمونه دست‌نویس شبیه به هم یا نویزی، بهترین مرز خطی ممکن را با کمترین خطا ارائه می‌دهد.
          </li>
        </ul>

        <HandwrittenDigitFeatureSimulator />
      </div>
    ),
    summaryPoints: [
      <>در تشخیص ارقام دست‌نویس (مانند MNIST)، هر تصویر ۱۶×۱۶ به صورت ورودی خام یک بردار ۲۵۶ بعدی (<InlineMath math="x_0, x_1, \dots, x_{256}" />) با ۲۵۷ وزن می‌سازد.</>,
      <>با استخراج ویژگی (Feature Extraction)، دو ویژگی کلیدیِ شدت روشنایی (<InlineMath math="x_1" />) و تقارن (<InlineMath math="x_2" />) ابعاد مدل را به <InlineMath math="(w_0, w_1, w_2)" /> کاهش می‌دهند.</>,
      <>به دلیل وجود دست‌خط‌های نامتعارف و غیرتفکیک‌پذیر خطی بین ارقام ۱ و ۵، الگوریتم پاکت نسبت به PLA ساده مرز پایدارتر و کم‌خطاتری می‌یابد.</>,
    ],
  },
  {
    id: 'perceptron-theory-cheat-sheet',
    number: 105,
    title: 'Cheat Sheet: برگه تقلب نظریه یادگیری، پرسپترون (PLA) و الگوریتم پاکت',
    groupId: 'perceptron-theory',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <div className="rounded-xl border border-cyan-200 bg-cyan-50/70 p-4 text-[15px] text-cyan-950 leading-7">
          <strong>مرور سریع فصل پنجم (درس‌های ۱۵ تا ۱۸):</strong> چارچوب رسمی یادگیری (<InlineMath math="f, \mathcal{D}, \mathcal{H}, \mathcal{A}, g" />)، امکان‌پذیری احتمالی (VC)، فرمول برداری پرسپترون، قاعده به‌روزرسانی PLA و مقایسه با الگوریتم Pocket و مطالعه موردی MNIST.
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۱. جدول فرمول‌ها و نمادهای چارچوب نظارت‌شده و پرسپترون
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100 text-slate-800">
              <tr>
                <th className="border border-slate-200 px-3 py-2 text-right">مفهوم</th>
                <th className="border border-slate-200 px-3 py-2 text-right">فرمول / نماد</th>
                <th className="border border-slate-200 px-3 py-2 text-right">توضیح و نکته</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">چارچوب یادگیری</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="f:\mathcal{X}\to\mathcal{Y},\; \mathcal{D},\; \mathcal{H},\; \mathcal{A} \implies g \approx f" /></td>
                <td className="border border-slate-200 px-3 py-2">مدل یادگیری ترکیبی از فضای فرضیه <InlineMath math="\mathcal{H}" /> و الگوریتم <InlineMath math="\mathcal{A}" /> است</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">قانون تصمیم پرسپترون</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="g(x) = \text{sign}(w^T x)" /></td>
                <td className="border border-slate-200 px-3 py-2">با <InlineMath math="x_0 = 1" /> و بایاس <InlineMath math="w_0 = -\text{Threshold}" />؛ مرز ابرصفحه <InlineMath math="w^T x = 0" /></td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">شرط خطا در PLA</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="\text{sign}(w^T x^{(n)}) \neq y^{(n)}" /></td>
                <td className="border border-slate-200 px-3 py-2">برچسب‌ها در مجموعه <InlineMath math="\{-1, +1\}" /> هستند تا علامت ضرب خطا را بسنجد</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">به‌روزرسانی PLA</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="w \leftarrow w + y^{(n)} x^{(n)}" /></td>
                <td className="border border-slate-200 px-3 py-2">اثبات اصلاح: <InlineMath math="y^{(n)}(w_{\text{new}}^T x^{(n)}) = y^{(n)}(w^T x^{(n)}) + \|x^{(n)}\|^2" /> افزایش می‌یابد</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">کاهش ابعاد MNIST</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="(w_0,\dots,w_{256}) \longrightarrow (w_0, w_1, w_2)" /></td>
                <td className="border border-slate-200 px-3 py-2">استخراج دو ویژگی شدت روشنایی (<InlineMath math="x_1" />) و تقارن (<InlineMath math="x_2" />) از <InlineMath math="16\times 16" /></td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۲. مقایسه PLA و الگوریتم Pocket
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100 text-slate-800">
              <tr>
                <th className="border border-slate-200 px-3 py-2 text-right">ویژگی</th>
                <th className="border border-slate-200 px-3 py-2 text-right">PLA استاندارد</th>
                <th className="border border-slate-200 px-3 py-2 text-right">الگوریتم پاکت (Pocket)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">داده‌های تفکیک‌پذیر خطی</td><td className="border border-slate-200 px-3 py-1.5">در گام‌های متناهی به خطای صفر همگرا می‌شود</td><td className="border border-slate-200 px-3 py-1.5">به خطای صفر می‌رسد و همان را نگه می‌دارد</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">داده‌های نویزی و غیرتفکیک‌پذیر</td><td className="border border-slate-200 px-3 py-1.5">هرگز متوقف نمی‌شود و بین نقاط نوسان می‌کند</td><td className="border border-slate-200 px-3 py-1.5">بهترین وزن با کمترین خطا تا آن لحظه را ذخیره و برمی‌گرداند</td></tr>
            </tbody>
          </table>
        </div>

        <CheatSheetCardDeck
          cards={[
            {
              id: 'pt-1',
              category: 'امکان‌پذیری',
              title: 'چرا یادگیری قطعی ناممکن ولی احتمالی ممکن است؟',
              summary: 'تابع ناشناخته f در نقاط دیده‌نشده می‌تواند هر مقداری بگیرد (یادگیری قطعی غیرممکن)؛ اما به کمک نظریه VC یادگیری در معنای احتمالی کاملاً ممکن است.',
            },
            {
              id: 'pt-2',
              category: 'هندسه PLA',
              title: 'چرخش بردار وزن w هنگام به‌روزرسانی',
              formula: 'w \\leftarrow w + y^{(n)} x^{(n)}',
              summary: 'اگر y=+1 بود ولی منفی پیش‌بینی شد، w به سمت x می‌چرخد (زاویه کوچک‌تر می‌شود)؛ اگر y=-1 بود، w از x دور می‌شود.',
            },
            {
              id: 'pt-3',
              category: 'ویژگی‌ها',
              title: 'اهمیت Feature Extraction در ارقام ۱ و ۵',
              summary: 'ورودی خام ۱۶×۱۶ با بایاس ۲۵۷ وزن می‌سازد و خطر Overfitting دارد؛ اما دو ویژگی شدت و تقارن فقط ۳ وزن می‌خواهند.',
            },
            {
              id: 'pt-4',
              category: 'تعمیم',
              title: 'سه شرط اصلی وجود ML در مسئله',
              summary: '۱) وجود یک الگو؛ ۲) نبود فرمول ریاضی ساده و صریح برای آن؛ ۳) در دسترس بودن داده‌های کافی.',
            },
          ]}
        />
      </div>
    ),
    summaryPoints: [
      <>یادگیری قطعی ناممکن اما یادگیری در معنای احتمالی (نظریه VC) ممکن است؛ مدل از ترکیب <InlineMath math="\mathcal{H}" /> و <InlineMath math="\mathcal{A}" /> ساخته می‌شود.</>,
      <>پرسپترون <InlineMath math="g(x)=\text{sign}(w^Tx)" /> با قانون <InlineMath math="w \leftarrow w + y^{(n)}x^{(n)}" /> روی داده‌های خطی جداشدنی همگرا می‌شود و در داده‌های نویزی باید از الگوریتم Pocket استفاده کرد.</>,
    ],
  },
];
