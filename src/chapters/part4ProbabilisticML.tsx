import React from 'react';
import { Lesson } from './types';
import { InlineMath, MathBlock } from '../components/MathText';
import { LikelihoodCoinPlot } from '../components/diagrams/LikelihoodCoinPlot';
import {
  GaussianDistPlot,
  ConditionalGaussianRegressionPlot,
} from '../components/diagrams/GaussianDistPlot';
import { LeastSquaresEquivPlot } from '../components/diagrams/LeastSquaresEquivPlot';

export const part4Lessons: Lesson[] = [
  {
    id: 'probability-and-mle',
    number: 12,
    title: 'احتمال و بیشینه‌سازی درستنمایی (MLE)',
    groupId: 'probabilistic-ml',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <p>
          در فصل ۵، تابع هزینه مربعات خطا را به صورت شهودی تعریف کردیم: گفتیم «بیایید خطاها را به توان دو برسانیم چون کار می‌کند!» اما آیا انتخاب توان دو فقط یک سلیقه تصادفی بود، یا یک دلیل عمیق آماری پشت آن پنهان است؟ برای فهمیدن پاسخ این سؤال، باید سه فصل آخر را با نگاهی آرام و از پایه به دنیای احتمال و آمار اختصاص دهیم.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          مفاهیم پایه: احتمال، استقلال و علامت حاصل‌ضرب (<InlineMath math="\prod" />)
        </h2>
        <ul className="list-disc pr-6 space-y-2.5">
          <li>
            <strong>احتمال (Probability):</strong> عددی بین <InlineMath math="0" /> تا <InlineMath math="1" /> که شانس رخ دادن یک اتفاق تصادفی را نشان می‌دهد. اگر یک سکه سالم داشته باشیم، احتمال شیر آمدن <InlineMath math="0.5" /> و احتمال خط آمدن <InlineMath math="1 - 0.5 = 0.5" /> است.
          </li>
          <li>
            <strong>استقلال نمونه‌ها (Independence):</strong> دو رویداد مستقل هستند اگر رخ دادن یکی هیچ تأثیری روی شانس رخ دادن دیگری نگذارد. وقتی یک سکه را ۴ بار پرتاب می‌کنیم، پرتاب دوم حافظه‌ای از پرتاب اول ندارد! در رویدادهای مستقل، احتمال رخ دادن هم‌زمان آن‌ها برابر <strong>حاصل‌ضرب</strong> احتمال‌هایشان است.
          </li>
          <li>
            <strong>تفاوت <InlineMath math="\sum" /> و <InlineMath math="\prod" />:</strong> همان‌طور که علامت <InlineMath math="\sum_{i=1}^{m} a_i = a_1 + a_2 + \cdots + a_m" /> برای <em>جمع زدن</em> به کار می‌رود، علامت <InlineMath math="\prod_{i=1}^{m} a_i = a_1 \times a_2 \times \cdots \times a_m" /> برای <em>ضرب کردن</em> جملات در یکدیگر استفاده می‌شود.
          </li>
        </ul>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          تفاوت کلیدی Probability و Likelihood (درستنمایی)
        </h2>
        <p>
          این دو واژه در فارسی گاهی به اشتباه یکی فرض می‌شوند، اما جهت نگاه آن‌ها دقیقاً برعکس هم است:
        </p>
        <ul className="list-disc pr-6 space-y-2.5">
          <li>
            <strong>احتمال (Probability):</strong> فرض می‌کنیم پارامتر مدل (مثلاً احتمال شیر آمدن سکه <InlineMath math="\theta" />) <em>معلوم و ثابت</em> است و می‌پرسیم: «شانس مشاهده چه داده‌هایی چقدر است؟» (داده متغیر است، پارامتر ثابت).
          </li>
          <li>
            <strong>درستنمایی (Likelihood):</strong> آزمایش قبلاً انجام شده و داده‌ها <em>ثابت و قطعی</em> در دست ما هستند؛ اما پارامتر <InlineMath math="\theta" /> مجهول است! در اینجا تابع درستنمایی <InlineMath math="L(\theta)" /> را تعریف می‌کنیم تا بسنجیم برای مقادیر مختلف <InlineMath math="\theta" />، داده‌های مشاهده‌شده چقدر محتمل و سازگار بوده‌اند (داده ثابت است، پارامتر متغیر).
          </li>
        </ul>
        <div className="rounded-xl border border-stone-200 bg-white p-5 text-[16px] text-stone-800 leading-8">
          <strong>هشدار علمی مهم:</strong> درستنمایی (<InlineMath math="L(\theta)" />) را به عنوان «احتمال درست بودن پارامتر <InlineMath math="\theta" />» تفسیر نکنید! جمع مقادیر <InlineMath math="L(\theta)" /> روی همه <InlineMath math="\theta" /> ها لزوماً برابر ۱ نمی‌شود؛ درستنمایی فقط نشان می‌دهد <em>اگر</em> مقدار پارامتر برابر <InlineMath math="\theta" /> باشد، شانس تولید شدن داده‌های فعلی چقدر بوده است.
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          مثال حل‌شده سکه و اثبات <InlineMath math="\hat{\theta}_{\text{MLE}} = 0.75" />
        </h2>
        <p>
          فرض کنید یک سکه (که ممکن است نااریب یا تقلبی باشد) را ۴ بار به صورت مستقل پرتاب کرده‌ایم و نتیجه شده: <strong>۳ بار شیر و ۱ بار خط</strong>. می‌خواهیم پارامتر مجهول <InlineMath math="\theta" /> (احتمال شیر آمدن این سکه) را تخمین بزنیم.
        </p>
        <p>
          احتمال هر بار شیر آمدن برابر <InlineMath math="\theta" /> و احتمال خط آمدن برابر <InlineMath math="1 - \theta" /> است. چون پرتاب‌ها مستقل‌اند، احتمال مشاهده این ترتیب خاص (مثلاً شیر، شیر، شیر، خط) برابر حاصل‌ضرب احتمالات است؛ پس تابع درستنمایی به صورت زیر نوشته می‌شود:
        </p>

        <MathBlock
          math="L(\theta) = \theta \cdot \theta \cdot \theta \cdot (1 - \theta) = \theta^3 (1 - \theta)"
          caption="تابع درستنمایی برای ۳ شیر و ۱ خط در ۴ پرتاب مستقل"
        />

        <p>
          ایده روش <strong>تخمین بیشینه درستنمایی (Maximum Likelihood Estimation · MLE)</strong> بسیار ساده و طبیعی است: «بهترین مقدار برای <InlineMath math="\theta" /> آن مقداری است که مشاهده داده‌های واقعی ما را تا حد ممکن محتمل کند». به عبارت ریاضی، دنبال نقطه‌ای می‌گردیم که <InlineMath math="L(\theta)" /> را بیشینه کند (نماد <InlineMath math="\arg\max_\theta" /> یعنی <em>آن مقدار از <InlineMath math="\theta" /> که تابع را به بیشترین مقدار می‌رساند</em>):
        </p>
        <MathBlock math="\hat{\theta}_{\text{MLE}} = \arg\max_{\theta} L(\theta)" />

        <p>
          بیایید با مشتق‌گیری مرحله‌به‌مرحله قله این تابع را پیدا کنیم. ابتدا پرانتز را باز می‌کنیم:
        </p>
        <MathBlock math="L(\theta) = \theta^3 - \theta^4" />
        <p>مشتق <InlineMath math="L(\theta)" /> نسبت به <InlineMath math="\theta" /> را می‌گیریم و برای یافتن قله، آن را برابر صفر قرار می‌دهیم:</p>
        <MathBlock math="\frac{d L(\theta)}{d\theta} = 3\theta^2 - 4\theta^3 = 0 \quad \Longrightarrow \quad \theta^2 (3 - 4\theta) = 0" />
        <p>
          این معادله دو ریشه دارد: <InlineMath math="\theta = 0" /> (که در آن <InlineMath math="L(0) = 0" /> یعنی کمترین مقدار ممکن است) و <InlineMath math="3 - 4\theta = 0" /> که می‌دهد:
        </p>
        <MathBlock math="\hat{\theta}_{\text{MLE}} = \frac{3}{4} = 0.75" />
        <p>
          این نتیجه دقیقاً با شهود روزمره ما می‌خواند: وقتی از ۴ پرتاب، ۳ بار شیر آمده، منطقی‌ترین تخمین برای احتمال شیر آمدن سکه <InlineMath math="75\%" /> است!
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          لگاریتم درستنمایی (Log-Likelihood) و دلیل استفاده از آن
        </h2>
        <p>
          در مسائل واقعی یادگیری ماشین، به جای ۴ پرتاب، هزاران یا میلیون‌ها نمونه داریم. ضرب کردن یک میلیون عدد کوچک بین <InlineMath math="0" /> و <InlineMath math="1" /> (مثلاً <InlineMath math="0.5^{10000}" />) آن‌قدر عدد کوچکی می‌سازد که در حافظه کامپیوتر به عنوان صفر مطلق گرد می‌شود؛ به این خطای محاسباتی <strong>Numerical Underflow</strong> می‌گوییم. علاوه بر این، مشتق گرفتن از حاصل‌ضرب هزاران تابع بسیار سخت است.
        </p>
        <p>
          راه‌حل درخشان، گرفتن <strong>لگاریتم</strong> از تابع درستنمایی است که به آن <strong>Log-Likelihood</strong> می‌گوییم و با <InlineMath math="\ell(\theta)" /> نشان می‌دهیم:
        </p>

        <MathBlock math="\ell(\theta) = \log L(\theta)" />
        <MathBlock
          math="\log \prod_{i=1}^{m} a_i = \sum_{i=1}^{m} \log a_i"
          caption="خاصیت طلایی لگاریتم: تبدیل حاصل‌ضرب به مجموع"
        />

        <p>
          چرا حق داریم به جای بیشینه‌سازی <InlineMath math="L(\theta)" />، تابع <InlineMath math="\ell(\theta)" /> را بیشینه کنیم؟ زیرا تابع <InlineMath math="\log" /> یک تابع <strong>اکیداً صعودی</strong> است؛ یعنی هر وقت <InlineMath math="A > B" /> باشد، حتماً <InlineMath math="\log A > \log B" /> است. بنابراین مکان قله (مقدار <InlineMath math="\arg\max" />) در هر دو نمودار دقیقاً یکسان است! برای مثال سکه داریم:
        </p>
        <MathBlock math="\ell(\theta) = \log(\theta^3(1-\theta)) = 3\log\theta + \log(1-\theta) \implies \frac{d\ell}{d\theta} = \frac{3}{\theta} - \frac{1}{1-\theta} = 0 \implies \hat{\theta} = 0.75" />

        <LikelihoodCoinPlot />

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          درستنمایی شرطی (Conditional Likelihood) برای مسائل نظارت‌شده
        </h2>
        <p>
          در مسائلی مثل رگرسیون خطی، ما ورودی‌های <InlineMath math="x^{(i)}" /> را داریم و می‌خواهیم خروجی‌های <InlineMath math="y^{(i)}" /> را توضیح دهیم. اگر نمونه‌ها مستقل از هم باشند، درستنمایی شرطی پارامترهای <InlineMath math="\theta" /> به صورت زیر نوشته می‌شود:
        </p>

        <MathBlock
          math="L(\theta) = \prod_{i=1}^{m} p\left(y^{(i)} \mid x^{(i)}; \, \theta\right)"
          caption="درستنمایی شرطی: حاصل‌ضرب احتمال (یا چگالی احتمال) مشاهده خروجی‌ها به شرط ورودی‌ها و پارامتر θ"
        />
        <p>
          علامت نقطه ویرگول (<InlineMath math="; \, \theta" />) یادآوری می‌کند که <InlineMath math="\theta" /> یک متغیر تصادفی نیست، بلکه یک پارامتر ثابت و مجهول مدل است که می‌خواهیم بهترین مقدارش را پیدا کنیم.
        </p>
      </div>
    ),
    summaryPoints: [
      <>در احتمال، پارامتر ثابت و داده متغیر است؛ اما در درستنمایی (Likelihood)، داده مشاهده‌شده ثابت است و به دنبال بهترین پارامتر هستیم.</>,
      <>درستنمایی هرگز به معنای احتمال درست بودن پارامتر نیست، بلکه سازگاری داده‌های مشاهده‌شده با آن پارامتر را می‌سنجد.</>,
      <>تخمین بیشینه درستنمایی (MLE) پارامتری را انتخاب می‌کند که <InlineMath math="L(\theta)" /> را بیشینه کند (مثل <InlineMath math="\hat{\theta}=0.75" /> برای ۳ شیر و ۱ خط).</>,
      <>لگاریتم درستنمایی (<InlineMath math="\ell(\theta)=\log L(\theta)" />) جای قله را حفظ می‌کند، ضرب را به جمع تبدیل کرده و مانع خطای Underflow می‌شود.</>,
    ],
  },
  {
    id: 'probabilistic-linear-regression',
    number: 13,
    title: 'تفسیر احتمالاتی رگرسیون خطی',
    groupId: 'probabilistic-ml',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <p>
          در واقعیت، حتی اگر قیمت خانه واقعاً یک رابطه خطی با متراژ داشته باشد، دو خانه کاملاً هم‌متراژ در یک خیابان هرگز قیمت کاملاً یکسانی ندارند؛ یکی طبقه بالاتری است، یکی نورگیر بهتری دارد و دیگری چانه‌زنی بهتری داشته است. به همین دلیل نقاط واقعی دقیقاً روی خط راست نمی‌نشینند، بلکه حول آن پراکنده می‌شوند. برای مدل کردن این پراکندگی با زبان احتمال، ابتدا چند مفهوم آماری را از پایه مرور می‌کنیم.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          مبانی آماری مورد نیاز: از متغیر تصادفی تا توزیع گوسی
        </h2>
        <ul className="list-disc pr-6 space-y-2.5">
          <li>
            <strong>متغیر تصادفی (Random Variable):</strong> متغیری که مقدار عددی آن حاصل یک پدیده تصادفی است (مثلاً دمای فردا یا خطای قیمت‌گذاری یک خانه).
          </li>
          <li>
            <strong>توزیع احتمال (Probability Distribution):</strong> قانونی که نشان می‌دهد مقادیر مختلف یک متغیر تصادفی با چه شانس یا فراوانی‌ای رخ می‌دهند.
          </li>
          <li>
            <strong>میانگین (Mean: <InlineMath math="\mu" />):</strong> مرکز ثقل یا مقدار مورد انتظار توزیع که قله نمودار پیوسته متقارن روی آن قرار می‌گیرد.
          </li>
          <li>
            <strong>واریانس (Variance: <InlineMath math="\sigma^2" />) و انحراف معیار (Standard Deviation: <InlineMath math="\sigma" />):</strong> معیارهایی برای سنجش میزان پراکندگی داده‌ها حول میانگین. اگر <InlineMath math="\sigma" /> کوچک باشد داده‌ها بسیار نزدیک به میانگین جمع شده‌اند، و اگر بزرگ باشد در بازه وسیعی پراکنده هستند.
          </li>
          <li>
            <strong>استقلال و هم‌توزیعی (IID):</strong> مخفف Independent and Identically Distributed؛ یعنی همه نمونه‌ها مستقل از یکدیگر هستند و همگی از یک توزیع آماری یکسان تولید شده‌اند.
          </li>
        </ul>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          توزیع گوسی (Gaussian / Normal Distribution) و تابع چگالی احتمال (PDF)
        </h2>
        <p>
          مهم‌ترین توزیع برای متغیرهای پیوسته در طبیعت و یادگیری ماشین، <strong>توزیع گوسی (زنگوله‌ای)</strong> است. وقتی مجموعه‌ای از عوامل کوچک و مستقل روی یک پدیده اثر می‌گذارند (مثل خطاهای کوچک اندازه‌گیری یا تفاوت‌های جزئی خانه‌ها)، توزیع نهایی معمولاً شکل زنگوله‌ای گوسی به خود می‌گیرد:
        </p>

        <MathBlock
          math="p(z) = \frac{1}{\sigma \sqrt{2\pi}} \exp\left( -\frac{(z - \mu)^2}{2\sigma^2} \right)"
          caption="تابع چگالی احتمال (PDF) توزیع گوسی با میانگین μ و واریانس σ²"
        />

        <p>بیایید تک‌تک بخش‌های این فرمول ظاهراً ترسناک را ساده کنیم:</p>
        <ul className="list-disc pr-6 space-y-2">
          <li>
            <strong>عبارت <InlineMath math="(z - \mu)^2" />:</strong> فاصله نقطه <InlineMath math="z" /> تا میانگین <InlineMath math="\mu" /> را اندازه می‌گیرد. هرچه از مرکز دورتر شویم، این فاصله بیشتر می‌شود.
          </li>
          <li>
            <strong>علامت منفی و <InlineMath math="\exp(-\dots)" />:</strong> یعنی تابع نمایی <InlineMath math="e^{-(\text{فاصله})}" />. وقتی فاصله از <InlineMath math="\mu" /> صفر باشد، <InlineMath math="e^0 = 1" /> (بیشترین ارتفاع قله) است و هرچه دورتر شویم، مقدار نمایی منفی به سرعت به سمت صفر افت می‌کند و همان دو دم زنگوله را می‌سازد.
          </li>
          <li>
            <strong>تقسیم بر <InlineMath math="2\sigma^2" />:</strong> مقیاس فاصله را بر اساس واریانس تنظیم می‌کند تا اگر پراکندگی (<InlineMath math="\sigma" />) زیاد است، منحنی دیرتر افت کند و پهن‌تر شود.
          </li>
          <li>
            <strong>ضریب <InlineMath math="\frac{1}{\sigma\sqrt{2\pi}}" />:</strong> یک ثابت نرمال‌ساز است که تضمین می‌کند مساحت کل زیر منحنی از <InlineMath math="-\infty" /> تا <InlineMath math="+\infty" /> دقیقاً برابر با <InlineMath math="1" /> باشد.
          </li>
        </ul>
        <p>
          <strong>تفاوت احتمال و چگالی احتمال:</strong> در یک متغیر پیوسته، احتمال اینکه مقدار دقیقاً مثلاً <InlineMath math="1.500000\dots" /> شود برابر صفر است! مقدار <InlineMath math="p(z)" /> که از فرمول <strong>تابع چگالی احتمال (PDF)</strong> به دست می‌آید، احتمال نیست بلکه <em>تراکم یا شدت احتمال</em> در اطراف نقطه <InlineMath math="z" /> است (حتی می‌تواند از ۱ بزرگ‌تر شود وقتی <InlineMath math="\sigma" /> خیلی کوچک باشد)، و این <em>مساحت زیر منحنی</em> بین دو نقطه است که احتمال واقعی رخ دادن در آن بازه را می‌دهد.
        </p>

        <GaussianDistPlot />

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          مدل احتمالاتی رگرسیون خطی
        </h2>
        <p>
          اکنون می‌توانیم دنیای واقعی را خیلی تمیز مدل کنیم: فرض می‌کنیم خروجی واقعی <InlineMath math="y^{(i)}" /> از جمع شدن پیش‌بینی خطی مدل با یک جمله خطای تصادفی یا <strong>نویز (Noise)</strong> به نام <InlineMath math="\epsilon^{(i)}" /> به دست می‌آید:
        </p>

        <MathBlock math="y^{(i)} = \theta^T x^{(i)} + \epsilon^{(i)}, \qquad \epsilon^{(i)} \stackrel{\text{iid}}{\sim} \mathcal{N}(0, \sigma^2)" />

        <p>چرا این مفروضات را می‌گذاریم؟</p>
        <ul className="list-disc pr-6 space-y-2">
          <li>
            <strong>چرا نویز اضافه می‌شود؟</strong> تا اثر عوامل اندازه‌گیری‌نشده (مثل طبقه، نور، سلیقه خریدار یا خطای ثبت قیمت) را که در بردار ویژگی‌های <InlineMath math="x^{(i)}" /> وجود ندارند، مدل کنیم؛ به همین دلیل خروجی واقعی دقیقاً روی خط قرار نمی‌گیرد.
          </li>
          <li>
            <strong>چرا میانگین نویز صفر فرض می‌شود؟</strong> اگر میانگین خطاهای تصادفی غیرصفر (مثلاً همیشه <InlineMath math="+0.5" />) بود، می‌توانستیم آن مقدار ثابت را به <InlineMath math="\theta_0" /> اضافه کنیم تا خطاهای باقی‌مانده میانگین صفر داشته باشند.
          </li>
          <li>
            <strong>واریانس <InlineMath math="\sigma^2" /> چه مفهومی دارد؟</strong> نشان می‌دهد داده‌ها چقدر حول خط اصلی پراکنده هستند (شدت نویز).
          </li>
          <li>
            <strong>IID بودن یعنی چه؟</strong> یعنی خطای یک خانه مستقل از خطای خانه دیگر است و همه خانه‌ها میزان پراکندگی مشابهی (<InlineMath math="\sigma^2" /> یکسان) دارند.
          </li>
        </ul>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          استخراج توزیع شرطی خروجی <InlineMath math="y^{(i)} \mid x^{(i)}; \theta" />
        </h2>
        <p>
          اگر <InlineMath math="x^{(i)}" /> و <InlineMath math="\theta" /> مشخص باشند، مقدار <InlineMath math="\theta^T x^{(i)}" /> یک عدد ثابت است. وقتی یک عدد ثابت را به یک متغیر گوسی با میانگین <InlineMath math="0" /> و واریانس <InlineMath math="\sigma^2" /> اضافه می‌کنیم، توزیع فقط به اندازه آن عدد ثابت شیفت پیدا می‌کند و واریانسش هیچ تغییری نمی‌کند! پس توزیع شرطی خروجی برابر است با:
        </p>

        <MathBlock math="y^{(i)} \mid x^{(i)}; \, \theta \sim \mathcal{N}\left(\theta^T x^{(i)}, \; \sigma^2\right)" />
        <MathBlock
          math="p\left(y^{(i)} \mid x^{(i)}; \, \theta\right) = \frac{1}{\sigma\sqrt{2\pi}} \exp\left( -\frac{\left(y^{(i)} - \theta^T x^{(i)}\right)^2}{2\sigma^2} \right)"
          caption="تابع چگالی احتمال شرطی خروجی: مرکز توزیع دقیقاً روی پیش‌بینی مدل θᵀx قرار دارد"
        />

        <ConditionalGaussianRegressionPlot />
      </div>
    ),
    summaryPoints: [
      <>توزیع گوسی با میانگین <InlineMath math="\mu" /> (مرکز قله) و انحراف معیار <InlineMath math="\sigma" /> (پهنای زنگوله) مشخص می‌شود و مساحت کل زیر آن برابر ۱ است.</>,
      <>مقدار <InlineMath math="p(z)" /> در تابع پیوسته «چگالی احتمال» است، نه خود احتمال؛ احتمال واقعی از مساحت زیر منحنی در یک بازه به دست می‌آید.</>,
      <>در مدل احتمالاتی رگرسیون فرض می‌کنیم <InlineMath math="y^{(i)} = \theta^T x^{(i)} + \epsilon^{(i)}" /> که نویز <InlineMath math="\epsilon^{(i)}" /> دارای توزیع مستقل <InlineMath math="\mathcal{N}(0, \sigma^2)" /> است.</>,
      <>در نتیجه، خروجی شرطی دارای توزیع گوسی <InlineMath math="y^{(i)} \mid x^{(i)}; \theta \sim \mathcal{N}(\theta^T x^{(i)}, \sigma^2)" /> است که مرکز آن روی خط رگرسیون قرار دارد.</>,
    ],
  },
  {
    id: 'why-least-squares',
    number: 14,
    title: 'چرا از Least Squares استفاده می‌کنیم؟',
    groupId: 'probabilistic-ml',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <p>
          اکنون به نقطه اوج و پیوند زیبای دو بخش اصلی این کتاب می‌رسیم. در فصل ۵ با شهود هندسی، تابع هزینه مربعات خطا (<InlineMath math="J(\theta)" />) را تعریف کردیم. در دو فصل اخیر، بدون هیچ اشاره‌ای به مربعات خطا، فقط یک مدل احتمالاتی با نویز گوسی و روش بیشینه درستنمایی (MLE) ساختیم. حال ببینیم وقتی روش MLE را روی مدل رگرسیون گوسی پیاده می‌کنیم، چه فرمولی ظاهر می‌شود!
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          گام اول: ساخت تابع Likelihood تحت مفروضات گوسی
        </h2>
        <p>
          فرض می‌کنیم خطاها (<InlineMath math="\epsilon^{(i)}" />) مستقل و هم‌توزیع (IID) با توزیع گوسی، میانگین صفر و واریانس مشترک مثبت <InlineMath math="\sigma^2 > 0" /> هستند. با توجه به نتیجه فصل قبل، چگالی شرطی هر نمونه را می‌دانیم و چون نمونه‌ها مستقل هستند، تابع درستنمایی کل دیتاست برابر حاصل‌ضرب آن‌هاست:
        </p>

        <MathBlock math="L(\theta) = \prod_{i=1}^{m} p\left(y^{(i)} \mid x^{(i)}; \, \theta\right) = \prod_{i=1}^{m} \frac{1}{\sigma\sqrt{2\pi}} \exp\left( -\frac{\left(y^{(i)} - \theta^T x^{(i)}\right)^2}{2\sigma^2} \right)" />

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          گام دوم: استخراج مرحله‌به‌مرحله Log-Likelihood
        </h2>
        <p>
          برای راحت‌تر شدن کار و جلوگیری از خطاهای عددی، از طرفین لگاریتم طبیعی می‌گیریم (<InlineMath math="\ell(\theta) = \log L(\theta)" />):
        </p>

        <p><strong>مرحله ۱ (تبدیل حاصل‌ضرب به مجموع):</strong> با استفاده از <InlineMath math="\log \prod a_i = \sum \log a_i" /> داریم:</p>
        <MathBlock math="\ell(\theta) = \sum_{i=1}^{m} \log \left[ \frac{1}{\sigma\sqrt{2\pi}} \exp\left( -\frac{\left(y^{(i)} - \theta^T x^{(i)}\right)^2}{2\sigma^2} \right) \right]" />

        <p><strong>مرحله ۲ (جداسازی اجزای ضرب درون لگاریتم):</strong> چون <InlineMath math="\log(A \cdot B) = \log A + \log B" /> است:</p>
        <MathBlock math="\ell(\theta) = \sum_{i=1}^{m} \left[ \log\left(\frac{1}{\sigma\sqrt{2\pi}}\right) + \log \exp\left( -\frac{\left(y^{(i)} - \theta^T x^{(i)}\right)^2}{2\sigma^2} \right) \right]" />

        <p><strong>مرحله ۳ (ساده کردن log و exp):</strong> لگاریتم طبیعی معکوس تابع نمایی <InlineMath math="\exp" /> است (<InlineMath math="\log(\exp(u)) = u" />):</p>
        <MathBlock math="\ell(\theta) = \sum_{i=1}^{m} \left[ \log\left(\frac{1}{\sigma\sqrt{2\pi}}\right) - \frac{\left(y^{(i)} - \theta^T x^{(i)}\right)^2}{2\sigma^2} \right]" />

        <p><strong>مرحله ۴ (خارج کردن ضرایب ثابت از مجموع):</strong> جمله اول به <InlineMath math="i" /> وابسته نیست، پس جمع زدن <InlineMath math="m" /> بار آن می‌شود <InlineMath math="m" /> برابر خودش. در جمله دوم نیز ضریب ثابت <InlineMath math="\frac{1}{2\sigma^2}" /> را از علامت <InlineMath math="\sum" /> بیرون می‌آوریم:</p>
        <MathBlock
          math="\ell(\theta) = m \log\frac{1}{\sigma\sqrt{2\pi}} - \frac{1}{2\sigma^2} \sum_{i=1}^{m} \left(y^{(i)} - \theta^T x^{(i)}\right)^2"
          caption="فرمول نهایی Log-Likelihood برای رگرسیون خطی با نویز گوسی"
        />

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          گام سوم: چرا بیشینه‌سازی درستنمایی معادل کمینه‌سازی Least Squares است؟
        </h2>
        <p>
          به فرمول به دست آمده با دقت نگاه کنید. هدف ما پیدا کردن بردار <InlineMath math="\theta" /> است که <InlineMath math="\ell(\theta)" /> را <strong>بیشینه</strong> کند (برای یک <InlineMath math="\sigma" /> ثابت و مثبت):
        </p>
        <ul className="list-disc pr-6 space-y-2">
          <li>
            جمله اول (<InlineMath math="m \log\frac{1}{\sigma\sqrt{2\pi}}" />) اصلاً به <InlineMath math="\theta" /> وابسته نیست! یک عدد ثابت است و در بهینه‌سازی نسبت به <InlineMath math="\theta" /> هیچ نقشی ندارد.
          </li>
          <li>
            جمله دوم دارای یک <strong>علامت منفی</strong> و یک ضریب مثبت ثابت <InlineMath math="\frac{1}{2\sigma^2}" /> است. هر وقت یک عدد ثابت را منهای یک عبارت مثبت کنیم، بیشترین مقدار کل زمانی رخ می‌دهد که آن عبارت منفی‌شده <em>کمترین مقدار ممکن</em> را داشته باشد!
          </li>
        </ul>
        <p>
          بنابراین، بیشینه‌سازی <InlineMath math="\ell(\theta)" /> نسبت به <InlineMath math="\theta" /> دقیقاً معادل <strong>کمینه‌سازی</strong> مجموع مربعات خطا، و با تقسیم بر <InlineMath math="m" /> دقیقاً معادل کمینه‌سازی همان تابع هزینه معروف فصل ۵ است:
        </p>

        <MathBlock
          math="\arg\max_\theta \ell(\theta) \;=\; \arg\min_\theta \frac{1}{2} \sum_{i=1}^{m} \left(y^{(i)} - \theta^T x^{(i)}\right)^2 \;=\; \arg\min_\theta J(\theta)"
          caption="پیوند نهایی MLE با تابع هزینه J(θ) = (1/2m) Σ (y⁽ⁱ⁾ - θᵀx⁽ⁱ⁾)²"
        />

        <p>
          (توجه کنید که چون <InlineMath math="(a - b)^2 = (b - a)^2" />، تفاوتی ندارد بنویسیم <InlineMath math="y^{(i)} - \theta^T x^{(i)}" /> یا <InlineMath math="h_\theta(x^{(i)}) - y^{(i)}" />؛ هر دو دقیقاً یک عدد مثبت واحد می‌سازند.)
        </p>

        <LeastSquaresEquivPlot />

        <div className="rounded-xl border border-stone-200 bg-white p-5 text-[16px] text-stone-800 leading-8">
          <strong>نکته علمی و محدوده اعتبار این نتیجه:</strong> این هم‌ارزی زیبا میان کمینه‌سازی مربعات خطا و بیشینه‌سازی درستنمایی <em>فقط تحت مفروضات مشخصی</em> برقرار است: اینکه خطاها مستقل و هم‌توزیع (IID) باشند، میانگین صفر و واریانس ثابت داشته باشند و از <strong>توزیع گوسی</strong> پیروی کنند. اگر در یک مسئله دیگر فرض کنیم خطاها توزیع لاپلاس دارند (به‌جای توان دو، قدر مطلق در نما ظاهر می‌شود) یا مسئله دسته‌بندی برنولی است، دیگر تابع هزینه مربعات خطا به دست نمی‌آید و نباید این نتیجه را بدون شرط به همه مدل‌های آماری تعمیم داد.
        </div>
      </div>
    ),
    summaryPoints: [
      <>با گرفتن لگاریتم از درستنمایی گوسی، جمله اول به <InlineMath math="\theta" /> وابسته نیست و جمله دوم منفی مجموع مربعات خطاست.</>,
      <>بنابراین برای واریانس ثابت <InlineMath math="\sigma^2" />، بیشینه‌سازی Log-Likelihood دقیقاً معادل کمینه‌سازی تابع هزینه <InlineMath math="J(\theta)" /> است.</>,
      <>این هم‌ارزی تنها تحت مفروضات نویز گوسی مستقل با میانگین صفر و واریانس مشترک برقرار است و در مدل‌های دیگر لزوماً صادق نیست.</>,
    ],
  },
];
