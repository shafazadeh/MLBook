import React from 'react';
import { Lesson } from './types';
import { InlineMath, MathBlock } from '../components/MathText';
import { MathHint } from '../components/MathHint';
import { CheatSheetCardDeck } from '../components/CheatSheetCardDeck';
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
          در درس‌های قبل برای سادگی فرض کردیم قیمت خانه فقط به یک ویژگی یعنی متراژ (<InlineMath math="x" />) وابسته است. اما در دنیای واقعی، قیمت یک خانه هم‌زمان به متراژ، تعداد اتاق خواب، سن بنا، طبقه و فاصله تا مترو بستگی دارد. وقتی تعداد ویژگی‌های ورودی از یک مورد بیشتر می‌شود و به <InlineMath math="n" /> ویژگی می‌رسد، مدل ما از رگرسیون تک‌متغیره به <strong>رگرسیون خطی چندمتغیره (Multiple Linear Regression)</strong> تبدیل می‌شود.
        </p>
        <p>
          به بیان هندسی، در رگرسیون تک‌متغیره دنبال یک «خط راست» روی صفحه دو‌بعدی بودیم؛ با دو ویژگی (<InlineMath math="x_1, x_2" />) دنبال یک «صفحه تخت» در فضای سه‌بعدی هستیم؛ و در حالت کلی با <InlineMath math="n" /> ویژگی، یک <strong>ابرصفحه (Hyperplane)</strong> را از میان نقاط عبور می‌دهیم.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          نمادگذاری اندیس نمونه و ویژگی (چطور سطر و ستون را گم نکنیم؟)
        </h2>
        <p>
          وقتی جدول داده‌های ما چندین سطر (نمونه) و چندین ستون (ویژگی) دارد، اگر فقط بنویسیم <InlineMath math="x" /> مشخص نیست منظورمان کدام سطر یا کدام ستون است. به همین دلیل در یادگیری ماشین از یک قرارداد دقیق دو‌اندیسی استفاده می‌کنیم:
        </p>
        <ul className="list-disc pr-6 space-y-2.5">
          <li>
            <strong><InlineMath math="m" /> و <InlineMath math="n" />:</strong> همیشه <InlineMath math="m" /> تعداد کل سطرها (نمونه‌های آموزشی) و <InlineMath math="n" /> تعداد ستون‌های ویژگی است (مثلاً اگر ۱۰۰ خانه داشته باشیم که برای هر کدام متراژ، تعداد اتاق و سن بنا ثبت شده باشد، <InlineMath math="m = 100" /> و <InlineMath math="n = 3" /> است).
          </li>
          <li>
            <strong><InlineMath math="x^{(i)}" /> (بالانویس داخل پرانتز):</strong> کل ردیف یا{' '}
            <MathHint
              title="بردار (Vector) چیست؟"
              explanation="بردار در ساده‌ترین حالت یعنی یک لیست مرتب از اعداد که در یک ستون (یا سطر) کنار هم چیده شده‌اند. مثلاً مشخصات یک خانه [متراژ، تعداد اتاق، سن بنا] یک بردار ۳تایی است."
              mathTopicId="math-vectors-matrices"
              mathTopicLabel="بردارها، ترانهاده و ضرب داخلی"
            >
              بردار ویژگی‌های
            </MathHint>{' '}
            نمونه <InlineMath math="i" />-ام است. وجود پرانتز دور <InlineMath math="(i)" /> بسیار مهم است تا آن را با <em>توان</em> اشتباه نگیرید! یعنی <InlineMath math="x^{(2)}" /> خانه دوم است، نه <InlineMath math="x" /> به توان ۲.
          </li>
          <li>
            <strong><InlineMath math="x_j^{(i)}" /> (زیرنویس + بالانویس):</strong> دقیقاً یک عدد تک از جدول را مشخص می‌کند: مقدار ویژگی <InlineMath math="j" />-ام (ستون <InlineMath math="j" />) برای نمونه <InlineMath math="i" />-ام (سطر <InlineMath math="i" />). مثلاً اگر خانه دوم <InlineMath math="120" /> متر و <InlineMath math="3" /> خوابه باشد، <InlineMath math="x_1^{(2)} = 120" /> و <InlineMath math="x_2^{(2)} = 3" /> است.
          </li>
        </ul>
        <p>
          حالا هر ویژگی یک وزن یا اهمیت مخصوص به نام <InlineMath math="\theta_j" /> می‌گیرد. اگر <InlineMath math="\theta_1" /> بزرگ باشد یعنی متراژ اثر زیادی روی قیمت دارد، و اگر مثلاً برای سن بنا <InlineMath math="\theta_3" /> منفی باشد یعنی هر چه خانه قدیمی‌تر شود قیمتش پایین‌تر می‌آید. به همراه مقدار پایه یا عرض از مبدأ <InlineMath math="\theta_0" />، در مجموع <strong><InlineMath math="n + 1" /> پارامتر</strong> خواهیم داشت:
        </p>

        <MathBlock
          math="h_\theta(x) = \theta_0 + \theta_1 x_1 + \theta_2 x_2 + \cdots + \theta_n x_n"
          caption="تابع فرضیه در رگرسیون خطی چندمتغیره: مجموع وزن‌دار تمام ویژگی‌ها به علاوه عرض از مبدأ"
        />

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ترفند ویژگی ثابت یک و نمایش برداری فرضیه
        </h2>
        <p>
          نوشتن جمع طولانی بالا وقتی ۱۰۰ ویژگی داریم بسیار خسته‌کننده است و کدنویسی آن هم با حلقه‌های تکراری کند می‌شود. ریاضی‌دان‌ها برای اینکه <InlineMath math="\theta_0" /> (که به هیچ <InlineMath math="x" /> ای نچسبیده) هم دقیقاً مثل بقیه <InlineMath math="\theta_j" /> ها رفتار کند، یک ترفند ساده اما بسیار هوشمندانه به کار می‌برند:
        </p>
        <p>
          یک ویژگی ساختگی و ثابت به نام <InlineMath math="x_0" /> به ابتدای بردار هر نمونه اضافه می‌کنیم و مقدار آن را برای تمام نمونه‌ها همیشه برابر با <strong><InlineMath math="1" /></strong> می‌گذاریم (<InlineMath math="x_0^{(i)} = 1" />). چرا <InlineMath math="1" /> و نه <InlineMath math="0" />؟ چون <InlineMath math="\theta_0 \cdot 1 = \theta_0" /> می‌شود و مقدار عرض از مبدأ دست‌نخورده باقی می‌ماند (در حالی که اگر <InlineMath math="0" /> می‌گذاشتیم، <InlineMath math="\theta_0" /> کلاً از معادله حذف می‌شد!).
        </p>
        <p>
          با این ترفند، طول بردار پارامترها و طول بردار ویژگی‌های هر نمونه هر دو برابر با <InlineMath math="n + 1" /> می‌شود و می‌توانیم هر دو را به شکل دو{' '}
          <MathHint
            title="نماد ℝⁿ⁺¹ یعنی چه؟"
            explanation={
              <>
                حرف <InlineMath math="\mathbb{R}" /> مجموعه اعداد حقیقی است و <InlineMath math="\mathbb{R}^{n+1}" /> یعنی فضای تمام بردارهای ستونی که دقیقاً <InlineMath math="n+1" /> عدد حقیقی درون خود دارند.
              </>
            }
            mathTopicId="math-vectors-matrices"
            mathTopicLabel="بردارها، ترانهاده و ضرب داخلی"
          >
            بردار ستونی هم‌اندازه
          </MathHint>{' '}
          بنویسیم:
        </p>
        <MathBlock math="\theta = \begin{bmatrix} \theta_0 \\ \theta_1 \\ \vdots \\ \theta_n \end{bmatrix} \in \mathbb{R}^{n+1}, \qquad x = \begin{bmatrix} x_0 \\ x_1 \\ \vdots \\ x_n \end{bmatrix} = \begin{bmatrix} 1 \\ x_1 \\ \vdots \\ x_n \end{bmatrix} \in \mathbb{R}^{n+1}" />

        <p>
          حالا چگونه این دو بردار ستونی را در هم ضرب کنیم تا همان مجموع <InlineMath math="\theta_0 x_0 + \theta_1 x_1 + \dots + \theta_n x_n" /> به دست بیاید؟ دو بردار ستونی را نمی‌توان مستقیم در هم ضرب ماتریسی کرد؛ ابتدا باید بردار <InlineMath math="\theta" /> را بچرخانیم (بخوابانیم) و به یک بردار سطری <InlineMath math="1 \times (n+1)" /> تبدیل کنیم. به این عمل{' '}
          <MathHint
            title="ترانهاده (Transpose: Aᵀ) چیست؟"
            explanation="ترانهاده یک ماتریس یا بردار یعنی جای سطرها و ستون‌ها را عوض کنیم. پس یک بردار ستونی (با ارتفاع n+1 و عرض ۱) پس از ترانهاده شدن، به یک بردار سطری (با ارتفاع ۱ و عرض n+1) تبدیل می‌شود."
            mathTopicId="math-vectors-matrices"
            mathTopicLabel="بردارها، ترانهاده و ضرب داخلی"
          >
            ترانهاده (Transpose)
          </MathHint>{' '}
          می‌گوییم و با <InlineMath math="\theta^T" /> نشان می‌دهیم. حاصل‌ضرب سطر <InlineMath math="\theta^T" /> در ستون <InlineMath math="x" /> همان{' '}
          <MathHint
            title="ضرب داخلی (Dot Product) چیست؟"
            explanation={
              <>
                در ضرب داخلی دو بردار هم‌اندازه، اولین عضو اولی را در اولین عضو دومی، دومی را در دومی، ... ضرب می‌کنیم و در پایان همه حاصل‌ضرب‌ها را با هم جمع می‌زنیم. خروجی ضرب داخلی همیشه <strong>یک عدد واحد (اسکالر)</strong> است، نه یک بردار!
              </>
            }
            mathTopicId="math-vectors-matrices"
            mathTopicLabel="بردارها، ترانهاده و ضرب داخلی"
          >
            ضرب داخلی (Dot Product)
          </MathHint>{' '}
          است:
        </p>

        <MathBlock
          math="h_\theta(x) = \theta^T x = \begin{bmatrix} \theta_0 & \theta_1 & \cdots & \theta_n \end{bmatrix} \begin{bmatrix} 1 \\ x_1 \\ \vdots \\ x_n \end{bmatrix} = \sum_{j=0}^{n} \theta_j x_j"
          caption="هم‌ارزی کامل شکل جمعی و ضرب داخلی برداری (خروجی یک عدد تکی است)"
        />

        <p>
          <strong>مثال عددی سریع:</strong> فرض کنید مدل قیمت خانه (به میلیارد تومان) برای دو ویژگی متراژ (<InlineMath math="x_1" />) و تعداد اتاق (<InlineMath math="x_2" />) پس از آموزش، بردار <InlineMath math="\theta = [1.5, \; 0.08, \; 0.4]^T" /> را یاد گرفته است. برای یک خانه <InlineMath math="100" /> متری و <InlineMath math="2" /> خوابه، ابتدا <InlineMath math="x_0 = 1" /> می‌گذاریم و سپس ضرب داخلی را حساب می‌کنیم:
        </p>
        <MathBlock math="x = \begin{bmatrix} 1 \\ 100 \\ 2 \end{bmatrix} \implies h_\theta(x) = \theta^T x = (1.5 \times 1) + (0.08 \times 100) + (0.4 \times 2) = 1.5 + 8 + 0.8 = 10.3" />

        <VectorDotProductPlot />

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          تابع هزینه و Gradient Descent چندمتغیره (چرا فرمول تقریباً عوض نمی‌شود؟)
        </h2>
        <p>
          حالا که <InlineMath math="h_\theta(x) = \theta^T x" /> را داریم، تابع هزینه همچنان میانگین نصف مربعات خطا روی تمام <InlineMath math="m" /> نمونه است:
        </p>
        <MathBlock math="J(\theta) = \frac{1}{2m} \sum_{i=1}^{m} \left( \theta^T x^{(i)} - y^{(i)} \right)^2" />
        <p>
          برای به‌روزرسانی هر پارامتر <InlineMath math="\theta_j" />، کافی است از <InlineMath math="J(\theta)" />{' '}
          <MathHint
            title="مشتق جزئی و قاعده زنجیره‌ای"
            explanation={
              <>
                وقتی تابع هزینه به چند پارامتر وابسته است، برای پیدا کردن شیب در راستای <InlineMath math="\theta_j" /> بقیه پارامترها را ثابت فرض می‌کنیم و فقط نسبت به <InlineMath math="\theta_j" /> مشتق می‌گیریم. چون ضریب <InlineMath math="\theta_j" /> در <InlineMath math="h_\theta(x^{(i)})" /> برابر با <InlineMath math="x_j^{(i)}" /> است، طبق قاعده زنجیره‌ای یک <InlineMath math="x_j^{(i)}" /> از مشتق درونی بیرون می‌آید.
              </>
            }
            mathTopicId="math-calculus-derivatives"
            mathTopicLabel="مشتق، مشتق جزئی و قاعده زنجیره‌ای"
          >
            مشتق جزئی
          </MathHint>{' '}
          بگیریم. با اعمال قاعده زنجیره‌ای دقیقاً مثل حالت تک‌متغیره، توان ۲ با <InlineMath math="\frac{1}{2}" /> ساده می‌شود و مشتق درونی عبارت <InlineMath math="\theta_0 x_0^{(i)} + \dots + \theta_j x_j^{(i)} + \dots" /> نسبت به <InlineMath math="\theta_j" /> برابر با <InlineMath math="x_j^{(i)}" /> خواهد بود:
        </p>
        <MathBlock math="\frac{\partial J(\theta)}{\partial \theta_j} = \frac{1}{m} \sum_{i=1}^{m} \left( h_\theta(x^{(i)}) - y^{(i)} \right) x_j^{(i)}" />
        <MathBlock math="\theta_j := \theta_j - \alpha \frac{1}{m} \sum_{i=1}^{m} \left( h_\theta(x^{(i)}) - y^{(i)} \right) x_j^{(i)} \qquad (\text{همزمان برای } j = 0, 1, \dots, n)" />
        <p>
          دقت کنید که وقتی <InlineMath math="j = 0" /> است، به دلیل تعریف هوشمندانه <InlineMath math="x_0^{(i)} = 1" />، ضرب در <InlineMath math="x_0^{(i)}" /> هیچ تأثیری ندارد و دقیقاً همان فرمول <InlineMath math="\frac{\partial J}{\partial \theta_0}" /> درس قبل به طور خودکار به دست می‌آید! همچنین یادتان باشد تمام <InlineMath math="n + 1" /> پارامتر باید با استفاده از مقادیر <em>قبلی</em> <InlineMath math="\theta" /> به صورت <strong>هم‌زمان (Simultaneous Update)</strong> به‌روزرسانی شوند.
        </p>
      </div>
    ),
    summaryPoints: [
      <>در رگرسیون چندمتغیره با <InlineMath math="n" /> ویژگی، مجموعاً <InlineMath math="n+1" /> پارامتر داریم و <InlineMath math="x_j^{(i)}" /> به ویژگی <InlineMath math="j" />-ام نمونه <InlineMath math="i" />-ام اشاره می‌کند.</>,
      <>با تعریف ویژگی ثابت <InlineMath math="x_0 = 1" />، معادله طولانی خطی به ضرب داخلی فشرده <InlineMath math="h_\theta(x) = \theta^T x" /> تبدیل می‌شود.</>,
      <>مشتق جزئی نسبت به <InlineMath math="\theta_j" /> همیشه عامل <InlineMath math="x_j^{(i)}" /> را بیرون می‌آورد و برای <InlineMath math="j=0" /> با توجه به <InlineMath math="x_0^{(i)}=1" /> به طور خودکار با فرمول تک‌متغیره یکسان می‌شود.</>,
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
          وقتی از یک ویژگی به چند ویژگی می‌رویم، یک چالش بسیار جدی در عمل رخ می‌دهد: معمولاً واحد اندازه‌گیری ویژگی‌ها با هم زمین تا آسمان فرق دارد! فرض کنید ویژگی اول (<InlineMath math="x_1" />) متراژ خانه است که بین <InlineMath math="50" /> تا <InlineMath math="250" /> متر مربع تغییر می‌کند، و ویژگی دوم (<InlineMath math="x_2" />) تعداد اتاق خواب است که فقط بین <InlineMath math="1" /> تا <InlineMath math="5" /> قرار دارد. اگر بدون هیچ تغییری Gradient Descent را اجرا کنیم، چه اتفاقی می‌افتد؟
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          چرا اختلاف مقیاس ویژگی‌ها باعث کندی Gradient Descent می‌شود؟
        </h2>
        <p>
          بیایید با یک محاسبه ساده ریاضی علت را ببینیم. در معادله <InlineMath math="h_\theta(x) = \theta_0 + \theta_1 x_1 + \theta_2 x_2" />:
        </p>
        <ul className="list-disc pr-6 space-y-2">
          <li>
            اگر <InlineMath math="\theta_1" /> را فقط <InlineMath math="0.1" /> تغییر دهیم، چون در <InlineMath math="x_1 \approx 200" /> ضرب می‌شود، خروجی مدل ناگهان <InlineMath math="0.1 \times 200 = 20" /> واحد تغییر می‌کند و تابع هزینه <InlineMath math="J(\theta)" /> شدیداً تکان می‌خورد!
          </li>
          <li>
            اما اگر <InlineMath math="\theta_2" /> را به همان اندازه یعنی <InlineMath math="0.1" /> تغییر دهیم، چون در <InlineMath math="x_2 \approx 2" /> ضرب می‌شود، خروجی فقط <InlineMath math="0.1 \times 2 = 0.2" /> واحد تغییر می‌کند؛ یعنی حساسیت هزینه نسبت به <InlineMath math="\theta_1" /> صد برابر بیشتر از <InlineMath math="\theta_2" /> است!
          </li>
        </ul>
        <p>
          در نتیجه، نمودار{' '}
          <MathHint
            title="منحنی تراز (Contour Plot) چیست؟"
            explanation="نمایش دوبعدی کاسه سه‌بعدی تابع هزینه از بالا؛ هر حلقه بیضی‌شکل نقاطی را نشان می‌دهد که مقدار هزینه J(θ) روی آن‌ها برابر است. هدف Gradient Descent رسیدن به مرکز کوچک‌ترین حلقه است."
            lessonId="cost-function"
            lessonLabel="تابع هزینه (Cost Function)"
          >
            منحنی‌های تراز تابع هزینه
          </MathHint>{' '}
          به جای دایره‌های متقارن و خوش‌فرم، به <strong>بیضی‌های بسیار کشیده و لاغر</strong> تبدیل می‌شوند. چون جهت گرادیان همیشه عمود بر خطوط تراز است، الگوریتم به جای اینکه مستقیم به سمت کف دره حرکت کند، مدام از یک دیواره باریک به دیواره مقابل پرتاب می‌شود (نوسان زیگزاگی) و هزاران تکرار طول می‌کشد تا به جواب برسد.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          راه‌حل: مقیاس‌بندی ویژگی‌ها (Feature Scaling) و نرمال‌سازی میانگین
        </h2>
        <p>
          برای اینکه کاسه تابع هزینه دوباره گرد و متقارن شود، باید قبل از شروع آموزش، بازه عددی تمام ویژگی‌ها را در یک حدود مشابه (مثلاً تقریباً بین <InlineMath math="-1" /> تا <InlineMath math="+1" /> یا <InlineMath math="-0.5" /> تا <InlineMath math="+0.5" />) قرار دهیم. به این کار <strong>Feature Scaling</strong> و <strong>Mean Normalization</strong> می‌گوییم:
        </p>

        <MathBlock
          math="x_j' = \frac{x_j - \mu_j}{s_j}"
          caption="فرمول نرمال‌سازی میانگین و مقیاس‌بندی برای هر ویژگی (روی ویژگی ثابت ۱ اعمال نمی‌شود)"
        />

        <p>بیایید ببینیم هر دو عملگر ریاضی در این فرمول دقیقاً چه کاری انجام می‌دهند:</p>
        <ul className="list-disc pr-6 space-y-2.5">
          <li>
            <strong>تفریق میانگین (<InlineMath math="x_j - \mu_j" />):</strong> که در آن{' '}
            <MathHint
              title="میانگین (Mean: μ)"
              explanation={
                <>
                  معدل تمام مقادیر آن ستون در مجموعه آموزش: <InlineMath math="\mu_j = \frac{1}{m}\sum_{i=1}^m x_j^{(i)}" />. کم کردن میانگین، مرکز داده‌ها را دقیقاً روی عدد صفر می‌آورد.
                </>
              }
              mathTopicId="math-sigma-product"
              mathTopicLabel="نماد سیگما، میانگین و واریانس"
            >
              <InlineMath math="\mu_j" /> میانگین ویژگی <InlineMath math="j" />-ام
            </MathHint>{' '}
            است. با کم کردن آن، مقادیر کمتر از میانگین منفی و مقادیر بیشتر از میانگین مثبت می‌شوند و میانگین جدید کل ستون دقیقاً صفر می‌شود.
          </li>
          <li>
            <strong>تقسیم بر مقیاس پراکندگی (<InlineMath math="s_j" />):</strong> معمولاً به جای <InlineMath math="s_j" /> یکی از دو معیار زیر را می‌گذارند: یا <strong>دامنه تغییرات</strong> (<InlineMath math="\max(x_j) - \min(x_j)" />، که خروجی را دقیقاً در بازه طول ۱ نگه می‌دارد)، و یا{' '}
            <MathHint
              title="انحراف معیار (Standard Deviation: σ)"
              explanation={
                <>
                  شاخصی که نشان می‌دهد داده‌ها به طور متوسط چقدر از میانگین فاصله دارند: <InlineMath math="\sigma_j = \sqrt{\frac{1}{m}\sum (x_j^{(i)} - \mu_j)^2}" />. اگر از <InlineMath math="\sigma_j" /> استفاده کنیم به این روش <strong>Standardization (استانداردسازی Z-score)</strong> می‌گویند.
                </>
              }
              mathTopicId="math-sigma-product"
              mathTopicLabel="نماد سیگما، میانگین و واریانس"
            >
              انحراف معیار (<InlineMath math="\sigma_j" />)
            </MathHint>{' '}
            آن ویژگی. تقسیم بر <InlineMath math="s_j" /> باعث می‌شود واحدهای بزرگ مثل میلیون یا متر مربع کوچک شوند و با تعداد اتاق‌ها هم‌وزن شوند.
          </li>
        </ul>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          مثال عددی مقیاس‌بندی و یک هشدار حیاتی در زمان پیش‌بینی
        </h2>
        <p>
          فرض کنید داده‌های متراژ ۶ خانه برابر <InlineMath math="60, 90, 120, 150, 180, 210" /> است. میانگین برابر <InlineMath math="\mu_1 = \frac{810}{6} = 135" /> و دامنه تغییرات برابر <InlineMath math="s_1 = 210 - 60 = 150" /> است. برای تبدیل متراژ خانه ۱۵۰ متری داریم:
        </p>
        <MathBlock math="x_1' = \frac{150 - 135}{150} = \frac{15}{150} = +0.10" />
        <p>
          <strong>نکته مهم:</strong> آیا مقیاس‌بندی اطلاعات داده‌ها را خراب می‌کند؟ خیر! ما فقط دستگاه مختصات را تغییر مقیاس دادیم (مثل تبدیل سانتی‌متر به متر)؛ مدل همچنان همان خط بهینه را یاد می‌گیرد، فقط پارامترهای <InlineMath math="\theta'" /> در مقیاس جدید به دست می‌آیند. اما یادتان باشد هنگام <strong>استنتاج (پیش‌بینی برای یک خانه جدید)</strong>، حتماً باید ویژگی خانه جدید را با همان <InlineMath math="\mu_j" /> و <InlineMath math="s_j" /> محاسبه‌شده از داده‌های آموزش تبدیل کنید و بعد به مدل بدهید!
        </p>

        <FeatureScalingPlot />

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          بررسی نمودار هزینه، انتخاب نرخ یادگیری و معیار توقف
        </h2>
        <p>
          در عمل، وقتی تعداد ویژگی‌ها زیاد است دیگر نمی‌توانیم منحنی‌های تراز را در فضای ۱۰ یا ۱۰۰ بعدی ببینیم. بهترین ابزار برای اطمینان از سلامت Gradient Descent این است که مقدار تابع هزینه <InlineMath math="J(\theta)" /> را پس از هر تکرار رسم کنیم:
        </p>
        <ul className="list-disc pr-6 space-y-2">
          <li>
            اگر منحنی هزینه پیوسته رو به پایین است و پس از مدتی تقریباً افقی می‌شود، الگوریتم به درستی به کمینه همگرا شده است.
          </li>
          <li>
            اگر منحنی هزینه صعودی شد یا مرتب بالا و پایین می‌پرد، نرخ یادگیری <InlineMath math="\alpha" /> بیش از حد بزرگ است و باید کوچک‌تر شود (در عمل معمولاً مقادیر لگاریتمی مثل <InlineMath math="0.001, 0.003, 0.01, 0.03, 0.1, 0.3" /> را امتحان می‌کنند).
          </li>
          <li>
            <strong>معیار توقف (Stopping Criterion):</strong> زمانی حلقه را متوقف می‌کنیم که کاهش هزینه در یک تکرار از یک آستانه خیلی کوچک (مثلاً <InlineMath math="10^{-3}" /> یا <InlineMath math="10^{-5}" />) کمتر شود، یا به حداکثر تعداد تکرارهای از پیش تعیین‌شده برسیم.
          </li>
        </ul>
      </div>
    ),
    summaryPoints: [
      <>اختلاف شدید مقیاس ویژگی‌ها باعث می‌شود حساسیت هزینه به پارامترها نامتقارن شود، کانتورها بیضی کشیده شوند و Gradient Descent نوسان کند.</>,
      <>با نرمال‌سازی <InlineMath math="x'_j = \frac{x_j - \mu_j}{s_j}" /> تمام ویژگی‌ها حول صفر و در یک بازه هم‌تراز قرار می‌گیرند.</>,
      <>برای پیش‌بینی روی داده‌های جدید حتماً باید از همان <InlineMath math="\mu_j" /> و <InlineMath math="s_j" /> مرحله آموزش استفاده کنید.</>,
      <>رسم نمودار هزینه <InlineMath math="J(\theta)" /> در طول تکرارها بهترین ابزار برای تشخیص همگرایی یا بیش‌ازحد بزرگ بودن <InlineMath math="\alpha" /> است.</>,
    ],
  },
  {
    id: 'polynomial-regression',
    number: 10,
    title: 'رگرسیون چندجمله‌ای',
    groupId: 'multivariate-normal',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <p>
          تا اینجا مدل ما فقط می‌توانست یک خط یا صفحه کاملاً صاف از میان نقاط عبور دهد. اما در طبیعت و اقتصاد، بسیاری از رابطه‌ها منحنی‌شکل هستند؛ مثلاً سرعت رشد قیمت خانه با افزایش متراژ ممکن است ابتدا تند باشد و بعد ملایم شود، یا بازده یک کارخانه تا جایی بالا برود و بعد به شکل یک قوس برگردد. آیا برای مدل کردن منحنی‌ها مجبوریم رگرسیون خطی را کنار بگذاریم؟ خیر! با <strong>مهندسی ویژگی (Feature Engineering)</strong> می‌توانیم همان موتور رگرسیون خطی چندمتغیره را برای ساخت منحنی‌های پیچیده به کار بگیریم.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          مهندسی ویژگی: ساخت ویژگی‌های جدید و معنادار
        </h2>
        <p>
          منظور از مهندسی ویژگی این است که با استفاده از دانش مسئله، ویژگی‌های خام اولیه را ترکیب یا تبدیل کنیم تا رابطه پنهان داده‌ها برای مدل آشکارتر شود. برای مثال، فرض کنید برای پیش‌بینی قیمت زمین دو ستون داریم: عرض زمین (<InlineMath math="x_1" />) و عمق زمین (<InlineMath math="x_2" />). در بازار مسکن، قیمت زمین نه فقط با جمع عرض و عمق، بلکه مستقیم با <strong>مساحت</strong> آن تغییر می‌کند؛ بنابراین با ساخت ویژگی ترکیبی <InlineMath math="x_3 = x_1 \times x_2" /> اطلاعات بسیار ارزشمندتری به مدل می‌دهیم.
        </p>
        <p>
          به همین ترتیب، اگر تنها یک ورودی <InlineMath math="x" /> داشته باشیم اما پراکندگی داده‌ها خمیده باشد، کافی است توان‌های <InlineMath math="x" /> را به عنوان ویژگی‌های جدید بسازیم:
        </p>
        <MathBlock math="z_1 = x, \qquad z_2 = x^2, \qquad z_3 = x^3" />
        <p>
          وقتی این ستون‌های ساخته‌شده را به عنوان ویژگی‌های ورودی به رگرسیون خطی چندمتغیره می‌دهیم، مدل خروجی به <strong>رگرسیون چندجمله‌ای (Polynomial Regression)</strong> تبدیل می‌شود:
        </p>

        <MathBlock
          math="h_\theta(x) = \sum_{j=0}^{M} \theta_j x^j = \theta_0 + \theta_1 x + \theta_2 x^2 + \cdots + \theta_M x^M"
          caption="چندجمله‌ای درجه M (برای M=1 خط راست، M=2 سهمی درجه دوم، و M=3 منحنی مکعبی است)"
        />

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          چرا به رگرسیون چندجمله‌ای هنوز «مدل خطی» می‌گوییم؟
        </h2>
        <p>
          این یکی از مهم‌ترین نکات مفهومی یادگیری ماشین است: نمودار <InlineMath math="h_\theta(x) = \theta_0 + \theta_1 x + \theta_2 x^2" /> روی محور <InlineMath math="x" /> یک سهمی (منحنی غیرخطی) است؛ پس چرا از نظر ریاضی همچنان در دسته مدل‌های <strong>خطی</strong> قرار می‌گیرد و با همان Gradient Descent یا Normal Equation حل می‌شود؟
        </p>
        <p>
          پاسخ در نگاه کردن به <strong>پارامترهای <InlineMath math="\theta" /></strong> است، نه ورودی <InlineMath math="x" />! در ریاضیات، خطی بودن یک مدل بر اساس نحوه قرار گرفتن پارامترهای مجهول <InlineMath math="\theta_j" /> سنجیده می‌شود:
        </p>
        <ul className="list-disc pr-6 space-y-2">
          <li>
            مدل <InlineMath math="\theta_0 + \theta_1 x + \theta_2 x^2" /> نسبت به <InlineMath math="\theta_0, \theta_1, \theta_2" /> <strong>کاملاً خطی</strong> است؛ هیچ پارامتری به توان ۲ نرسیده، داخل تابع <InlineMath math="\sin" /> نرفته و دو پارامتر در هم ضرب نشده‌اند (برخلاف مدلی مثل <InlineMath math="\theta_0 + \sin(\theta_1 x)" /> یا <InlineMath math="\theta_1 \theta_2 x" /> که غیرخطی در پارامترها هستند).
          </li>
          <li>
            از دید الگوریتم آموزش، پس از آنکه یک بار در ابتدای کار ستون <InlineMath math="z_2 = x^2" /> را حساب کردید، معادله دقیقاً برابر <InlineMath math="\theta_0 + \theta_1 z_1 + \theta_2 z_2" /> است! پس تابع هزینه <InlineMath math="J(\theta)" /> همچنان{' '}
            <MathHint
              title="تابع محدب (Convex)"
              explanation="تابعی شبیه یک کاسه بدون چاله فرعی؛ در این حالت هر کمینه محلی همان کمینه سراسری است و Gradient Descent هیچ‌گاه در دام کمینه‌های اشتباه گیر نمی‌افتد."
              lessonId="cost-function"
              lessonLabel="تابع هزینه (Cost Function)"
            >
              کاملاً محدب (Convex)
            </MathHint>{' '}
            باقی می‌ماند و دقیقاً همان فرمول‌های درس ۸ برای آن کار می‌کنند.
          </li>
        </ul>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          اهمیت دوچندان Feature Scaling و تفاوت تبدیل‌های غیرچندجمله‌ای
        </h2>
        <p>
          در رگرسیون چندجمله‌ای، <strong>مقیاس‌بندی ویژگی‌ها</strong> از همیشه ضروری‌تر است! فرض کنید <InlineMath math="x" /> بین <InlineMath math="1" /> تا <InlineMath math="100" /> تغییر می‌کند؛ آنگاه <InlineMath math="x^2" /> تا <InlineMath math="10{,}000" /> و <InlineMath math="x^3" /> تا <InlineMath math="1{,}000{,}000" /> بالا می‌رود! بدون{' '}
          <MathHint
            title="یادآوری Feature Scaling"
            explanation="اگر ستون x³ تا یک میلیون برود در حالی که x تا ۱۰۰ است، کانتورهای تابع هزینه به شدت کشیده می‌شوند و Gradient Descent بسیار کند یا واگرا می‌شود."
            lessonId="gradient-descent-in-practice"
            lessonLabel="Gradient Descent در عمل"
          >
            Feature Scaling
          </MathHint>{' '}
          این اختلاف مقیاس ده‌هزار یا میلیون‌برابری باعث واگرایی سریع الگوریتم می‌شود (همیشه اول توان‌ها مثل <InlineMath math="x^2, x^3" /> را بسازید و بعد روی هر ستون جدید جداگانه Scaling انجام دهید!).
        </p>
        <p>
          همچنین باید بدانید که انتخاب درجه خیلی بزرگ (مثلاً <InlineMath math="M = 15" />) باعث می‌شود منحنی بیش از حد به نقاط آموزشی بچسبد و بین نقاط موج‌های غیرعادی بزند؛ به این مشکل{' '}
          <MathHint
            title="بیش‌برازش (Overfitting)"
            explanation="وقتی مدل بیش از حد پیچیده می‌شود، به جای یادگیری روند واقعی داده‌ها، نویزهای تصادفی داده‌های آموزش را حفظ می‌کند و روی داده‌های جدید عملکرد ضعیفی نشان می‌دهد."
            lessonId="intro-ml"
            lessonLabel="مقدمه یادگیری ماشین"
          >
            بیش‌برازش (Overfitting)
          </MathHint>{' '}
          می‌گویند. از سوی دیگر، همیشه مجبور نیستیم از توان‌های صحیح استفاده کنیم: گاهی شکل داده‌ها مثل <InlineMath math="\sqrt{x}" /> با شیب کاهنده بالا می‌رود و هرگز برنمی‌گردد (در حالی که سهمی درجه ۲ در نهایت تغییر جهت می‌دهد). مدل <InlineMath math="h_\theta(x) = \theta_0 + \theta_1 x + \theta_2 \sqrt{x}" /> یک <strong>تبدیل ویژگی (Feature Transformation)</strong> بسیار خوب و خطی در پارامترهاست، اما یک <strong>چندجمله‌ای</strong> محسوب نمی‌شود؛ چون توان <InlineMath math="x^{1/2}" /> یک عدد صحیح نامنفی نیست.
        </p>

        <PolynomialPlot />
      </div>
    ),
    summaryPoints: [
      <>با مهندسی ویژگی (مانند ساخت مساحت یا توان‌های <InlineMath math="x^2, x^3" />) می‌توان منحنی‌های غیرخطی را با همان ساختار خطی مدل کرد.</>,
      <>چندجمله‌ای درجه <InlineMath math="M" /> نسبت به ورودی <InlineMath math="x" /> غیرخطی است، اما نسبت به پارامترهای <InlineMath math="\theta" /> خطی می‌ماند؛ بنابراین تابع هزینه آن همچنان محدب است.</>,
      <>به دلیل رشد سریع توان‌های بالاتر (<InlineMath math="x^2, x^3" />)، انجام Feature Scaling پس از ساخت توان‌ها ضروری است.</>,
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
          در الگوریتم Gradient Descent، باید یک نقطه شروع تصادفی انتخاب کنیم، نرخ یادگیری <InlineMath math="\alpha" /> را تنظیم کنیم و صدها یا هزاران بار گام برداریم تا کم‌کم به کف دره برسیم. اما آیا در رگرسیون خطی راهی وجود دارد که بدون هیچ تکرار و حدس زدنی، فقط با حل یک معادله ریاضی در <strong>یک مرحله</strong> مستقیماً به دقیق‌ترین مقدار <InlineMath math="\theta" /> برسیم؟
        </p>
        <p>
          پاسخ مثبت است! در ریاضیات پایه می‌دانیم که برای پیدا کردن کمینه یک سهمی ساده مثل <InlineMath math="f(\theta) = (\theta - 3)^2" />، کافی است مشتقش را مساوی صفر قرار دهیم و معادله را حل کنیم. در رگرسیون چندمتغیره نیز دقیقاً همین کار را روی ماتریس‌ها انجام می‌دهیم و به فرمولی به نام <strong>معادله نرمال (Normal Equation)</strong> می‌رسیم. (علت نام‌گذاری «نرمال» یعنی <em>عمود</em> این است که در جواب بهینه، بردار خطای مدل <InlineMath math="X\theta - y" /> بر فضای ستون‌های ماتریس داده‌ها عمود می‌شود.)
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          پیش‌نیازهای جبر خطی به زبان ساده (چطور با ماتریس‌ها کار کنیم؟)
        </h2>
        <p>
          برای اینکه اثبات معادله نرمال را بدون هیچ ابهامی بفهمید، این ۵ مفهوم پایه را با دقت مرور می‌کنیم:
        </p>
        <ul className="list-disc pr-6 space-y-3">
          <li>
            <strong>۱. ماتریس طراحی (Design Matrix: <InlineMath math="X" />) و بردار هدف (<InlineMath math="y" />):</strong> به جای اینکه هر بار برای یک نمونه بنویسیم <InlineMath math="\theta^T x^{(i)}" />، کل جدول داده‌ها را در یک ماتریس بزرگ به نام <InlineMath math="X" /> می‌ریزیم. هر سطر ماتریس <InlineMath math="X" /> یک نمونه است، ستون اول آن همیشه <InlineMath math="1" /> (برای <InlineMath math="x_0 = 1" />) است و ستون‌های بعدی ویژگی‌های <InlineMath math="x_1, \dots, x_n" /> هستند. پس ابعاد <InlineMath math="X" /> برابر <InlineMath math="m \times (n+1)" /> است. برای مثال با ۳ خانه و ۲ ویژگی:
            <div dir="ltr" className="my-2 text-center">
              <InlineMath math="X = \begin{bmatrix} 1 & x_1^{(1)} & x_2^{(1)} \\ 1 & x_1^{(2)} & x_2^{(2)} \\ 1 & x_1^{(3)} & x_2^{(3)} \end{bmatrix}_{3 \times 3}, \qquad y = \begin{bmatrix} y^{(1)} \\ y^{(2)} \\ y^{(3)} \end{bmatrix}_{3 \times 1}" />
            </div>
          </li>
          <li>
            <strong>۲. قانون ابعاد و ضرب ماتریس‌ها (<InlineMath math="AB" />):</strong> برای ضرب ماتریس <InlineMath math="A_{p \times q}" /> در <InlineMath math="B_{q \times r}" />، باید دو عدد میانی با هم برابر باشند (ستون‌های <InlineMath math="A" /> = سطرهای <InlineMath math="B" />)، و حاصل یک ماتریس با ابعاد بیرونی یعنی <InlineMath math="p \times r" /> می‌شود. درایه سطر <InlineMath math="i" /> و ستون <InlineMath math="j" /> حاصل از ضرب داخلی سطر <InlineMath math="i" />-ام <InlineMath math="A" /> در ستون <InlineMath math="j" />-ام <InlineMath math="B" /> به دست می‌آید.{' '}
            <MathHint
              title="هشدار: ترتیب ضرب ماتریس‌ها مهم است!"
              explanation="برخلاف ضرب اعداد معمولی (که 3×5 = 5×3)، در ماتریس‌ها معمولاً AB با BA برابر نیست! حتی ممکن است AB تعریف شده باشد ولی BA اصلاً قابل ضرب نباشد."
              mathTopicId="math-matrix-algebra"
              mathTopicLabel="جبر ماتریس‌ها، دترمینان و معکوس"
            >
              نکته مهم ترتیب ضرب
            </MathHint>
          </li>
          <li>
            <strong>۳. قانون ترانهاده ضرب (<InlineMath math="(AB)^T = B^T A^T" />):</strong> اگر دو ماتریس را در هم ضرب کنیم و بعد ترانهاده بگیریم، جای آن‌ها برعکس می‌شود! (مثل پوشیدن جوراب و کفش: وقتی می‌خواهید درآورید، اول کفش را درمی‌آورید و بعد جوراب را!). همچنین از طرفی داریم <InlineMath math="(A^T)^T = A" />.
          </li>
          <li>
            <strong>۴. ضرب داخلی به شکل <InlineMath math="e^T e" />:</strong> اگر <InlineMath math="e = [e_1, e_2, \dots, e_m]^T" /> یک بردار خطای <InlineMath math="m \times 1" /> باشد، آنگاه <InlineMath math="e^T" /> یک بردار سطری <InlineMath math="1 \times m" /> است و حاصل‌ضرب <InlineMath math="e^T e" /> ابعاد <InlineMath math="(1 \times m)(m \times 1) = 1 \times 1" /> (یک عدد تکی) دارد که دقیقاً برابر است با مجموع مربعات مؤلفه‌ها:
            <div dir="ltr" className="my-2 text-center">
              <InlineMath math="e^T e = \begin{bmatrix} e_1 & e_2 & \cdots & e_m \end{bmatrix} \begin{bmatrix} e_1 \\ e_2 \\ \vdots \\ e_m \end{bmatrix} = e_1^2 + e_2^2 + \cdots + e_m^2 = \sum_{i=1}^{m} e_i^2" />
            </div>
          </li>
          <li>
            <strong>۵. ماتریس همانی (<InlineMath math="I" />)، معکوس ماتریس (<InlineMath math="A^{-1}" />) و دترمینان (<InlineMath math="\det" />):</strong> در دنیای ماتریس‌ها عمل «تقسیم» تعریف نشده است! اگر معادله <InlineMath math="5\theta = 15" /> داشتیم، به جای تقسیم بر ۵ می‌توانستیم دو طرف را در <InlineMath math="5^{-1} = \frac{1}{5}" /> ضرب کنیم تا شود <InlineMath math="1 \cdot \theta = 3" />. در ماتریس‌ها نیز نقش عدد <InlineMath math="1" /> را{' '}
            <MathHint
              title="ماتریس همانی (Identity Matrix: I)"
              explanation="ماتریس مربعی است که تمام درایه‌های قطر اصلی آن برابر ۱ و بقیه جاها برابر ۰ است. هر ماتریسی در I ضرب شود، بدون تغییر باقی می‌ماند: AI = IA = A."
              mathTopicId="math-matrix-algebra"
              mathTopicLabel="جبر ماتریس‌ها، دترمینان و معکوس"
            >
              ماتریس همانی <InlineMath math="I" />
            </MathHint>{' '}
            بازی می‌کند و نقش <InlineMath math="\frac{1}{a}" /> را <strong>معکوس ماتریس (<InlineMath math="A^{-1}" />)</strong> دارد؛ به طوری که <InlineMath math="A^{-1}A = AA^{-1} = I" />. اما چه زمانی یک ماتریس مربعی معکوس دارد؟ تنها وقتی{' '}
            <MathHint
              title="دترمینان (Determinant) به زبان ساده چیست؟"
              explanation="دترمینان یک عدد است که از درایه‌های ماتریس مربعی محاسبه می‌شود و نشان می‌دهد تبدیل خطی این ماتریس مساحت (یا حجم) فضا را چند برابر می‌کند. اگر det(A) = 0 باشد، یعنی ماتریس فضا را مچاله و مسطح کرده و اطلاعات را از بین برده است؛ پس دیگر نمی‌توان به عقب برگشت و معکوس A⁻¹ وجود ندارد!"
              mathTopicId="math-matrix-algebra"
              mathTopicLabel="جبر ماتریس‌ها، دترمینان و معکوس"
            >
              دترمینان (<InlineMath math="\det(A)" />)
            </MathHint>{' '}
            آن <strong>مخلف صفر</strong> باشد! برای ماتریس <InlineMath math="2 \times 2" /> داریم:
          </li>
        </ul>
        <MathBlock math="A = \begin{bmatrix} a & b \\ c & d \end{bmatrix} \implies \det(A) = ad - bc, \qquad A^{-1} = \frac{1}{ad - bc} \begin{bmatrix} d & -b \\ -c & a \end{bmatrix} \; (\text{در صورت } \det(A) \neq 0)" />

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          گام‌به‌گام تا فرمول معادله نرمال (از تابع هزینه تا جواب ماتریسی)
        </h2>
        <p>
          ابتدا می‌خواهیم پیش‌بینی مدل برای کل <InlineMath math="m" /> نمونه را به جای <InlineMath math="m" /> حلقه جداگانه، در یک ضرب ماتریسی بنویسیم. اگر ماتریس <InlineMath math="X" /> (با ابعاد <InlineMath math="m \times (n+1)" />) را در بردار ستونی <InlineMath math="\theta" /> (با ابعاد <InlineMath math="(n+1) \times 1" />) ضرب کنیم، بردار پیش‌بینی‌های کل نمونه‌ها با ابعاد <InlineMath math="m \times 1" /> ساخته می‌شود:
        </p>
        <MathBlock math="X\theta = \begin{bmatrix} (x^{(1)})^T \theta \\ (x^{(2)})^T \theta \\ \vdots \\ (x^{(m)})^T \theta \end{bmatrix} = \begin{bmatrix} h_\theta(x^{(1)}) \\ h_\theta(x^{(2)}) \\ \vdots \\ h_\theta(x^{(m)}) \end{bmatrix}" />
        <p>
          پس اگر بردار مقادیر واقعی <InlineMath math="y" /> را از آن کم کنیم، بردار خطای کل نمونه‌ها برابر با <InlineMath math="e = X\theta - y" /> است. با استفاده از نکته ۴ در بالا (<InlineMath math="e^T e = \sum e_i^2" />)، تابع هزینه به شکل ماتریسی بسیار تمیز زیر درمی‌آید:
        </p>

        <MathBlock
          math="J(\theta) = \frac{1}{2m} \sum_{i=1}^{m} \left(h_\theta(x^{(i)}) - y^{(i)}\right)^2 = \frac{1}{2m} (X\theta - y)^T (X\theta - y)"
          caption="تبدیل سیگما به شکل ماتریسی فشرده"
        />

        <p>
          <strong>مرحله ۱ (باز کردن پرانتزها):</strong> از قانون ترانهاده <InlineMath math="(A - B)^T = A^T - B^T" /> و قانون <InlineMath math="(X\theta)^T = \theta^T X^T" /> استفاده می‌کنیم تا پرانتز اول را باز کنیم، سپس دو پرانتز را مثل جبر معمولی در هم ضرب می‌کنیم (با حفظ ترتیب چپ و راست!):
        </p>
        <MathBlock math="J(\theta) = \frac{1}{2m} (\theta^T X^T - y^T)(X\theta - y) = \frac{1}{2m} \left( \theta^T X^T X \theta - \theta^T X^T y - y^T X \theta + y^T y \right)" />

        <p>
          <strong>مرحله ۲ (ادغام دو جمله میانی):</strong> به ابعاد جمله <InlineMath math="\theta^T X^T y" /> دقت کنید: <InlineMath math="(1 \times (n+1)) \cdot ((n+1) \times m) \cdot (m \times 1) = 1 \times 1" />! یعنی <InlineMath math="\theta^T X^T y" /> یک ماتریس نیست، بلکه فقط <strong>یک عدد تک (اسکالر)</strong> است. ترانهاده هر عدد تکی برابر خودش است؛ و اگر از <InlineMath math="\theta^T X^T y" /> ترانهاده بگیریم می‌شود <InlineMath math="(\theta^T X^T y)^T = y^T (X^T)^T (\theta^T)^T = y^T X \theta" />! بنابراین دو جمله وسط دقیقاً با هم برابرند و جمعشان می‌شود <InlineMath math="-2 y^T X \theta" />:
        </p>
        <MathBlock math="J(\theta) = \frac{1}{2m} \left( \theta^T X^T X \theta - 2 y^T X \theta + y^T y \right)" />

        <p>
          <strong>مرحله ۳ (گرفتن گرادیان ماتریسی نسبت به بردار <InlineMath math="\theta" />):</strong> اکنون می‌خواهیم از هر سه جمله نسبت به بردار <InlineMath math="\theta" /> مشتق بگیریم (یعنی برداری بسازیم که مؤلفه <InlineMath math="j" />-ام آن <InlineMath math="\frac{\partial J}{\partial \theta_j}" /> باشد). دو قانون ساده در{' '}
          <MathHint
            title="دو قانون طلایی مشتق برداری"
            explanation={
              <>
                <div className="space-y-1">
                  <div>۱) برای بردار ثابت <InlineMath math="b" />: <InlineMath math="\nabla_\theta (b^T \theta) = b" /> (درست مثل <InlineMath math="\frac{d}{d\theta}(b\theta)=b" />).</div>
                  <div>۲) برای ماتریس مربعی <InlineMath math="A" />: <InlineMath math="\nabla_\theta (\theta^T A \theta) = (A + A^T)\theta" />. اگر <InlineMath math="A" /> متقارن باشد (<InlineMath math="A^T = A" />)، می‌شود <InlineMath math="2A\theta" /> (درست مثل <InlineMath math="\frac{d}{d\theta}(a\theta^2)=2a\theta" />).</div>
                </div>
              </>
            }
            mathTopicId="math-matrix-algebra"
            mathTopicLabel="جبر ماتریس‌ها و مشتق برداری"
          >
            حساب دیفرانسیل ماتریسی
          </MathHint>{' '}
          کار ما را تمام می‌کنند:
        </p>
        <ul className="list-disc pr-6 space-y-2">
          <li>
            جمله سوم (<InlineMath math="y^T y" />) هیچ <InlineMath math="\theta" /> ای ندارد؛ پس مشتقش صفر می‌شود.
          </li>
          <li>
            جمله دوم را می‌توان به شکل <InlineMath math="-2 (X^T y)^T \theta" /> نوشت که از شکل <InlineMath math="b^T \theta" /> است؛ پس مشتقش می‌شود <InlineMath math="-2 X^T y" />.
          </li>
          <li>
            در جمله اول (<InlineMath math="\theta^T (X^T X) \theta" />)، ماتریس <InlineMath math="A = X^T X" /> همیشه <strong>متقارن</strong> است؛ زیرا <InlineMath math="(X^T X)^T = X^T (X^T)^T = X^T X" />. پس مشتقش طبق قانون دوم می‌شود <InlineMath math="2 X^T X \theta" />!
          </li>
        </ul>

        <MathBlock math="\nabla_\theta J(\theta) = \frac{1}{2m} \left( 2 X^T X \theta - 2 X^T y \right) = \frac{1}{m} \left( X^T X \theta - X^T y \right)" />

        <p>
          <strong>مرحله ۴ (صفر قرار دادن گرادیان و حل برای <InlineMath math="\theta" />):</strong> در کف دره تابع هزینه محدب، شیب در تمام جهت‌ها صفر است؛ پس <InlineMath math="\nabla_\theta J(\theta) = 0" /> قرار می‌دهیم و دو طرف را در <InlineMath math="m" /> ضرب می‌کنیم:
        </p>
        <MathBlock math="X^T X \theta - X^T y = 0 \quad \Longrightarrow \quad X^T X \theta = X^T y" />
        <p>
          اکنون برای تنها ماندن <InlineMath math="\theta" />، باید ماتریس <InlineMath math="X^T X" /> را از سمت چپ آن پاک کنیم. چون تقسیم ماتریسی نداریم، <strong>فقط در صورتی که ماتریس مربعی <InlineMath math="X^T X" /> معکوس‌پذیر باشد</strong>، هر دو طرف معادله را <strong>از سمت چپ</strong> در معکوس آن یعنی <InlineMath math="(X^T X)^{-1}" /> ضرب می‌کنیم. سمت چپ تبدیل به <InlineMath math="(X^T X)^{-1}(X^T X)\theta = I\theta = \theta" /> می‌شود و معادله نرمال متولد می‌شود:
        </p>

        <MathBlock
          math="\theta = (X^T X)^{-1} X^T y"
          caption="فرمول معادله نرمال (معتبر در صورت معکوس‌پذیر بودن ماتریس متقارن)"
        />

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          مثال حل‌شده کامل گام‌به‌گام با ماتریس‌ها
        </h2>
        <p>
          در ابزار گام‌به‌گام زیر می‌توانید تمام مراحل ساخت ماتریس <InlineMath math="X" />، ضرب ماتریس‌ها (با نمایش تصویری مؤلفه‌های در حال ضرب)، محاسبه دترمینان و معکوس و رسیدن به نتیجه <InlineMath math="\theta_0 = 1, \; \theta_1 = 1" /> را مشاهده کنید:
        </p>

        <NormalEquationStepper />

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          شرط معکوس‌پذیری در معادله نرمال و مقایسه با Gradient Descent
        </h2>
        <p>
          اگر دترمینان <InlineMath math="X^T X" /> صفر شود، فرمول <InlineMath math="(X^T X)^{-1}" /> تعریف نمی‌شود (به چنین ماتریسی Singular می‌گویند). این مشکل در عمل به دو دلیل اصلی رخ می‌دهد:
        </p>
        <ul className="list-disc pr-6 space-y-2">
          <li>
            <strong>۱. ویژگی‌های تکراری یا وابسته خطی (Multicollinearity):</strong> مثلاً اگر هم «متراژ به متر مربع» و هم «متراژ به فوت مربع» را به عنوان دو ستون بگذارید، ستون دوم همیشه ضریب ثابتی از ستون اول است (<InlineMath math="x_2 \approx 10.76\, x_1" />). در این حالت بی‌نهایت جواب معادل وجود دارد و مدل نمی‌داند وزن را به کدام بدهد.
          </li>
          <li>
            <strong>۲. تعداد ویژگی‌ها بیشتر از یا مساوی نمونه‌ها (<InlineMath math="n \ge m" />):</strong> اگر فقط ۱۰ خانه داشته باشید اما ۵۰ ویژگی برای هر کدام ثبت کرده باشید، تعداد مجهولات از معادلات بیشتر است و یک جواب یکتا وجود ندارد. (راه‌حل: حذف ویژگی‌های تکراری، استفاده از Regularization یا استفاده از شبه‌معکوس / Gradient Descent).
          </li>
        </ul>
        <p>
          <strong>مقایسه عملی با Gradient Descent:</strong> مزیت بزرگ معادله نرمال این است که هیچ نیازی به انتخاب <InlineMath math="\alpha" />، تکرار حلقه و حتی Feature Scaling ندارد! اما مشکلش اینجاست که محاسبه معکوس یک ماتریس <InlineMath math="(n+1) \times (n+1)" /> هزینه‌ای از مرتبه <InlineMath math="O(n^3)" /> دارد. اگر <InlineMath math="n = 1{,}000" /> باشد بسیار سریع است، اما اگر <InlineMath math="n = 1{,}000{,}000" /> ویژگی داشته باشید، <InlineMath math="(10^6)^3 = 10^{18}" /> عملیات غیرممکن می‌شود؛ به همین دلیل برای داده‌های با ویژگی‌های بسیار زیاد (معمولاً <InlineMath math="n > 10{,}000" />)، <strong>Gradient Descent</strong> انتخاب برنده است.
        </p>
      </div>
    ),
    summaryPoints: [
      <>معادله نرمال <InlineMath math="\theta = (X^T X)^{-1} X^T y" /> با نوشتن تابع هزینه به فرم ماتریسی <InlineMath math="\frac{1}{2m}(X\theta-y)^T(X\theta-y)" /> و صفر قرار دادن گرادیان ماتریسی به دست می‌آید.</>,
      <>این فرمول تنها زمانی یکتا و قابل محاسبه است که <InlineMath math="X^T X" /> معکوس‌پذیر باشد (بدون ویژگی تکراری و معمولاً <InlineMath math="m > n" />).</>,
      <>معادله نرمال نیازی به انتخاب نرخ یادگیری <InlineMath math="\alpha" /> یا Feature Scaling ندارد و در یک قدم جواب دقیق را می‌دهد.</>,
      <>به دلیل پیچیدگی زمانی <InlineMath math="O(n^3)" /> معکوس ماتریس، برای تعداد ویژگی‌های بسیار زیاد (<InlineMath math="n > 10{,}000" />) استفاده از Gradient Descent بسیار سریع‌تر است.</>,
    ],
  },
  {
    id: 'multivariate-normal-cheat-sheet',
    number: 103,
    title: 'Cheat Sheet: برگه تقلب رگرسیون چندمتغیره، Scaling و معادله نرمال',
    groupId: 'multivariate-normal',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <div className="rounded-xl border border-teal-200 bg-teal-50/70 p-4 text-[15px] text-teal-950 leading-7">
          <strong>مرور سریع فصل سوم (درس‌های ۸ تا ۱۱):</strong> نمادگذاری دواندیسی، ترفند <InlineMath math="x_0=1" />، مقیاس‌بندی ویژگی‌ها، رگرسیون چندجمله‌ای و استخراج/کاربرد معادله نرمال.
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۱. برگه فرمول‌های کلیدی فصل سوم
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100 text-slate-800">
              <tr>
                <th className="border border-slate-200 px-3 py-2 text-right">مفهوم</th>
                <th className="border border-slate-200 px-3 py-2 text-right">فرمول و ابعاد</th>
                <th className="border border-slate-200 px-3 py-2 text-right">توضیح</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">نمایش برداری فرضیه</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="h_\theta(x) = \theta^T x = \sum_{j=0}^n \theta_j x_j" /></td>
                <td className="border border-slate-200 px-3 py-2"><InlineMath math="\theta, x \in \mathbb{R}^{n+1}" /> با قرارداد ثابت <InlineMath math="x_0 = 1" /></td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">گرادیان چندمتغیره</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="\theta_j := \theta_j - \frac{\alpha}{m}\sum_{i=1}^m (h_\theta(x^{(i)}) - y^{(i)}) x_j^{(i)}" /></td>
                <td className="border border-slate-200 px-3 py-2">به‌روزرسانی هم‌زمان برای <InlineMath math="j=0, 1, \dots, n" /></td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">مقیاس‌بندی (Feature Scaling)</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="x_j' = \frac{x_j - \mu_j}{s_j}" /></td>
                <td className="border border-slate-200 px-3 py-2"><InlineMath math="s_j" /> دامنه (<InlineMath math="\max-\min" />) یا انحراف معیار <InlineMath math="\sigma_j" /> (بدون تغییر <InlineMath math="x_0=1" />)</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">چندجمله‌ای درجه <InlineMath math="M" /></td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="h_\theta(x) = \sum_{j=0}^M \theta_j x^j" /></td>
                <td className="border border-slate-200 px-3 py-2">نسبت به <InlineMath math="x" /> غیرخطی ولی نسبت به <InlineMath math="\theta" /> خطی و محدب</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">هزینه ماتریسی</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="J(\theta) = \frac{1}{2m}(X\theta - y)^T(X\theta - y)" /></td>
                <td className="border border-slate-200 px-3 py-2"><InlineMath math="X \in \mathbb{R}^{m \times (n+1)}" /> (ماتریس طراحی) و <InlineMath math="y \in \mathbb{R}^{m \times 1}" /></td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">معادله نرمال</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="\theta = (X^T X)^{-1} X^T y" /></td>
                <td className="border border-slate-200 px-3 py-2">پاسخ بسته یک‌مرحله‌ای به شرط <InlineMath math="\det(X^T X) \neq 0" /></td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۲. مقایسه Gradient Descent و Normal Equation
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100 text-slate-800">
              <tr>
                <th className="border border-slate-200 px-3 py-2 text-right">معیار</th>
                <th className="border border-slate-200 px-3 py-2 text-right">Gradient Descent</th>
                <th className="border border-slate-200 px-3 py-2 text-right">Normal Equation</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">نیاز به <InlineMath math="\alpha" /> و تکرار</td><td className="border border-slate-200 px-3 py-1.5">بله (انتخاب <InlineMath math="\alpha" /> و حلقه تکرار)</td><td className="border border-slate-200 px-3 py-1.5">خیر (یک مرحله مستقیم)</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">نیاز به Feature Scaling</td><td className="border border-slate-200 px-3 py-1.5">بله (به‌ویژه در چندجمله‌ای)</td><td className="border border-slate-200 px-3 py-1.5">خیر</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">تعداد ویژگی‌های زیاد (<InlineMath math="n &gt; 10{,}000" />)</td><td className="border border-slate-200 px-3 py-1.5">بسیار سریع و کارآمد</td><td className="border border-slate-200 px-3 py-1.5">بسیار کند به علت پیچیدگی <InlineMath math="O(n^3)" /> معکوس</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">اگر <InlineMath math="X^T X" /> تکین باشد</td><td className="border border-slate-200 px-3 py-1.5">همچنان کار می‌کند</td><td className="border border-slate-200 px-3 py-1.5">وارون مستقیم تعریف نمی‌شود (نیازمند حذف ویژگی تکراری / شبه‌معکوس)</td></tr>
            </tbody>
          </table>
        </div>

        <CheatSheetCardDeck
          cards={[
            {
              id: 'mn-1',
              category: 'نمادگذاری',
              title: 'خواندن اندیس x_j^(i)',
              summary: 'بالانویس (i) شماره سطر/نمونه است (هرگز توان نیست) و زیرنویس j شماره ستون/ویژگی است.',
            },
            {
              id: 'mn-2',
              category: 'مقیاس‌بندی',
              title: 'دام امتحانی در استنتاج و چندجمله‌ای',
              summary: 'در پیش‌بینی داده جدید حتماً از μⱼ و sⱼ محاسبه‌شده روی داده آموزش استفاده کنید؛ در رگرسیون چندجمله‌ای ابتدا توان‌ها را بسازید و بعد هر ستون را جداگانه Scale کنید.',
            },
            {
              id: 'mn-3',
              category: 'جبر ماتریسی',
              title: 'قوانین ترانهاده و گرادیان ماتریسی',
              formula: '(AB)^T = B^T A^T, \\qquad \\nabla_\\theta (b^T \\theta) = b, \\qquad \\nabla_\\theta (\\theta^T A \\theta) = 2A\\theta \\;(A=A^T)',
              summary: 'پایه اثبات معادله نرمال و صفر قرار دادن گرادیان XᵀXθ - Xᵀy = 0.',
            },
            {
              id: 'mn-4',
              category: 'تکینگی',
              title: 'دو علت معکوس‌ناپذیر شدن XᵀX',
              summary: '۱) هم‌خطی چندگانه (ویژگی‌های تکراری یا وابسته خطی مثل متر و فوت)؛ ۲) تعداد ویژگی‌ها بیشتر یا مساوی نمونه‌ها (n ≥ m).',
            },
          ]}
        />
      </div>
    ),
    summaryPoints: [
      <>قرارداد <InlineMath math="x_0=1" /> فرضیه خطی را به ضرب داخلی <InlineMath math="h_\theta(x)=\theta^T x" /> و هزینه را به شکل ماتریسی <InlineMath math="\frac{1}{2m}(X\theta-y)^T(X\theta-y)" /> تبدیل می‌کند.</>,
      <>Feature Scaling با <InlineMath math="\mu_j, s_j" /> آموزش سرعت Gradient Descent را متحول می‌کند، اما Normal Equation با پیچیدگی <InlineMath math="O(n^3)" /> نیاز به Scaling و نرخ یادگیری ندارد.</>,
    ],
  },
];
