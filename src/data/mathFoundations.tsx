import React from 'react';
import { InlineMath, MathBlock } from '../components/MathText';
import {
  LineAndPowerSimulator,
  SigmaVarianceSimulator,
  DerivativeChainRuleSimulator,
  VectorDotProductVisualizer,
  MatrixTransformDeterminantSim,
  ExpLogGaussianBuilderSim,
  SignHyperplaneVectorSim,
  BayesLagrangeIntegralSim,
  ConvexityHessianCombinatoricsSim,
  NormEigenCondExpSim,
  CompletingSquareGaussianSim,
  ProjectionOuterRayleighSim,
  KktGramTaylorSim,
  EntropyInfoLogicSim,
  DensityDistanceWlsSim,
  PearsonKlCombinatoricsSim,
} from '../components/diagrams/MathFoundationsDiagrams';

export interface MathTopic {
  id: string;
  title: string;
  subtitle: string;
  usedIn: string;
  content: () => React.ReactNode;
}

export const MATH_TOPICS: MathTopic[] = [
  {
    id: 'math-algebra-lines',
    title: 'معادله خط، شیب، عرض از مبدأ و توان‌ها',
    subtitle: 'پایه رگرسیون خطی، تابع هزینه و رگرسیون چندجمله‌ای',
    usedIn: 'رگرسیون خطی، تابع هزینه و رگرسیون چندجمله‌ای',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <p>
          تمام مدل‌های رگرسیون خطی از ساده‌ترین و بنیادی‌ترین مفهوم هندسه یعنی <strong>خط راست</strong> روی صفحه مختصات <InlineMath math="(x, y)" /> شروع می‌شوند. اگر معنای دقیق دو عددِ تشکیل‌دهنده خط و رفتار تابع توان ۲ را به خوبی لمس کنید، بخش بزرگی از فرمول‌های یادگیری ماشین برایتان کاملاً طبیعی و بدیهی می‌شوند.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۱. معادله خط راست و معنای هندسی شیب و عرض از مبدأ
        </h2>
        <p>
          در ریاضی دبیرستان معمولاً معادله خط را به شکل <InlineMath math="y = ax + b" /> می‌نوشتیم. در یادگیری ماشین، فقط نام این دو ضریب را تغییر می‌دهیم تا با بقیه فرمول‌ها هماهنگ شود: به جای <InlineMath math="b" /> می‌گذاریم <InlineMath math="\theta_0" /> و به جای <InlineMath math="a" /> می‌گذاریم <InlineMath math="\theta_1" />:
        </p>
        <MathBlock math="y = \theta_0 + \theta_1 x" />
        <ul className="list-disc pr-6 space-y-2.5">
          <li>
            <strong>عرض از مبدأ (<InlineMath math="\theta_0" />):</strong> اگر در معادله بالا <InlineMath math="x = 0" /> بگذاریم، داریم <InlineMath math="y = \theta_0 + \theta_1(0) = \theta_0" />. پس <InlineMath math="\theta_0" /> دقیقاً ارتفاعی است که خط از محور عمودی (<InlineMath math="y" />) عبور می‌کند. افزایش دادن <InlineMath math="\theta_0" /> بدون تغییر شیب، کل خط را به صورت موازی به سمت بالا هل می‌دهد.
          </li>
          <li>
            <strong>شیب خط (<InlineMath math="\theta_1" />):</strong> شیب یعنی «نسبت صعود یا سقوط خط به ازای حرکت به راست». اگر از نقطه <InlineMath math="(x_1, y_1)" /> روی خط به نقطه <InlineMath math="(x_2, y_2)" /> برویم، شیب از تقسیم تغییرات عمودی (<InlineMath math="\Delta y" />) بر تغییرات افقی (<InlineMath math="\Delta x" />) به دست می‌آید:
            <div dir="ltr" className="text-center my-2">
              <InlineMath math="\theta_1 = \frac{\Delta y}{\Delta x} = \frac{y_2 - y_1}{x_2 - x_1}" />
            </div>
            این یعنی اگر <InlineMath math="x" /> دقیقاً ۱ واحد زیاد شود، <InlineMath math="y" /> به اندازه <InlineMath math="\theta_1" /> تغییر می‌کند. اگر <InlineMath math="\theta_1 > 0" /> باشد خط صعودی است، اگر <InlineMath math="\theta_1 = 0" /> باشد خط کاملاً افقی است (ورودی هیچ اثری روی خروجی ندارد)، و اگر <InlineMath math="\theta_1 < 0" /> باشد خط نزولی است.
          </li>
        </ul>

        <p>
          <strong>مثال عددی گام‌به‌گام:</strong> فرض کنید خطی از دو نقطه <InlineMath math="(1, 5)" /> و <InlineMath math="(3, 9)" /> عبور می‌کند. می‌خواهیم معادله آن را پیدا کنیم:
        </p>
        <ul className="list-disc pr-6 space-y-1.5">
          <li>
            <strong>گام ۱ (یافتن شیب):</strong> تغییرات <InlineMath math="y" /> برابر <InlineMath math="9 - 5 = 4" /> و تغییرات <InlineMath math="x" /> برابر <InlineMath math="3 - 1 = 2" /> است؛ پس <InlineMath math="\theta_1 = \frac{4}{2} = 2" />.
          </li>
          <li>
            <strong>گام ۲ (یافتن عرض از مبدأ):</strong> حالا می‌دانیم <InlineMath math="y = \theta_0 + 2x" /> است. نقطه <InlineMath math="(1, 5)" /> را درون آن می‌گذاریم: <InlineMath math="5 = \theta_0 + 2(1) \implies \theta_0 = 5 - 2 = 3" />. پس خط برابر <InlineMath math="y = 3 + 2x" /> است.
          </li>
        </ul>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۲. توان‌ها، سهمی مربعی و توان‌های کسری (ریشه دوم)
        </h2>
        <ul className="list-disc pr-6 space-y-2.5">
          <li>
            <strong>چرا در تابع هزینه به جای قدرمطلق <InlineMath math="|u|" /> از توان دو (<InlineMath math="u^2" />) استفاده می‌کنیم؟</strong> هر دو علامت منفی را حذف می‌کنند (<InlineMath math="(-3)^2 = +9" /> و <InlineMath math="|-3| = 3" />)، اما قدرمطلق در نقطه صفر یک <em>گوشه تیز</em> دارد و مشتق‌پذیر نیست؛ در حالی که سهمی <InlineMath math="u^2" /> در تمام نقاط نرم و هموار است و خطاهای بزرگ را با شدت بیشتری جریمه می‌کند.
          </li>
          <li>
            <strong>سرعت رشد توان‌های بزرگ‌تر (<InlineMath math="x, x^2, x^3" />):</strong> اگر <InlineMath math="x = 100" /> باشد، <InlineMath math="x^2 = 10{,}000" /> و <InlineMath math="x^3 = 1{,}000{,}000" /> است. به همین دلیل در رگرسیون چندجمله‌ای، ستون‌های توان بالاتر مقیاس عددی بسیار عظیمی پیدا می‌کنند و بدون هم‌مقیاس‌سازی (Feature Scaling) تعادل الگوریتم را به هم می‌زنند.
          </li>
          <li>
            <strong>توان کسری و ریشه دوم:</strong> طبق قانون توان‌ها، ریشه <InlineMath math="n" />-ام یعنی توان <InlineMath math="\frac{1}{n}" />؛ پس <InlineMath math="\sqrt{x} = x^{1/2}" /> (فقط برای <InlineMath math="x \ge 0" />). چون توان <InlineMath math="\frac{1}{2}" /> یک عدد صحیح نامنفی (<InlineMath math="0, 1, 2, \dots" />) نیست، تابعی مثل <InlineMath math="\theta_0 + \theta_1 x + \theta_2\sqrt{x}" /> از نظر ریاضی «چندجمله‌ای» محسوب نمی‌شود، هرچند تبدیل ویژگی معتبری است.
          </li>
        </ul>

        <LineAndPowerSimulator />
      </div>
    ),
  },
  {
    id: 'math-sigma-product',
    title: 'نماد سیگما (Σ)، حاصل‌ضرب (Π)، میانگین و واریانس',
    subtitle: 'خواندن فرمول‌های جمع، ضرب و سنجش پراکندگی داده‌ها',
    usedIn: 'تابع هزینه، Gradient Descent، Feature Scaling و MLE',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <p>
          در ریاضیات یادگیری ماشین، به جای اینکه جمع یا ضرب صدها داده را پشت سر هم بنویسیم، از دو نماد بسیار فشرده یعنی <InlineMath math="\sum" /> (سیگما) و <InlineMath math="\prod" /> (پی) استفاده می‌کنیم. یادگیری قواعد بیرون کشیدن ثوابت از این دو نماد، کلید فهم اثبات‌های انتهای کتاب است.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۱. نماد جمع یا سیگما و قوانین طلایی آن
        </h2>
        <p>
          حرف یونانی <InlineMath math="\sum" /> یعنی «شمارنده <InlineMath math="i" /> را از مقدار پایین (مثلاً <InlineMath math="1" />) تا مقدار بالا (مثلاً <InlineMath math="m" />) یکی‌یکی تغییر بده، عبارت جلوی سیگما را بساز و همه را با هم <strong>جمع</strong> بزن»:
        </p>
        <MathBlock math="\sum_{i=1}^{m} a_i = a_1 + a_2 + \cdots + a_m" />
        <p>
          <strong>مثال عددی:</strong> فرض کنید سه خطای پیش‌بینی برابر <InlineMath math="e_1 = -1, \; e_2 = 2, \; e_3 = 3" /> داریم. عبارت <InlineMath math="\sum_{i=1}^{3} e_i^2" /> دقیقاً به این صورت باز می‌شود:
        </p>
        <MathBlock math="\sum_{i=1}^{3} e_i^2 = (-1)^2 + (2)^2 + (3)^2 = 1 + 4 + 9 = 14" />

        <p>سه قانون پرکاربرد سیگما که در این کتاب بارها می‌بینید:</p>
        <ul className="list-disc pr-6 space-y-2">
          <li>
            <strong>قانون ۱ (بیرون آوردن ضریب ثابت):</strong> اگر یک عدد ثابت <InlineMath math="c" /> به <InlineMath math="i" /> وابسته نباشد، می‌توانیم آن را پشت سیگما بگذاریم: <InlineMath math="\sum_{i=1}^m c \cdot a_i = c \sum_{i=1}^m a_i" /> (مثلاً در <InlineMath math="\ell(\theta)" /> گوسی، ضریب <InlineMath math="\frac{1}{2\sigma^2}" /> را از سیگما بیرون می‌آوریم).
          </li>
          <li>
            <strong>قانون ۲ (جمع زدن یک عدد ثابت):</strong> اگر جمله داخل سیگما اصلاً شامل <InlineMath math="i" /> نباشد، مثل <InlineMath math="\sum_{i=1}^m c" />، یعنی عدد <InlineMath math="c" /> را <InlineMath math="m" /> بار با خودش جمع کرده‌ایم؛ پس حاصل می‌شود <InlineMath math="m \cdot c" />!
          </li>
          <li>
            <strong>قانون ۳ (خطی بودن جمع):</strong> <InlineMath math="\sum_{i=1}^m (a_i + b_i) = \sum_{i=1}^m a_i + \sum_{i=1}^m b_i" />.
          </li>
        </ul>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۲. نماد حاصل‌ضرب یا پی بزرگ
        </h2>
        <p>
          نماد <InlineMath math="\prod" /> دقیقاً شبیه یک حلقه <code className="font-mono">for</code> ضرب‌کننده است؛ یعنی به جای جمع زدن، جملات را در هم <strong>ضرب</strong> می‌کند:
        </p>
        <MathBlock math="\prod_{i=1}^{m} a_i = a_1 \times a_2 \times \cdots \times a_m" />
        <p>
          <strong>چرا در احتمال ظاهر می‌شود؟</strong> چون وقتی <InlineMath math="m" /> رویداد مستقل رخ می‌دهند، احتمال رخ دادن همه آن‌ها با هم برابر حاصل‌ضرب احتمال تک‌تک آن‌هاست (مثلاً ۳ شیر و ۱ خط: <InlineMath math="\theta \cdot \theta \cdot \theta \cdot (1-\theta)" />).
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۳. میانگین، واریانس و انحراف معیار
        </h2>
        <p>برای مجموعه‌ای از داده‌های عددی <InlineMath math="z^{(1)}, z^{(2)}, \dots, z^{(m)}" />:</p>
        <MathBlock math="\mu = \frac{1}{m} \sum_{i=1}^{m} z^{(i)}, \qquad \sigma^2 = \frac{1}{m} \sum_{i=1}^{m} \left(z^{(i)} - \mu\right)^2, \qquad \sigma = \sqrt{\sigma^2}" />
        <ul className="list-disc pr-6 space-y-2">
          <li>
            <strong>میانگین (<InlineMath math="\mu" />):</strong> نقطه تعادل یا مرکز ثقل داده‌هاست؛ اگر هر داده را به عنوان یک وزنه روی ترازو بگذارید، <InlineMath math="\mu" /> نقطه‌ای است که ترازو در آن تراز می‌شود.
          </li>
          <li>
            <strong>واریانس (<InlineMath math="\sigma^2" />):</strong> برای هر داده فاصله‌اش تا میانگین (<InlineMath math="z^{(i)} - \mu" />) را حساب می‌کنیم، برای اینکه منفی‌ها و مثبت‌ها همدیگر را خنثی نکنند به توان ۲ می‌رسانیم (یعنی مساحت یک مربع به ضلع فاصله می‌سازیم!) و سپس از این مساحت‌ها میانگین می‌گیریم.
          </li>
          <li>
            <strong>انحراف معیار (<InlineMath math="\sigma" />):</strong> چون واریانس واحدِ مربع دارد (مثلاً «متر مربع» برای داده‌های «متر»)، از آن جذر می‌گیریم تا دوباره به واحد واقعی خود داده‌ها برگردیم.
          </li>
        </ul>

        <SigmaVarianceSimulator />
      </div>
    ),
  },
  {
    id: 'math-calculus-derivatives',
    title: 'مشتق، مشتق جزئی، گرادیان و قاعده زنجیره‌ای',
    subtitle: 'موتور بهینه‌سازی و الگوریتم Gradient Descent',
    usedIn: 'الگوریتم Gradient Descent، Batch/SGD، رگرسیون چندمتغیره و MLE',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <p>
          در تمام طول یادگیری ماشین، ما می‌خواهیم یک تابع هزینه را به کمترین مقدار برسانیم یا یک درستنمایی را به بیشترین مقدار برسانیم. ابزار ریاضی که به ما می‌گوید «برای رسیدن به قله یا کف دره به کدام سمت حرکت کنیم؟» <strong>مشتق</strong> است.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۱. مشتق از خط قاطع تا خط مماس (شهود نرخ تغییر لحظه‌ای)
        </h2>
        <p>
          فرض کنید روی نمودار تابع <InlineMath math="f(\theta)" /> در نقطه <InlineMath math="\theta" /> ایستاده‌اید و یک قدم کوچک به اندازه <InlineMath math="h" /> به سمت راست می‌روید. شیب خطی که این دو نقطه را به هم وصل می‌کند (<strong>خط قاطع</strong>) برابر است با <InlineMath math="\frac{f(\theta + h) - f(\theta)}{h}" />. اگر اندازه قدم <InlineMath math="h" /> را آن‌قدر کوچک کنیم که به صفر میل کند (<InlineMath math="h \to 0" />)، این خط تبدیل به <strong>خط مماس</strong> بر منحنی در نقطه <InlineMath math="\theta" /> می‌شود و شیب آن همان <strong>مشتق</strong> (<InlineMath math="f'(\theta)" /> یا <InlineMath math="\frac{df}{d\theta}" />) است:
        </p>
        <MathBlock math="f'(\theta) = \lim_{h \to 0} \frac{f(\theta + h) - f(\theta)}{h}" />
        <ul className="list-disc pr-6 space-y-2">
          <li>اگر مشتق <strong>مثبت</strong> باشد (<InlineMath math="f'(\theta) > 0" />)، نمودار به سمت راست رو به بالا می‌رود؛ پس برای کم کردن تابع باید به سمت <em>چپ</em> (<InlineMath math="\theta" /> کمتر) برویم (به همین دلیل در فرمول Gradient Descent علامت <strong>منفی</strong> داریم: <InlineMath math="\theta - \alpha f'(\theta)" />!).</li>
          <li>اگر مشتق <strong>منفی</strong> باشد (<InlineMath math="f'(\theta) < 0" />)، نمودار رو به پایین می‌رود؛ در فرمول <InlineMath math="\theta - \alpha(\text{منفی})" /> دو منفی در هم ضرب می‌شوند و <InlineMath math="\theta" /> به سمت <em>راست</em> افزایش می‌یابد!</li>
          <li>در کف دره (کمینه) یا اوج قله (بیشینه)، خط مماس کاملاً افقی است و <strong>مشتق برابر صفر</strong> است.</li>
        </ul>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۲. جدول فرمول‌های مشتق ضروری در این کتاب
        </h2>
        <MathBlock math="\frac{d}{d\theta}(c) = 0, \qquad \frac{d}{d\theta}(a\theta + b) = a, \qquad \frac{d}{d\theta}(\theta^n) = n\theta^{n-1}" />
        <MathBlock math="\frac{d}{d\theta}\ln(\theta) = \frac{1}{\theta}, \qquad \frac{d}{d\theta}\ln(1 - \theta) = \frac{-1}{1 - \theta}, \qquad \frac{d}{d\theta} e^{u(\theta)} = u'(\theta)\,e^{u(\theta)}" />

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۳. قاعده زنجیره‌ای (Chain Rule) بدون سردرگمی
        </h2>
        <p>
          بیشتر فرمول‌های یادگیری ماشین مثل تابع هزینه مربعی، توابعی «پیاز‌شکل» یا تو در تو هستند؛ مثلاً <InlineMath math="f(\theta) = \left(g(\theta)\right)^2" />. برای مشتق گرفتن از تابع تو در تو، از بیرون به داخل پوست می‌کنیم: ابتدا مشتق لایه بیرونی (توان ۲) را می‌گیریم در حالی که داخل پرانتز دست‌نخورده می‌ماند، و سپس نتیجه را در مشتق لایه درونی یعنی <InlineMath math="g'(\theta)" /> ضرب می‌کنیم:
        </p>
        <MathBlock math="\frac{d}{d\theta}\left[\left(g(\theta)\right)^2\right] = 2 \cdot g(\theta) \cdot g'(\theta)" />
        <p>
          <strong>مثال دقیق از رگرسیون خطی:</strong> می‌خواهیم مشتق <InlineMath math="\frac{1}{2}(\theta_0 + 3\theta_1 - 7)^2" /> را نسبت به <InlineMath math="\theta_1" /> بگیریم:
        </p>
        <ul className="list-disc pr-6 space-y-1.5">
          <li>لایه بیرونی توان ۲ است: توان ۲ پشت پرانتز می‌آید و با <InlineMath math="\frac{1}{2}" /> ساده می‌شود (<InlineMath math="2 \times \frac{1}{2} = 1" />).</li>
          <li>لایه درونی برابر <InlineMath math="g(\theta_1) = \theta_0 + 3\theta_1 - 7" /> است. چون نسبت به <InlineMath math="\theta_1" /> مشتق می‌گیریم، <InlineMath math="\theta_0" /> و <InlineMath math="-7" /> ثابت‌اند و مشتقشان صفر است؛ مشتق <InlineMath math="3\theta_1" /> برابر <InlineMath math="3" /> است.</li>
          <li>حاصل نهایی: <InlineMath math="(\theta_0 + 3\theta_1 - 7) \cdot 3" /> (دقیقاً به همین دلیل در فرمول مشتق Gradient Descent عامل <InlineMath math="x^{(i)}" /> از پرانتز بیرون می‌آید!).</li>
        </ul>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۴. مشتق جزئی و مفهوم گرادیان
        </h2>
        <p>
          وقتی تابع هزینه به چند پارامتر وابسته است (مثل <InlineMath math="J(\theta_0, \theta_1)" />)، مثل این است که روی یک تپه سه‌بعدی ایستاده‌اید. شیب تپه در جهت شرق-غرب می‌تواند با شیب آن در جهت شمال-جنوب فرق داشته باشد!
        </p>
        <p>
          برای پیدا کردن <strong>مشتق جزئی</strong> نسبت به <InlineMath math="\theta_1" /> (که با <InlineMath math="\frac{\partial J}{\partial \theta_1}" /> نشان می‌دهیم)، فقط در جهت <InlineMath math="\theta_1" /> حرکت می‌کنیم و بقیه پارامترها (<InlineMath math="\theta_0" />) را موقتاً مثل یک عدد ثابت فرض می‌کنیم. وقتی تمام مشتق‌های جزئی را در یک بردار ستونی جمع کنیم، <strong>گرادیان</strong> (<InlineMath math="\nabla J(\theta)" />) به دست می‌آید که همیشه جهت <em>تندترین صعود</em> را نشان می‌دهد؛ پس علامت منفی آن (<InlineMath math="-\nabla J" />) دقیقاً مسیر تندترین فرود به کف دره است.
        </p>

        <DerivativeChainRuleSimulator />
      </div>
    ),
  },
  {
    id: 'math-vectors-matrices',
    title: 'بردارها، ترانهاده و ضرب داخلی',
    subtitle: 'زبان فشرده رگرسیون چندمتغیره',
    usedIn: 'رگرسیون خطی با چند ویژگی و معادله نرمال',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <p>
          وقتی با صدها ویژگی روبه‌رو هستیم، نوشتن جمع‌های طولانی غیرممکن می‌شود. جبر خطی به ما اجازه می‌دهد کل لیست ویژگی‌ها یا وزن‌ها را در یک بسته واحد به نام <strong>بردار</strong> بگذاریم و کل مدل را تنها با دو نماد بنویسیم.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۱. بردار ستونی در فضای چندبعدی
        </h2>
        <p>
          یک بردار در یادگیری ماشین، لیست مرتبی از اعداد است که به صورت عمودی (ستونی) زیر هم نوشته می‌شوند. نماد <InlineMath math="v \in \mathbb{R}^3" /> یعنی <InlineMath math="v" /> یک بردار ستونی شامل ۳ عدد حقیقی است (یک آرایه به طول ۳):
        </p>
        <MathBlock math="a = \begin{bmatrix} 2 \\ -1 \\ 4 \end{bmatrix}, \qquad b = \begin{bmatrix} 3 \\ 5 \\ 1 \end{bmatrix}" />

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۲. عملگر ترانهاده (Transpose)
        </h2>
        <p>
          عمل ترانهاده کردن یعنی جای سطرها و ستون‌ها را با هم عوض کنیم (ماتریس یا بردار را نسبت به قطر اصلی بچرخانیم). یک بردار ستونی با ابعاد <InlineMath math="3 \times 1" /> پس از ترانهاده شدن، روی زمین می‌خوابد و به یک بردار سطری <InlineMath math="1 \times 3" /> تبدیل می‌شود:
        </p>
        <MathBlock math="a^T = \begin{bmatrix} 2 & -1 & 4 \end{bmatrix}" />

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۳. ضرب داخلی (Dot Product) و معنای هندسی آن
        </h2>
        <p>
          برای انجام ضرب داخلی بین دو بردار هم‌اندازه، اولی را ترانهاده می‌کنیم (سطری می‌شود) و در دومی (ستونی) ضرب می‌کنیم: یعنی مؤلفه‌های متناظر را در هم ضرب کرده و همه را با هم جمع می‌زنیم. خروجی ضرب داخلی همیشه <strong>یک عدد واحد (اسکالر)</strong> است:
        </p>
        <MathBlock math="a^T b = \begin{bmatrix} 2 & -1 & 4 \end{bmatrix} \begin{bmatrix} 3 \\ 5 \\ 1 \end{bmatrix} = (2 \times 3) + (-1 \times 5) + (4 \times 1) = 6 - 5 + 4 = 5" />
        <p>
          <strong>شهود هندسی:</strong> ضرب داخلی هم‌سویی دو بردار را نیز نشان می‌دهد: اگر دو بردار هم‌جهت باشند ضرب داخلی مثبت و بزرگ است، اگر بر هم عمود باشند (<InlineMath math="90^\circ" />) ضرب داخلی دقیقاً <strong>صفر</strong> است (همین خاصیت تعامد در معادله نرمال باعث می‌شود بردار خطا بر فضای داده‌ها عمود شود!)، و اگر در خلاف جهت هم باشند منفی می‌شود.
        </p>
        <p>
          <strong>حالت ویژه بسیار مهم (<InlineMath math="e^T e" />):</strong> اگر یک بردار خطا را در خودش ضرب داخلی کنیم (<InlineMath math="e^T e" />)، هر مؤلفه در خودش ضرب می‌شود و به توان ۲ می‌رسد:
        </p>
        <MathBlock math="e^T e = \sum_{i=1}^{m} e_i^2" />
        <p>
          دقیقاً به همین دلیل در معادله نرمال، مجموع مربعات خطا به فرم تمیز <InlineMath math="(X\theta - y)^T(X\theta - y)" /> نوشته می‌شود.
        </p>

        <VectorDotProductVisualizer />
      </div>
    ),
  },
  {
    id: 'math-matrix-algebra',
    title: 'جبر ماتریس‌ها، دترمینان و معکوس',
    subtitle: 'ابزارهای کامل برای درک عمیق و اثبات معادله نرمال',
    usedIn: 'معادله نرمال (Normal Equation)',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <p>
          ماتریس یک جدول مستطیلی از اعداد با <InlineMath math="p" /> سطر و <InlineMath math="q" /> ستون است (ابعاد <InlineMath math="p \times q" />). کل معادله نرمال یعنی <InlineMath math="\theta = (X^T X)^{-1} X^T y" /> بر پایه ۵ قانون ساده ماتریسی ساخته شده است.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۱. شرط ابعاد و قانون ضرب ماتریس‌ها
        </h2>
        <p>
          ماتریس <InlineMath math="A_{p \times q}" /> را تنها در صورتی می‌توان در <InlineMath math="B_{q \times r}" /> ضرب کرد که <strong>دو عدد میانی برابر باشند</strong> (تعداد ستون‌های <InlineMath math="A" /> = تعداد سطرهای <InlineMath math="B" />). ابعاد ماتریس حاصل از دو عدد بیرونی ساخته می‌شود: <InlineMath math="p \times r" />.
        </p>
        <p>
          برای محاسبه درایه سطر <InlineMath math="i" /> و ستون <InlineMath math="j" /> ماتریس حاصل، ضرب داخلی سطر <InlineMath math="i" />-ام <InlineMath math="A" /> در ستون <InlineMath math="j" />-ام <InlineMath math="B" /> را حساب می‌کنیم:
        </p>
        <MathBlock math="\begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix} \begin{bmatrix} 5 & 0 \\ 1 & 2 \end{bmatrix} = \begin{bmatrix} 1(5)+2(1) & 1(0)+2(2) \\ 3(5)+4(1) & 3(0)+4(2) \end{bmatrix} = \begin{bmatrix} 7 & 4 \\ 19 & 8 \end{bmatrix}" />
        <p>
          <strong>هشدار مهم (عدم خاصیت جابه‌جایی):</strong> در دنیای اعداد <InlineMath math="3 \times 5 = 5 \times 3" /> است، اما در ماتریس‌ها معمولاً <InlineMath math="AB \neq BA" />! به همین دلیل در معادله نرمال وقتی می‌خواهیم <InlineMath math="X^T X" /> را از سمت چپِ <InlineMath math="\theta" /> حذف کنیم، مجبوریم معکوس <InlineMath math="(X^T X)^{-1}" /> را حتماً از <strong>سمت چپ</strong> به دو طرف معادله ضرب کنیم.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۲. قانون ترانهاده ضرب ماتریس‌ها و ماتریس متقارن
        </h2>
        <p>
          اگر دو ماتریس را ضرب کنیم و بعد ترانهاده بگیریم، ترتیبشان معکوس می‌شود (قانون جوراب و کفش):
        </p>
        <MathBlock math="(AB)^T = B^T A^T, \qquad (A^T)^T = A" />
        <p>
          اگر ماتریسی برابر با ترانهاده خودش باشد (<InlineMath math="A^T = A" />)، به آن <strong>ماتریس متقارن (Symmetric)</strong> می‌گویند. برای هر ماتریس داده‌های <InlineMath math="X" />، ماتریس <InlineMath math="X^T X" /> همیشه متقارن است؛ زیرا: <InlineMath math="(X^T X)^T = X^T (X^T)^T = X^T X" />.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۳. ماتریس همانی، دترمینان و معکوس ماتریس
        </h2>
        <ul className="list-disc pr-6 space-y-2.5">
          <li>
            <strong>ماتریس همانی (<InlineMath math="I" />):</strong> ماتریس مربعی که روی قطر اصلی‌اش <InlineMath math="1" /> و در بقیه جاها <InlineMath math="0" /> است، مثل <InlineMath math="I_2 = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}" />. هر ماتریسی در <InlineMath math="I" /> ضرب شود بدون تغییر می‌ماند (<InlineMath math="AI = IA = A" />).
          </li>
          <li>
            <strong>معکوس ماتریس (<InlineMath math="A^{-1}" />):</strong> در ماتریس‌ها عمل «تقسیم» تعریف نشده است! اگر معادله <InlineMath math="A \theta = b" /> داریم، برای تنها کردن <InlineMath math="\theta" /> دو طرف را از چپ در معکوس <InlineMath math="A^{-1}" /> ضرب می‌کنیم تا <InlineMath math="A^{-1} A = I" /> شود و بماند <InlineMath math="\theta = A^{-1} b" />.
          </li>
          <li>
            <strong>دترمینان (<InlineMath math="\det(A)" />):</strong> از نظر هندسی، هر ماتریس <InlineMath math="2\times 2" /> مربع واحد ۱×۱ را به یک متوازی‌الاضلاع تبدیل می‌کند و <InlineMath math="|\det(A)|" /> دقیقاً برابر با <strong>مساحت</strong> آن متوازی‌الاضلاع است! اگر <InlineMath math="\det(A) = 0" /> شود، یعنی ماتریس کل مربع را مچاله و روی یک خط مسطح کرده و اطلاعات فضا را از بین برده است؛ در این حالت معکوس <InlineMath math="A^{-1}" /> وجود ندارد (ماتریس Singular است).
          </li>
        </ul>
        <MathBlock math="A = \begin{bmatrix} a & b \\ c & d \end{bmatrix} \implies \det(A) = ad - bc, \qquad A^{-1} = \frac{1}{ad - bc} \begin{bmatrix} d & -b \\ -c & a \end{bmatrix}" />

        <MatrixTransformDeterminantSim />

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۴. دو فرمول مشتق برداری که در معادله نرمال استفاده می‌شوند
        </h2>
        <p>
          در اثبات معادله نرمال، از عبارت <InlineMath math="\theta^T A \theta - 2 b^T \theta" /> نسبت به کل بردار <InlineMath math="\theta" /> گرادیان می‌گیریم. کافی است ببینید مشتق برداری دقیقاً شبیه مشتق تک‌متغیره دبیرستان رفتار می‌کند:
        </p>
        <MathBlock math="\nabla_\theta (b^T \theta) = b \quad (\text{مثل } (b\theta)' = b), \qquad \nabla_\theta (\theta^T A \theta) = 2A\theta \quad (\text{برای } A \text{ متقارن، مثل } (a\theta^2)' = 2a\theta)" />
      </div>
    ),
  },
  {
    id: 'math-exp-log-prob',
    title: 'تابع نمایی، لگاریتم و مبانی احتمال',
    subtitle: 'زیربنای توزیع گوسی، Log-Likelihood و اثبات Least Squares',
    usedIn: 'احتمال و MLE، توزیع گوسی و چرایی Least Squares',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <p>
          در سه درس پایانی کتاب، همه‌جا با تابع نمایی <InlineMath math="\exp" />، لگاریتم طبیعی <InlineMath math="\log" /> و مفاهیم احتمال پیوسته روبه‌رو می‌شویم. این بخش کمک می‌کند دقیقاً ببینید <InlineMath math="\exp" /> و <InlineMath math="\log" /> چطور معکوس هم کار می‌کنند و چرا احتمال در توزیع گوسی مساحت زیر نمودار است.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۱. تابع نمایی و راز ساخت منحنی زنگوله‌ای
        </h2>
        <p>
          عدد نپر یعنی <InlineMath math="e \approx 2.71828" />. نوشتن <InlineMath math="\exp(u)" /> دقیقاً همان <InlineMath math="e^u" /> است و فقط وقتی توان فرمول طولانی یا کسری باشد (مثل توزیع گوسی) برای خوانایی بیشتر از <InlineMath math="\exp(\dots)" /> استفاده می‌کنند.
        </p>
        <ul className="list-disc pr-6 space-y-2">
          <li><strong>مقدار در صفر:</strong> هر عددی به توان صفر برابر ۱ است؛ پس <InlineMath math="e^0 = 1" />.</li>
          <li><strong>همیشه مثبت:</strong> برای هر <InlineMath math="u" /> (حتی منفی میلیون!)، مقدار <InlineMath math="e^u" /> همیشه اکیداً مثبت (<InlineMath math="> 0" />) است و هرگز صفر یا منفی نمی‌شود.</li>
          <li><strong>رفتار توان منفی (<InlineMath math="e^{-u}" />):</strong> وقتی <InlineMath math="u \ge 0" /> بزرگ‌تر می‌شود، <InlineMath math="e^{-u} = \frac{1}{e^u}" /> خیلی سریع به سمت صفر افت می‌کند (<InlineMath math="e^0=1, \; e^{-0.5}\approx 0.606, \; e^{-2}\approx 0.135" />). اگر به جای <InlineMath math="u" /> بگذاریم <InlineMath math="z^2" />، یعنی <InlineMath math="e^{-z^2}" />، در <InlineMath math="z=0" /> قله‌ای به ارتفاع ۱ و در چپ و راست افت متقارنی شبیه <strong>زنگوله گوسی</strong> ساخته می‌شود!</li>
        </ul>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۲. لگاریتم طبیعی و قوانین طلایی آن
        </h2>
        <p>
          در یادگیری ماشین، منظور از <InlineMath math="\log" /> معمولاً همان لگاریتم طبیعی در مبنای <InlineMath math="e" /> (یعنی <InlineMath math="\ln" />) است. لگاریتم دقیقاً عمل <strong>معکوس</strong> تابع نمایی را انجام می‌دهد؛ یعنی اثر <InlineMath math="\exp" /> را پاک می‌کند و توان را آزاد می‌کند:
        </p>
        <MathBlock math="\log(\exp(u)) = \ln(e^u) = u" />
        <p>سه قانون حیاتی لگاریتم که در اثبات MLE و Least Squares استفاده می‌کنیم:</p>
        <MathBlock math="\log(A \cdot B) = \log A + \log B, \qquad \log(A^k) = k \log A, \qquad \log\!\left(\frac{1}{c}\right) = -\log c" />
        <p>
          <strong>چرا لگاریتم جای قله تابع را جابه‌جا نمی‌کند؟</strong> چون تابع <InlineMath math="\log" /> <strong>اکیداً صعودی</strong> است؛ هر وقت <InlineMath math="A > B > 0" /> باشد، حتماً <InlineMath math="\log A > \log B" /> است. پس نقطه‌ای که ارتفاع تابع اصلی در آن بیشترین مقدار است، دقیقاً همان نقطه‌ای است که ارتفاع لگاریتم تابع در آن بیشترین مقدار است (<InlineMath math="\arg\max_\theta L(\theta) = \arg\max_\theta \log L(\theta)" />).
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۳. مبانی احتمال: استقلال، بیشینه‌ساز و مساحت چگالی (PDF)
        </h2>
        <ul className="list-disc pr-6 space-y-2.5">
          <li>
            <strong>احتمال و مکمل:</strong> اگر احتمال رخ دادن یک پیشامد <InlineMath math="p" /> باشد، احتمال رخ ندادنش برابر <InlineMath math="1 - p" /> است.
          </li>
          <li>
            <strong>استقلال (Independence):</strong> دو رویداد مستقل‌اند اگر رخ دادن یکی تأثیری روی دیگری نداشته باشد؛ در این حالت احتمال رخ دادن هم‌زمانشان برابر <strong>حاصل‌ضرب</strong> آن‌هاست.
          </li>
          <li>
            <strong>تفاوت <InlineMath math="\max" /> و <InlineMath math="\arg\max" />:</strong> <InlineMath math="\max_\theta f(\theta)" /> بیشترین <em>مقدار خروجی</em> تابع را می‌دهد، اما <InlineMath math="\arg\max_\theta f(\theta)" /> مقدار <em>پارامتر ورودی <InlineMath math="\theta" /></em> را برمی‌گرداند که آن قله را ساخته است.
          </li>
          <li>
            <strong>چگالی احتمال (PDF) و مساحت زیر نمودار:</strong> برای یک متغیر پیوسته (مثل دمای هوا یا خطای قیمت خانه)، ارتفاع منحنی یعنی <InlineMath math="p(z)" /> شدت تراکم احتمال در اطراف <InlineMath math="z" /> است (و نه خود احتمال)، و <strong>احتمال واقعی</strong> افتادن مقدار در بازه <InlineMath math="[a, b]" /> دقیقاً برابر با <strong>مساحت زیر منحنی</strong> بین <InlineMath math="a" /> و <InlineMath math="b" /> است (به طوری که کل مساحت از <InlineMath math="-\infty" /> تا <InlineMath math="+\infty" /> برابر ۱ است).
          </li>
        </ul>

        <ExpLogGaussianBuilderSim />
      </div>
    ),
  },
  {
    id: 'math-sign-hyperplane',
    title: 'تابع نگاشت، تابع علامت، جمع بردارها و ابرصفحه',
    subtitle: 'پایه ریاضی چارچوب یادگیری، پرسپترون و الگوریتم PLA',
    usedIn: 'چارچوب یادگیری نظارت‌شده، طبقه‌بند پرسپترون و الگوریتم PLA',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <p>
          در مسائل دسته‌بندی (مانند پرسپترون)، دیگر فقط به یک عدد پیوسته بسنده نمی‌کنیم؛ بلکه می‌خواهیم فضای ویژگی‌ها را با یک خط یا صفحه به دو نیمه <InlineMath math="+1" /> و <InlineMath math="-1" /> تقسیم کنیم. برای درک آسان این بخش، چهار ابزار پایه ریاضی کافی است.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۱. تابع نگاشت و فضای ورودی و خروجی
        </h2>
        <p>
          در ریاضیات، وقتی می‌نویسیم <InlineMath math="f : \mathcal{X} \to \mathcal{Y}" />، یعنی تابع <InlineMath math="f" /> هر عضو از مجموعه ورودی (<InlineMath math="\mathcal{X}" />) را می‌گیرد و دقیقاً به یک عضو در مجموعه خروجی (<InlineMath math="\mathcal{Y}" />) وصل می‌کند (نگاشت می‌دهد).
        </p>
        <ul className="list-disc pr-6 space-y-2">
          <li>
            اگر ورودی هر نمونه شامل <InlineMath math="n" /> (یا <InlineMath math="d" />) ویژگی عددی باشد، می‌گوییم <InlineMath math="\mathcal{X} \subseteq \mathbb{R}^d" /> (فضای بردارهای <InlineMath math="d" />-بعدی).
          </li>
          <li>
            در دسته‌بندی دوتایی پرسپترون، فضای خروجی فقط دو عضو دارد: <InlineMath math="\mathcal{Y} = \{-1, +1\}" />.
          </li>
        </ul>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۲. تابع علامت و تبدیل آستانه به بایاس
        </h2>
        <p>
          <strong>تابع علامت (<InlineMath math="\text{sign}(u)" />)</strong> بسیار ساده عمل می‌کند: فقط به مثبت یا منفی بودن عدد ورودی <InlineMath math="u" /> نگاه می‌کند و مقدار واقعی‌اش را نادیده می‌گیرد:
        </p>
        <MathBlock math="\text{sign}(u) = \begin{cases} +1 & u > 0 \\ -1 & u < 0 \end{cases}" />
        <p>
          <strong>چرا آستانه به <InlineMath math="w_0" /> تبدیل می‌شود؟</strong> فرض کنید قانون تصمیم‌گیری این است: «اگر <InlineMath math="\sum w_i x_i > \text{threshold}" /> بود خروجی <InlineMath math="+1" /> وگرنه <InlineMath math="-1" /> بده». کافی است <InlineMath math="\text{threshold}" /> را به سمت چپ نامساوی بیاوریم:
        </p>
        <MathBlock math="\sum_{i=1}^{d} w_i x_i > \text{threshold} \iff \sum_{i=1}^{d} w_i x_i - \text{threshold} > 0" />
        <p>
          حالا اگر <InlineMath math="w_0 = -\text{threshold}" /> و یک ویژگی ثابت <InlineMath math="x_0 = 1" /> تعریف کنیم، کل سمت چپ می‌شود همان ضرب داخلی <InlineMath math="w^T x" /> و شرط مقایسه با آستانه به سادگی می‌شود <InlineMath math="\text{sign}(w^T x)" />!
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۳. معادله خط و ابرصفحه جداکننده
        </h2>
        <p>
          در فضای دوبعدی (<InlineMath math="x_1, x_2" />)، معادله <InlineMath math="w_0 + w_1 x_1 + w_2 x_2 = 0" /> معادله یک <strong>خط راست</strong> است. در فضای سه‌بعدی (<InlineMath math="x_1, x_2, x_3" />) یک <strong>صفحه تخت</strong> می‌سازد و در ابعاد بالاتر به آن <strong>ابرصفحه (Hyperplane)</strong> می‌گوییم:
        </p>
        <MathBlock math="w^T x = 0 \quad (\text{مرز تصمیم‌گیری بین } +1 \text{ و } -1)" />
        <p>
          هر نقطه‌ای که در سمت مثبت خط بیفتد مقدار <InlineMath math="w^T x > 0" /> می‌گیرد (برچسب <InlineMath math="+1" />) و هر نقطه‌ای در سمت دیگر بیفتد <InlineMath math="w^T x < 0" /> می‌شود (برچسب <InlineMath math="-1" />). بردار وزن‌های واقعی <InlineMath math="(w_1, w_2, \dots)" /> همیشه <strong>عمود</strong> بر این ابرصفحه است و جهت سمت <InlineMath math="+1" /> را نشان می‌دهد.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۴. جمع برداری و تغییر زاویه در به‌روزرسانی پرسپترون
        </h2>
        <p>
          برای جمع کردن دو بردار هم‌اندازه <InlineMath math="w" /> و <InlineMath math="x" />، کافی است مؤلفه‌های متناظر را با هم جمع کنیم:
        </p>
        <MathBlock math="w + x = \begin{bmatrix} w_0 \\ w_1 \\ w_2 \end{bmatrix} + \begin{bmatrix} x_0 \\ x_1 \\ x_2 \end{bmatrix} = \begin{bmatrix} w_0 + x_0 \\ w_1 + x_1 \\ w_2 + x_2 \end{bmatrix}" />
        <p>
          از نظر هندسی، وقتی یک بردار را با <InlineMath math="+x" /> جمع می‌کنیم (<InlineMath math="w \leftarrow w + x" />)، نوک بردار <InlineMath math="w" /> به سمت جهت <InlineMath math="x" /> کشیده می‌شود و <strong>زاویه بین آن‌ها کوچک‌تر</strong> می‌شود (پس حاصل‌ضرب داخلی <InlineMath math="w^T x" /> بزرگ‌تر و مثبت‌تر می‌شود). برعکس، وقتی <InlineMath math="-x" /> را اضافه می‌کنیم (<InlineMath math="w \leftarrow w - x" />)، بردار <InlineMath math="w" /> از <InlineMath math="x" /> دور می‌شود تا <InlineMath math="w^T x" /> منفی شود.
        </p>

        <SignHyperplaneVectorSim />
      </div>
    ),
  },

  {
    id: 'math-bayes-lagrange-integrals',
    title: 'قضیه بیز، ضرایب لاگرانژ، انتگرال و امید ریاضی',
    subtitle: 'پایه ریاضی برآورد چندجمله‌ای، تخمین MAP، توزیع بتا و استنتاج بیزی',
    usedIn: 'بخش ششم · برآوردگر چندجمله‌ای، تخمین MAP و استنتاج بیزی کامل',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <p>
          وقتی از بیشینه‌سازی ساده درستنمایی (<InlineMath math="\text{MLE}" />) به سمت <strong>توزیع چندجمله‌ای</strong>، <strong>تخمین MAP</strong> و <strong>استنتاج بیزی کامل</strong> حرکت می‌کنیم، با چهار ابزار ریاضی کلیدی روبه‌رو می‌شویم: <strong>قضیه بیز و نماد تناسب</strong>، <strong>ضرایب لاگرانژ</strong> برای بهینه‌سازی با قید تساوی، <strong>انتگرال حاشیه‌سازی و امید ریاضی</strong>، و در نهایت <strong>تابع گاما و تابع دلتا</strong>. در این بخش هر چهار مفهوم را از پایه و با زبان ساده مرور می‌کنیم.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۱. قضیه بیز، تناسب و چرایی حذف مخرج نرمال‌سازی
        </h2>
        <p>
          <strong>قضیه بیز (Bayes Theorem)</strong> پلی است که باور قبلی ما درباره یک پارامتر (<InlineMath math="p(\theta)" />، یا <strong>پیشین / Prior</strong>) را با شواهد جدید داده‌ها (<InlineMath math="p(\mathcal{D} \mid \theta)" />، یا <strong>درستنمایی / Likelihood</strong>) ترکیب می‌کند تا به باور به‌روزشده یا <strong>پسین (Posterior)</strong> برسیم:
        </p>
        <MathBlock math="p(\theta \mid \mathcal{D}) = \frac{p(\mathcal{D} \mid \theta) \, p(\theta)}{p(\mathcal{D})}" />
        <p>
          <strong>چرا علامت تناسب <InlineMath math="\propto" /> جایگزین مخرج می‌شود؟</strong> مخرج کسر یعنی <InlineMath math="p(\mathcal{D}) = \int p(\mathcal{D} \mid \theta)p(\theta)\,d\theta" /> فقط به داده‌های ثابت <InlineMath math="\mathcal{D}" /> وابسته است و هیچ متغیر <InlineMath math="\theta" /> در آن وجود ندارد! به بیان ساده، <InlineMath math="p(\mathcal{D})" /> یک عدد ثابت است که فقط باعث می‌شود مساحت زیر نمودار <InlineMath math="p(\theta \mid \mathcal{D})" /> برابر ۱ شود. بنابراین:
        </p>
        <ul className="list-disc pr-6 space-y-2">
          <li>
            برای پیدا کردن محل قله (در <strong>MAP</strong>)، ضرب یا تقسیم یک تابع مثبت بر عدد ثابت، محل بیشینه (<InlineMath math="\arg\max_\theta" />) را تغییر نمی‌دهد؛ پس می‌نویسیم: <InlineMath math="p(\theta \mid \mathcal{D}) \propto p(\mathcal{D} \mid \theta)p(\theta)" />.
          </li>
          <li>
            با گرفتن لگاریتم طبیعی، ضرب به جمع تبدیل می‌شود و عدد ثابت <InlineMath math="-\ln p(\mathcal{D})" /> هنگام مشتق‌گیری نسبت به <InlineMath math="\theta" /> کاملاً صفر و حذف می‌شود: <InlineMath math="\ln p(\theta \mid \mathcal{D}) = \ln p(\mathcal{D} \mid \theta) + \ln p(\theta) + \text{const}" />.
          </li>
        </ul>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۲. بهینه‌سازی مقید با ضرایب لاگرانژ و سیمپلکس احتمالی
        </h2>
        <p>
          در مشتق‌گیری معمولی، پارامترها آزادند هر عددی بگیرند؛ اما وقتی یک بردار احتمال مثل <InlineMath math="\theta = [\theta_1, \dots, \theta_K]^T" /> برای یک تاس <InlineMath math="K" />وجهی داریم، پارامترها روی یک <strong>سیمپلکس احتمالی (Probability Simplex)</strong> قرار دارند؛ یعنی همگی نامنفی‌اند (<InlineMath math="\theta_k \ge 0" />) و مجموع آن‌ها دقیقاً باید برابر ۱ باشد:
        </p>
        <MathBlock math="\sum_{k=1}^{K} \theta_k = 1 \quad \Longleftrightarrow \quad 1 - \sum_{k=1}^{K} \theta_k = 0" />
        <p>
          برای پیدا کردن بیشینه تابع هدف <InlineMath math="f(\theta)" /> در حالی که قید تساوی <InlineMath math="g(\theta) = 0" /> رعایت شود، از <strong>روش ضرایب لاگرانژ (Lagrange Multipliers)</strong> استفاده می‌کنیم. کافی است یک متغیر کمکی به نام ضریب لاگرانژ (<InlineMath math="\lambda" />) بسازیم و قید را به تابع هدف اضافه کنیم:
        </p>
        <MathBlock math="\mathcal{L}(\theta, \lambda) = f(\theta) + \lambda \, g(\theta) = \sum_{k=1}^{K} N_k \ln \theta_k + \lambda \left(1 - \sum_{k=1}^{K} \theta_k\right)" />
        <p>
          حالا بدون نگرانی از قید، مشتق جزئی تابع <InlineMath math="\mathcal{L}" /> را نسبت به هر <InlineMath math="\theta_k" /> برابر صفر می‌گذاریم (<InlineMath math="\frac{\partial \mathcal{L}}{\partial \theta_k} = 0" />) و در پایان از خود قید <InlineMath math="\sum \theta_k = 1" /> برای پیدا کردن مقدار عددی <InlineMath math="\lambda" /> استفاده می‌کنیم.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۳. انتگرال پیوسته، حاشیه‌سازی و تفاوت امید ریاضی با مد
        </h2>
        <p>
          در فضای گسسته، برای محاسبه میانگین وزن‌دار یا حذف یک متغیر مزاحم از علامت جمع (<InlineMath math="\sum" />) استفاده می‌کردیم؛ اما وقتی پارامتر <InlineMath math="\theta" /> پیوسته باشد (مثلاً در بازه <InlineMath math="[0, 1]" />)، همان جمع به <strong>انتگرال (Integral)</strong> تبدیل می‌شود. به فرایند جمع بستن (یا انتگرال گرفتن) روی تمام مقادیر ممکن یک متغیر نامعلوم برای به دست آوردن احتمال کلی روی متغیر دیگر، <strong>حاشیه‌سازی (Marginalization)</strong> می‌گویند:
        </p>
        <MathBlock math="P(x \mid \mathcal{D}) = \int P(x \mid \theta) \, P(\theta \mid \mathcal{D}) \, d\theta" />
        <p>
          همچنین برای یک تابع چگالی <InlineMath math="p(\theta)" />، بین دو شاخص مرکزی تفاوت مهمی وجود دارد:
        </p>
        <ul className="list-disc pr-6 space-y-2">
          <li>
            <strong>مد (Mode):</strong> نقطه‌ای که نمودار چگالی <InlineMath math="p(\theta)" /> در آن به بیشترین ارتفاع (قله) می‌رسد. تخمین <strong>MAP</strong> همیشه دنبال <em>مد</em> توزیع پسین است.
          </li>
          <li>
            <strong>امید ریاضی (Expectation):</strong> مرکز جرم یا میانگین وزن‌دار تمام مقادیر ممکن <InlineMath math="\theta" /> با وزن چگالی آن‌ها، که برابر انتگرال زیر است:
            <MathBlock math="\mathbb{E}[\theta] = \int_{0}^{1} \theta \cdot p(\theta) \, d\theta" />
            اگر توزیع نامتقارن باشد، مد و امید ریاضی با هم فرق دارند! پیش‌بینی بیزی سکه دقیقاً برابر همین <em>امید ریاضی</em> است، به همین دلیل در نمونه‌های کم از قله تند و افراطی مد (مثل عدد ۱) دوری می‌کند.
          </li>
        </ul>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۴. تابع گاما و تابع دلتای دیراک
        </h2>
        <ul className="list-disc pr-6 space-y-2">
          <li>
            <strong>تابع گاما (<InlineMath math="\Gamma" />):</strong> تعمیم مفهوم فاکتوریل (<InlineMath math="n!" />) به اعداد حقیقی است؛ برای هر عدد صحیح مثبت <InlineMath math="n" /> داریم <InlineMath math="\Gamma(n) = (n-1)!" />. در فرمول توزیع بتا <InlineMath math="\text{Beta}(\theta \mid \alpha_1, \alpha_0)" />، کسر <InlineMath math="\frac{\Gamma(\alpha_1+\alpha_0)}{\Gamma(\alpha_1)\Gamma(\alpha_0)}" /> نقش ثابت نرمال‌ساز را دارد (که عکس آن با <InlineMath math="B(\alpha_1, \alpha_0)" /> نشان داده می‌شود) تا مساحت کل زیر نمودار بتا روی بازه <InlineMath math="[0,1]" /> دقیقاً برابر ۱ شود.
          </li>
          <li>
            <strong>تابع دلتای دیراک (<InlineMath math="\delta" />):</strong> یک پالس بسیار تیز و سوزنی در نقطه <InlineMath math="\theta = \hat{\theta}" /> با عرض صفر و مساحت کل ۱ است. هرگاه در استنتاج بیزی تعداد داده‌ها بی‌نهایت شود (<InlineMath math="N \to \infty" />)، توزیع پسین <InlineMath math="p(\theta \mid \mathcal{D})" /> آن‌قدر باریک و تیز می‌شود که شبیه <InlineMath math="\delta(\theta - \hat{\theta})" /> می‌گردد و انتگرال بیزی دقیقاً برابر مقدار قله یعنی <InlineMath math="\hat{\theta}" /> می‌شود.
          </li>
        </ul>

        <BayesLagrangeIntegralSim />
      </div>
    ),
  },

  {
    id: 'math-convexity-hessian-combinatorics',
    title: 'تحدب، ماتریس هسیان، ترکیبیات چندجمله‌ای و امید ریاضی خطا',
    subtitle: 'پایه ریاضی رفتار کاسه‌ای تابع هزینه، شمارش پارامترهای درجه ۲، معیار L1/L2 و تجزیه خطا',
    usedIn: 'بخش هفتم · تحدب هزینه، مقیاس‌پذیری ابعاد، داده پرت و تجزیه خطای رگرسیون',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <p>
          برای تحلیل دقیق‌تر مدل‌های رگرسیون خطی (از اثبات یکتا بودن جواب کمینه تا محاسبه تعداد پارامترهای چندجمله‌ای و تجزیه خطای تعمیم)، به چهار مفهوم ریاضی مکمل نیاز داریم: <strong>تحدب و ماتریس هسیان</strong>، <strong>شمارش ترکیبیاتی با تکرار</strong>، <strong>مقایسه معیارهای <InlineMath math="L_1" /> و <InlineMath math="L_2" /></strong>، و <strong>عملگر امید ریاضی (<InlineMath math="E_{x,y}" />)</strong>.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۱. تحدب، مشتق دوم و ماتریس هسیان
        </h2>
        <p>
          از حساب دیفرانسیل می‌دانیم که صفر شدن مشتق اول (<InlineMath math="f'(w)=0" />) نشان می‌دهد به یک نقطه بحرانی (کمینه، بیشینه یا نقطه زینی) رسیده‌ایم. اما چه چیزی تضمین می‌کند آن نقطه حتماً <strong>کمینه مطلق و سراسری</strong> است؟ پاسخ در <strong>مشتق دوم</strong> و تعمیم چندمتغیره آن یعنی <strong>ماتریس هسیان (Hessian Matrix)</strong> است:
        </p>
        <ul className="list-disc pr-6 space-y-2">
          <li>
            <strong>در حالت تک‌متغیره:</strong> اگر مشتق دوم همواره مثبت باشد (<InlineMath math="\frac{d^2 J}{dw^2} > 0" />)، نمودار مثل یک کاسه رو به بالا خم شده (<strong>محدب / Convex</strong>) و تنها یک کمینه سراسری دارد.
          </li>
          <li>
            <strong>در حالت چندمتغیره:</strong> ماتریس تمام مشتق‌های جزئی مرتبه دوم را <strong>ماتریس هسیان (<InlineMath math="H" />)</strong> می‌نامند که درایه <InlineMath math="(j,k)" /> آن برابر <InlineMath math="\frac{\partial^2 J}{\partial w_j \partial w_k}" /> است. برای مجموع مربعات خطا <InlineMath math="J(w) = (Xw - y)^T(Xw - y)" /> داریم:
            <MathBlock math="H = 2 X^T X" />
            وقتی ستون‌های ماتریس داده <InlineMath math="X" /> مستقل خطی باشند، ماتریس <InlineMath math="X^T X" /> <strong>مثبت معین (Positive Definite)</strong> است؛ یعنی برای هر بردار غیرصفر <InlineMath math="v" /> داریم <InlineMath math="v^T (X^T X) v = \|Xv\|^2 > 0" />. در نتیجه سطح هزینه یک <strong>سهمی‌گون بیضوی محدب (Convex Paraboloid)</strong> بدون هیچ کمینه محلی کاذب است!
          </li>
        </ul>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۲. شمارش ترکیبیاتی جملات چندجمله‌ای درجه ۲
        </h2>
        <p>
          فرض کنید <InlineMath math="d" /> متغیر اولیه <InlineMath math="x_1, \dots, x_d" /> داریم و می‌خواهیم یک چندجمله‌ای درجه ۲ کامل (شامل بایاس، جملات خطی، مربع‌ها و جملات تعاملی دوتایی <InlineMath math="x_j x_k" />) بسازیم. چند پارامتر خواهیم داشت؟
        </p>
        <ul className="list-disc pr-6 space-y-1.5">
          <li><strong>جمله ثابت (بایاس <InlineMath math="w_0" />):</strong> <InlineMath math="1" /> پارامتر</li>
          <li><strong>جملات خطی (<InlineMath math="x_1, \dots, x_d" />):</strong> <InlineMath math="d" /> پارامتر</li>
          <li><strong>جملات توان دوم خالص (<InlineMath math="x_1^2, \dots, x_d^2" />):</strong> <InlineMath math="d" /> پارامتر</li>
          <li>
            <strong>جملات تعاملی دوتایی (<InlineMath math="x_j x_k" /> برای <InlineMath math="1 \le j < k \le d" />):</strong> تعداد راه‌های انتخاب ۲ متغیر متمایز از <InlineMath math="d" /> متغیر بدون اهمیت ترتیب (چون <InlineMath math="x_1 x_2 = x_2 x_1" />) برابر است با <InlineMath math="\binom{d}{2} = \frac{d(d-1)}{2}" />.
          </li>
        </ul>
        <MathBlock math="\text{Total} = 1 + d + d + \frac{d(d-1)}{2} = \frac{2 + 4d + d^2 - d}{2} = \frac{(d+1)(d+2)}{2} = \binom{d+2}{2}" />

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۳. تفاوت معیار L1 (قدرمطلق) و L2 (مربعات) و عملگر امید ریاضی
        </h2>
        <p>
          در ارزیابی خطا، تفاوت توان دو (<InlineMath math="L_2: e^2" />) با قدر مطلق (<InlineMath math="L_1: |e|" />) در واکنش به اعداد بزرگ بسیار شدید است: یک خطای ۱۰ واحدی در <InlineMath math="L_2" /> سهم <InlineMath math="100" /> دارد، اما در <InlineMath math="L_1" /> فقط <InlineMath math="10" />. همچنین در تحلیل نظری تعمیم، به جای میانگین روی داده‌های محدود از <strong>امید ریاضی (<InlineMath math="E_{x,y}[\cdot]" />)</strong> روی توزیع واقعی داده‌ها استفاده می‌کنیم که اجازه می‌دهد خطای کل را به دو بخش مستقل «خطای ساختاری» و «خطای تقریب» تجزیه کنیم.
        </p>

        <ConvexityHessianCombinatoricsSim />
      </div>
    ),
  },

  {
    id: 'math-norms-eigen-cond-expectation',
    title: 'نُرم برداری، مقادیر ویژه مثبت معین، توابع سیگموید و امید ریاضی شرطی',
    subtitle: 'پایه ریاضی توابع پایه غیرخطی، وارون‌پذیری منظم‌سازی ریج و اثبات بایاس-واریانس',
    usedIn: 'بخش هشتم · توابع پایه، منظم‌سازی Ridge، معادله نرمال و تفکیک بایاس-واریانس',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <p>
          برای تسلط کامل بر توابع پایه غیرخطی، منظم‌سازی ریج و اثبات ریاضی تفکیک بایاس-واریانس، چهار مفهوم ریاضی پایه را اینجا یک‌جا و به زبان ساده مرور می‌کنیم: <strong>نُرم اقلیدسی (<InlineMath math="L_2" />)</strong>، <strong>مقادیر ویژه و مثبت معین شدن با افزودن <InlineMath math="\lambda I" /></strong>، <strong>ساختار تابع سیگموید و گاوسی</strong>، و <strong>قوانین امید ریاضی شرطی و تجزیه مربع</strong>.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۱. نُرم برداری و ریشه میانگین مربعات
        </h2>
        <p>
          <strong>نُرم دوم (Euclidean / <InlineMath math="L_2" /> Norm)</strong> طول یک بردار <InlineMath math="\mathbf{v} = [v_1, \dots, v_m]^T" /> را اندازه می‌گیرد و مجذور آن برابر با ضرب داخلی بردار در خودش است:
        </p>
        <MathBlock math="\|\mathbf{v}\|_2 = \sqrt{\sum_{j=1}^{m} v_j^2}, \qquad \|\mathbf{v}\|_2^2 = \mathbf{v}^T \mathbf{v} = \sum_{j=1}^{m} v_j^2" />
        <p>
          به همین دلیل تابع هزینه <InlineMath math="\sum_{i=1}^n (y^{(i)} - f(\mathbf{x}^{(i)};\mathbf{w}))^2" /> را به صورت فشرده و ماتریسی به شکل <InlineMath math="\|\mathbf{y} - \Phi\mathbf{w}\|_2^2" /> و جریمه ریج <InlineMath math="\lambda \sum_{j=1}^m w_j^2" /> را به صورت <InlineMath math="\lambda \|\mathbf{w}\|_2^2 = \lambda \mathbf{w}^T\mathbf{w}" /> می‌نویسیم. ریشه دوم میانگین مربعات (<InlineMath math="\text{RMSE} = \frac{1}{\sqrt{n}}\|\mathbf{y}-\hat{\mathbf{y}}\|_2" />) مزیت هم‌واحد بودن با خود <InlineMath math="y" /> را دارد.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۲. مقادیر ویژه و دلیل وارون‌پذیری ماتریس در منظم‌سازی ریج
        </h2>
        <p>
          هر ماتریس مربعی متقارن مثل <InlineMath math="\Phi^T\Phi" /> همواره <strong>مثبت شبه‌معین (Positive Semi-Definite)</strong> است؛ یعنی برای هر بردار <InlineMath math="\mathbf{v}" /> داریم <InlineMath math="\mathbf{v}^T(\Phi^T\Phi)\mathbf{v} = \|\Phi\mathbf{v}\|_2^2 \ge 0" /> و تمام مقادیر ویژه آن نامنفی هستند (<InlineMath math="\mu_k \ge 0" />).
        </p>
        <p>
          اما اگر ستون‌های <InlineMath math="\Phi" /> هم‌خطی داشته باشند یا تعداد ویژگی‌ها بیشتر از نمونه‌ها باشد (<InlineMath math="m > n" />)، حداقل یکی از مقادیر ویژه صفر است (<InlineMath math="\mu_k = 0" />) و دترمینان صفر شده و ماتریس <strong>تکین یا منفرد (Singular)</strong> و غیرقابل معکوس می‌شود! با افزودن <InlineMath math="\lambda I" /> (برای <InlineMath math="\lambda > 0" />):
        </p>
        <MathBlock math="\text{Eigenvalues}(\Phi^T\Phi + \lambda I) = \mu_k + \lambda \;\ge\; \lambda \;>\; 0" />
        <p>
          یعنی <strong>تمام مقادیر ویژه حداقل به اندازه <InlineMath math="\lambda" /> به سمت مثبت جابجا می‌شوند</strong>؛ بنابراین ماتریس <InlineMath math="(\Phi^T\Phi + \lambda I)" /> همیشه <strong>مثبت معین (Positive Definite)</strong> و <strong>قطعی‌الوارون (Invertible)</strong> خواهد بود!
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۳. تابع سیگموید و تابع نمایی گاوسی به عنوان سازنده‌های غیرخطی
        </h2>
        <ul className="list-disc pr-6 space-y-2">
          <li>
            <strong>تابع پایه گاوسی:</strong> <InlineMath math="\phi_j(\mathbf{x}) = \exp\left(-\frac{\|\mathbf{x}-\mathbf{c}_j\|^2}{2\sigma_j^2}\right)" /> بر اساس فاصله اقلیدسی از مرکز <InlineMath math="\mathbf{c}_j" /> عمل می‌کند؛ مقدار آن در مرکز برابر <InlineMath math="1" /> است و هرچه از مرکز دور شویم به‌سرعت به سمت <InlineMath math="0" /> افت می‌کند (واکنش محلی).
          </li>
          <li>
            <strong>تابع سیگموید (لجستیک):</strong> <InlineMath math="\sigma(a) = \frac{1}{1 + e^{-a}}" /> خروجی را نرم و پیوسته بین <InlineMath math="0" /> و <InlineMath math="1" /> می‌فشارد؛ با تبدیل <InlineMath math="\phi_j(x) = \sigma\left(\frac{x - c_j}{s_j}\right)" /> یک پله نرم از <InlineMath math="0" /> به <InlineMath math="1" /> در موقعیت <InlineMath math="c_j" /> و با عرض <InlineMath math="s_j" /> می‌سازیم.
          </li>
        </ul>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۴. قوانین امید ریاضی شرطی، واریانس و صفر شدن جملات متقاطع
        </h2>
        <p>در اثبات تفکیک بایاس-واریانس و نویز، از سه قانون بسیار ساده اما قدرتمند احتمال استفاده می‌کنیم:</p>
        <ul className="list-disc pr-6 space-y-1.5">
          <li>
            <strong>خطی بودن امید ریاضی و جمع‌بندی ثابت:</strong> برای هر مقدار ثابت یا مستقل از متغیرِ تصادفیِ زیرِ امید ریاضی داریم <InlineMath math="\mathbb{E}[A \cdot B] = A \cdot \mathbb{E}[B]" /> و <InlineMath math="\mathbb{E}[X - \mathbb{E}[X]] = 0" />.
          </li>
          <li>
            <strong>تعریف واریانس:</strong> میزان پراکندگی یک متغیر تصادفی از میانگین خودش برابر <InlineMath math="\text{Var}(Z) = \mathbb{E}\left[(Z - \mathbb{E}[Z])^2\right]" /> است.
          </li>
          <li>
            <strong>امید ریاضی شرطی (<InlineMath math="\mathbb{E}_{y|\mathbf{x}}[y]" />):</strong> به معنای «میانگین مقدار واقعی <InlineMath math="y" /> در یک نقطه ورودی ثابت <InlineMath math="\mathbf{x}" />» است. اگر <InlineMath math="y = h(\mathbf{x}) + \epsilon" /> و میانگین نویز صفر باشد (<InlineMath math="\mathbb{E}[\epsilon\mid\mathbf{x}]=0" />)، آنگاه <InlineMath math="\mathbb{E}_{y|\mathbf{x}}[y] = h(\mathbf{x})" /> که دقیقاً بهترین پیش‌بینی‌کننده نامقید است!
          </li>
        </ul>

        <NormEigenCondExpSim />
      </div>
    ),
  },

  {
    id: 'math-completing-square-gaussian-sum',
    title: 'تکمیل مربع، جمع متغیرهای گاوسی مستقل و چگالی در برابر احتمال',
    subtitle: 'پایه ریاضی استخراج توزیع پسین گاوسی، واریانس پیش‌بین و تفسیر بازه‌های ۱σ و ۱.۹۶σ',
    usedIn: 'بخش نهم · رگرسیون احتمالاتی، MAP، توزیع پسین و عدم قطعیت پیش‌بین بیزی',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <p>
          در استخراج توزیع پسین و توزیع پیش‌بین در رگرسیون بیزی، سه ابزار ریاضی بسیار کاربردی به طور مداوم ظاهر می‌شوند: <strong>روش تکمیل مربع (Completing the Square)</strong> برای تبدیل توان یک چندجمله‌ای درجه‌دوم به شکل استاندارد نرمال، <strong>قانون جمع متغیرهای گاوسی مستقل</strong>، و <strong>تفاوت چگالی احتمال (PDF) با احتمال بازه</strong>.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۱. تکمیل مربع برای استخراج میانگین و واریانس گاوسی
        </h2>
        <p>
          در توزیع نرمال <InlineMath math="\mathcal{N}(w \mid \mu, v)" /> عبارت درون تابع نمایی به شکل <InlineMath math="-\frac{1}{2v}(w - \mu)^2" /> است. بنابراین هرگاه حاصل‌ضرب درستنمایی و پیشین گاوسی به یک عبارت درجه‌دوم مثل <InlineMath math="aw^2 + bw + c" /> درون <InlineMath math="\exp(-\frac{1}{2}[\dots])" /> رسید، با <strong>تکمیل مربع</strong> بلافاصله <InlineMath math="\mu" /> و <InlineMath math="v" /> را می‌خوانیم:
        </p>
        <MathBlock math="a w^2 + b w + c = a\left(w + \frac{b}{2a}\right)^2 + \text{const} \implies \mu = -\frac{b}{2a}, \quad v = \frac{1}{a}" />
        <p>
          برای مثال، <InlineMath math="3w^2 - 20w + 52 = 3\left(w - \frac{10}{3}\right)^2 + \frac{56}{3}" /> بلافاصله نشان می‌دهد توزیع پسین برابر <InlineMath math="\mathcal{N}\!\left(\frac{10}{3}, \frac{1}{3}\right)" /> است (عبارت ثابت <InlineMath math="\frac{56}{3}" /> به <InlineMath math="w" /> وابسته نیست و جذب ثابت نرمال‌سازی می‌شود).
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۲. جابجایی ثابت و جمع دو متغیر تصادفی گاوسی مستقل
        </h2>
        <ul className="list-disc pr-6 space-y-2">
          <li>
            <strong>اضافه کردن یک عدد ثابت به متغیر نرمال:</strong> اگر <InlineMath math="\epsilon \sim \mathcal{N}(0, \sigma^2)" /> و <InlineMath math="f(x;w)" /> یک عدد ثابت (برای یک <InlineMath math="x" /> مشخص) باشد، جمع آن‌ها یعنی <InlineMath math="y = f(x;w) + \epsilon" /> فقط میانگین را جابجا می‌کند و واریانس تغییر نمی‌کند: <InlineMath math="y \sim \mathcal{N}(f(x;w), \sigma^2)" />.
          </li>
          <li>
            <strong>جمع دو متغیر گاوسی مستقل:</strong> اگر عدم قطعیت پارامتر <InlineMath math="w \sim \mathcal{N}(m, v_w)" /> و نویز مشاهده جدید <InlineMath math="\epsilon_{\text{new}} \sim \mathcal{N}(0, \sigma^2)" /> مستقل از هم باشند، مجموع آن‌ها نیز گاوسی است و <strong>واریانس‌ها با هم جمع می‌شوند</strong>:
            <MathBlock math="y_{\text{new}} = w + \epsilon_{\text{new}} \sim \mathcal{N}\left(m,\; v_w + \sigma^2\right)" />
          </li>
        </ul>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۳. تفاوت چگالی احتمال (PDF) با احتمال بازه و قانون ۶۸٪ / ۹۵٪
        </h2>
        <p>
          برای متغیرهای پیوسته، مقدار <InlineMath math="p(y)" /> در یک نقطه <strong>چگالی احتمال</strong> است (نه احتمال رخداد دقیق آن عدد، که برای یک نقطه منفرد صفر است). احتمال واقعی از مساحت (انتگرال) زیر منحنی به دست می‌آید: در هر توزیع نرمال <InlineMath math="\mathcal{N}(\mu, \sigma^2)" /> حدود <strong>۶۸٪</strong> از مشاهدات در بازه <InlineMath math="[\mu - \sigma, \mu + \sigma]" /> و حدود <strong>۹۵٪</strong> در بازه <InlineMath math="[\mu - 1.96\sigma, \mu + 1.96\sigma]" /> قرار می‌گیرند.
        </p>

        <CompletingSquareGaussianSim />
      </div>
    ),
  },

  {
    id: 'math-projection-outer-rayleigh',
    title: 'فاصله از ابرصفحه، ضرب بیرونی، نسبت ریلی و ساب‌گرادیان',
    subtitle: 'پایه ریاضی هندسه خط تصمیم، ماتریس‌های پراکندگی Fisher LDA و مشتق‌گیری از تابع هزینه پرسپترون',
    usedIn: 'بخش دهم · طبقه‌بندهای خطی، پرسپترون و تحلیل تمایز خطی فیشر (LDA)',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <p>
          در بخش طبقه‌بندهای خطی و LDA فیشر با چهار مفهوم هندسی و جبری مهم روبه‌رو می‌شویم: <strong>فاصله علامت‌دار یک نقطه تا ابرصفحه</strong>، <strong>ضرب بیرونی دو بردار (<InlineMath math="vv^T" />)</strong> برای ساخت ماتریس پراکندگی، <strong>نسبت ریلی و مشتق کسر برداری</strong> که معادله مقدار ویژه تعمیم‌یافته <InlineMath math="S_W^{-1}S_B w = \lambda w" /> را می‌سازد، و <strong>ساب‌گرادیان در نقاط شکست</strong> مثل تابع هزینه پرسپترون.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۱. فاصله علامت‌دار تا ابرصفحه و چرایی تقسیم بر طول وزن
        </h2>
        <p>
          برای یک خط یا ابرصفحه به معادله <InlineMath math="w^T x + w_0 = 0" /> (با بردار وزن <InlineMath math="w" /> شامل وزن ویژگی‌های اصلی، نه بایاس)، بردار <InlineMath math="w" /> همیشه بر مرز تصمیم <strong>عمود</strong> است (زیرا برای دو نقطه <InlineMath math="a,b" /> روی مرز داریم <InlineMath math="w^T(a-b)=0" />). اگر نزدیک‌ترین نقطه روی مرز به نقطه <InlineMath math="x" /> را <InlineMath math="x_\perp" /> بنامیم، با حرکت به اندازه <InlineMath math="r" /> در راستای بردار یکه <InlineMath math="\frac{w}{\|w\|}" /> داریم:
        </p>
        <MathBlock math="x = x_\perp + r\frac{w}{\|w\|} \implies w^T x + w_0 = \underbrace{w^T x_\perp + w_0}_{0} + r\frac{w^T w}{\|w\|} = r\|w\| \implies r = \frac{w^T x + w_0}{\|w\|}" />
        <p>
          تقسیم بر <InlineMath math="\|w\|" /> حیاتی است؛ زیرا اگر همه ضرایب را در یک عدد مثبت <InlineMath math="c" /> ضرب کنیم، خط تصمیم عوض نمی‌شود اما امتیاز خام <InlineMath math="w^Tx+w_0" /> به اندازه <InlineMath math="c" /> برابر بزرگ می‌شود و تقسیم بر <InlineMath math="\|w\|" /> این تغییر مقیاس مصنوعی را خنثی می‌کند. فاصله بدون علامت مبدأ تا مرز نیز برابر <InlineMath math="\frac{|w_0|}{\|w\|}" /> است.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۲. ضرب بیرونی دو بردار و تبدیل جمع مربعات به فرم ماتریسی
        </h2>
        <p>
          برخلاف ضرب داخلی (<InlineMath math="v^T v" />) که یک عدد می‌سازد، <strong>ضرب بیرونی (Outer Product)</strong> یعنی <InlineMath math="v v^T" /> یک بردار ستونی <InlineMath math="d \times 1" /> را در ترانهاده <InlineMath math="1 \times d" /> آن ضرب می‌کند و یک <strong>ماتریس متقارن <InlineMath math="d \times d" /></strong> می‌سازد که تمام تغییرات هر ویژگی (روی قطر اصلی) و هم‌تغییری جفت ویژگی‌ها (خارج قطر) را نگه می‌دارد:
        </p>
        <MathBlock math="v = \begin{bmatrix} 2 \\ 1 \end{bmatrix} \implies v v^T = \begin{bmatrix} 2 \\ 1 \end{bmatrix}\begin{bmatrix} 2 & 1 \end{bmatrix} = \begin{bmatrix} 4 & 2 \\ 2 & 1 \end{bmatrix}" />
        <p>
          خاصیت طلایی این ساختار در LDA فیشر این است که برای هر بردار دلخواه <InlineMath math="w" /> داریم <InlineMath math="|w^T v|^2 = (w^T v)(v^T w) = w^T(v v^T)w" />. به همین دلیل مجموع مربعات پراکندگی یک‌بعدی تصویرشده (<InlineMath math="s_1'^2 + s_2'^2" />) به شکل فشرده <InlineMath math="w^T S_W w" /> درمی‌آید!
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۳. نسبت ریلی، معادله مقدار ویژه تعمیم‌یافته و ساب‌گرادیان
        </h2>
        <ul className="list-disc pr-6 space-y-2">
          <li>
            <strong>مشتق کسر برداری و نسبت ریلی:</strong> در معیار فیشر <InlineMath math="J(w) = \frac{A}{B} = \frac{w^T S_B w}{w^T S_W w}" />، از قاعده مشتق کسر (<InlineMath math="\frac{A'B - B'A}{B^2}=0" />) و تقارن ماتریس‌های پراکندگی (<InlineMath math="\nabla A = 2S_B w" /> و <InlineMath math="\nabla B = 2S_W w" />) نتیجه می‌گیریم <InlineMath math="S_B w = \lambda S_W w" /> (با <InlineMath math="\lambda = \frac{A}{B}" />). ضرب از چپ در <InlineMath math="S_W^{-1}" /> مسئله مقدار ویژه تعمیم‌یافته <InlineMath math="S_W^{-1}S_B w = \lambda w" /> را می‌سازد.
          </li>
          <li>
            <strong>ساب‌گرادیان در نقطه شکست <InlineMath math="\max(0, -yz)" />:</strong> تابع هزینه پرسپترون <InlineMath math="L_P(y,z)=\max(0,-yz)" /> برای <InlineMath math="yz < 0" /> خطی با شیب <InlineMath math="-yx" /> و برای <InlineMath math="yz > 0" /> ثابت صفر است؛ در نقطه مرز <InlineMath math="yz = 0" /> گوشه تیز دارد و مشتق کلاسیک یکتا ندارد، اما هر شیب مجاز بین دو طرف (<strong>Subgradient</strong>) — و در پرسپترون دقیقاً همان گام اصلاح <InlineMath math="w \leftarrow w + \eta y x" /> — به‌طور قانونی عمل بهینه‌سازی را پیش می‌برد.
          </li>
        </ul>

        <ProjectionOuterRayleighSim />
      </div>
    ),
  },

  {
    id: 'math-kkt-duality-gram-taylor',
    title: 'دوگانگی لاگرانژ، شرایط KKT، ماتریس گرام PSD و بسط تیلور',
    subtitle: 'پایه ریاضی مسئله Dual در SVM، شرط Complementary Slackness، آزمون اعتبار کرنل و بسط بی‌نهایت‌بعدی RBF',
    usedIn: 'بخش یازدهم · ماشین بردار پشتیبان (SVM)، Soft-Margin و روش‌های کرنل',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <p>
          در بخش SVM و روش‌های کرنل، از چند ابزار ریاضی بسیار مهم استفاده می‌کنیم که در ظاهر پیچیده‌اند ولی ایده اصلی آن‌ها کاملاً شفاف است: <strong>دوگانگی لاگرانژ برای قیود نامساوی و شرایط KKT</strong>، <strong>تعریف ماتریس متقارن مثبت نیمه‌معین (PSD)</strong> برای اعتبار کرنل‌ها، و <strong>سری تیلور تابع نمایی و بسط دوجمله‌ای</strong> برای تولید ضرایب <InlineMath math="\sqrt{2}" /> و بی‌نهایت ویژگی RBF.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۱. لاگرانژی با قیدهای نامساوی، دوگانگی و شرایط KKT
        </h2>
        <p>
          در بخش قبل ضریب لاگرانژ را برای قید <em>مساوی</em> دیدیم؛ اما در SVM قیود ما <strong>نامساوی</strong> هستند. کافی است هر قید را به فرم استاندارد <InlineMath math="g_i(z) \le 0" /> بنویسیم و یک ضریب <strong>نامنفی</strong> <InlineMath math="\alpha_i \ge 0" /> در آن ضرب کنیم:
        </p>
        <MathBlock math="\mathcal{L}(z, \alpha, \lambda) = F(z) + \sum_i \alpha_i g_i(z) + \sum_j \lambda_j h_j(z), \qquad \alpha_i \ge 0" />
        <p>
          چرا <InlineMath math="\alpha_i \ge 0" /> لازم است؟ مثال ساده اسلاید ۱۴–۱۵ را ببینید: می‌خواهیم <InlineMath math="u^2" /> را به شرط <InlineMath math="u \ge 2" /> (یعنی <InlineMath math="g(u)=2-u \le 0" />) کمینه کنیم. می‌سازیم <InlineMath math="\mathcal{L}(u,\alpha)=u^2+\alpha(2-u)" />. اگر قید نقض شود (<InlineMath math="u&lt;2" />)، عبارت <InlineMath math="2-u" /> مثبت است و بازیکن بیشینه‌ساز <InlineMath math="\alpha" /> می‌تواند آن را تا <InlineMath math="+\infty" /> بالا ببرد؛ اما اگر قید برقرار باشد، بیشینه نسبت به <InlineMath math="\alpha \ge 0" /> همان <InlineMath math="u^2" /> است!
        </p>
        <MathBlock math="p^* = \min_u \max_{\alpha \ge 0} \mathcal{L}(u,\alpha) \;\ge\; d^* = \max_{\alpha \ge 0} \min_u \mathcal{L}(u,\alpha)" />
        <p>
          همواره <InlineMath math="d^* \le p^*" /> (<strong>Weak Duality</strong>) برقرار است و تحت تحدب مسئله و شرایط مناسب مانند <strong>شرط اسلیتر (Slater's Condition)</strong> (وجود حداقل یک نقطه که قیود نامساوی را اکیداً ارضا کند)، داریم <InlineMath math="d^* = p^*" /> (<strong>Strong Duality</strong>). در این حالت چهار شرط <strong>KKT</strong> لازم و کافی‌اند:
        </p>
        <ul className="list-disc pr-6 space-y-2">
          <li>
            <strong>Stationarity:</strong> مشتق لاگرانژی نسبت به متغیرهای اصلی صفر شود (مثلاً <InlineMath math="2u-\alpha=0 \implies u=\alpha/2" />).
          </li>
          <li>
            <strong>Primal & Dual Feasibility:</strong> قیود اصلی (<InlineMath math="g_i(z)\le 0" />) و نامنفی بودن ضرایب (<InlineMath math="\alpha_i \ge 0" />) برقرار باشند.
          </li>
          <li>
            <strong>Complementary Slackness:</strong> حاصل‌ضرب ضریب قید و مقدار فاصله از قید حتماً صفر است: <InlineMath math="\alpha_i g_i(z) = 0" />. اگر قید غیرفعال باشد (<InlineMath math="g_i(z)&lt;0" />)، حتماً <InlineMath math="\alpha_i = 0" /> است؛ و فقط در قید فعال (<InlineMath math="g_i(z)=0" />) ضریب می‌تواند مثبت باشد.
          </li>
        </ul>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۲. ماتریس متقارن و مثبت نیمه‌معین (PSD) برای Gram Matrix
        </h2>
        <p>
          یک ماتریس مربعی <InlineMath math="K \in \mathbb{R}^{N \times N}" /> را <strong>Positive Semi-Definite (PSD)</strong> می‌نامیم اگر متقارن باشد (<InlineMath math="K^T = K" />) و برای هر بردار حقیقی <InlineMath math="a \in \mathbb{R}^N" /> عبارت مربعی زیر نامنفی باشد (معادل با آنکه تمام مقادیر ویژه <InlineMath math="\lambda_i \ge 0" /> باشند؛ صفر بودن مقدار ویژه مجاز است!):
        </p>
        <MathBlock math="a^T K a = \sum_{i=1}^N \sum_{j=1}^N a_i a_j K_{ij} \ge 0" />
        <p>
          چرا ضرب داخلی بردارهای ویژگی <InlineMath math="K_{ij} = \phi(x_i)^T \phi(x_j)" /> همیشه چنین خاصیتی دارد؟ چون با فاکتورگیری، به مربع طول یک بردار می‌رسیم که هرگز نمی‌تواند منفی شود:
        </p>
        <MathBlock math="a^T K a = \sum_i \sum_j a_i a_j \phi(x_i)^T \phi(x_j) = \left\|\sum_{i=1}^N a_i \phi(x_i)\right\|^2 \ge 0" />
        <p>
          به همین دلیل <InlineMath math="K = \begin{bmatrix} 1 &amp; 1 \\ 1 &amp; 1 \end{bmatrix}" /> (با مقادیر ویژه <InlineMath math="2, 0" />) معتبر و PSD است، اما <InlineMath math="K_{\text{bad}} = \begin{bmatrix} 1 &amp; 2 \\ 2 &amp; 1 \end{bmatrix}" /> (با مقادیر ویژه <InlineMath math="3, -1" /> و <InlineMath math="a=[1,-1]^T \implies a^T K_{\text{bad}} a = -2" />) نامعتبر است.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۳. بسط دوجمله‌ای (ضرایب √۲) و سری تیلور eᵗ از k=0
        </h2>
        <p>
          برای ساخت نگاشت صریح از یک کرنل چندجمله‌ای مثل <InlineMath math="(1 + x^T z)^2" />، جمله‌های متقاطع ضریب <InlineMath math="2" /> دارند: مثلاً <InlineMath math="2 x_1 z_1" /> و <InlineMath math="2 x_1 x_2 z_1 z_2" />. برای آنکه این جمله‌ها دقیقاً از ضرب داخلی <InlineMath math="\phi(x)^T \phi(z)" /> بیرون بیایند، هر کدام را در <InlineMath math="\sqrt{2}" /> ضرب می‌کنیم زیرا <InlineMath math="(\sqrt{2})(\sqrt{2})=2" />. تعداد جملات تا درجه <InlineMath math="M" /> در <InlineMath math="d" /> بعد برابر <InlineMath math="\binom{d+M}{M}" /> است.
        </p>
        <p>
          در کرنل RBF نیز پس از باز کردن <InlineMath math="e^{-(x-z)^2} = e^{-x^2}e^{-z^2}e^{2xz}" /> از <strong>سری تیلور تابع نمایی</strong> استفاده می‌کنیم که <strong>حتماً باید از <InlineMath math="k=0" /> آغاز شود</strong> (زیرا <InlineMath math="\frac{t^0}{0!}=1" /> جمله ثابت است):
        </p>
        <MathBlock math="e^t = \sum_{k=0}^{\infty} \frac{t^k}{k!} = 1 + t + \frac{t^2}{2!} + \frac{t^3}{3!} + \cdots" />

        <KktGramTaylorSim />
      </div>
    ),
  },

  {
    id: 'math-entropy-log2-logic',
    title: 'لگاریتم در مبنای ۲، نظریه اطلاعات (آنتروپی و اطلاعات متقابل) و جبر منطقی بولی',
    subtitle: 'پایه ریاضی Entropy، قرارداد 0·log₂(0)=0، میانگین وزنی شاخه‌ها در درخت تصمیم و تبدیل مسیرها به گزاره‌های AND/OR',
    usedIn: 'بخش دوازدهم · درخت تصمیم (Decision Tree)، الگوریتم ID3، C4.5 و Gain Ratio',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <p>
          درخت‌های تصمیم (مثل ID3 و C4.5) به‌جای مشتق و ماتریس، با سه ابزار ریاضی کار می‌کنند: <strong>لگاریتم در مبنای ۲ و تعریف بیت اطلاعات</strong>، <strong>آنتروپی، آنتروپی شرطی و اطلاعات متقابل</strong> برای سنجش ناخالصی، و <strong>منطق بولی (<InlineMath math="\land, \lor, \neg" />)</strong> به همراه نماد اندازه مجموعه <InlineMath math="|S|" />.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۱. لگاریتم در مبنای ۲، تعریف بیت اطلاعات و حد 0·log₂(0)=0
        </h2>
        <p>
          لگاریتم پایه ۲ پاسخ این سؤال است: «عدد ۲ به چه توانی برسد تا <InlineMath math="x" /> شود؟» (تبدیل مبنا: <InlineMath math="\log_2 x = \frac{\ln x}{\ln 2}" />). در نظریه اطلاعات، مقدار شگفتی یا اطلاعات یک رخداد با احتمال <InlineMath math="p \in (0, 1]" /> برابر است با:
        </p>
        <MathBlock math="I(p) = -\log_2 p = \log_2 \frac{1}{p} \quad (\text{بر حسب bit})" />
        <ul className="list-disc pr-6 space-y-2">
          <li>
            <strong>چرا لگاریتم؟</strong> برای دو پیشامد مستقل با احتمال‌های <InlineMath math="p" /> و <InlineMath math="q" />، احتمال رخداد هم‌زمان <InlineMath math="pq" /> است؛ لگاریتم ضرب را به جمع تبدیل می‌کند (<InlineMath math="-\log_2(pq) = -\log_2 p - \log_2 q" />) تا اطلاعات جمع‌پذیر باشد!
          </li>
          <li>
            <strong>چرا علامت منفی و قرارداد <InlineMath math="0\log_2 0 = 0" />؟</strong> چون برای <InlineMath math="0 &lt; p \le 1" /> مقدار <InlineMath math="\log_2 p \le 0" /> است، علامت منفی اطلاعات را نامنفی می‌کند. همچنین <InlineMath math="\log_2 0" /> تعریف نشده ولی حد <InlineMath math="\lim_{p\to 0^+} p\log_2 p = 0" /> است، پس در فرمول آنتروپی <InlineMath math="0\log_2 0 = 0" /> قرار می‌دهیم.
          </li>
        </ul>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۲. آنتروپی، آنتروپی شرطی، حداکثر log₂(K) و اطلاعات متقابل
        </h2>
        <p>
          امید ریاضی اطلاعات روی <InlineMath math="K" /> کلاس با احتمال‌های <InlineMath math="p_1, \dots, p_K" /> برابر <strong>آنتروپی (Entropy)</strong> است:
        </p>
        <MathBlock math="H(Y) = \mathbb{E}[-\log_2 P(Y)] = -\sum_{k=1}^{K} p_k \log_2 p_k, \qquad 0 \le H(Y) \le \log_2 K" />
        <p>
          بیشینه آنتروپی در توزیع کاملاً یکنواخت (<InlineMath math="p_k = 1/K" />) رخ می‌دهد و برابر <InlineMath math="\log_2 K" /> است (پس <InlineMath math="H \in [0, 1]" /> فقط برای <InlineMath math="K=2" /> برقرار است، در <InlineMath math="K=4" /> بیشینه برابر ۲ است). برای گره دارای زیرمجموعه‌های <InlineMath math="S_v" /> (با نماد <strong>تعداد عضو مجموعه <InlineMath math="|S|" /></strong>، نه قدرمطلق عدد)، آنتروپی شرطی از احتمال مشترک <InlineMath math="P(A=v, Y=k)=P(A=v)P(Y=k|A=v)" /> به‌دست می‌آید و میانگین وزنی شاخه‌هاست:
        </p>
        <MathBlock math="H(Y\mid A) = \sum_{v \in Values(A)} \frac{|S_v|}{|S|} H(S_v), \qquad I(A;Y) = H(Y) - H(Y\mid A) = \sum_{v,k} P(A=v, Y=k)\log_2\frac{P(A=v, Y=k)}{P(A=v)P(Y=k)} \ge 0" />
        <p>
          <strong>مثال عددی گام‌به‌گام:</strong> فرض کنید یک هدف دودویی کاملاً متعادل داریم (<InlineMath math="P(Y=0)=P(Y=1)=0.5" />). در این حالت آنتروپی اولیه برابر است با <InlineMath math="H(Y) = -0.5\log_2(0.5) - 0.5\log_2(0.5) = 0.5(1) + 0.5(1) = 1\text{ bit}" /> (یعنی بیشترین عدم قطعیت برای دو کلاس). حالا اگر پس از دانستن ویژگی <InlineMath math="X" /> ببینیم که میانگین عدم قطعیت باقی‌مانده به <InlineMath math="H(Y\mid X)=0.3\text{ bit}" /> کاهش یافته است، میزان اطلاعاتی که <InlineMath math="X" /> درباره <InlineMath math="Y" /> به ما داده دقیقاً برابر است با <InlineMath math="I(X;Y) = 1 - 0.3 = 0.7\text{ bit}" />. برعکس، اگر <InlineMath math="X" /> و <InlineMath math="Y" /> کاملاً مستقل باشند، دانستن <InlineMath math="X" /> هیچ کمکی نمی‌کند (<InlineMath math="H(Y\mid X)=H(Y)" />) و اطلاعات متقابل صفر می‌شود.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۳. عملگرهای منطقی (∧، ∨، ¬) و نمایش DNF مسیرهای درخت
        </h2>
        <p>
          در منطق بولی، <InlineMath math="\land" /> (AND: هر دو ۱ باشند)، <InlineMath math="\lor" /> (OR: حداقل یکی ۱ باشد) و <InlineMath math="\neg" /> (NOT: نقیض <InlineMath math="0\leftrightarrow 1" />) است. هر مسیر از ریشه درخت تا یک برگ، ترکیب عطفی (<InlineMath math="\land" />) شروط روی یال‌هاست و تمام مسیرهای منتهی به کلاس مثبت با فصل (<InlineMath math="\lor" />) ترکیب می‌شوند تا شکل استاندارد <strong>Disjunction of Conjunctions</strong> را بسازند.
        </p>

        <EntropyInfoLogicSim />
      </div>
    ),
  },

  {
    id: 'math-density-distance-wls',
    title: 'توزیع دوجمله‌ای، متریک‌های فاصله (اقلیدسی، منهتن، ماهالانوبیس)، تابع نشانگر و کمترین مربعات وزن‌دار',
    subtitle: 'پایه ریاضی استخراج فرمول چگالی k/(nV)، نرمال‌سازی کرنل با تغییر متغیر، فاصله وزن‌دار، استانداردسازی و حل ماتریسی WLS',
    usedIn: 'بخش سیزدهم · یادگیری مبتنی بر نمونه (Parzen، kNN، KDE، Mahalanobis و رگرسیون خطی وزن‌دار محلی)',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <p>
          در یادگیری مبتنی بر نمونه (Instance-based Learning)، بدون ساخت یک مدل کلی ثابت، از شمارش در همسایگی، توابع فاصله، تابع نشانگر و برازش محلی وزن‌دار استفاده می‌کنیم. در این بخش چهار ابزار ریاضی زیربنایی آن را مرور می‌کنیم.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۱. توزیع دوجمله‌ای شمارش ناحیه، تغییر متغیر انتگرال و تفاوت چگالی با احتمال
        </h2>
        <p>
          اگر یک ناحیه کوچک <InlineMath math="R" /> با حجم <InlineMath math="V" /> در نظر بگیریم، احتمال افتادن یک نمونه تصادفی در آن برابر <InlineMath math="P = \int_R p(x')\,dx'" /> است. برای <InlineMath math="n" /> نمونه مستقل و هم‌توزیع (i.i.d.)، تعداد نقاط <InlineMath math="K" /> داخل ناحیه از <strong>توزیع دوجمله‌ای (Binomial)</strong> پیروی می‌کند:
        </p>
        <MathBlock math="P(K=k)=\binom{n}{k}P^k(1-P)^{n-k}, \qquad \mathbb{E}[K]=nP \implies \frac{k}{n}\approx P \approx p(x)V \implies \hat p(x)=\frac{k}{nV}" />
        <p>
          چرا در فرمول Parzen پنجره با <InlineMath math="\frac{1}{h^d}\phi\!\left(\frac{x-x_i}{h}\right)" /> همچنان انتگرال ۱ دارد؟ با تغییر متغیر <InlineMath math="u = \frac{x - x_i}{h}" />، دیفرانسیل حجم برابر <InlineMath math="du = \frac{dx}{h^d}" /> است، پس عامل <InlineMath math="1/h^d" /> دقیقاً ژاکوبین مقیاس‌بندی را خنثی کرده و <InlineMath math="\int \frac{1}{h^d}\phi(u)\,dx = \int \phi(u)\,du = 1" /> برقرار می‌ماند. توجه کنید مقدار نقطه‌ای چگالی <InlineMath math="p(x)" /> می‌تواند از ۱ بزرگ‌تر شود و تنها انتگرال کل فضا باید برابر ۱ باشد.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۲. متریک‌های فاصله (L₁، L₂، Lₚ، وزن‌دار و ماهالانوبیس) و استانداردسازی
        </h2>
        <p>
          علاوه بر فاصله اقلیدسی (<InlineMath math="L_2" />) و منهتن (<InlineMath math="L_1" />)، شکل کلی <strong>فاصله مینکوفسکی (Minkowski, <InlineMath math="L_p" />)</strong> و <strong>فاصله ماهالانوبیس (Mahalanobis)</strong> عبارت‌اند از:
        </p>
        <MathBlock math="d_p(x,z)=\left(\sum_{j=1}^d |x_j-z_j|^p\right)^{1/p}\;\;(p\ge 1), \qquad d_M(x,z)=\sqrt{(x-z)^T A (x-z)}" />
        <ul className="list-disc pr-6 space-y-1.5">
          <li>
            <strong>شرط معتبربودن فاصله:</strong> اگر در فاصله وزن‌دار وزن‌ها نامنفی باشند ولی یکی صفر باشد، ممکن است دو نقطه متفاوت فاصله صفر داشته باشند؛ و در ماهالانوبیس برای آنکه <InlineMath math="d_M" /> روی همه بردارها یک متریک واقعی (و نه شبه‌فاصله) باشد، ماتریس <InlineMath math="A" /> (که معمولاً <InlineMath math="A=\Sigma^{-1}" /> معکوس ماتریس کوواریانس است) باید متقارن <strong>مثبت معین (SPD)</strong> باشد (ماتریس PSD ممکن است شبه‌فاصله بدهد).
          </li>
          <li>
            <strong>فاصله زاویه‌ای و استانداردسازی:</strong> زاویه بین دو بردار غیرصفر برابر <InlineMath math="\arccos\!\left(\frac{x^T z}{\|x\|\|z\|}\right)" /> است. برای جلوگیری از غلبه ویژگی‌های با مقیاس بزرگ، با آماره‌های داده آموزش استانداردسازی <InlineMath math="z_j = \frac{x_j - \mu_j}{s_j}" /> انجام می‌دهیم (محاسبه <InlineMath math="\mu_j, s_j" /> روی داده آزمون باعث Data Leakage می‌شود).
          </li>
        </ul>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۳. تابع نشانگر و اثبات ماتریسی کمترین مربعات وزن‌دار (WLS)
        </h2>
        <p>
          <strong>تابع نشانگر (Indicator Function)</strong> با نماد <InlineMath math="I(\text{cond})" /> در صورت برقراری شرط مقدار ۱ و در غیر این صورت صفر می‌دهد تا تنها همسایه‌های متعلق به یک کلاس (یا داخل پنجره) در جمع وارد شوند. برای برازش خط محلی روی ویژگی‌های گسترش‌یافته <InlineMath math="\tilde x_i=[1, x_{i1}, \dots, x_{id}]^T" /> با ماتریس قطری وزن‌های <InlineMath math="W=\mathrm{diag}(a_1,\dots,a_n)" />:
        </p>
        <MathBlock math="J_x(\theta)=(y-X\theta)^T W (y-X\theta) \;\implies\; \nabla_\theta J_x = 2X^T W X \theta - 2X^T W y = 0 \;\implies\; \theta(x)=(X^T W X)^{-1} X^T W y" />
        <p>
          که در صورت یکسان بودن تمام وزن‌ها (<InlineMath math="W=I" />) دقیقاً به معادله نرمال رگرسیون خطی معمولی بازمی‌گردد.
        </p>

        <DensityDistanceWlsSim />
      </div>
    ),
  },

  {
    id: 'math-pearson-kl-combinatorics',
    title: 'ضریب همبستگی پیرسون، واگرایی KL، ترکیبیات زیرمجموعه‌های 2ᵈ، تصاعد SFS و هندسه جریمه L1',
    subtitle: 'پایه ریاضی کامل کسینوس بردار مرکززدایی‌شده، سنجش اختلاف توزیع‌ها با KL Divergence، شمارش و اثبات ارزیابی‌های SFS و چرایی صفر شدن ضرایب در L1',
    usedIn: 'بخش چهاردهم · انتخاب ویژگی (Feature Selection)، Filter، Wrapper، Embedded و SFS/SBE',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <p>
          در بخش انتخاب ویژگی، برای درک عمیق معیارهای امتیازدهی آماری، تحلیل پیچیدگی جست‌وجو و دلیل صفر شدن ضرایب در روش‌های توکار (Embedded)، به چهار ابزار ریاضی بسیار مهم تکیه می‌کنیم: <strong>تفسیر هندسی و جبری ضریب همبستگی پیرسون</strong>، <strong>واگرایی کولبک-لیبلر (KL) و پیوند آن با اطلاعات متقابل</strong>، <strong>ترکیبیات فضای زیرمجموعه‌ها و اثبات فرمول SFS</strong>، و <strong>هندسه نُرم L1 در برابر L2</strong>. بیایید هر چهار مورد را مرحله‌به‌مرحله و با مثال‌های عددی بررسی کنیم.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۱. کالبدشکافی ضریب همبستگی پیرسون و تفسیر هندسی آن به‌عنوان کسینوس زاویه
        </h2>
        <p>
          وقتی می‌خواهیم بفهمیم دو متغیر عددی <InlineMath math="X" /> و <InlineMath math="Y" /> چقدر هم‌زمان و هم‌راستا (به شکل <em>خطی</em>) تغییر می‌کنند، از ضریب همبستگی پیرسون استفاده می‌کنیم:
        </p>
        <MathBlock math="r = \frac{\operatorname{cov}(X, Y)}{\sqrt{\operatorname{var}(X)\operatorname{var}(Y)}} = \frac{\sum_{i=1}^N (x^{(i)}-\bar x)(y^{(i)}-\bar y)}{\sqrt{\sum_{i=1}^N (x^{(i)}-\bar x)^2}\sqrt{\sum_{i=1}^N (y^{(i)}-\bar y)^2}}" />
        <p>چرا هر جزء این فرمول دقیقاً به این شکل ساخته شده است؟</p>
        <ul className="list-disc pr-6 space-y-2">
          <li>
            <strong>کم کردن میانگین (<InlineMath math="\tilde x^{(i)} = x^{(i)} - \bar x" /> و <InlineMath math="\tilde y^{(i)} = y^{(i)} - \bar y" />):</strong> به‌جای مقادیر خام (که ممکن است حول ۱۰۰۰ یا ۰٫۰۱ باشند)، انحراف هر داده از میانگین خودش را می‌سنجیم. با این کار، دو بردار جدیدِ <em>مرکززدایی‌شده</em> <InlineMath math="\tilde x" /> و <InlineMath math="\tilde y" /> می‌سازیم که جمع مؤلفه‌هایشان دقیقاً صفر است.
          </li>
          <li>
            <strong>ضرب انحراف‌ها و جمع روی نمونه‌ها (<InlineMath math="\tilde x^T \tilde y = \sum \tilde x^{(i)} \tilde y^{(i)}" />):</strong> اگر در نمونه‌ای هم <InlineMath math="X" /> بالاتر از میانگین باشد و هم <InlineMath math="Y" /> بالاتر از میانگین (یا هر دو پایین‌تر)، حاصل‌ضرب مثبت است (حرکت هم‌جهت). اگر یکی بالا و دیگری پایین برود، حاصل‌ضرب منفی است (حرکت خلاف جهت).
          </li>
          <li>
            <strong>مخرج و استقلال از واحد اندازه‌گیری:</strong> تقسیم بر جذر مجموع مربعات انحراف‌ها یعنی تقسیم بر طول اقلیدسی هر دو بردار انحراف (<InlineMath math="\|\tilde x\|_2 \|\tilde y\|_2" />). اگر واحد <InlineMath math="X" /> را از متر به سانتی‌متر تغییر دهیم (<InlineMath math="100X" />)، هم صورت ۱۰۰ برابر می‌شود و هم <InlineMath math="\|\tilde x\|_2" /> صد برابر؛ در نتیجه کسر هیچ تغییری نمی‌کند!
          </li>
          <li>
            <strong>کسینوس زاویه و نامساوی کوشی-شوارتز:</strong> با تعریف بردارهای مرکززدایی‌شده می‌بینیم که <InlineMath math="r = \frac{\tilde x^T \tilde y}{\|\tilde x\|_2 \|\tilde y\|_2} = \cos\theta" /> است؛ یعنی دقیقاً کسینوس زاویه <InlineMath math="\theta" /> بین دو بردار انحراف در فضای <InlineMath math="\mathbb{R}^N" />! طبق <strong>نامساوی کوشی-شوارتز</strong> (که می‌گوید برای هر دو بردار همیشه <InlineMath math="|\tilde x^T \tilde y| \le \|\tilde x\|_2 \|\tilde y\|_2" /> است)، همواره <InlineMath math="-1 \le r \le +1" /> برقرار خواهد بود.
          </li>
        </ul>
        <p>
          <strong>سه وضعیت کلیدی:</strong> ۱) اگر یکی از متغیرها ثابت باشد (<InlineMath math="\operatorname{var}(X)=0" />)، بردار انحراف صفر است و مخرج صفر می‌شود، بنابراین پیرسون تعریف‌نشده است. ۲) اگر <InlineMath math="|r|=1" /> باشد (با واریانس مثبت)، یک متغیر دقیقاً تبدیل خطی <InlineMath math="aX+b" /> دیگری است. ۳) اگر <InlineMath math="r=0" /> باشد، دو بردار مرکززدایی‌شده بر هم عمودند (<InlineMath math="\theta = 90^\circ" />)، اما این فقط به معنای نبود رابطه <em>خطی</em> است، نه استقلال! مثلاً برای <InlineMath math="X \in \{-2,-1,1,2\}" /> و <InlineMath math="Y=X^2 \in \{4,1,1,4\}" /> داریم <InlineMath math="\bar x=0" /> و <InlineMath math="\bar y=2.5" />، پس بردارهای انحراف <InlineMath math="[-2,-1,1,2]" /> و <InlineMath math="[1.5,-1.5,-1.5,1.5]" /> ضرب داخلی <InlineMath math="-3+1.5-1.5+3=0" /> دارند؛ یعنی <InlineMath math="r=0" /> با وجود وابستگی قطعی غیرخطی!
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۲. واگرایی کولبک-لیبلر (KL Divergence)، نامتقارن‌بودن، هموارسازی و پیوند با MI
        </h2>
        <p>
          واگرایی KL با فرمول زیر تعریف می‌شود و می‌سنجد که اگر توزیع واقعی یک پدیده <InlineMath math="P" /> باشد ولی ما به‌اشتباه برای کدگذاری یا مدل‌سازی از توزیع <InlineMath math="Q" /> استفاده کنیم، به طور میانگین در هر مشاهده چند بیت اطلاعات اضافه (تلفات کدگذاری) متحمل می‌شویم:
        </p>
        <MathBlock math="D_{KL}(P \Vert Q) = \sum_x p(x)\log_2 \frac{p(x)}{q(x)} = \sum_x p(x)\big(\log_2 p(x) - \log_2 q(x)\big) \ge 0" />
        <ul className="list-disc pr-6 space-y-2">
          <li>
            <strong>چرا همیشه نامنفی و فقط در تساوی صفر است؟</strong> بر اساس <em>نامساوی گیبز (Gibbs&apos; Inequality)</em> و تقعر تابع لگاریتم، همواره <InlineMath math="D_{KL}(P \Vert Q) \ge 0" /> است و تنها زمانی برابر صفر می‌شود که برای همه حالت‌ها <InlineMath math="p(x)=q(x)" /> باشد.
          </li>
          <li>
            <strong>چرا KL متقارن نیست و معیار دوطرفه <InlineMath math="d(k)" /> چیست؟</strong> به دلیل آنکه در <InlineMath math="D_{KL}(P\Vert Q)" /> وزن‌دهی با <InlineMath math="p(x)" /> انجام می‌شود، در حالت کلی <InlineMath math="D_{KL}(P \Vert Q) \neq D_{KL}(Q \Vert P)" /> است. برای مثال اگر <InlineMath math="P=[0.9, 0.1]" /> و <InlineMath math="Q=[0.5, 0.5]" /> باشد، <InlineMath math="D_{KL}(P\Vert Q) \approx 0.531\text{ bits}" /> است در حالی که <InlineMath math="D_{KL}(Q\Vert P) \approx 0.737\text{ bits}" /> می‌شود! برای سنجش جدایی دو توزیع شرطی کلاس‌ها در انتخاب ویژگی، جمع دوطرفه <InlineMath math="d(k) = D_{KL}(P\Vert Q) + D_{KL}(Q\Vert P)" /> را تعریف می‌کنند تا نقش دو کلاس متقارن شود. با این حال، توجه کنید که حتی <InlineMath math="d(k)" /> نیز می‌تواند نامساوی مثلثی را نقض کند و بنابراین یک <em>متریک هندسی واقعی (Distance Metric)</em> نیست.
          </li>
          <li>
            <strong>وضعیت صفرها و نیاز به هموارسازی (Smoothing):</strong> اگر <InlineMath math="p(x)=0" /> باشد، طبق قرارداد <InlineMath math="0\log_2 0 = 0" /> سهم آن حالت صفر است؛ اما اگر جایی <InlineMath math="p(x) &gt; 0" /> و <InlineMath math="q(x) = 0" /> باشد، کسر <InlineMath math="p(x)/0" /> به <InlineMath math="+\infty" /> میل می‌کند. در داده‌های تجربی با شمارش محدود، به‌جای حذف غیرمنطقی داده‌ها از روش‌هایی مثل Laplace Smoothing استفاده می‌شود.
          </li>
          <li>
            <strong>ارتباط عمیق با اطلاعات متقابل و یکنواختی:</strong> اگر دو توزیع <InlineMath math="P_{X,Y}" /> (توزیع مشترک واقعی) و <InlineMath math="P_X P_Y" /> (توزیع فرضی در حالت استقلال کامل) را با KL مقایسه کنیم، دقیقاً به تعریف اطلاعات متقابل می‌رسیم:
            <MathBlock math="I(X;Y) = D_{KL}(P_{X,Y} \Vert P_X P_Y) = H(Y) - H(Y\mid X) \ge 0" />
            همچنین با قاعده زنجیره‌ای اطلاعات متقابل داریم <InlineMath math="I((S,X);Y) = I(S;Y) + I(X;Y\mid S)" />؛ چون جمله دوم یعنی اطلاعات متقابل شرطی همیشه نامنفی است (<InlineMath math="I(X;Y\mid S)\ge 0" />)، افزودن ویژگی جدید هرگز اطلاعات متقابل نظری را کاهش نمی‌دهد.
          </li>
        </ul>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۳. ترکیبیات زیرمجموعه‌های 2ᵈ، ضریب دوجمله‌ای و اثبات فرمول ارزیابی‌های SFS
        </h2>
        <p>
          هر زیرمجموعه از <InlineMath math="d" /> ویژگی را می‌توان با یک رشته بیتی به طول <InlineMath math="d" /> (مثل <code>1010</code> به معنای انتخاب ویژگی اول و سوم از ۴ ویژگی) نمایش داد. از آنجا که برای هر یک از <InlineMath math="d" /> خانه دقیقاً ۲ انتخاب (۰ یا ۱) وجود دارد، طبق اصل ضرب شمارش، کل زیرمجموعه‌های ممکن (شامل مجموعه تهی <code>0000</code> و مجموعه کل <code>1111</code>) برابر <InlineMath math="2^d" /> است.
        </p>
        <p>
          اگر بخواهیم تنها زیرمجموعه‌هایی با اندازه ثابت <InlineMath math="k" /> را بشماریم (رشته‌هایی با دقیقاً <InlineMath math="k" /> رقم یک)، ابتدا <InlineMath math="k" /> ویژگی را به ترتیب انتخاب می‌کنیم (<InlineMath math="d(d-1)\cdots(d-k+1)" /> حالت) و سپس چون ترتیب انتخاب در یک مجموعه مهم نیست، بر تعداد جایگشت‌های ممکن این <InlineMath math="k" /> عضو یعنی <InlineMath math="k!" /> تقسیم می‌کنیم (و طبق بسط دوجمله‌ای نیوتن، مجموع این سطوح برای <InlineMath math="k=0" /> تا <InlineMath math="d" /> دقیقاً برابر <InlineMath math="\sum_{k=0}^d \binom{d}{k} = (1+1)^d = 2^d" /> می‌شود):
        </p>
        <MathBlock math="\binom{d}{k} = \frac{d!}{k!(d-k)!}, \qquad \sum_{j=0}^{k-1}(d-j) = d + (d-1) + \cdots + (d-k+1) = \frac{k\big(d + (d-k+1)\big)}{2} = \frac{k(2d-k+1)}{2}" />
        <p>
          <strong>اثبات سریع فرمول SFS:</strong> در گام اول الگوریتم حریصانه SFS باید <InlineMath math="d" /> تک‌ویژگی را بیازماییم؛ در گام دوم از میان <InlineMath math="d-1" /> ویژگی باقیمانده انتخاب می‌کنیم و همین‌طور تا گام <InlineMath math="k" />ام که <InlineMath math="d-k+1" /> گزینه باقی است. این جمع یک <em>تصاعد حسابی</em> با <InlineMath math="k" /> جمله است؛ با روش زوج‌سازی گاوس، جمع جمله اول (<InlineMath math="d" />) و آخر (<InlineMath math="d-k+1" />) برابر <InlineMath math="2d-k+1" /> می‌شود و در نصف تعداد جمله‌ها (<InlineMath math="k/2" />) ضرب می‌گردد. برای نمونه با <InlineMath math="d=5, k=2" /> تعداد ارزیابی‌ها برابر <InlineMath math="\frac{2(10-2+1)}{2}=9" /> (یعنی <InlineMath math="5+4" />) است و اگر هر ارزیابی با CV سه‌فولد انجام شود، <InlineMath math="9\times 3 = 27" /> بار آموزش مدل لازم خواهد بود.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۴. هندسه نُرم L1 در برابر L2؛ چرا جریمه L1 ضرایب را دقیقاً صفر می‌کند؟
        </h2>
        <p>
          در روش‌های Embedded (مانند رگرسیون لجستیک یا خطی با جریمه L1)، به‌جای جست‌وجوی گسسته زیرمجموعه‌ها، مسئله بهینه‌سازی پیوسته <InlineMath math="\min_{w,b}\big[\mathcal{L}(w,b)+\lambda\sum_{j=1}^d |w_j|\big]" /> را حل می‌کنیم. تفاوت کلیدی جریمه <strong>L1</strong> (<InlineMath math="\|w\|_1 = \sum |w_j|" />) با جریمه <strong>L2</strong> (<InlineMath math="\|w\|_2^2 = \sum w_j^2" />) در شکل هندسی ناحیه محدودیت آن‌هاست:
        </p>
        <ul className="list-disc pr-6 space-y-1.5">
          <li>
            <strong>ناحیه L2 یک دایره (یا ابرکره) صاف است:</strong> خطوط تراز بیضی‌شکل تابع هزینه <InlineMath math="\mathcal{L}(w)" /> معمولاً در نقطه‌ای غیر از محورها با دایره مماس می‌شوند؛ بنابراین ضرایب کوچک می‌شوند اما دقیقاً صفر نمی‌شوند (ویژگی همچنان در مدل می‌ماند).
          </li>
          <li>
            <strong>ناحیه L1 یک لوزی (متقاطع با گوشه‌های تیز روی محورها) است:</strong> به علت تیز بودن رأس‌های لوزی دقیقاً روی محورهای مختصات (جایی که یک یا چند <InlineMath math="w_j=0" /> است)، احتمال برخورد خطوط تراز تابع هزینه با گوشه‌های روی محور بسیار زیاد است؛ در نتیجه L1 به‌طور طبیعی بردار وزن <strong>تُنُک (Sparse)</strong> می‌سازد و ستون‌های کم‌اثر را حذف می‌کند. (شرط ضروری: چون <InlineMath math="|w_j|" /> به مقیاس ویژگی <InlineMath math="x_j" /> حساس است، پیش از L1 حتماً باید ویژگی‌ها روی داده آموزش استانداردسازی شوند).
          </li>
        </ul>

        <PearsonKlCombinatoricsSim />
      </div>
    ),
  },
];




