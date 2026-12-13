import React from 'react';
import { Lesson } from './types';
import { InlineMath, MathBlock } from '../components/MathText';
import { MathHint } from '../components/MathHint';
import { CheatSheetCardDeck } from '../components/CheatSheetCardDeck';
import {
  BasisFunctionsAndPolyFitLab,
  CrossValidationAndRidgeLab,
  BiasVarianceDecompositionLab,
  AbuMostafaSineCaseStudyLab,
} from '../components/diagrams/BasisRegularizationDiagrams';

export const part8Lessons: Lesson[] = [
  // ==================== LESSON 26 ====================
  {
    id: 'basis-functions-and-overfitting',
    number: 26,
    title: 'توابع پایه، رگرسیون غیرخطی، پیچیدگی مدل و بیش‌برازش',
    groupId: 'basis-regularization-bias-variance',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-[15px] text-emerald-950 leading-7">
          <strong>تطبیق نمادها با بخش‌های قبلی:</strong> در این بخش مانند بخش هفتم، از <InlineMath math="\mathbf{w}" /> برای وزن‌ها (معادل <InlineMath math="\theta" />)، <InlineMath math="n" /> (یا <InlineMath math="N" />) برای تعداد نمونه‌ها و <InlineMath math="m" /> (یا <InlineMath math="M" />) برای تعداد توابع پایه یا درجه چندجمله‌ای استفاده می‌کنیم.
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۱. چگونه رگرسیون خطی را برای رابطه‌های غیرخطی گسترش دهیم؟
        </h2>
        <p>
          رگرسیون خطی ساده، رابطه خروجی <InlineMath math="y" /> و ورودی <InlineMath math="x" /> را به شکل خط مستقیم مدل می‌کند؛ اما بسیاری از رابطه‌های واقعی خط مستقیم نیستند. برای مدل کردن چنین رابطه‌هایی، می‌توان ورودی را به چند <strong>ویژگی یا تابع پایه (Basis Function)</strong> تبدیل کرد و سپس روی ویژگی‌های جدید یک ترکیب خطی ساخت:
        </p>
        <MathBlock math="f(x; \mathbf{w}) = w_0 + \sum_{j=1}^{m} w_j \phi_j(x)" />
        <ul className="list-disc pr-6 space-y-1.5">
          <li><InlineMath math="x" />: ورودی اولیه</li>
          <li><InlineMath math="\phi_j(x)" />: تابع پایه <InlineMath math="j" />-ام که از ورودی، یک ویژگی جدید می‌سازد</li>
          <li><InlineMath math="w_j" />: وزن یا پارامتر مدل</li>
          <li><InlineMath math="m" />: تعداد توابع پایه، بدون احتساب بایاس <InlineMath math="w_0" /></li>
        </ul>
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 text-slate-900">
          <strong>نکته مهم:</strong> ممکن است رابطه مدل نسبت به <InlineMath math="x" /> غیرخطی باشد، اما اگر نسبت به وزن‌ها <InlineMath math="w_j" /> خطی باشد، همچنان با یک <strong>مدل خطی در پارامترها</strong> روبه‌رو هستیم. در نتیجه، روش‌های رگرسیون خطی (از جمله معادله نرمال) را می‌توان پس از تبدیل ویژگی‌ها مستقیماً به کار برد.
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۲. رگرسیون چندجمله‌ای و فرم ماتریسی
        </h2>
        <p>
          در <strong>رگرسیون چندجمله‌ای</strong>، توابع پایه را به صورت توان‌های ورودی انتخاب می‌کنیم: <InlineMath math="\phi_j(x) = x^j" />. پس مدل درجه <InlineMath math="m" /> به شکل زیر درمی‌آید:
        </p>
        <MathBlock math="f(x; \mathbf{w}) = w_0 + w_1 x + w_2 x^2 + \dots + w_m x^m" />
        <p>
          مثلاً مدل درجه ۳ برابر <InlineMath math="f(x; \mathbf{w}) = w_0 + w_1 x + w_2 x^2 + w_3 x^3" /> است که منحنی‌های پیچیده‌تری می‌سازد ولی همچنان نسبت به <InlineMath math="w_0, \dots, w_m" /> خطی است. تعبیر درجات مختلف:
        </p>
        <ul className="list-disc pr-6 space-y-1">
          <li><strong><InlineMath math="m = 0" />:</strong> مدل فقط مقدار ثابتی را پیش‌بینی می‌کند؛ یعنی یک خط افقی.</li>
          <li><strong><InlineMath math="m = 1" />:</strong> مدل خطی ساده است و فقط یک خط مستقیم می‌سازد.</li>
          <li><strong><InlineMath math="m = 3" />:</strong> مدل انعطاف بیشتری دارد و می‌تواند روندهای خمیده را دنبال کند.</li>
          <li><strong>درجه‌های بالاتر مانند <InlineMath math="m = 5" /> یا <InlineMath math="m = 7" />:</strong> مدل می‌تواند پیچ‌وخم‌های بیشتری ایجاد کند؛ اگر داده کم باشد، ممکن است حتی نوسان‌های تصادفی داده را هم دنبال کند.</li>
        </ul>

        <p>
          اگر <InlineMath math="n" /> نمونه آموزشی داشته باشیم، می‌توانیم مدل را به صورت ماتریسی <InlineMath math="\mathbf{y} = \Phi \mathbf{w}" /> بنویسیم که در آن <InlineMath math="\Phi" />{' '}
          <MathHint
            title="ماتریس طراحی تبدیل‌یافته و معادله نرمال"
            explanation="هر سطر ماتریس Φ بردار ویژگی‌های تبدیل‌شده یک نمونه است. معادله نرمال با جایگزینی X با Φ دقیقاً همان پاسخ بسته را می‌دهد."
            mathTopicId="math-matrix-algebra"
            mathTopicLabel="ترانهاده، معکوس و مشتق ماتریسی"
          >
            ماتریس ویژگی‌های تبدیل‌یافته
          </MathHint>{' '}
          برای رگرسیون چندجمله‌ای است:
        </p>
        <MathBlock math="\Phi = \begin{bmatrix} 1 & x^{(1)} & (x^{(1)})^2 & \cdots & (x^{(1)})^m \\ 1 & x^{(2)} & (x^{(2)})^2 & \cdots & (x^{(2)})^m \\ \vdots & \vdots & \vdots & \ddots & \vdots \\ 1 & x^{(n)} & (x^{(n)})^2 & \cdots & (x^{(n)})^m \end{bmatrix}, \qquad \hat{\mathbf{w}} = (\Phi^T \Phi)^{-1}\Phi^T \mathbf{y}" />

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۳. توابع پایه دیگر: گاوسی، سیگموید و توابع پایه شعاعی
        </h2>
        <p>چندجمله‌ای‌ها تنها انتخاب ممکن نیستند. می‌توان توابع پایه دیگری را هم به کار برد:</p>
        <ul className="list-disc pr-6 space-y-2.5">
          <li>
            <strong>الف) تابع پایه گاوسی:</strong> در یک‌بعد و چندبعد بر اساس فاصله از مرکز <InlineMath math="c_j" /> (یا <InlineMath math="\mathbf{c}_j" />) و پهنای <InlineMath math="\sigma_j" /> تعریف می‌شود:
            <MathBlock math="\phi_j(x) = \exp\!\left(-\frac{(x - c_j)^2}{2\sigma_j^2}\right), \qquad \phi_j(\mathbf{x}) = \exp\!\left(-\frac{\|\mathbf{x} - \mathbf{c}_j\|^2}{2\sigma_j^2}\right)" />
            خروجی این تابع وقتی ورودی نزدیک مرکز باشد بزرگ و با دور شدن از مرکز کوچک می‌شود؛ بنابراین هر تابع گاوسی معمولاً به یک ناحیه محلی از فضای ورودی واکنش نشان می‌دهد.
          </li>
          <li>
            <strong>ب) تابع سیگموید:</strong> با استفاده از{' '}
            <MathHint
              title="تابع سیگموید و ساختار نمایی گاوسی"
              explanation="سیگموید یک گذار S-شکل از ۰ به ۱ می‌سازد که مرکز گذار آن c_j و شیب آن با مقیاس s_j تنظیم می‌شود."
              mathTopicId="math-norms-eigen-cond-expectation"
              mathTopicLabel="نُرم، مقادیر ویژه و توابع پایه"
            >
              تابع لجستیک <InlineMath math="\sigma(a)" />
            </MathHint>{' '}
            یک گذار نرم از مقادیر نزدیک صفر به مقادیر نزدیک یک ایجاد می‌کند (پارامتر <InlineMath math="c_j" /> محل گذار و <InlineMath math="s_j" /> مقیاس یا پهنای آن را کنترل می‌کند):
            <MathBlock math="\phi_j(x) = \sigma\!\left(\frac{x - c_j}{s_j}\right), \qquad \sigma(a) = \frac{1}{1 + e^{-a}}" />
          </li>
          <li>
            <strong>ج) توابع پایه شعاعی (RBF) و «نمونه‌های الگو» (Prototype):</strong> در شبکه توابع پایه شعاعی، هر تابع پایه به فاصله ورودی از یک مرکز یا الگو وابسته است (در برخی روش‌ها خود نمونه‌های آموزشی به عنوان مراکز انتخاب می‌شوند). اگر <InlineMath math="\sigma_j" /> کوچک باشد واکنش خیلی محلی است و اگر بزرگ‌تر باشد اثر آن گسترده‌تر می‌شود. مدل با ترکیب خطی آن‌ها می‌سازد: <InlineMath math="f(\mathbf{x}; \mathbf{w}) = w_0 + \sum_{j=1}^m w_j \phi_j(\mathbf{x})" />.
          </li>
        </ul>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۴. تعمیم مدل خطی، تابع هزینه، پیچیدگی مدل و بیش‌برازش
        </h2>
        <p>
          با تعریف بردار ویژگی تبدیل‌یافته <InlineMath math="\boldsymbol{\phi}(\mathbf{x}) = [1, \phi_1(\mathbf{x}), \dots, \phi_m(\mathbf{x})]^T" /> می‌توان نوشت <InlineMath math="f(\mathbf{x}; \mathbf{w}) = \mathbf{w}^T \boldsymbol{\phi}(\mathbf{x})" />. تابع هزینه مجموع مربعات خطا به شکل عادی و با{' '}
          <MathHint
            title="نُرم دوم برداری (L2 Norm)"
            explanation="مربع نُرم دوم ||y - Φw||₂² دقیقاً برابر مجموع توان دوم اختلاف مؤلفه‌های بردار y و پیش‌بینی Φw است."
            mathTopicId="math-norms-eigen-cond-expectation"
            mathTopicLabel="نُرم برداری و مقادیر ویژه"
          >
            نُرم دوم ماتریسی
          </MathHint>{' '}
          عبارت است از:
        </p>
        <MathBlock math="J(\mathbf{w}) = \sum_{i=1}^{n} \left(y^{(i)} - f(\mathbf{x}^{(i)}; \mathbf{w})\right)^2 = \|\mathbf{y} - \Phi\mathbf{w}\|_2^2 \implies \hat{\mathbf{w}} = (\Phi^T\Phi)^{-1}\Phi^T\mathbf{y}" />
        <p>
          <strong>پیچیدگی مدل و بیش‌برازش (Overfitting):</strong> افزایش تعداد توابع پایه انعطاف مدل را بالا می‌برد؛ اما الزاماً به معنی بهتر شدن پیش‌بینی روی داده‌های جدید نیست. برای سنجش دقیق، میانگین مربعات خطای آموزشی (<InlineMath math="E_{\text{train}}" />) و خطای تعمیم (<InlineMath math="E_{\text{gen}}" />) را تعریف می‌کنیم:
        </p>
        <MathBlock math="E_{\text{train}} = \frac{1}{n}\sum_{i=1}^{n}\left(y^{(i)} - f(\mathbf{x}^{(i)};\mathbf{w})\right)^2, \qquad E_{\text{gen}} = \mathbb{E}_{(x,y)\sim P}\left[(y - f(x;\mathbf{w}))^2\right]" />
        <p>
          در نمودار خطاها بر حسب درجه <InlineMath math="m" />، خطای آموزش با افزایش <InlineMath math="m" /> کاهش می‌یابد اما خطای آزمون شکلی شبیه <strong>U</strong> دارد: پیچیدگی خیلی کم باعث <strong>کم‌برازش (Underfitting)</strong> و پیچیدگی خیلی زیاد باعث <strong>بیش‌برازش (Overfitting)</strong> می‌شود. دو دلیل اصلی بیش‌برازش عبارتند از: (۱) <strong>پیچیدگی زیاد مدل</strong> (تعداد پارامتر زیاد) و (۲) <strong>کمبود داده آموزشی</strong> (زیرا افزایش داده در درجه‌های بالا به پایداری کمک می‌کند، هرچند به تنهایی مدل بیش‌ازحد نامناسب را اصلاح نمی‌کند).
        </p>

        <BasisFunctionsAndPolyFitLab />
      </div>
    ),
    summaryPoints: [
      <>مدل <InlineMath math="f(x; \mathbf{w}) = w_0 + \sum_{j=1}^m w_j \phi_j(x)" /> با وجود غیرخطی بودن توابع پایه <InlineMath math="\phi_j" /> (چندجمله‌ای، گاوسی یا سیگموید) همچنان نسبت به پارامترها <InlineMath math="\mathbf{w}" /> خطی است.</>,
      <>فرم ماتریسی با ماتریس ویژگی‌های تبدیل‌یافته <InlineMath math="\Phi" /> همان پاسخ بسته <InlineMath math="\hat{\mathbf{w}} = (\Phi^T\Phi)^{-1}\Phi^T\mathbf{y}" /> را دارد.</>,
      <>تعمیم خوب مساوی با خطای آموزشی کم نیست؛ خطای آزمون بر حسب پیچیدگی مدل <InlineMath math="m" /> نمودار U-شکل دارد (کم‌برازش در چپ، بیش‌برازش در راست).</>,
    ],
  },

  // ==================== LESSON 27 ====================
  {
    id: 'model-selection-cv-and-ridge',
    number: 27,
    title: 'ارزیابی مدل، اعتبارسنجی متقاطع و منظم‌سازی ریج',
    groupId: 'basis-regularization-bias-variance',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <p>
          وقتی چند مدل با درجات پیچیدگی مختلف یا ابرپارامترهای متفاوت داریم، چگونه بهترین مدل را انتخاب کنیم و چگونه جلوی رشد انفجاری وزن‌ها را در درجات بالا بگیریم؟ در این درس روش‌های عملی <strong>ارزیابی و اعتبارسنجی متقاطع</strong> و <strong>منظم‌سازی ریج (Ridge Regularization)</strong> را بررسی می‌کنیم.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۱. تقسیم سه‌گانه داده‌ها، معیار RMSE و روش نگهداری ساده
        </h2>
        <p>
          برای برآورد خطای واقعی تعمیم و انتخاب تنظیمات بدون تقلب ناخواسته، مجموعه داده‌ها را به سه بخش مجزا <InlineMath math="\mathcal{D} = \mathcal{D}_{\text{train}} \cup \mathcal{D}_{\text{val}} \cup \mathcal{D}_{\text{test}}" /> تقسیم می‌کنیم:
        </p>
        <ul className="list-disc pr-6 space-y-1.5">
          <li><strong>مجموعه آموزش (Train):</strong> فقط برای یادگیری پارامترهای مدل (<InlineMath math="\mathbf{w}" />) به ازای هر ساختار.</li>
          <li><strong>مجموعه اعتبارسنجی (Validation):</strong> برای ارزیابی مدل‌های مختلف و انتخاب بهترین <strong>ابرپارامترها</strong> (مانند درجه چندجمله‌ای <InlineMath math="m" /> یا ضریب منظم‌سازی <InlineMath math="\lambda" />): <InlineMath math="J_v(\mathbf{w}) = \frac{1}{|v\_set|}\sum_{i\in v\_set}(y^{(i)} - f(\mathbf{x}^{(i)};\mathbf{w}))^2" />.</li>
          <li><strong>مجموعه آزمون (Test):</strong> فقط یک‌بار در پایان کار جهت برآورد بی‌طرفانه خطای تعمیم. از داده‌های آزمون هرگز نباید برای انتخاب <InlineMath math="m" /> یا <InlineMath math="\lambda" /> استفاده کرد، وگرنه ارزیابی خوش‌بینانه و آلوده می‌شود.</li>
        </ul>
        <p>
          یکی از معیارهای رایج رگرسیون، <strong>ریشه میانگین مربعات خطا (RMS یا RMSE)</strong> است که هم‌واحد با متغیر هدف <InlineMath math="y" /> است:
        </p>
        <MathBlock math="\text{RMSE} = \sqrt{\frac{1}{n}\sum_{i=1}^{n}\left(y^{(i)} - \hat{y}^{(i)}\right)^2}" />
        <p>
          <strong>معایب روش نگهداری ساده (Simple Hold-out):</strong> (۱) خطای روی داده‌های اعتبارسنجی <InlineMath math="J_v(\hat{\mathbf{w}})" /> یک برآورد خوش‌بینانه است چون بهترین مدل را روی همان داده‌ها برگزیده‌ایم و (۲) هدررفت داده رخ می‌دهد چون بخش اعتبارسنجی از آموزش وزن‌ها محروم می‌شود.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۲. اعتبارسنجی متقاطع K-تکه و روش Leave-One-Out
        </h2>
        <p>
          برای حل مشکل کمبود داده و کاهش وابستگی به یک تقسیم تصادفی خاص، از <strong>اعتبارسنجی متقاطع <InlineMath math="K" />-بخشی (K-Fold Cross-Validation)</strong> استفاده می‌کنیم:
        </p>
        <ol className="list-decimal pr-6 space-y-1">
          <li>داده‌های آموزشی به <InlineMath math="K" /> زیرمجموعه تقریباً هم‌اندازه (Folds) افراز می‌شوند.</li>
          <li>الگوریتم <InlineMath math="K" /> بار اجرا می‌شود؛ در تکرار <InlineMath math="k" />-ام، بخش <InlineMath math="k" />-ام به عنوان اعتبارسنجی کنار گذاشته شده و مدل روی <InlineMath math="K-1" /> بخش دیگر آموزش می‌بیند.</li>
          <li>میانگین خطای اعتبارسنجی محاسبه شده و مدلی انتخاب می‌شود که کمترین میانگین خطا را دارد (پس از انتخاب، مدل با کل داده آموزش+اعتبارسنجی بازآموزش داده شده و یک‌بار روی Test سنجیده می‌شود):</li>
        </ol>
        <MathBlock math="\text{CV}_K = \frac{1}{K}\sum_{k=1}^{K} E_k" />
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-sm space-y-1.5">
          <div className="font-bold text-slate-900">مثال واقعی اسلاید ۲۵ (رگرسیون چندجمله‌ای با 5-Fold CV):</div>
          <div>• درجه <InlineMath math="m=1" />: <InlineMath math="\text{CV MSE} = 0.30" /> (خطای کم و مدل پایدار)</div>
          <div>• درجه <InlineMath math="m=3" />: <InlineMath math="\text{CV MSE} = 1.45" /></div>
          <div>• درجه <InlineMath math="m=5" />: <InlineMath math="\text{CV MSE} = 45.44" /></div>
          <div className="text-rose-700 font-semibold">• درجه <InlineMath math="m=7" />: <InlineMath math="\text{CV MSE} = 31759" /> (انفجار خطا به دلیل نوسانات شدید در نقاط تست و بیش‌برازش فاجعه‌بار!)</div>
        </div>
        <p>
          <strong>روش Leave-One-Out (LOOCV):</strong> حالت حدی <InlineMath math="k" />-Fold CV است که در آن <InlineMath math="k = N" /> (تعداد کل نمونه‌ها). در هر تکرار تنها ۱ نمونه کنار گذاشته می‌شود و مدل با <InlineMath math="N-1" /> نمونه آموزش می‌بیند. مزیت آن حداکثر استفاده از داده‌ها (عالی برای دیتاست‌های بسیار کوچک) است، اما معایب آن: (۱) هزینه محاسباتی سنگین (<InlineMath math="N" /> بار آموزش کامل) و (۲) <strong>واریانس تخمین بالاتر</strong> نسبت به 10-Fold CV زیرا مدل‌ها در هر دور تقریباً با هم همپوشانی دارند و خطاها به‌شدت همبسته هستند.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۳. روش‌های جلوگیری از بیش‌برازش و منظم‌سازی ریج
        </h2>
        <p>
          برای مهار بیش‌برازش سه راهکار اصلی داریم: (الف) انتخاب پیچیدگی مناسب با اعتبارسنجی، (ب) ساده‌سازی مستقیم مدل، و (ج) <strong>منظم‌سازی (Regularization)</strong> که با افزودن جریمه پیچیدگی به تابع هزینه، مدل را به سمت وزن‌های کوچک‌تر و جواب‌های ساده‌تر هدایت می‌کند:
        </p>
        <MathBlock math="J_{\text{reg}}(\mathbf{w}) = J(\mathbf{w}) + \lambda \Omega(\mathbf{w})" />
        <p>
          وقتی درجه چندجمله‌ای بالا می‌رود (مثلاً <InlineMath math="m=9" />)، وزن‌ها به مقادیر بسیار بزرگ مثل <InlineMath math="10^5" /> و <InlineMath math="10^6" /> می‌رسند تا از نویز نقاط عبور کنند. نمونه رایج منظم‌سازی نُرم دوم (<InlineMath math="L_2" />) یا <strong>رگرسیون ریج (Ridge / Weight Decay)</strong> است (که معمولاً بایاس <InlineMath math="w_0" /> از جریمه مستثنا می‌شود):
        </p>
        <MathBlock math="J_{\text{Ridge}}(\mathbf{w}) = \sum_{i=1}^{n} \left(y^{(i)} - f(\mathbf{x}^{(i)};\mathbf{w})\right)^2 + \lambda \sum_{j=1}^{m} w_j^2 \quad\Longleftrightarrow\quad J(\mathbf{w}) = \|\mathbf{y} - \Phi\mathbf{w}\|_2^2 + \lambda \mathbf{w}^T\mathbf{w}" />
        <p>پاسخ تحلیلی بسته (Closed-Form Solution) برای وزن‌های بهینه ریج برابر است با:</p>
        <MathBlock math="\hat{\mathbf{w}} = \left(\Phi^T \Phi + \lambda I\right)^{-1} \Phi^T \mathbf{y}" />

        <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 space-y-2">
          <div className="font-bold text-emerald-950">خواص ریاضی ماتریس <InlineMath math="(\Phi^T\Phi + \lambda I)" /> و نقش <InlineMath math="\lambda" />:</div>
          <p className="text-sm leading-7">
            اگر ستون‌های <InlineMath math="\Phi" /> استقلال خطی نداشته باشند یا <InlineMath math="m > n" /> باشد، ماتریس <InlineMath math="\Phi^T\Phi" /> منفرد (Singular) است؛ اما به دلیل{' '}
            <MathHint
              title="چرا افزودن λI ماتریس تکین را وارون‌پذیر می‌کند؟"
              explanation="ماتریس ΦᵀΦ همواره مثبت شبه‌معین است (مقادیر ویژه μᵢ ≥ 0). افزودن λI تمام مقادیر ویژه را به μᵢ + λ > 0 منتقل می‌کند و ماتریس را قاطعانه مثبت معین و وارون‌پذیر می‌سازد!"
              mathTopicId="math-norms-eigen-cond-expectation"
              mathTopicLabel="مقادیر ویژه و مثبت معین شدن با λI"
            >
              جابجایی مقادیر ویژه به اندازه <InlineMath math="\lambda &gt; 0" />
            </MathHint>
            ، ماتریس <InlineMath math="(\Phi^T\Phi + \lambda I)" /> همیشه <strong>مثبت معین و وارون‌پذیر</strong> خواهد بود!
          </p>
          <ul className="list-disc pr-5 text-sm space-y-1">
            <li><strong>اگر <InlineMath math="\lambda \to 0" /> (<InlineMath math="\ln\lambda \to -\infty" />):</strong> جریمه بی‌اثر است؛ وزن‌ها بسیار بزرگ شده و بیش‌برازش شدید رخ می‌دهد.</li>
            <li><strong>اگر <InlineMath math="\lambda" /> خیلی بزرگ باشد:</strong> همه وزن‌ها به سمت صفر میل می‌کنند (<InlineMath math="\mathbf{w} \to \mathbf{0}" />) و مدل دچار کم‌برازش (Underfitting) می‌شود.</li>
            <li><strong>مقدار بهینه <InlineMath math="\lambda" />:</strong> تعادل ایده‌آل را با اعتبارسنجی متقاطع می‌یابد (در اسلاید مثال <InlineMath math="m=9" /> مقدار <InlineMath math="\ln\lambda = -18" /> بهترین منحنی نرم را داده است).</li>
          </ul>
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۴. دیدگاه بیزی، تیغ آکام و فرایند انتخاب مدل در عمل
        </h2>
        <p>
          از{' '}
          <MathHint
            title="ارتباط ریج با MAP و پیشین گاوسی"
            explanation="در بخش ششم دیدیم که بیشینه‌سازی پسین MAP معادل کمینه‌سازی زیان MLE به علاوه جریمه -ln p(w) است؛ یک پیشین گاوسی برای وزن‌ها دقیقاً جریمه L2 ریج را تولید می‌کند."
            mathTopicId="math-bayes-lagrange-integrals"
            mathTopicLabel="استنتاج بیزی و MAP"
          >
            دیدگاه بیزی
          </MathHint>
          ، با در نظر گرفتن توزیع پیشین <InlineMath math="p(\mathbf{w})" /> روی پارامترها داریم <InlineMath math="p(\mathbf{w}\mid\mathcal{D}) \propto p(\mathcal{D}\mid\mathbf{w})p(\mathbf{w})" />؛ در شرایط متداول خطای گاوسی و پیشین گاوسی برای وزن‌ها، بیشینه‌سازی پسین (MAP) دقیقاً به کمینه‌سازی تابع هدف با جریمه <InlineMath math="L_2" /> منجر می‌شود. همچنین اصل <strong>تیغ آکام (Occam's Razor)</strong> می‌گوید: <em>«اگر چند مدل داده‌ها را به‌طور مشابه توضیح می‌دهند، مدل ساده‌تر ترجیح دارد؛ اما سادگی به‌تنهایی کافی نیست — مدل باید با شواهد داده هم سازگار باشد.»</em>
        </p>

        <CrossValidationAndRidgeLab />
      </div>
    ),
    summaryPoints: [
      <>تقسیم سه‌گانه Train / Validation / Test از نشت اطلاعات آزمون به فرایند انتخاب مدل جلوگیری می‌کند؛ معیار <InlineMath math="\text{RMSE}" /> هم‌واحد با هدف <InlineMath math="y" /> است.</>,
      <>در <InlineMath math="K" />-Fold CV میانگین خطای <InlineMath math="K" /> دور محاسبه می‌شود (<InlineMath math="\text{CV}_K = \frac{1}{K}\sum E_k" />)؛ حالت حدی <InlineMath math="k=N" /> همان LOOCV است که هزینه زیاد و واریانس تخمین بالاتری دارد.</>,
      <>رگرسیون ریج با جریمه <InlineMath math="\lambda\|\mathbf{w}\|_2^2" /> پاسخ بسته <InlineMath math="\hat{\mathbf{w}} = (\Phi^T\Phi + \lambda I)^{-1}\Phi^T\mathbf{y}" /> دارد و به شرط <InlineMath math="\lambda > 0" /> حتی در صورت تکین بودن <InlineMath math="\Phi^T\Phi" /> همیشه وارون‌پذیر و مثبت معین است.</>,
    ],
  },

  // ==================== LESSON 28 ====================
  {
    id: 'bias-variance-mathematical-decomposition',
    number: 28,
    title: 'موازنه بایاس و واریانس: اثبات تفکیک خطا و معادله تعمیم',
    groupId: 'basis-regularization-bias-variance',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <p>
          چرا افزایش پیچیدگی فضای فرضیه همیشه به نفع ما نیست؟ در این درس ابتدا دوراهی تقریب در برابر تعمیم و رفتار منحنی یادگیری را بررسی می‌کنیم و سپس <strong>اثبات ریاضی کامل تفکیک خطای تعمیم به سه مؤلفه بایاس، واریانس و نویز تقلیل‌ناپذیر</strong> را گام‌به‌گام مرور می‌کنیم.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۱. موازنه تقریب در برابر تعمیم و رفتار منحنی‌های یادگیری
        </h2>
        <p>یک دوراهی بنیادین در یادگیری ماشین وجود دارد:</p>
        <MathBlock math="\text{More complex } \mathcal{H} \;\implies\; \text{بهبود توانایی تقریب } f \quad \text{اما} \quad \text{کاهش توانایی تعمیم خارج از نمونه}" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-4 space-y-1.5 text-sm leading-7">
            <div className="font-bold text-blue-950">فضای فرضیه کم‌پیچیده (Less Complex <InlineMath math="\mathcal{H}" />)</div>
            <div>• خطای آموزش بالا و خطای اعتبارسنجی بالا (<InlineMath math="J_{\text{train}} \approx J_{\text{val}}" />)</div>
            <div>• <strong>کم‌برازش (Underfitting / High Bias)</strong></div>
            <div>• در منحنی یادگیری بر حسب <InlineMath math="n" />: هر دو خطا به یک سطح خطای بالا (Plateau) همگرا می‌شوند و <strong>افزایش داده کمکی به حل مشکل نمی‌کند!</strong></div>
          </div>
          <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-4 space-y-1.5 text-sm leading-7">
            <div className="font-bold text-rose-950">فضای فرضیه پرپیچیده (More Complex <InlineMath math="\mathcal{H}" />)</div>
            <div>• خطای آموزش بسیار کم (یا صفر) و خطای اعتبارسنجی بالا (<InlineMath math="J_{\text{train}} \ll J_{\text{val}}" />)</div>
            <div>• <strong>بیش‌برازش (Overfitting / High Variance)</strong></div>
            <div>• در منحنی یادگیری بر حسب <InlineMath math="n" />: شکاف (Gap) زیادی بین آموزش و اعتبارسنجی هست، اما <strong>با افزایش <InlineMath math="n \to \infty" /> فاصله دو نمودار کم شده و تعمیم بسیار بهتر می‌شود.</strong></div>
          </div>
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۲. بهترین پیش‌بینی‌کننده نامقید و تفکیک نویز تقلیل‌ناپذیر
        </h2>
        <p>
          فرض کنید داده‌ها از توزیع نامعلومی تولید شوند که رابطه خروجی را می‌توان با تابع هدف واقعی <InlineMath math="h(\mathbf{x})" /> و نویز تصادفی <InlineMath math="\epsilon" /> توصیف کرد:
        </p>
        <MathBlock math="y = h(\mathbf{x}) + \epsilon, \qquad \mathbb{E}[\epsilon \mid \mathbf{x}] = 0, \qquad \text{Var}(\epsilon \mid \mathbf{x}) = \sigma^2" />
        <p>
          <strong>۱. بهترین پیش‌بینی‌کننده نامقید (Best Unrestricted Predictor):</strong> اگر هیچ محدودیتی روی شکل تابع فرضیه نداشته باشیم، تابعی که امید ریاضی خطای مربعات را کمینه می‌کند، دقیقاً{' '}
          <MathHint
            title="امید ریاضی شرطی و معنای پیش‌بینی‌کننده بهینه"
            explanation="در هر نقطه x، مقدار متوسط خروجی‌های واقعیِ ممکن برابر E_{y|x}[y] است. از آنجا که میانگین نویز صفر است، این امید شرطی دقیقاً برابر تابع حقیقی h(x) می‌شود."
            mathTopicId="math-norms-eigen-cond-expectation"
            mathTopicLabel="امید ریاضی شرطی و واریانس"
          >
            امید ریاضی شرطی خروجی
          </MathHint>{' '}
          است:
        </p>
        <MathBlock math="h^*(\mathbf{x}) = \arg\min_{h} \mathbb{E}_{\mathbf{x},y}\left[(y - h(\mathbf{x}))^2\right] \;\implies\; h^*(\mathbf{x}) = \mathbb{E}_{y\mid\mathbf{x}}[y]" />
        <p>
          <strong>۲. تفکیک خطای کل به نویز تقلیل‌ناپذیر و خطای فرضیه:</strong> برای هر فرضیه یادگرفته‌شده <InlineMath math="f_\mathcal{D}(\mathbf{x})" /> از روی مجموعه داده <InlineMath math="\mathcal{D}" /> داریم <InlineMath math="E_{\text{true}}(f_\mathcal{D}) = \mathbb{E}_{\mathbf{x},y}\left[(f_\mathcal{D}(\mathbf{x}) - y)^2\right]" />. با اضافه و کم کردن <InlineMath math="h(\mathbf{x})" /> درون توان دوم:
        </p>
        <MathBlock math="= \mathbb{E}_{\mathbf{x},y}\left[\left((f_\mathcal{D}(\mathbf{x}) - h(\mathbf{x})) + (h(\mathbf{x}) - y)\right)^2\right]" />
        <MathBlock math="= \mathbb{E}_{\mathbf{x}}\left[(f_\mathcal{D}(\mathbf{x}) - h(\mathbf{x}))^2\right] + \mathbb{E}_{\mathbf{x},y}\left[(h(\mathbf{x}) - y)^2\right] + 2\mathbb{E}_{\mathbf{x},y}\left[(f_\mathcal{D}(\mathbf{x}) - h(\mathbf{x}))(h(\mathbf{x}) - y)\right]" />
        <p>
          جمله سوم صفر می‌شود زیرا <InlineMath math="\mathbb{E}_{y\mid\mathbf{x}}[h(\mathbf{x}) - y] = h(\mathbf{x}) - \mathbb{E}_{y\mid\mathbf{x}}[y] = 0" />. بنابراین:
        </p>
        <MathBlock math="E_{\text{true}}(f_\mathcal{D}) = \mathbb{E}_{\mathbf{x}}\left[(f_\mathcal{D}(\mathbf{x}) - h(\mathbf{x}))^2\right] + \sigma_{\text{noise}}^2" />
        <p>که در آن <InlineMath math="\sigma_{\text{noise}}^2" /> <strong>خطای تقلیل‌ناپذیر (Irreducible Noise)</strong> است و هیچ مدلی نمی‌تواند از آن کمتر شود.</p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۳. تعریف فرضیه میانگین و استخراج بایاس و واریانس
        </h2>
        <p>
          حال اگر بی‌نهایت مجموعه داده مختلف به اندازه <InlineMath math="N" /> از توزیع داده استخراج کنیم و روی هر کدام مدل را آموزش دهیم، <strong>فرضیه میانگین</strong> برابر است با <InlineMath math="\bar{f}(\mathbf{x}) = \mathbb{E}_\mathcal{D}[f_\mathcal{D}(\mathbf{x})]" />. با اضافه و کم کردن <InlineMath math="\bar{f}(\mathbf{x})" /> در عبارت خطای مدل:
        </p>
        <MathBlock math="\mathbb{E}_\mathcal{D}\left[(f_\mathcal{D}(\mathbf{x}) - h(\mathbf{x}))^2\right] = \mathbb{E}_\mathcal{D}\left[\left((f_\mathcal{D}(\mathbf{x}) - \bar{f}(\mathbf{x})) + (\bar{f}(\mathbf{x}) - h(\mathbf{x}))\right)^2\right]" />
        <p>جمله ضرب در دو به دلیل اینکه <InlineMath math="\mathbb{E}_\mathcal{D}[f_\mathcal{D}(\mathbf{x}) - \bar{f}(\mathbf{x})] = 0" /> است حذف می‌شود و به رابطه شاهکار زیر می‌رسیم:</p>
        <MathBlock math="\mathbb{E}_\mathcal{D}\left[(f_\mathcal{D}(\mathbf{x}) - h(\mathbf{x}))^2\right] \;=\; \underbrace{\mathbb{E}_\mathcal{D}\left[(f_\mathcal{D}(\mathbf{x}) - \bar{f}(\mathbf{x}))^2\right]}_{\text{Variance}} \;+\; \underbrace{(\bar{f}(\mathbf{x}) - h(\mathbf{x}))^2}_{\text{Bias}^2}" />

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2">
          <div>• <strong>بایاس (Bias):</strong> فاصله میانگین پیش‌بینی‌های مدل از تابع هدف واقعی <InlineMath math="h(\mathbf{x})" />؛ ناشی از فرضیات ساده‌انگارانه و ناتوانی ساختاری مدل.</div>
          <div>• <strong>واریانس (Variance):</strong> میزان تغییر و حساسیت فرضیه یادگرفته‌شده نسبت به تغییر مجموعه داده‌های آموزشی <InlineMath math="\mathcal{D}" />.</div>
          <MathBlock math="\text{Expected Error} = \text{Bias}^2 + \text{Variance} + \text{Noise}" />
        </div>

        <BiasVarianceDecompositionLab />
      </div>
    ),
    summaryPoints: [
      <>افزایش پیچیدگی <InlineMath math="\mathcal{H}" /> توانایی تقریب را بالا می‌برد اما واریانس را افزایش داده و تعمیم روی نمونه‌های جدید را کاهش می‌دهد.</>,
      <>بهترین پیش‌بینی‌کننده نامقید در خطای مربعات برابر امید ریاضی شرطی خروجی <InlineMath math="h^*(\mathbf{x}) = \mathbb{E}_{y\mid\mathbf{x}}[y]" /> است.</>,
      <>خطای کل تعمیم به‌طور دقیق به مجموع سه ترم غیرمنفی تفکیک می‌شود: <InlineMath math="\text{Expected Error} = \text{Bias}^2 + \text{Variance} + \sigma_{\text{noise}}^2" />.</>,
    ],
  },

  // ==================== LESSON 29 ====================
  {
    id: 'sine-case-study-and-golden-rule',
    number: 29,
    title: 'تحلیل عملی تابع سینوسی، قانون طلایی پیچیدگی و تنظیم بهینه',
    groupId: 'basis-regularization-bias-variance',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <p>
          این درس یکی از مشهورترین و آموزنده‌ترین مثال‌های تدریس‌شده در دانشگاه‌های استنفورد و کلتک (اسلایدهای یاسر ابومصطفی) را برای درک شهودی بایاس، واریانس، <strong>قانون طلایی انتخاب پیچیدگی</strong> و اثر دقیق پارامتر منظم‌سازی <InlineMath math="\lambda" /> بررسی می‌کند.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۱. تحلیل عملی مثال تابع سینوسی با تنها دو نمونه آموزشی
        </h2>
        <ul className="list-disc pr-6 space-y-1.5">
          <li><strong>مسئله:</strong> هدف برازش تابع <InlineMath math="y = \sin(\pi x)" /> در بازه <InlineMath math="[-1, 1]" /> است (بدون نویز).</li>
          <li><strong>داده‌های آموزشی:</strong> تنها <strong><InlineMath math="N = 2" /> نمونه</strong> به‌صورت تصادفی به عنوان دیتای آموزش در اختیار داریم!</li>
          <li><strong>دو مدل مورد مقایسه:</strong> (۱) مدل اول <InlineMath math="\mathcal{H}_0" />: یک خط ثابت افقی <InlineMath math="f(x) = b" /> (یک پارامتر)، و (۲) مدل دوم <InlineMath math="\mathcal{H}_1" />: یک خط با شیب و عرض از مبدأ <InlineMath math="f(x) = ax + b" /> (دو پارامتر).</li>
        </ul>

        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-sm text-right">
            <thead className="bg-slate-50 text-slate-900 border-b border-slate-200">
              <tr>
                <th className="py-2.5 px-4 font-bold">شاخص خطا</th>
                <th className="py-2.5 px-4 font-bold">مدل خط افقی (<InlineMath math="\mathcal{H}_0 : b" />)</th>
                <th className="py-2.5 px-4 font-bold">مدل خط شیب‌دار (<InlineMath math="\mathcal{H}_1 : ax+b" />)</th>
                <th className="py-2.5 px-4 font-bold">برنده</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 tabular-nums">
              <tr>
                <td className="py-2 px-4 font-semibold">بایاس (Bias²)</td>
                <td className="py-2 px-4">۰.۵۰ (بزرگ)</td>
                <td className="py-2 px-4 text-emerald-700 font-bold">۰.۲۱ (کوچک)</td>
                <td className="py-2 px-4">مدل خطی <InlineMath math="\mathcal{H}_1" /></td>
              </tr>
              <tr>
                <td className="py-2 px-4 font-semibold">واریانس (Variance)</td>
                <td className="py-2 px-4 text-emerald-700 font-bold">۰.۲۵ (بسیار کوچک)</td>
                <td className="py-2 px-4 text-rose-700 font-bold">۱.۶۹ (بسیار بزرگ)</td>
                <td className="py-2 px-4">مدل ثابت <InlineMath math="\mathcal{H}_0" /></td>
              </tr>
              <tr className="bg-emerald-50/40 font-bold">
                <td className="py-2 px-4">خطای کل تعمیم (Total Error)</td>
                <td className="py-2 px-4 text-blue-700">۰.۵۰ + ۰.۲۵ = ۰.۷۵</td>
                <td className="py-2 px-4 text-rose-700">۰.۲۱ + ۱.۶۹ = ۱.۹۰</td>
                <td className="py-2 px-4 text-emerald-800">مدل بسیار ساده <InlineMath math="\mathcal{H}_0" /> برنده است!</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p>
          <strong>تحلیل شهودی شکل‌ها:</strong> در مدل <InlineMath math="\mathcal{H}_1" /> چون فقط ۲ نقطه داده داریم، خط اتصال دو نقطه با تغییر هر جفت داده تصادفی دچار چرخش‌های بسیار شدید (شیب‌های تند صعودی و نزولی) می‌شود که واریانس سرسام‌آور <InlineMath math="1.69" /> را می‌سازد و خطای کل را خراب می‌کند. در مقابل، در مدل <InlineMath math="\mathcal{H}_0" /> خط فقط میانگین دو نقطه را می‌گیرد؛ بایاس بیشتری دارد اما بسیار باثبات و کم‌نوسان است.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۲. درس طلایی اسلاید پایانی و برنده نهایی با منظم‌سازی
        </h2>
        <div className="rounded-xl border border-amber-300 bg-amber-50/80 p-4 text-amber-950 leading-8">
          <div dir="ltr" className="font-mono text-sm font-bold text-center mb-1">
            "Match the model complexity to the data resources, not to the complexity of the target function"
          </div>
          <div className="text-center font-bold">
            (پیچیدگی مدل را با میزان داده‌هایی که در اختیار دارید هماهنگ کنید، نه با پیچیدگی تابع واقعی در دنیای بیرون!)
          </div>
        </div>
        <p>
          حتی اگر تابع هدف واقعی بسیار پیچیده باشد (مانند یک موج سینوسی)، اگر داده‌های در دسترس شما محدود و کم است باید از مدل ساده‌تر استفاده کنید؛ زیرا مدل پیچیده در داده‌های کم به دلیل واریانس وحشتناک تخریب می‌شود. زمانی مجاز به افزایش پیچیدگی هستید که داده‌های آموزشی کافی برای مهار واریانس داشته باشید.
        </p>
        <p>
          <strong>مقایسه <InlineMath math="\mathcal{H}_1" /> بدون منظم‌سازی و با منظم‌سازی:</strong> در <InlineMath math="\mathcal{H}_1" /> بدون منظم‌سازی واریانس بسیار بالا (<InlineMath math="\text{var}=1.69" />) و بایاس کم (<InlineMath math="\text{bias}=0.21" />) است. با افزودن منظم‌سازی (Ridge)، اعمال جریمه روی وزن‌ها مانع رشد بی‌رویه شیب <InlineMath math="a" /> می‌شود: واریانس به‌شدت کاهش می‌یابد (<InlineMath math="\text{var}=0.33" />) در حالی که بایاس تغییر چندانی نمی‌کند (<InlineMath math="\text{bias}=0.23" />). در نتیجه <strong>خطای کل به <InlineMath math="0.23 + 0.33 = 0.56" /> سقوط کرده</strong> و مدل خطی منظم‌شده <InlineMath math="\mathcal{H}_1" /> به <strong>برنده نهایی</strong> (بهتر از هر دو مدل قبلی) تبدیل می‌شود!
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۳. تحلیل رفتار چهار منحنی بر حسب لگاریتم پارامتر منظم‌سازی
        </h2>
        <p>تأثیر مقدار <InlineMath math="\lambda" /> (اسلاید ۶۴) در نمودار تغییرات خطا بر حسب <InlineMath math="\ln \lambda" /> به این صورت است:</p>
        <ul className="list-disc pr-6 space-y-1.5">
          <li><strong>وقتی <InlineMath math="\lambda" /> خیلی بزرگ است (<InlineMath math="\lambda \to \infty" />):</strong> جریمه وزن‌ها غالب شده و تمام وزن‌ها نزدیک به صفر می‌شوند (مدل بسیار ساده و کم‌برازش): بایاس به شدت افزایش می‌یابد و واریانس نزدیک به صفر می‌شود.</li>
          <li><strong>وقتی <InlineMath math="\lambda" /> خیلی کوچک است (<InlineMath math="\lambda \to 0" />):</strong> جریمه عملاً اثر ندارد و مدل دچار بیش‌برازش می‌شود: بایاس کم است اما واریانس به‌شدت بالا می‌رود.</li>
          <li><strong>وقتی <InlineMath math="\lambda" /> در حد واسط است:</strong> تعادل ایده‌آل برقرار می‌شود و مجموع بایاس و واریانس (منحنی U-شکل خطای آزمون) در منطقه بهینه به کمترین مقدار می‌رسد.</li>
        </ul>

        <AbuMostafaSineCaseStudyLab />
      </div>
    ),
    summaryPoints: [
      <>در مثال برازش <InlineMath math="y = \sin(\pi x)" /> با فقط <InlineMath math="N=2" /> نمونه، بدون منظم‌سازی مدل ساده <InlineMath math="\mathcal{H}_0" /> (با خطای ۰.۷۵) بر <InlineMath math="\mathcal{H}_1" /> (با خطای ۱.۹۰) پیروز می‌شود، چون واریانس <InlineMath math="\mathcal{H}_1" /> بسیار بالاست.</>,
      <>قانون طلایی: پیچیدگی مدل را با حجم داده‌های موجود هماهنگ کنید، نه با پیچیدگی تابع هدف واقعی.</>,
      <>با منظم‌سازی ریج روی <InlineMath math="\mathcal{H}_1" />، واریانس از ۱.۶۹ به ۰.۳۳ سقوط کرده و خطای کل به ۰.۵۶ (برنده نهایی) می‌رسد.</>,
    ],
  },
  // ==================== CHEAT SHEET 8 ====================
  {
    id: 'basis-regularization-cheat-sheet',
    number: 108,
    groupId: 'basis-regularization-bias-variance',
    title: 'چیت‌شیت بخش ۸: توابع پایه، منظم‌سازی ریج و بایاس–واریانس',
    content: () => (
      <div className="space-y-6">
        <div className="rounded-xl border border-emerald-300 bg-emerald-50/70 p-4 text-sm text-emerald-950 leading-7">
          <strong>تصویر بزرگ بخش ۸:</strong> رگرسیون خطی با توابع پایه <InlineMath math="\phi_j(\mathbf{x})" /> نسبت به ورودی <InlineMath math="x" /> غیرخطی اما نسبت به پارامتر <InlineMath math="\mathbf{w}" /> همچنان خطی است. برای جلوگیری از بیش‌برازش از <strong>اعتبارسنجی متقاطع</strong> و <strong>منظم‌سازی Ridge (<InlineMath math="L_2" />)</strong> استفاده می‌کنیم تا تعادل بهینه بین <strong>بایاس²</strong> و <strong>واریانس</strong> برقرار شود.
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-1">
          ۱. فرمول‌های کلیدی توابع پایه، CV و ریج
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100 text-slate-800">
              <tr>
                <th className="border border-slate-200 px-3 py-2 text-right">مفهوم</th>
                <th className="border border-slate-200 px-3 py-2 text-right">فرمول ریاضی</th>
                <th className="border border-slate-200 px-3 py-2 text-right">نکته و تفسیر</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">رگرسیون با توابع پایه</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="f(x;\mathbf{w})=w_0+\sum_{j=1}^m w_j\phi_j(x),\quad \hat{\mathbf{w}}=(\Phi^T\Phi)^{-1}\Phi^T\mathbf{y}" /></td>
                <td className="border border-slate-200 px-3 py-2">چندجمله‌ای <InlineMath math="x^j" />، گوسی <InlineMath math="\exp(-\|\mathbf{x}-\mathbf{c}_j\|^2/(2\sigma_j^2))" />، سیگموید</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">خطای RMSE و K-Fold CV</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="\text{RMSE}=\sqrt{\frac{1}{n}\sum_{i=1}^n(y^{(i)}-\hat{y}^{(i)})^2},\quad \text{CV}_K=\frac{1}{K}\sum_{k=1}^K E_k" /></td>
                <td className="border border-slate-200 px-3 py-2">در LOOCV (<InlineMath math="K=N" />) بایاس کم ولی واریانس بالا و هزینه <InlineMath math="N" /> بار آموزش است</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">هدف رگرسیون Ridge (<InlineMath math="L_2" />)</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="J_{\text{Ridge}}(\mathbf{w})=\|\mathbf{y}-\Phi\mathbf{w}\|_2^2 + \lambda\mathbf{w}^T\mathbf{w}" /></td>
                <td className="border border-slate-200 px-3 py-2">باعث کوچک شدن وزن‌ها (Weight Decay) می‌شود؛ بایاس <InlineMath math="w_0" /> جریمه نمی‌شود</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">فرم بسته Ridge</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="\hat{\mathbf{w}}_{\text{Ridge}}=(\Phi^T\Phi+\lambda I)^{-1}\Phi^T\mathbf{y}" /></td>
                <td className="border border-slate-200 px-3 py-2">برای هر <InlineMath math="\lambda &gt; 0" /> ماتریس همیشه مثبت‌معین و معکوس‌پذیر است</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">تجزیه بایاس–واریانس</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="\text{Expected Error}=\underbrace{\mathbb{E}_{\mathcal{D}}[(f_{\mathcal{D}}-\bar{f})^2]}_{\text{Variance}}+\underbrace{(\bar{f}-h)^2}_{\text{Bias}^2}+\sigma_{\text{noise}}^2" /></td>
                <td className="border border-slate-200 px-3 py-2">بهترین پیش‌بین نامحدود بدون اطلاع از توزیع برابر <InlineMath math="h^*(\mathbf{x})=\mathbb{E}_{y\mid\mathbf{x}}[y]" /> است</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۲. مطالعه موردی y = sin(πx) با فقط N = 2 نمونه (ابومصطفی)
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100 text-slate-800">
              <tr>
                <th className="border border-slate-200 px-3 py-2 text-right">فضای فرضیه</th>
                <th className="border border-slate-200 px-3 py-2 text-right"><InlineMath math="\text{Bias}^2" /></th>
                <th className="border border-slate-200 px-3 py-2 text-right"><InlineMath math="\text{Variance}" /></th>
                <th className="border border-slate-200 px-3 py-2 text-right">خطای کل (Out-of-sample)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-slate-200 px-3 py-1.5 font-semibold"><InlineMath math="\mathcal{H}_0:\; h(x)=b" /> (ثابت)</td>
                <td className="border border-slate-200 px-3 py-1.5" dir="ltr">0.50</td>
                <td className="border border-slate-200 px-3 py-1.5" dir="ltr">0.25</td>
                <td className="border border-slate-200 px-3 py-1.5 font-semibold" dir="ltr">0.75</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-1.5 font-semibold"><InlineMath math="\mathcal{H}_1:\; h(x)=ax+b" /> (بدون منظم‌سازی)</td>
                <td className="border border-slate-200 px-3 py-1.5" dir="ltr">0.21</td>
                <td className="border border-slate-200 px-3 py-1.5" dir="ltr">1.69</td>
                <td className="border border-slate-200 px-3 py-1.5 font-semibold text-rose-700" dir="ltr">1.90 (بیش‌برازش)</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-1.5 font-semibold"><InlineMath math="\mathcal{H}_1" /> با منظم‌سازی Ridge</td>
                <td className="border border-slate-200 px-3 py-1.5" dir="ltr">0.23</td>
                <td className="border border-slate-200 px-3 py-1.5" dir="ltr">0.33</td>
                <td className="border border-slate-200 px-3 py-1.5 font-semibold text-emerald-700" dir="ltr">0.56 (برنده نهایی)</td>
              </tr>
            </tbody>
          </table>
        </div>

        <CheatSheetCardDeck
          cards={[
            {
              id: 'br-1',
              category: 'اثر λ',
              title: 'اثر λ خیلی بزرگ در برابر λ خیلی کوچک در Ridge',
              summary: 'با λ → ∞ تمام وزن‌ها نزدیک صفر شده، بایاس بسیار بالا و واریانس تقریباً صفر می‌شود (کم‌برازش)؛ با λ → 0 مدل بدون محدودیت دچار واریانس بالا و بیش‌برازش می‌شود.',
            },
            {
              id: 'br-2',
              category: 'قانون طلایی',
              title: 'پیچیدگی مدل را بر اساس چه معیاری انتخاب کنیم؟',
              summary: 'پیچیدگی مدل را باید با حجم و غنای داده‌های موجود هماهنگ کرد، نه با پیچیدگی تابع هدف واقعی (Occam’s Razor).',
            },
            {
              id: 'br-3',
              category: 'وارون‌پذیری',
              title: 'مزیت جبری Ridge حتی در زمان هم‌خطی ویژگی‌ها',
              formula: '(\\Phi^T\\Phi + \\lambda I)^{-1}',
              summary: 'افزودن λI به قطر اصلی تمام مقادیر ویژه را به اندازه λ افزایش می‌دهد؛ پس حتی اگر ΦᵀΦ منفرد باشد، ماتریس ریج کاملاً معکوس‌پذیر می‌شود.',
            },
            {
              id: 'br-4',
              category: 'LOOCV vs 10-Fold',
              title: 'چرا معمولاً ۱۰-Fold CV بر LOOCV ترجیح داده می‌شود؟',
              summary: 'در LOOCV مجموعه‌های آموزش به‌شدت هم‌پوشانی دارند و بنابراین برآورد خطا دارای واریانس بالاتر است و هزینه محاسبه نیز N برابر می‌شود.',
            },
          ]}
        />
      </div>
    ),
    summaryPoints: [
      <>منظم‌سازی Ridge با جریمه <InlineMath math="\lambda \mathbf{w}^T\mathbf{w}" /> (بدون <InlineMath math="w_0" />) ماتریس <InlineMath math="\Phi^T\Phi+\lambda I" /> را همواره معکوس‌پذیر کرده و واریانس مدل را به‌شدت کاهش می‌دهد.</>,
      <>در مثال <InlineMath math="\sin(\pi x)" /> با <InlineMath math="N=2" />، ریج روی <InlineMath math="\mathcal{H}_1" /> خطای کل را به ۰.۵۶ می‌رساند و اهمیت هماهنگی پیچیدگی مدل با حجم داده را نشان می‌دهد.</>,
    ],
  },
];
