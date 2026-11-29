import React from 'react';
import { Lesson } from './types';
import { InlineMath, MathBlock } from '../components/MathText';
import { VectorDotProductPlot } from '../components/diagrams/VectorDotProductPlot';
import { FeatureScalingPlot } from '../components/diagrams/FeatureScalingPlot';
import { PolynomialPlot } from '../components/diagrams/PolynomialPlot';
import { NormalEquationStepper } from '../components/diagrams/NormalEquationStepper';

export const part3Lessons: Lesson[] = [
  {
    id: 'multiple-linear-regression',
    number: 8,
    title: 'رگرسیون خطی با چند ویژگی',
    groupId: 'multivariate-normal',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <p>
          در دنیای واقعی، قیمت یک خانه فقط به متراژ آن وابسته نیست؛ تعداد اتاق خواب، طبقه، سن بنا و فاصله تا مترو همگی روی قیمت اثر دارند. بنابراین به جای یک ویژگی <InlineMath math="x" />، اکنون <InlineMath math="n" /> ویژگی مختلف داریم و باید مدل خود را از تک‌متغیره به <strong>رگرسیون خطی چندمتغیره (Multiple Linear Regression)</strong> تعمیم دهیم.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          نمادگذاری اندیس نمونه و ویژگی
        </h2>
        <p>
          وقتی چند نمونه و چند ویژگی داریم، برای جلوگیری از سردرگمی از دو اندیس استفاده می‌کنیم:
        </p>
        <ul className="list-disc pr-6 space-y-2">
          <li>
            <strong><InlineMath math="n" />:</strong> تعداد ویژگی‌ها (مثلاً برای متراژ و تعداد اتاق، <InlineMath math="n = 2" />).
          </li>
          <li>
            <strong><InlineMath math="x^{(i)}" />:</strong> بردار ویژگی‌های نمونه <InlineMath math="i" />-ام (بالانویس در پرانتز یعنی شماره سطر یا شماره نمونه، نه توان!).
          </li>
          <li>
            <strong><InlineMath math="x_j^{(i)}" />:</strong> مقدار ویژگی <InlineMath math="j" />-ام در نمونه <InlineMath math="i" />-ام (زیرنویس یعنی شماره ستون یا ویژگی).
          </li>
        </ul>
        <p>
          در این حالت، هر ویژگی یک وزن یا ضریب متناظر به نام <InlineMath math="\theta_j" /> می‌گیرد و به همراه عرض از مبدأ <InlineMath math="\theta_0" />، در مجموع <strong><InlineMath math="n + 1" /> پارامتر</strong> خواهیم داشت:
        </p>

        <MathBlock
          math="h_\theta(x) = \theta_0 + \theta_1 x_1 + \theta_2 x_2 + \cdots + \theta_n x_n"
          caption="تابع فرضیه در رگرسیون خطی چندمتغیره"
        />

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ترفند <InlineMath math="x_0 = 1" /> و نمایش برداری (<InlineMath math="\theta^T x" />)
        </h2>
        <p>
          نوشتن جمع طولانی بالا وقتی ۵۰ ویژگی داریم خسته‌کننده است. در ریاضیات و برنامه‌نویسی، یک ترفند ظریف به کار می‌بریم: یک ویژگی ساختگی به نام <InlineMath math="x_0" /> تعریف می‌کنیم و مقدار آن را همیشه برابر با <InlineMath math="1" /> می‌گذاریم (<InlineMath math="x_0^{(i)} = 1" />). چرا؟ چون <InlineMath math="\theta_0 \cdot 1 = \theta_0" /> است!
        </p>
        <p>
          حالا هم پارامترها و هم ویژگی‌ها هر دو <InlineMath math="n + 1" /> عضو دارند و می‌توانیم آن‌ها را به شکل دو <strong>بردار (Vector)</strong> ستونی بنویسیم:
        </p>
        <MathBlock math="\theta = \begin{bmatrix} \theta_0 \\ \theta_1 \\ \vdots \\ \theta_n \end{bmatrix} \in \mathbb{R}^{n+1}, \qquad x = \begin{bmatrix} x_0 \\ x_1 \\ \vdots \\ x_n \end{bmatrix} = \begin{bmatrix} 1 \\ x_1 \\ \vdots \\ x_n \end{bmatrix} \in \mathbb{R}^{n+1}" />
        <p>
          اگر بردار ستونی <InlineMath math="\theta" /> را بخوابانیم و به یک بردار سطری تبدیل کنیم، به آن <strong>ترانهاده (Transpose)</strong> می‌گوییم و با <InlineMath math="\theta^T" /> نشان می‌دهیم. حاصل‌ضرب سطری <InlineMath math="\theta^T" /> در ستونی <InlineMath math="x" /> همان <strong>ضرب داخلی (Dot Product)</strong> است که هر مؤلفه متناظر را در هم ضرب و با هم جمع می‌کند:
        </p>

        <MathBlock
          math="h_\theta(x) = \theta^T x = \sum_{j=0}^{n} \theta_j x_j"
          caption="فرمول برداری فشرده تابع فرضیه"
        />

        <VectorDotProductPlot />

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          تابع هزینه و Gradient Descent چندمتغیره
        </h2>
        <p>
          خبر خوب این است که شکل تابع هزینه و قانون Gradient Descent تقریباً هیچ تغییری نمی‌کند؛ کافی است <InlineMath math="\theta" /> را به چشم یک بردار ببینیم و برای تمام <InlineMath math="j = 0, 1, \dots, n" /> به صورت هم‌زمان به‌روزرسانی را انجام دهیم:
        </p>
        <MathBlock math="J(\theta) = \frac{1}{2m} \sum_{i=1}^{m} \left( h_\theta(x^{(i)}) - y^{(i)} \right)^2" />
        <MathBlock math="\theta_j := \theta_j - \alpha \frac{1}{m} \sum_{i=1}^{m} \left( h_\theta(x^{(i)}) - y^{(i)} \right) x_j^{(i)} \qquad (j = 0, 1, \dots, n)" />
        <p>
          دقت کنید که وقتی <InlineMath math="j = 0" /> است، چون <InlineMath math="x_0^{(i)} = 1" /> تعریف شده، همان فرمول قبلی <InlineMath math="\frac{\partial J}{\partial \theta_0}" /> به طور خودکار به دست می‌آید!
        </p>
      </div>
    ),
    summaryPoints: [
      <>در رگرسیون چندمتغیره با <InlineMath math="n" /> ویژگی، مجموعاً <InlineMath math="n+1" /> پارامتر داریم و اندیس <InlineMath math="x_j^{(i)}" /> به ویژگی <InlineMath math="j" />-ام نمونه <InlineMath math="i" />-ام اشاره می‌کند.</>,
      <>با تعریف ویژگی ثابت <InlineMath math="x_0 = 1" />، فرمول جمعی <InlineMath math="\theta_0 + \theta_1 x_1 + \dots + \theta_n x_n" /> به ضرب داخلی برداری <InlineMath math="\theta^T x" /> تبدیل می‌شود.</>,
      <>ساختار تابع هزینه و قانون به‌روزرسانی Gradient Descent در حالت چندمتغیره دقیقاً مشابه حالت تک‌متغیره باقی می‌ماند.</>,
    ],
  },
  {
    id: 'gradient-descent-in-practice',
    number: 9,
    title: 'Gradient Descent در عمل',
    groupId: 'multivariate-normal',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <p>
          وقتی وارد دنیای مسائل چندمتغیره می‌شویم، یک مشکل عملی بسیار رایج خودنمایی می‌کند: فرض کنید ویژگی اول (<InlineMath math="x_1" />) متراژ خانه است که بین <InlineMath math="50" /> تا <InlineMath math="250" /> تغییر می‌کند و ویژگی دوم (<InlineMath math="x_2" />) تعداد اتاق است که بین <InlineMath math="1" /> تا <InlineMath math="5" /> قرار دارد. اگر بدون هیچ تغییری Gradient Descent را اجرا کنیم، چه اتفاقی می‌افتد؟
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          تأثیر اختلاف مقیاس ویژگی‌ها و دلیل مقیاس‌بندی (Feature Scaling)
        </h2>
        <p>
          به دلیل اینکه عددهای <InlineMath math="x_1" /> حدود ۵۰ برابر بزرگ‌تر از <InlineMath math="x_2" /> هستند، تغییر کوچکی در <InlineMath math="\theta_1" /> تأثیر عظیمی روی خروجی می‌گذارد، در حالی که تغییر در <InlineMath math="\theta_2" /> اثر بسیار ملایمی دارد. در نتیجه، سطح کاسه‌ای تابع هزینه به جای یک کاسه گرد و متقارن، به یک <strong>دره بسیار کشیده و باریک</strong> (بیضی‌های بسیار لاغر) تبدیل می‌شود. در چنین دره‌ای، الگوریتم Gradient Descent مدام بین دو دیواره باریک نوسان می‌کند و مسیر بسیار طولانی و پرپیچ‌و‌خمی را برای رسیدن به کمینه طی می‌کند.
        </p>
        <p>
          راه‌حل این مشکل <strong>مقیاس‌بندی ویژگی‌ها (Feature Scaling)</strong> و <strong>نرمال‌سازی میانگین (Mean Normalization)</strong> است تا همه ویژگی‌ها تقریباً در بازه یکسانی (مثلاً حول <InlineMath math="[-1, +1]" /> یا <InlineMath math="[-0.5, +0.5]" />) قرار بگیرند:
        </p>

        <MathBlock
          math="x_j' = \frac{x_j - \mu_j}{s_j}"
          caption="فرمول نرمال‌سازی میانگین و مقیاس‌بندی برای ویژگی j-ام"
        />

        <p>در این فرمول:</p>
        <ul className="list-disc pr-6 space-y-2">
          <li>
            <strong><InlineMath math="\mu_j" />:</strong> میانگین مقادیر ویژگی <InlineMath math="j" />-ام در مجموعه آموزش؛ کم کردن آن باعث می‌شود میانگین جدید ویژگی دقیقاً برابر صفر شود.
          </li>
          <li>
            <strong><InlineMath math="s_j" />:</strong> مقیاس پراکندگی آن ویژگی؛ معمولاً یا دامنه تغییرات (<InlineMath math="\max - \min" />) را قرار می‌دهیم و یا انحراف معیار (<InlineMath math="\sigma_j" />) را. تقسیم بر <InlineMath math="s_j" /> همه ویژگی‌ها را هم‌مقیاس می‌کند.
          </li>
        </ul>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          مثال عددی مقیاس‌بندی
        </h2>
        <p>
          فرض کنید داده‌های متراژ ۶ خانه برابر <InlineMath math="60, 90, 120, 150, 180, 210" /> است. میانگین برابر <InlineMath math="\mu_1 = 135" /> و دامنه تغییرات برابر <InlineMath math="s_1 = 210 - 60 = 150" /> است. برای خانه ۱۵۰ متری:
        </p>
        <MathBlock math="x_1' = \frac{150 - 135}{150} = \frac{15}{150} = +0.10" />
        <p>
          توجه کنید که در مرحله استنتاج (پیش‌بینی برای خانه جدید)، حتماً باید از همان <InlineMath math="\mu_j" /> و <InlineMath math="s_j" /> داده‌های آموزش برای تبدیل ویژگی خانه جدید استفاده کنید!
        </p>

        <FeatureScalingPlot />

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          بررسی نمودار هزینه، انتخاب نرخ یادگیری و معیار توقف
        </h2>
        <p>
          در عمل، بهترین راه برای اطمینان از درستی کارکرد Gradient Descent این است که مقدار <InlineMath math="J(\theta)" /> را در هر تکرار رسم کنیم:
        </p>
        <ul className="list-disc pr-6 space-y-2">
          <li>
            اگر نمودار هزینه پیوسته رو به پایین است، الگوریتم درست کار می‌کند. اگر بعد از مدتی خط تقریباً صاف شد، به معنای همگرایی است.
          </li>
          <li>
            اگر نمودار هزینه بالا می‌رود یا بالا و پایین می‌پرد، نشانه آن است که نرخ یادگیری <InlineMath math="\alpha" /> بیش از حد بزرگ است و باید آن را کوچک‌تر کنید (معمولاً مقادیری مثل <InlineMath math="0.001, 0.003, 0.01, 0.03, 0.1, 0.3" /> را به ترتیب امتحان می‌کنیم).
          </li>
          <li>
            <strong>معیار توقف (Stopping Criterion):</strong> معمولاً زمانی الگوریتم را متوقف می‌کنیم که کاهش هزینه در یک تکرار از یک آستانه کوچک (مثلاً <InlineMath math="10^{-3}" /> یا <InlineMath math="10^{-5}" />) کمتر شود، یا به سقف تعداد تکرارهای مجاز برسیم.
          </li>
        </ul>
      </div>
    ),
    summaryPoints: [
      <>اختلاف زیاد مقیاس ویژگی‌ها باعث کشیدگی کانتورهای تابع هزینه و کندی شدید مسیر Gradient Descent می‌شود.</>,
      <>با نرمال‌سازی میانگین <InlineMath math="x'_j = \frac{x_j - \mu_j}{s_j}" /> تمام ویژگی‌ها حول صفر و در یک مقیاس هم‌تراز قرار می‌گیرند.</>,
      <>رسم نمودار هزینه <InlineMath math="J(\theta)" /> در طول تکرارها بهترین راه برای تشخیص همگرایی یا بیش‌ازحد بزرگ بودن <InlineMath math="\alpha" /> است.</>,
    ],
  },
  {
    id: 'polynomial-regression',
    number: 10,
    title: 'رگرسیون چندجمله‌ای (Polynomial Regression)',
    groupId: 'multivariate-normal',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <p>
          تا اینجا فرض کردیم رابطه میان ورودی و خروجی همیشه یک خط راست است. اما در بسیاری از پدیده‌های واقعی، یک خط راست نمی‌تواند شکل خمیده داده‌ها را دنبال کند. آیا برای مدل کردن منحنی‌ها باید کل الگوریتم رگرسیون خطی و Gradient Descent را دور بریزیم؟ خوشبختانه نه! با یک ایده هوشمندانه به نام <strong>مهندسی ویژگی (Feature Engineering)</strong> می‌توانیم با همان ابزار خطی قبلی، منحنی‌های پیچیده بسازیم.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          مهندسی ویژگی: ساخت ویژگی‌های جدید و معنادار
        </h2>
        <p>
          گاهی ترکیب یا تبدیل ویژگی‌های خام موجود، اطلاعات بسیار بهتری به مدل می‌دهد. برای مثال، فرض کنید برای پیش‌بینی قیمت زمین دو ویژگی داریم: عرض زمین (<InlineMath math="x_1" />) و عمق زمین (<InlineMath math="x_2" />). قیمت زمین بیشتر به <strong>مساحت</strong> آن وابسته است تا تک‌تک اضلاع به تنهایی؛ پس می‌توانیم ویژگی جدید <InlineMath math="x_{\text{area}} = x_1 \times x_2" /> را بسازیم.
        </p>
        <p>
          به همین ترتیب، اگر تنها یک ویژگی <InlineMath math="x" /> داشته باشیم اما نمودار داده‌ها خمیده باشد، می‌توانیم توان‌های آن یعنی <InlineMath math="x^2" /> و <InlineMath math="x^3" /> را به عنوان ویژگی‌های جدید به جدول اضافه کنیم:
        </p>
        <MathBlock math="z_1 = x, \qquad z_2 = x^2, \qquad z_3 = x^3" />
        <p>
          وقتی این ویژگی‌های تبدیل‌شده را به رگرسیون خطی چندمتغیره بدهیم، به <strong>رگرسیون چندجمله‌ای (Polynomial Regression)</strong> می‌رسیم:
        </p>

        <MathBlock
          math="h_\theta(x) = \sum_{j=0}^{M} \theta_j x^j = \theta_0 + \theta_1 x + \theta_2 x^2 + \cdots + \theta_M x^M"
          caption="شکل عمومی چندجمله‌ای درجه M (برای M=1 خط راست، M=2 سهمی، و M=3 منحنی مکعبی است)"
        />

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          نکته مفهومی ظریف: خطی نسبت به پارامترها، غیرخطی نسبت به ورودی
        </h2>
        <p>
          اینجا یک پرسش کلیدی پیش می‌آید: چرا هنوز نام این روش را در خانواده مدل‌های «خطی» قرار می‌دهیم و چطور با همان Gradient Descent قبلی آموزش می‌بیند؟
        </p>
        <p>
          زیرا اگرچه خروجی <InlineMath math="h_\theta(x)" /> نسبت به ورودی <InlineMath math="x" /> یک منحنی غیرخطی است، اما نسبت به <strong>پارامترهای <InlineMath math="\theta_0, \theta_1, \dots, \theta_M" /></strong> کاملاً خطی است! هیچ پارامتری به توان نرسیده یا در پارامتر دیگری ضرب نشده است. وقتی ویژگی‌های <InlineMath math="x^2" /> و <InlineMath math="x^3" /> را یک بار محاسبه کنیم و به عنوان ستون‌های جدید جدول ذخیره کنیم، از دید الگوریتم Gradient Descent این فقط یک رگرسیون خطی چندمتغیره معمولی است.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          اهمیت حیاتی Feature Scaling و تفاوت تبدیل غیرچندجمله‌ای (مثل ریشه دوم)
        </h2>
        <p>
          در رگرسیون چندجمله‌ای، مقیاس‌بندی ویژگی‌ها بسیار ضروری‌تر از قبل می‌شود! اگر <InlineMath math="x" /> بین <InlineMath math="1" /> تا <InlineMath math="100" /> باشد، <InlineMath math="x^2" /> تا <InlineMath math="10{,}000" /> و <InlineMath math="x^3" /> تا <InlineMath math="1{,}000{,}000" /> رشد می‌کند. بدون Feature Scaling اختلاف مقیاس میلیون‌برابری باعث کندی شدید یا واگرایی Gradient Descent می‌شود.
        </p>
        <p>
          همچنین باید بدانید که همیشه مجبور نیستید فقط از توان‌های صحیح مثبت استفاده کنید. گاهی ویژگی <InlineMath math="\sqrt{x}" /> (ریشه دوم) شکل داده‌ها را بهتر برازش می‌کند (چون منحنی سهمی درجه دو در نهایت دوباره برمی‌گردد، اما <InlineMath math="\sqrt{x}" /> پیوسته با شیب کاهنده بالا می‌رود). استفاده از <InlineMath math="h_\theta(x) = \theta_0 + \theta_1 x + \theta_2 \sqrt{x}" /> یک <strong>تبدیل ویژگی (Feature Transformation)</strong> معتبر و خطی نسبت به پارامترهاست، اما یک <strong>چندجمله‌ای معمولی</strong> محسوب نمی‌شود؛ زیرا توان <InlineMath math="x^{1/2}" /> یک عدد صحیح نامنفی نیست.
        </p>

        <PolynomialPlot />
      </div>
    ),
    summaryPoints: [
      <>با مهندسی ویژگی (مثل ساخت مساحت یا توان‌های <InlineMath math="x^2, x^3" />) می‌توان روابط غیرخطی را با همان ساختار خطی مدل کرد.</>,
      <>چندجمله‌ای درجه <InlineMath math="M" /> نسبت به ورودی <InlineMath math="x" /> غیرخطی است، اما نسبت به پارامترهای <InlineMath math="\theta" /> همچنان خطی باقی می‌ماند.</>,
      <>به دلیل رشد سریع توان‌های بالاتر (<InlineMath math="x^2, x^3" />)، استفاده از Feature Scaling در رگرسیون چندجمله‌ای اهمیت دوچندان دارد.</>,
      <>تبدیل‌هایی مثل <InlineMath math="\sqrt{x}" /> نوعی Feature Transformation معتبر و خطی در پارامترها هستند، اما چندجمله‌ای معمولی به شمار نمی‌آیند.</>,
    ],
  },
  {
    id: 'normal-equation',
    number: 11,
    title: 'معادله نرمال (Normal Equation)',
    groupId: 'multivariate-normal',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <p>
          تا اینجا برای پیدا کردن پارامترهای بهینه <InlineMath math="\theta" /> از الگوریتم تکرارشونده Gradient Descent استفاده می‌کردیم که گام‌به‌گام به کف دره نزدیک می‌شد. اما آیا در رگرسیون خطی می‌توانیم به جای حرکت مرحله‌به‌مرحله، با یک فرمول بسته ریاضی دقیقاً در <strong>یک قدم</strong> نقطه کمینه را حساب کنیم؟ بله؛ این فرمول <strong>معادله نرمال (Normal Equation)</strong> نام دارد.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          یادآوری سریع ابزارهای ماتریسی مورد نیاز
        </h2>
        <p>
          برای رسیدن به فرمول معادله نرمال، به پنج مفهوم ساده از جبر خطی نیاز داریم:
        </p>
        <ul className="list-disc pr-6 space-y-2">
          <li>
            <strong>ماتریس طراحی (Design Matrix: <InlineMath math="X" />):</strong> ماتریسی با ابعاد <InlineMath math="m \times (n+1)" /> که هر سطر آن نماینده یک نمونه آموزشی است و ستون اول آن را همیشه برابر <InlineMath math="1" /> می‌گذاریم. بردار خروجی‌ها <InlineMath math="y" /> نیز یک بردار ستونی <InlineMath math="m \times 1" /> است.
          </li>
          <li>
            <strong>ضرب ماتریس‌ها (Matrix Multiplication):</strong> برای ضرب <InlineMath math="A_{p \times q}" /> در <InlineMath math="B_{q \times r}" /> باید تعداد ستون‌های اولی با سطرهای دومی برابر باشد و نتیجه یک ماتریس <InlineMath math="p \times r" /> است. هر درایه در سطر <InlineMath math="i" /> و ستون <InlineMath math="j" /> از ضرب داخلی سطر <InlineMath math="i" />-ام <InlineMath math="A" /> در ستون <InlineMath math="j" />-ام <InlineMath math="B" /> به دست می‌آید.
          </li>
          <li>
            <strong>ترانهاده (Transpose: <InlineMath math="A^T" />):</strong> جای سطرها و ستون‌ها عوض می‌شود. نکته مهم: <InlineMath math="(AB)^T = B^T A^T" />.
          </li>
          <li>
            <strong>ماتریس همانی (Identity Matrix: <InlineMath math="I" />):</strong> ماتریس مربعی که روی قطر اصلی آن <InlineMath math="1" /> و بقیه جاها <InlineMath math="0" /> است و نقش عدد <InlineMath math="1" /> را در ضرب ماتریس‌ها دارد (<InlineMath math="AI = IA = A" />).
          </li>
          <li>
            <strong>معکوس ماتریس (<InlineMath math="A^{-1}" />) و دترمینان (Determinant):</strong> ماتریس <InlineMath math="A^{-1}" /> ماتریسی است که <InlineMath math="A^{-1}A = I" /> شود. معکوس یک ماتریس مربعی <em>تنها در صورتی وجود دارد</em> که <strong>دترمینان</strong> آن مخالف صفر باشد. برای یک ماتریس <InlineMath math="2 \times 2" /> داریم:
          </li>
        </ul>
        <MathBlock math="A = \begin{bmatrix} a & b \\ c & d \end{bmatrix} \implies \det(A) = ad - bc, \qquad A^{-1} = \frac{1}{ad - bc} \begin{bmatrix} d & -b \\ -c & a \end{bmatrix} \; (\text{در صورت } \det(A) \neq 0)" />

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          نمایش ماتریسی تابع هزینه و اثبات معادله نرمال
        </h2>
        <p>
          پیش‌بینی مدل برای کل <InlineMath math="m" /> نمونه به صورت یکجا برابر با <InlineMath math="X\theta" /> است (که ابعادش <InlineMath math="(m \times (n+1)) \cdot ((n+1) \times 1) = m \times 1" /> می‌شود). بنابراین بردار خطای کل نمونه‌ها برابر با <InlineMath math="e = X\theta - y" /> است. می‌دانیم ضرب داخلی یک بردار در خودش (<InlineMath math="e^T e" />) همان مجموع مربعات مؤلفه‌هایش است؛ پس تابع هزینه به شکل فشرده زیر درمی‌آید:
        </p>

        <MathBlock math="J(\theta) = \frac{1}{2m} (X\theta - y)^T (X\theta - y)" />

        <p>برای پیدا کردن کمینه، پرانتزها را باز می‌کنیم:</p>
        <MathBlock math="J(\theta) = \frac{1}{2m} (\theta^T X^T - y^T)(X\theta - y) = \frac{1}{2m} \left( \theta^T X^T X \theta - \theta^T X^T y - y^T X \theta + y^T y \right)" />
        <p>
          توجه کنید که <InlineMath math="\theta^T X^T y" /> و <InlineMath math="y^T X \theta" /> هر دو یک عدد تک‌مؤلفه‌ای (اسکالر) هستند و ترانهاده یکدیگرند؛ چون ترانهاده یک عدد برابر خودش است، این دو عبارت با هم برابرند و جمعشان می‌شود <InlineMath math="-2 y^T X \theta" />:
        </p>
        <MathBlock math="J(\theta) = \frac{1}{2m} \left( \theta^T X^T X \theta - 2 y^T X \theta + y^T y \right)" />
        <p>
          اکنون با استفاده از قواعد مشتق‌گیری برداری نسبت به بردار <InlineMath math="\theta" /> (مشابه <InlineMath math="\frac{d}{d\theta}(a\theta^2 - 2b\theta) = 2a\theta - 2b" /> و با توجه به تقارن ماتریس <InlineMath math="X^T X" />)، گرادیان را به دست می‌آوریم:
        </p>

        <MathBlock math="\nabla_\theta J(\theta) = \frac{1}{2m} \left( 2 X^T X \theta - 2 X^T y \right) = \frac{1}{m} X^T (X\theta - y)" />

        <p>
          در نقطه کمینه، شیب یا گرادیان باید برابر بردار صفر باشد. پس <InlineMath math="\nabla_\theta J(\theta) = 0" /> قرار می‌دهیم و طرفین را در <InlineMath math="m" /> ضرب می‌کنیم:
        </p>
        <MathBlock math="X^T X \theta - X^T y = 0 \quad \Longrightarrow \quad X^T X \theta = X^T y" />
        <p>
          در گام پایانی، <strong>فقط در صورتی که ماتریس مربعی <InlineMath math="X^T X" /> معکوس‌پذیر باشد</strong>، طرفین را از چپ در <InlineMath math="(X^T X)^{-1}" /> ضرب می‌کنیم:
        </p>

        <MathBlock
          math="\theta = (X^T X)^{-1} X^T y"
          caption="معادله نرمال (فقط در صورت معکوس‌پذیر بودن XᵀX معتبر است)"
        />

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          مثال حل‌شده کامل روی داده‌های (1,2)، (2,3) و (3,4)
        </h2>
        <p>
          در ابزار گام‌به‌گام زیر می‌توانید تمام مراحل ساخت ماتریس <InlineMath math="X" />، ضرب ماتریس‌ها (با نمایش تصویری مؤلفه‌های در حال ضرب)، محاسبه معکوس و رسیدن به نتیجه <InlineMath math="\theta_0 = 1, \; \theta_1 = 1" /> را مشاهده کنید:
        </p>

        <NormalEquationStepper />

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          چه زمانی ماتریس <InlineMath math="X^T X" /> معکوس‌پذیر نیست و چه تفاوتی با Gradient Descent دارد؟
        </h2>
        <p>
          ماتریس <InlineMath math="X^T X" /> ممکن است در دو حالت معکوس‌ناپذیر (Singular) شود: ۱) ویژگی‌های تکراری یا وابسته خطی داشته باشیم (مثلاً هم متراژ به متر مربع و هم متراژ به فوت مربع را به عنوان دو ستون بگذاریم)، یا ۲) تعداد ویژگی‌ها از تعداد نمونه‌ها بیشتر باشد (<InlineMath math="n \ge m" />). در این حالت‌ها یا ویژگی اضافی را حذف می‌کنیم، یا از شبه‌معکوس (Pseudoinverse) و یا از Gradient Descent استفاده می‌کنیم.
        </p>
        <p>
          در مقایسه کلی: <strong>معادله نرمال</strong> نیازی به انتخاب <InlineMath math="\alpha" /> و Feature Scaling ندارد و جواب دقیق را در یک مرحله می‌دهد؛ اما محاسبه معکوس یک ماتریس <InlineMath math="(n+1) \times (n+1)" /> هزینه‌ای از مرتبه <InlineMath math="O(n^3)" /> دارد. بنابراین تا حدود <InlineMath math="n \le 10{,}000" /> ویژگی عالی و سریع است، اما برای مدل‌هایی با صدها هزار یا میلیون‌ها ویژگی، <strong>Gradient Descent</strong> بسیار سریع‌تر و عملی‌تر است.
        </p>
      </div>
    ),
    summaryPoints: [
      <>معادله نرمال <InlineMath math="\theta = (X^T X)^{-1} X^T y" /> از صفر قرار دادن گرادیان ماتریسی تابع هزینه و در یک گام تحلیلی به دست می‌آید.</>,
      <>این فرمول تنها در صورتی قابل استفاده است که ماتریس <InlineMath math="X^T X" /> معکوس‌پذیر (دترمینان مخالف صفر) باشد.</>,
      <>معادله نرمال نیازی به انتخاب <InlineMath math="\alpha" /> و Feature Scaling ندارد، اما برای تعداد ویژگی‌های بسیار زیاد (<InlineMath math="n > 10{,}000" />) کند است.</>,
    ],
  },
];
