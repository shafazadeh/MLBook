import React from 'react';
import { InlineMath, MathBlock } from '../components/MathText';
import {
  LineAndPowerSimulator,
  SigmaVarianceSimulator,
  DerivativeChainRuleSimulator,
  VectorDotProductVisualizer,
  MatrixTransformDeterminantSim,
  ExpLogGaussianBuilderSim,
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
];
