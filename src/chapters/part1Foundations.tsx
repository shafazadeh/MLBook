import React from 'react';
import { Lesson } from './types';
import { InlineMath, MathBlock } from '../components/MathText';
import { CheatSheetCardDeck } from '../components/CheatSheetCardDeck';
import {
  ParadigmComparisonDiagram,
  DatasetAnatomyDiagram,
  LearningTypesDiagram,
  LearningLoopDiagram,
} from '../components/diagrams/Topic01to03Diagrams';

export const part1Lessons: Lesson[] = [
  {
    id: 'intro-ml',
    number: 1,
    title: 'مقدمه یادگیری ماشین',
    groupId: 'foundations',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <p>
          تصور کنید می‌خواهید برنامه‌ای بنویسید که با دیدن یک ایمیل تشخیص دهد هرزنامه (Spam) است یا خیر، یا با گرفتن مشخصات یک خانه قیمت آن را تخمین بزند. در برنامه‌نویسی معمولی، شما به عنوان برنامه‌نویس باید تمام قوانین را به صورت شرط‌های دقیق (مثل <span dir="ltr"><code>if / else</code></span>) بنویسید. اما برای تشخیص چهره در یک عکس یا برآورد قیمت خانه در محله‌های گوناگون، تعداد استثناها و قوانین پنهان آن‌قدر زیاد است که نوشتن دستی آن‌ها عملاً غیرممکن می‌شود.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          یادگیری ماشین چیست و چه تفاوتی با برنامه‌نویسی سنتی دارد؟
        </h2>
        <p>
          <strong>یادگیری ماشین (Machine Learning)</strong> راهکاری است که در آن به جای نوشتن مستقیم قوانین توسط انسان، مجموعه‌ای از داده‌ها و پاسخ‌های درست را در اختیار کامپیوتر قرار می‌دهیم تا خودِ کامپیوتر الگوی پنهان میان آن‌ها را کشف کند.
        </p>
        <p>
          به زبان ساده، در برنامه‌نویسی سنتی <strong>داده + قانون</strong> را به برنامه می‌دهیم تا <strong>پاسخ</strong> را تولید کند؛ اما در یادگیری ماشین <strong>داده + پاسخ‌های واقعی</strong> را به الگوریتم می‌دهیم تا خروجی آن یک <strong>مدل (قانونِ کشف‌شده)</strong> باشد. سپس از این مدل برای پیش‌بینی پاسخ داده‌های جدید استفاده می‌کنیم.
        </p>

        <ParadigmComparisonDiagram />

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          اجزای بنیادین یک مسئله یادگیری ماشین
        </h2>
        <p>
          برای آنکه بتوانیم مسائل دنیای واقعی را به زبان ریاضی ترجمه کنیم، از پنج اصطلاح کلیدی استفاده می‌کنیم. فرض کنید جدول اطلاعات چند خانه را جمع‌آوری کرده‌ایم:
        </p>
        <ul className="list-disc pr-6 space-y-2">
          <li>
            <strong>مجموعه داده (Dataset):</strong> کل جدولی که برای آموزش مدل گردآوری شده است.
          </li>
          <li>
            <strong>نمونه (Sample):</strong> هر سطر از جدول که نماینده یک مثال مستقل است (مثلاً مشخصات یک خانه خاص). تعداد کل نمونه‌ها را معمولاً با <InlineMath math="m" /> نمایش می‌دهیم.
          </li>
          <li>
            <strong>ویژگی (Feature):</strong> هر ستون ورودی که یک خصوصیت عددی از نمونه را توصیف می‌کند (مثل متراژ یا تعداد اتاق). ویژگی‌ها را با <InlineMath math="x" /> نشان می‌دهیم.
          </li>
          <li>
            <strong>برچسب (Label):</strong> همان پاسخ یا مقدار هدفی که می‌خواهیم مدل پیش‌بینی کند (مثل قیمت واقعی خانه) و آن را با <InlineMath math="y" /> نمایش می‌دهیم.
          </li>
        </ul>

        <DatasetAnatomyDiagram />

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          مدل، الگوریتم یادگیری، آموزش و استنتاج
        </h2>
        <p>
          این چهار مفهوم اغلب با یکدیگر اشتباه گرفته می‌شوند، اما نقش هرکدام کاملاً متمایز است:
        </p>
        <ul className="list-disc pr-6 space-y-2">
          <li>
            <strong>مدل (Model):</strong> تابع یا فرمول ریاضی است که ورودی‌ها (<InlineMath math="x" />) را می‌گیرد و پیش‌بینی (<InlineMath math="\hat{y}" />) را تولید می‌کند؛ مانند خطی که از میان نقاط عبور می‌دهیم.
          </li>
          <li>
            <strong>الگوریتم یادگیری (Learning Algorithm):</strong> روشی که با بررسی نمونه‌های آموزشی، بهترین تنظیمات (پارامترها) را برای مدل پیدا می‌کند. مدل محصول نهایی است و الگوریتم یادگیری ابزار ساختن آن است.
          </li>
          <li>
            <strong>آموزش (Training):</strong> مرحله‌ای که الگوریتم یادگیری روی داده‌های آموزشی کار می‌کند و پارامترهای مدل را اصلاح می‌کند تا خطا کم شود.
          </li>
          <li>
            <strong>استنتاج (Inference):</strong> مرحله استفاده از مدلِ آموزش‌دیده روی داده‌های جدید و واقعی برای تولید پیش‌بینی (مثلاً پیش‌بینی قیمت خانه‌ای که تازه آگهی شده است).
          </li>
        </ul>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          تعمیم‌پذیری (Generalization)؛ هدف نهایی یادگیری
        </h2>
        <p>
          مدلی که فقط پاسخ داده‌های تکراری جدول آموزش را حفظ کند، هیچ ارزشی ندارد؛ مثل دانشجویی که پاسخ سؤالات جزوه را حفظ کرده اما در امتحان با سؤال جدید درمانده می‌شود. <strong>تعمیم‌پذیری (Generalization)</strong> یعنی توانایی مدل در ارائه پیش‌بینی دقیق برای داده‌های جدیدی که هرگز در مرحله آموزش ندیده است. تمام ریاضیاتی که در فصل‌های آینده می‌خوانیم، در نهایت در خدمت همین هدف است که مدل الگوهای واقعی را یاد بگیرد، نه نویز و جزئیات تصادفی داده آموزشی را.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          مکاتب و رویکردهای اصلی یادگیری ماشین
        </h2>
        <p>
          در طول تاریخ هوش مصنوعی، پژوهشگران از زاویه‌های متفاوتی به مسئله یادگیری نگاه کرده‌اند. آشنایی مختصر با این پنج دیدگاه به شما کمک می‌کند جایگاه روش‌های این کتاب را در تصویر بزرگ‌تر ببینید:
        </p>
        <ul className="list-disc pr-6 space-y-2.5">
          <li>
            <strong>یادگیری استقرایی (Inductive Learning):</strong> استخراج یک قاعده کلی از روی مشاهده مثال‌های جزئی. رگرسیون خطی و درخت‌های تصمیم در این دسته قرار می‌گیرند.
          </li>
          <li>
            <strong>یادگیری پیوندگرا (Connectionist Learning):</strong> الهام‌گرفته از ساختار نورون‌های مغز؛ در این رویکرد شبکه‌هایی از واحدهای ساده به هم متصل می‌شوند و با تنظیم وزن اتصالات یاد می‌گیرند (مبنای شبکه‌های عصبی و یادگیری عمیق).
          </li>
          <li>
            <strong>یادگیری بیزی (Bayesian Learning):</strong> مدل‌سازی عدم‌قطعیت با زبان احتمال؛ در این دیدگاه باورهای اولیه خود را پس از دیدن داده‌های جدید به کمک قضیه بیز به‌روزرسانی می‌کنیم. در فصل‌های ۱۲ تا ۱۴ با ریشه‌های احتمالاتی یادگیری ماشین آشنا خواهید شد.
          </li>
          <li>
            <strong>یادگیری تقویتی (Reinforcement Learning):</strong> یادگیری از طریق تعامل با محیط و دریافت پاداش یا جریمه (مانند رباتی که با آزمون و خطا راه رفتن یا بازی شطرنج را می‌آموزد).
          </li>
          <li>
            <strong>یادگیری تکاملی (Evolutionary Learning):</strong> الهام‌گرفته از انتخاب طبیعی؛ مجموعه‌ای از مدل‌ها با هم رقابت می‌کنند، بهترین‌ها باقی می‌مانند و با ترکیب و جهش تصادفی نسل بعدی را می‌سازند.
          </li>
        </ul>
      </div>
    ),
    summaryPoints: [
      <>در برنامه‌نویسی سنتی قوانین را انسان می‌نویسد، اما در یادگیری ماشین الگوریتم قانون (مدل) را از داده‌ها و پاسخ‌ها کشف می‌کند.</>,
      <>هر سطر جدول داده یک نمونه، ستون‌های ورودی ویژگی (<InlineMath math="x" />) و ستون هدف برچسب (<InlineMath math="y" />) هستند.</>,
      <>مرحله آموزش (Training) برای تنظیم مدل و مرحله استنتاج (Inference) برای پیش‌بینی داده‌های جدید است.</>,
      <>هدف نهایی یادگیری، تعمیم‌پذیری (Generalization) و عملکرد دقیق روی داده‌های دیده‌نشده است، نه حفظ کردن جدول آموزش.</>,
      <>رویکردهای استقرایی، پیوندگرا، بیزی، تقویتی و تکاملی پنج نگاه اصلی به مسئله یادگیری هستند.</>,
    ],
  },
  {
    id: 'types-of-ml',
    number: 2,
    title: 'انواع یادگیری ماشین',
    groupId: 'foundations',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <p>
          همه مسائل یادگیری ماشین یک شکل نیستند. گاهی پاسخ درست را در اختیار داریم و می‌خواهیم از روی آن یاد بگیریم؛ گاهی هیچ برچسبی نداریم و فقط می‌خواهیم ساختار پنهان داده‌ها را کشف کنیم. بر همین اساس، بخش بزرگی از یادگیری ماشین به دو شاخه اصلی تقسیم می‌شود.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          یادگیری نظارت‌شده (Supervised Learning)
        </h2>
        <p>
          در یادگیری نظارت‌شده، برای هر نمونه ورودی <InlineMath math="x^{(i)}" />، برچسب یا پاسخ صحیح <InlineMath math="y^{(i)}" /> نیز در جدول آموزش وجود دارد؛ انگار یک معلم پاسخ درست را کنار هر مثال نوشته است. بسته به اینکه جنس خروجی <InlineMath math="y" /> عددی پیوسته باشد یا دسته‌ای گسسته، این شاخه به دو مسئله اصلی تقسیم می‌شود:
        </p>

        <h3 className="text-lg font-semibold text-stone-900 pt-2">
          ۱. رگرسیون (Regression): پیش‌بینی مقدار پیوسته
        </h3>
        <p>
          زمانی که خروجی یک عدد حقیقی پیوسته باشد (یعنی بین هر دو مقدار ممکن، بی‌نهایت مقدار دیگر وجود داشته باشد)، با مسئله رگرسیون روبه‌رو هستیم. برای مثال، <strong>تخمین قیمت مسکن</strong> بر اساس متراژ یک مسئله رگرسیون است؛ زیرا قیمت خانه می‌تواند ۴.۱ میلیارد، ۴.۲۵ میلیارد یا هر عدد پیوسته دیگری باشد. هدف مدل پیدا کردن منحنی یا خطی است که رابطه ورودی‌ها و این عدد پیوسته را به خوبی تقریب بزند.
        </p>

        <h3 className="text-lg font-semibold text-stone-900 pt-2">
          ۲. دسته‌بندی (Classification): پیش‌بینی برچسب گسسته
        </h3>
        <p>
          زمانی که خروجی به یک مجموعه محدود از دسته‌ها یا کلاس‌های گسسته تعلق داشته باشد، مسئله از نوع دسته‌بندی است. برای مثال، در <strong>تشخیص خوش‌خیم یا بدخیم بودن تومور</strong> بر اساس اندازه تومور و سن بیمار، خروجی فقط یکی از دو وضعیت گسسته است: <InlineMath math="y \in \{0, 1\}" /> (مثلاً <InlineMath math="0" /> به معنای خوش‌خیم و <InlineMath math="1" /> به معنای بدخیم). عدد بین ۰ و ۱ مثل <InlineMath math="0.4" /> در پاسخ نهایی معنا ندارد، چون تومور یا خوش‌خیم است یا بدخیم.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          فضای ویژگی (Feature Space) و مرز تصمیم (Decision Boundary)
        </h2>
        <p>
          اگر هر نمونه داده را بر اساس ویژگی‌هایش روی یک دستگاه مختصات رسم کنیم، به آن فضا <strong>فضای ویژگی (Feature Space)</strong> می‌گوییم. مثلاً اگر دو ویژگی (اندازه تومور و سن بیمار) داشته باشیم، هر بیمار به یک نقطه در صفحه دوبعدی تبدیل می‌شود.
        </p>
        <p>
          در مسائل دسته‌بندی، الگوریتم یادگیری خط یا منحنی‌ای در فضای ویژگی رسم می‌کند که کلاس‌های مختلف را از هم جدا کند. به این مرز جداکننده <strong>مرز تصمیم (Decision Boundary)</strong> می‌گوییم: هر نقطه جدیدی که در یک سمت مرز بیفتد به عنوان خوش‌خیم و هر نقطه‌ای در سمت دیگر به عنوان بدخیم پیش‌بینی می‌شود.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          یادگیری بدون نظارت (Unsupervised Learning) و خوشه‌بندی
        </h2>
        <p>
          در یادگیری بدون نظارت، هیچ برچسب <InlineMath math="y" /> ای وجود ندارد. فقط مجموعه داده‌های <InlineMath math="x" /> را به الگوریتم می‌دهیم و از آن می‌خواهیم ساختارها یا گروه‌های طبیعی نهفته در داده‌ها را پیدا کند. مهم‌ترین مثال این شاخه <strong>خوشه‌بندی (Clustering)</strong> است:
        </p>
        <ul className="list-disc pr-6 space-y-2">
          <li>
            <strong>خوشه‌بندی اخبار (News Clustering):</strong> سرویس‌های خبری هر روز هزاران مقاله درباره یک رویداد مشابه را بدون اینکه کسی از پیش آن‌ها را شماره‌گذاری کرده باشد، بر اساس شباهت واژگان در یک گروه قرار می‌دهند.
          </li>
          <li>
            <strong>خوشه‌بندی مشتریان (Customer Segmentation):</strong> یک فروشگاه آنلاین با بررسی الگوی خرید و سن مشتریان، گروه‌های همگون مشتری را کشف می‌کند تا برای هر گروه پیشنهادهای مناسب ارسال کند، بدون اینکه از قبل برچسبی روی مشتریان زده شده باشد.
          </li>
        </ul>

        <LearningTypesDiagram />

        <div className="rounded-xl border border-stone-200 bg-white p-5 text-[15px] text-stone-700 leading-8">
          <strong>جمع‌بندی تفاوت کلیدی:</strong> در رگرسیون به دنبال پیدا کردن رابطه‌ای هستیم که یک <em>عدد پیوسته</em> تولید کند؛ در دسته‌بندی به دنبال <em>مرز تصمیم</em> برای جدا کردن کلاس‌های گسسته با کمک برچسب‌ها هستیم؛ و در خوشه‌بندی بدون هیچ برچسبی، نقاط نزدیک در <em>فضای ویژگی</em> را در یک گروه قرار می‌دهیم.
        </div>
      </div>
    ),
    summaryPoints: [
      <>در یادگیری نظارت‌شده برچسب <InlineMath math="y" /> در دسترس است، اما در یادگیری بدون نظارت هیچ برچسبی وجود ندارد.</>,
      <>رگرسیون برای پیش‌بینی خروجی‌های عددی پیوسته (مثل قیمت مسکن) و دسته‌بندی برای کلاس‌های گسسته (مثل نوع تومور) به کار می‌رود.</>,
      <>هر نمونه در فضای ویژگی یک نقطه است و در دسته‌بندی، مرز تصمیم کلاس‌ها را از هم جدا می‌کند.</>,
      <>خوشه‌بندی (Clustering) داده‌های بدون برچسب را بر اساس شباهت در گروه‌های همگون دسته‌بندی می‌کند.</>,
    ],
  },
  {
    id: 'designing-learning-system',
    number: 3,
    title: 'طراحی سیستم یادگیرنده',
    groupId: 'foundations',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <p>
          قبل از آنکه سراغ فرمول‌ها و کدنویسی برویم، باید دقیقاً تعریف کنیم که «یادگیری» در یک نرم‌افزار به چه معناست و چگونه یک مسئله مهندسی را به یک سیستم یادگیرنده تبدیل می‌کنیم. تام میچل (Tom Mitchell) یک تعریف دقیق و مشهور برای این کار ارائه داده است که سه رکن اصلی دارد: <strong>وظیفه (Task)</strong>، <strong>تجربه (Experience)</strong> و <strong>معیار عملکرد (Performance)</strong>.
        </p>

        <MathBlock
          math="\text{Learning System} = (T, \; E, \; P)"
          caption="یک برنامه کامپیوتری از تجربه E نسبت به دسته وظایف T و با معیار عملکرد P یاد می‌گیرد، اگر عملکرد آن در T که با P سنجیده می‌شود، با تجربه E بهبود یابد."
        />

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          مثال کلاسیک: طراحی سیستم یادگیرنده بازی Checkers
        </h2>
        <p>
          برای درک ملموس این سه رکن، طراحی یک برنامه برای بازی Checkers (چکرز) را در نظر بگیرید:
        </p>
        <ul className="list-disc pr-6 space-y-2">
          <li>
            <strong>وظیفه (<InlineMath math="T" />):</strong> انجام بازی چکرز و انتخاب بهترین حرکت در هر نوبت.
          </li>
          <li>
            <strong>معیار عملکرد (<InlineMath math="P" />):</strong> درصد بازی‌هایی که برنامه در برابر حریفان می‌برد.
          </li>
          <li>
            <strong>تجربه (<InlineMath math="E" />):</strong> انجام بازی‌های تمرینی مقابل خودش یا بازیکنان انسانی و ثبت وضعیت‌های تخته و نتیجه نهایی آن‌ها.
          </li>
        </ul>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          بازخورد مستقیم در برابر بازخورد غیرمستقیم و مسئله تخصیص اعتبار
        </h2>
        <p>
          نوع تجربه‌ای که در اختیار سیستم می‌گذاریم، دشواری یادگیری را تعیین می‌کند. اگر یک استاد شطرنج بعد از هر حرکت به سیستم بگوید «این حرکت درست بود و حرکت بهتر این بود»، سیستم <strong>بازخورد مستقیم (Direct Feedback)</strong> دریافت کرده است. این حالت دقیقاً شبیه یادگیری نظارت‌شده است که هر ورودی برچسب فوری دارد.
        </p>
        <p>
          اما در عمل، معمولاً چنین راهنمای لحظه‌به‌لحظه‌ای وجود ندارد. برنامه یک بازی ۴۰ حرکتی انجام می‌دهد و فقط در انتهای بازی می‌فهمد که «برنده» شده یا «بازنده». به این حالت <strong>بازخورد غیرمستقیم (Indirect Feedback)</strong> می‌گوییم. اینجاست که چالشی به نام <strong>مسئله تخصیص اعتبار (Credit Assignment Problem)</strong> پدیدار می‌شود: اگر بازی را باختیم، تقصیر کدام حرکت بود؟ شاید حرکت دهم عالی بوده و اشتباه مرگبار در حرکت بیست و پنجم رخ داده باشد! تشخیص اینکه کدام تصمیم‌های میانی سزاوار پاداش یا جریمه هستند، هسته اصلی یادگیری با بازخورد غیرمستقیم است.
        </p>

        <LearningLoopDiagram />

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          یادگیری غیرفعال، یادگیری فعال و خودبازی (Self-Play)
        </h2>
        <p>
          چگونه سیستم تجربه (<InlineMath math="E" />) را جمع‌آوری می‌کند؟ سه شیوه مهم وجود دارد:
        </p>
        <ul className="list-disc pr-6 space-y-2">
          <li>
            <strong>یادگیری غیرفعال (Passive Learning):</strong> سیستم هیچ نقشی در انتخاب داده‌ها ندارد؛ فقط یک مجموعه داده از پیش آماده را می‌خواند و از روی آن آموزش می‌بیند.
          </li>
          <li>
            <strong>یادگیری فعال (Active Learning):</strong> سیستم خودش تشخیص می‌دهد در کدام بخش از فضای ویژگی مطمئن نیست و از متخصص (یا محیط) می‌خواهد دقیقاً همان نمونه‌های مبهم را برچسب‌گذاری کند؛ مثلاً نرم‌افزار پزشکی فقط عکس‌هایی را که در تشخیصشان تردید دارد به پزشک ارجاع می‌دهد.
          </li>
          <li>
            <strong>خودبازی (Self-Play):</strong> در بازی‌هایی مانند چکرز، شطرنج یا Go، سیستم می‌تواند میلیون‌ها دست مقابل نسخه‌ای از خودش بازی کند و بدون نیاز به حریف انسانی، پیوسته تجربه تولید کند و قوی‌تر شود.
          </li>
        </ul>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          تغییر توزیع داده (Distribution Shift) و تطابق با محیط واقعی
        </h2>
        <p>
          یک خطای رایج در طراحی سیستم‌های واقعی این است که داده‌های آموزشی را از محیطی متفاوت با محیط واقعی جمع‌آوری کنیم. فرض کنید یک برنامه چکرز را فقط با بازی کردن مقابل خودش آموزش داده‌اید؛ ممکن است استراتژی‌های عجیبی یاد بگیرد که مقابل خودش عالی جواب می‌دهند، اما مقابل یک بازیکن انسانی با سبک بازی متفاوت کاملاً شکست بخورد.
        </p>
        <p>
          یا فرض کنید مدلی را روی عکس‌های تمیز و پرنور آزمایشگاه آموزش داده‌اید، اما در دنیای واقعی دوربین موبایل کاربران در نور کم عکس می‌گیرد. به این تفاوت میان توزیع داده‌های مرحله آموزش و داده‌های محیط واقعی، <strong>تغییر توزیع (Distribution Shift)</strong> می‌گوییم. یکی از مهم‌ترین اصول طراحی سیستم یادگیرنده این است که تجربه آموزشی (<InlineMath math="E" />) باید تا حد امکان نماینده واقعی محیطی باشد که معیار عملکرد (<InlineMath math="P" />) در آن سنجیده می‌شود.
        </p>
      </div>
    ),
    summaryPoints: [
      <>تعریف سیستم یادگیرنده بر سه رکن وظیفه (<InlineMath math="T" />)، تجربه (<InlineMath math="E" />) و معیار عملکرد (<InlineMath math="P" />) استوار است.</>,
      <>در بازخورد مستقیم درستی هر تصمیم فوراً مشخص است، اما در بازخورد غیرمستقیم با مسئله تخصیص اعتبار روبه‌رو هستیم.</>,
      <>یادگیری می‌تواند غیرفعال، فعال (پرسش روی نمونه‌های مبهم) یا از طریق خودبازی (Self-Play) انجام شود.</>,
      <>داده‌های آموزشی باید هم‌توزیع با محیط واقعی باشند تا تغییر توزیع (Distribution Shift) باعث افت عملکرد نشود.</>,
    ],
  },
  {
    id: 'foundations-cheat-sheet',
    number: 101,
    title: 'Cheat Sheet: برگه تقلب جامع مبانی و انواع یادگیری ماشین',
    groupId: 'foundations',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-4 text-[15px] text-blue-950 leading-7">
          <strong>مرور سریع فصل اول (درس‌های ۱ تا ۳):</strong> تمام نمادها، تعاریف پایه، دسته‌بندی پارادایم‌های یادگیری و اصول طراحی سیستم یادگیرنده تام میچل یک‌جا برای مرور شب امتحان.
        </div>

        <div className="rounded-xl border-2 border-blue-300 bg-white p-5 space-y-2 shadow-xs">
          <div className="font-bold text-blue-900 text-base">قانون طلایی کل فصل</div>
          <p className="text-[15px]">
            برنامه‌نویسی سنتی از <strong>داده + قانون</strong> به <strong>پاسخ</strong> می‌رسد، اما یادگیری ماشین از <strong>داده + پاسخ‌ها</strong> یک <strong>مدل</strong> می‌سازد. هدف نهایی مدل، <strong>تعمیم‌پذیری (Generalization)</strong> روی داده‌های دیده‌نشده است، نه حفظ کردن جدول آموزش!
          </p>
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۱. جدول نمادها و اجزای پایه مسئله
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100 text-slate-800">
              <tr>
                <th className="border border-slate-200 px-3 py-2 text-right">نماد / اصطلاح</th>
                <th className="border border-slate-200 px-3 py-2 text-right">معنای دقیق در فصل اول</th>
                <th className="border border-slate-200 px-3 py-2 text-right">مثال ملموس</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold"><InlineMath math="m" /></td><td className="border border-slate-200 px-3 py-1.5">تعداد کل نمونه‌ها (سطرهای Dataset)</td><td className="border border-slate-200 px-3 py-1.5">۱۰۰ خانه ثبت‌شده در جدول</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold"><InlineMath math="x" /> و <InlineMath math="x^{(i)}" /></td><td className="border border-slate-200 px-3 py-1.5">ویژگی‌ها (ستون‌های ورودی) و بردار ویژگی‌های نمونه <InlineMath math="i" />-ام</td><td className="border border-slate-200 px-3 py-1.5">متراژ و تعداد اتاق خانه</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold"><InlineMath math="y" /> و <InlineMath math="\hat{y}" /></td><td className="border border-slate-200 px-3 py-1.5">برچسب واقعی (Label) و پیش‌بینی خروجی مدل</td><td className="border border-slate-200 px-3 py-1.5">قیمت واقعی در برابر قیمت تخمینی</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold"><InlineMath math="(T, E, P)" /></td><td className="border border-slate-200 px-3 py-1.5">وظیفه (Task)، تجربه (Experience) و معیار عملکرد (Performance)</td><td className="border border-slate-200 px-3 py-1.5">بازی چکرز، بازی‌های تمرینی، درصد برد</td></tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۲. مقایسه رگرسیون، دسته‌بندی و خوشه‌بندی
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100 text-slate-800">
              <tr>
                <th className="border border-slate-200 px-3 py-2 text-right">نوع مسئله</th>
                <th className="border border-slate-200 px-3 py-2 text-right">نظارت (برچسب <InlineMath math="y" />)</th>
                <th className="border border-slate-200 px-3 py-2 text-right">جنس خروجی و هدف هندسی</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">رگرسیون (Regression)</td><td className="border border-slate-200 px-3 py-1.5">Supervised (دارای <InlineMath math="y" />)</td><td className="border border-slate-200 px-3 py-1.5">عدد حقیقی پیوسته؛ یافتن خط/منحنی برازش</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">دسته‌بندی (Classification)</td><td className="border border-slate-200 px-3 py-1.5">Supervised (<InlineMath math="y \in \{0, 1\}" /> یا گسسته)</td><td className="border border-slate-200 px-3 py-1.5">برچسب کلاس گسسته؛ رسم مرز تصمیم در Feature Space</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">خوشه‌بندی (Clustering)</td><td className="border border-slate-200 px-3 py-1.5">Unsupervised (بدون <InlineMath math="y" />)</td><td className="border border-slate-200 px-3 py-1.5">گروه‌بندی نقاط شبیه در فضای ویژگی بدون برچسب قبلی</td></tr>
            </tbody>
          </table>
        </div>

        <CheatSheetCardDeck
          cards={[
            {
              id: 'f-1',
              category: 'تعریف سیستم',
              title: 'تعریف رسمی تام میچل',
              formula: '\\text{Learning System} = (T, \\; E, \\; P)',
              summary: 'عملکرد سیستم در وظیفه T که با معیار P سنجیده می‌شود، باید با افزایش تجربه E بهبود یابد.',
              examTip: 'در مثال چکرز: T انجام بازی، P درصد بردها، و E بازی‌های تمرینی است.',
            },
            {
              id: 'f-2',
              category: 'مفاهیم پایه',
              title: 'تفاوت آموزش (Training) و استنتاج (Inference)',
              summary: 'در Training الگوریتم یادگیری پارامترهای مدل را از روی داده تنظیم می‌کند؛ در Inference مدل ثابت‌شده برای پیش‌بینی داده جدید استفاده می‌شود.',
              examTip: 'مدل خروجیِ الگوریتم یادگیری است، نه خودِ الگوریتم.',
            },
            {
              id: 'f-3',
              category: 'بازخورد و تجربه',
              title: 'مسئله تخصیص اعتبار (Credit Assignment)',
              summary: 'در بازخورد غیرمستقیم (مثل برد/باخت در انتهای یک بازی ۴۰ حرکتی)، تشخیص اینکه کدام تصمیم میانی باعث موفقیت یا شکست شده دشوار است.',
            },
            {
              id: 'f-4',
              category: 'چالش واقعی',
              title: 'تغییر توزیع (Distribution Shift)',
              summary: 'تفاوت میان توزیع داده‌های مرحله آموزش (تجربه E) و محیط واقعی ارزیابی (P) باعث افت شدید عملکرد مدل می‌شود.',
              examTip: 'همیشه تجربه E باید نماینده محیط واقعی عملکرد P باشد.',
            },
          ]}
        />

        <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4 text-[14px] leading-7 space-y-1">
          <div className="font-bold text-amber-950">نکات کلیدی فصل اول:</div>
          <ul className="list-disc pr-5 space-y-1">
            <li>پنج مکتب یادگیری: استقرایی (Inductive)، پیوندگرا (Connectionist)، بیزی (Bayesian)، تقویتی (Reinforcement) و تکاملی (Evolutionary).</li>
            <li>سه شیوه گردآوری تجربه: یادگیری غیرفعال (Passive)، یادگیری فعال (Active: ارجاع نمونه‌های مبهم به متخصص) و خودبازی (Self-Play).</li>
          </ul>
        </div>
      </div>
    ),
    summaryPoints: [
      <>چارچوب سه‌تایی <InlineMath math="(T, E, P)" /> یادگیری ماشین را تعریف می‌کند و تجربه E باید هم‌توزیع با محیط آزمون باشد (پرهیز از Distribution Shift).</>,
      <>یادگیری نظارت‌شده شامل رگرسیون (خروجی پیوسته) و دسته‌بندی (مرز تصمیم بین کلاس‌های گسسته) و یادگیری بدون نظارت شامل خوشه‌بندی است.</>,
    ],
  },
];
