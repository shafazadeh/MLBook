import React from 'react';
import { Lesson } from './types';
import { InlineMath, MathBlock } from '../components/MathText';
import { MathHint } from '../components/MathHint';
import { CheatSheetCardDeck } from '../components/CheatSheetCardDeck';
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
          در درس‌های اول، تابع هزینه مربعات خطا را به صورت شهودی تعریف کردیم: گفتیم «بیایید خطاها را به توان دو برسانیم چون علامت منفی را حذف می‌کند و خطاهای بزرگ را بیشتر جریمه می‌کند!» اما آیا انتخاب توان دو فقط یک سلیقه ریاضی بود، یا یک دلیل عمیق آماری پشت آن پنهان است؟ برای فهمیدن پاسخ این سؤال، باید سه درس آخر را با نگاهی آرام و از پایه به دنیای احتمال و آمار اختصاص دهیم.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          مفاهیم پایه: احتمال، استقلال و علامت حاصل‌ضرب
        </h2>
        <ul className="list-disc pr-6 space-y-2.5">
          <li>
            <strong>احتمال (Probability):</strong> عددی بین <InlineMath math="0" /> (غیرممکن) تا <InlineMath math="1" /> (قطعی) که شانس رخ دادن یک اتفاق تصادفی را نشان می‌دهد. اگر یک سکه سالم داشته باشیم، احتمال شیر آمدن <InlineMath math="0.5" /> و احتمال خط آمدن <InlineMath math="1 - 0.5 = 0.5" /> است.
          </li>
          <li>
            <strong>استقلال نمونه‌ها (Independence):</strong> دو اتفاق زمانی مستقل هستند که رخ دادن یکی هیچ تأثیری روی شانس رخ دادن دیگری نگذارد. وقتی یک سکه را ۴ بار پرتاب می‌کنیم، پرتاب دوم هیچ حافظه‌ای از پرتاب اول ندارد! یک قانون مهم احتمال می‌گوید: اگر اتفاق‌ها مستقل باشند، احتمال رخ دادن هم‌زمان آن‌ها برابر <strong>حاصل‌ضرب</strong> احتمال تک‌تک آن‌هاست (مثلاً شانس دو بار شیر آمدن پیاپی با سکه سالم برابر است با <InlineMath math="0.5 \times 0.5 = 0.25" />).
          </li>
          <li>
            <strong>تفاوت <InlineMath math="\sum" /> و <InlineMath math="\prod" />:</strong> همان‌طور که علامت سیگما (<InlineMath math="\sum_{i=1}^{m} a_i = a_1 + a_2 + \cdots + a_m" />) برای <em>جمع زدن</em> به کار می‌رود، علامت پی بزرگ (<InlineMath math="\prod_{i=1}^{m} a_i = a_1 \times a_2 \times \cdots \times a_m" />) دقیقاً همان کار را برای <em>ضرب کردن</em> جملات در یکدیگر انجام می‌دهد.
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
        <div className="rounded-xl border border-stone-200 bg-white p-5 text-[15px] text-stone-800 leading-8">
          <strong>هشدار علمی مهم:</strong> درستنمایی (<InlineMath math="L(\theta)" />) را به عنوان «احتمال درست بودن پارامتر <InlineMath math="\theta" />» تفسیر نکنید! جمع مقادیر <InlineMath math="L(\theta)" /> روی همه <InlineMath math="\theta" /> ها لزوماً برابر ۱ نمی‌شود؛ درستنمایی فقط نشان می‌دهد <em>اگر</em> مقدار پارامتر برابر <InlineMath math="\theta" /> باشد، شانس تولید شدن داده‌های فعلی چقدر بوده است.
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          مثال حل‌شده پرتاب سکه و یافتن بیشینه درستنمایی (MLE)
        </h2>
        <p>
          فرض کنید یک سکه (که ممکن است سالم یا تقلبی باشد) را ۴ بار به صورت مستقل پرتاب کرده‌ایم و نتیجه شده: <strong>۳ بار شیر و ۱ بار خط</strong>. می‌خواهیم پارامتر مجهول <InlineMath math="\theta" /> (احتمال شیر آمدن این سکه) را تخمین بزنیم.
        </p>
        <p>
          احتمال هر بار شیر آمدن برابر <InlineMath math="\theta" /> و احتمال خط آمدن برابر <InlineMath math="1 - \theta" /> است. چون پرتاب‌ها مستقل‌اند، احتمال مشاهده این ترتیب خاص (مثلاً شیر، شیر، شیر، خط) برابر حاصل‌ضرب احتمالات است؛ پس تابع درستنمایی به صورت زیر نوشته می‌شود:
        </p>

        <MathBlock
          math="L(\theta) = \theta \cdot \theta \cdot \theta \cdot (1 - \theta) = \theta^3 (1 - \theta)"
          caption="تابع درستنمایی برای ۳ شیر و ۱ خط در ۴ پرتاب مستقل"
        />

        <p>
          ایده روش <strong>تخمین بیشینه درستنمایی (Maximum Likelihood Estimation · MLE)</strong> بسیار ساده و طبیعی است: «بهترین مقدار برای <InlineMath math="\theta" /> آن مقداری است که مشاهده داده‌های واقعی ما را تا حد ممکن محتمل کند». به عبارت ریاضی، دنبال نقطه‌ای می‌گردیم که <InlineMath math="L(\theta)" /> را بیشینه کند (نماد{' '}
          <MathHint
            title="نماد arg max یعنی چه؟"
            explanation={
              <>
                تفاوت <InlineMath math="\max" /> و <InlineMath math="\arg\max" />: اگر بیشترین ارتفاع یک کوه ۵۰۰۰ متر در نقطه <InlineMath math="x=3" /> باشد، <InlineMath math="\max" /> برابر ۵۰۰۰ (خود ارتفاع) است، اما <InlineMath math="\arg\max" /> برابر ۳ (مکان یا ورودی‌ای که قله را ساخته) است! در ML ما دنبال خودِ پارامتر <InlineMath math="\theta" /> هستیم، پس از <InlineMath math="\arg\max" /> استفاده می‌کنیم.
              </>
            }
            mathTopicId="math-exp-log-prob"
            mathTopicLabel="نمایی، لگاریتم و مبانی احتمال"
          >
            <InlineMath math="\arg\max_\theta" />
          </MathHint>{' '}
          یعنی <em>آن مقدار از <InlineMath math="\theta" /> که تابع را به بیشترین مقدار می‌رساند</em>):
        </p>
        <MathBlock math="\hat{\theta}_{\text{MLE}} = \arg\max_{\theta} L(\theta)" />

        <p>
          بیایید با{' '}
          <MathHint
            title="چرا در قله تابع، مشتق صفر می‌شود؟"
            explanation="در بالاترین نقطه یک قله (یا پایین‌ترین نقطه یک دره)، خط مماس بر نمودار کاملاً افقی می‌شود و شیب آن برابر صفر است. بنابراین برای پیدا کردن بیشینه یک تابع هموار، مشتق آن را مساوی صفر قرار می‌دهیم."
            mathTopicId="math-calculus-derivatives"
            mathTopicLabel="مشتق و نقاط بهینه"
          >
            مشتق‌گیری مرحله‌به‌مرحله
          </MathHint>{' '}
          قله این تابع را پیدا کنیم. ابتدا پرانتز را باز می‌کنیم:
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
          راه‌حل درخشان، گرفتن{' '}
          <MathHint
            title="یادآوری قوانین پایه لگاریتم طبیعی (ln / log)"
            explanation={
              <>
                <div className="space-y-1">
                  <div>۱) <InlineMath math="\log(A \cdot B) = \log A + \log B" /> (ضرب را به جمع تبدیل می‌کند)</div>
                  <div>۲) <InlineMath math="\log(A^k) = k \log A" /> (توان را به پشت می‌آورد)</div>
                  <div>۳) مشتق لگاریتم طبیعی برابر است با <InlineMath math="\frac{d}{d\theta}\log(\theta) = \frac{1}{\theta}" />.</div>
                </div>
              </>
            }
            mathTopicId="math-exp-log-prob"
            mathTopicLabel="نمایی، لگاریتم و مبانی احتمال"
          >
            لگاریتم طبیعی
          </MathHint>{' '}
          از تابع درستنمایی است که به آن <strong>Log-Likelihood</strong> می‌گوییم و با <InlineMath math="\ell(\theta)" /> نشان می‌دهیم:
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
          در واقعیت، حتی اگر قیمت خانه واقعاً یک رابطه خطی با متراژ داشته باشد، دو خانه کاملاً هم‌متراژ در یک خیابان هرگز قیمت کاملاً یکسانی ندارند؛ یکی طبقه بالاتری است، یکی نورگیر بهتری دارد و دیگری چانه‌زنی بهتری داشته است. به همین دلیل نقاط واقعی دقیقاً روی خط راست نمی‌نشینند، بلکه حول آن پراکنده می‌شوند. برای مدل کردن این پراکندگی با زبان احتمال، ابتدا ببینیم خودِ «توزیع گوسی» اصلاً یعنی چه و چرا همه جا ظاهر می‌شود.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          اصلاً «توزیع گوسی» یعنی چه و چرا شکل زنگوله دارد؟
        </h2>
        <p>
          فرض کنید قد ۱۰۰۰ فرد بزرگسال را اندازه می‌گیرید، یا خطای دماسنج اتاق را در ۵۰۰ روز ثبت می‌کنید، یا اختلاف قیمت واقعی خانه‌های ۱۰۰ متری را با خط میانگینشان مقایسه می‌کنید. چه الگویی می‌بینید؟
        </p>
        <ul className="list-disc pr-6 space-y-2">
          <li>
            بیشتر اندازه‌ها نزدیک یک مقدار مرکزی (مثلاً میانگین <InlineMath math="\mu" />) جمع شده‌اند.
          </li>
          <li>
            کمی کمتر از آن‌ها، اندکی بالاتر یا پایین‌تر از میانگین هستند (به صورت تقریباً متقارن در چپ و راست).
          </li>
          <li>
            مقادیر خیلی پرت و دور از مرکز (مثلاً دو برابر میانگین یا نصف آن) بسیار نادر هستند.
          </li>
        </ul>
        <p>
          اگر نمودار فراوانی این داده‌ها را رسم کنید، یک منحنی متقارن شبیه <strong>زنگوله (Bell Curve)</strong> می‌سازد. به این الگوی ریاضیِ زنگوله‌ای، <strong>توزیع گوسی (Gaussian Distribution)</strong> یا <strong>توزیع نرمال (Normal Distribution)</strong> می‌گویند (به افتخار ریاضی‌دان مشهور، کارل فریدریش گاوس).
        </p>
        <p>
          <strong>اما چرا در طبیعت و یادگیری ماشین این‌قدر زیاد به توزیع گوسی برمی‌خوریم؟</strong> چون خطای قیمت یک خانه یا خطای یک حسگر، معمولاً ناشی از یک عامل تنها نیست؛ بلکه مجموع ده‌ها عامل کوچک و مستقل است (مثلاً طبقه واحد + رنگ دیوار + ترافیک کوچه + روحیه خریدار + خطای ثبت آگهی...). طبق یکی از شگفت‌انگیزترین قضایای ریاضی (<em>قضیه حد مرکزی</em>)، هرگاه تعداد زیادی عامل کوچک و مستقل با هم جمع شوند، اثرهای مثبت و منفی بیشترشان همدیگر را نزدیک صفر خنثی می‌کنند و توزیع مجموع آن‌ها ناگزیر شکل زنگوله‌ای <strong>گوسی</strong> می‌گیرد!
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          چهار مفهوم کلیدی آماری برای خواندن نمودار گوسی
        </h2>
        <ul className="list-disc pr-6 space-y-2.5">
          <li>
            <strong>متغیر تصادفی (Random Variable):</strong> متغیری که مقدار عددی آن از پیش قطعی نیست و حاصل یک پدیده تصادفی است (مثل خطای قیمت‌گذاری یک خانه خاص).
          </li>
          <li>
            <strong>میانگین (Mean: <InlineMath math="\mu" />):</strong> مرکز ثقل توزیع که قله زنگوله دقیقاً روی آن قرار می‌گیرد. تغییر <InlineMath math="\mu" /> کل زنگوله را به چپ یا راست جابه‌جا می‌کند.
          </li>
          <li>
            <strong>
              <MathHint
                title="تفاوت واریانس (σ²) و انحراف معیار (σ)"
                explanation={
                  <>
                    <div className="space-y-1">
                      <div><strong>واریانس (<InlineMath math="\sigma^2" />):</strong> میانگین مجذور فاصله داده‌ها از میانگین است (<InlineMath math="\frac{1}{m}\sum(z^{(i)}-\mu)^2" />). به دلیل توان ۲، واحدش مربع واحد اصلی است (مثلاً متر مربع به جای متر).</div>
                      <div><strong>انحراف معیار (<InlineMath math="\sigma" />):</strong> ریشه دوم واریانس است تا دوباره هم‌واحد با خود داده‌ها شود و پهنای زنگوله را با مقیاس واقعی نشان دهد.</div>
                    </div>
                  </>
                }
                mathTopicId="math-sigma-product"
                mathTopicLabel="میانگین، واریانس و انحراف معیار"
              >
                واریانس (<InlineMath math="\sigma^2" />) و انحراف معیار (<InlineMath math="\sigma" />)
              </MathHint>
              :
            </strong> معیار میزان پراکندگی یا پهنای زنگوله. اگر <InlineMath math="\sigma" /> کوچک باشد زنگوله باریک و بلند است (داده‌ها نزدیک مرکز جمع‌اند)؛ و اگر <InlineMath math="\sigma" /> بزرگ باشد زنگوله پهن و کوتاه می‌شود (پراکندگی و نویز زیاد است).
          </li>
          <li>
            <strong>استقلال و هم‌توزیعی (IID):</strong> مخفف Independent and Identically Distributed؛ یعنی هر نمونه مستقل از بقیه نمونه‌ها رخ داده و همه نمونه‌ها از یک زنگوله یکسان (با <InlineMath math="\sigma^2" /> مشترک) بیرون آمده‌اند.
          </li>
        </ul>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          کالبدشکافی فرمول گوسی و تفاوت چگالی (PDF) با احتمال
        </h2>
        <p>
          ریاضی‌دان‌ها شکل آن زنگوله متقارن را با این فرمول توصیف می‌کنند (نگران ظاهرش نباشید، الان تک‌تک اجزایش را به فارسی ساده باز می‌کنیم!):
        </p>

        <MathBlock
          math="p(z) = \frac{1}{\sigma \sqrt{2\pi}} \exp\left( -\frac{(z - \mu)^2}{2\sigma^2} \right)"
          caption="تابع چگالی احتمال (PDF) توزیع گوسی با میانگین μ و واریانس σ²"
        />

        <p>هر بخش این فرمول یک وظیفه ساده و روشن دارد:</p>
        <ul className="list-disc pr-6 space-y-2.5">
          <li>
            <strong>بخش فاصله <InlineMath math="(z - \mu)^2" />:</strong> فاصله نقطه <InlineMath math="z" /> را تا مرکز زنگوله (<InlineMath math="\mu" />) اندازه می‌گیرد و به توان دو می‌رساند تا چه به راست بروید و چه به چپ، فاصله همیشه مثبت و متقارن حساب شود.
          </li>
          <li>
            <strong>بخش زنگوله‌ساز <InlineMath math="\exp(-\dots)" />:</strong> نماد{' '}
            <MathHint
              title="تابع نمایی exp(u) یعنی چه؟"
              explanation={
                <>
                  <InlineMath math="\exp(u)" /> همان <InlineMath math="e^u" /> است که در آن <InlineMath math="e \approx 2.718" /> عدد نپر است. برای اعداد منفی مثل <InlineMath math="e^{-u}" />، در <InlineMath math="u=0" /> مقدارش ۱ است و هرچه <InlineMath math="u" /> بزرگ‌تر شود، خیلی سریع و نرم به سمت صفر پایین می‌آید (اما هیچ‌وقت منفی نمی‌شود!).
                </>
              }
              mathTopicId="math-exp-log-prob"
              mathTopicLabel="تابع نمایی (exp) و لگاریتم"
            >
              <InlineMath math="\exp(u) = e^u" />
            </MathHint>{' '}
            با علامت منفی، همان منحنی زنگوله‌ای را می‌سازد! وقتی دقیقاً روی میانگین باشید (<InlineMath math="z = \mu" />)، توان صفر می‌شود و <InlineMath math="e^0 = 1" /> (اوج قله) را می‌سازد؛ هرچه از مرکز دورتر شوید، توان منفی بزرگ‌تر می‌شود و ارتفاع منحنی به سرعت افت می‌کند تا به صفر نزدیک شود.
          </li>
          <li>
            <strong>تقسیم بر <InlineMath math="2\sigma^2" />:</strong> اگر پراکندگی داده‌ها (<InlineMath math="\sigma" />) زیاد باشد، تقسیم فاصله بر <InlineMath math="2\sigma^2" /> باعث می‌شود افت منحنی آرام‌تر شود و زنگوله پهن‌تر گردد.
          </li>
          <li>
            <strong>ضریب <InlineMath math="\frac{1}{\sigma\sqrt{2\pi}}" />:</strong> در قوانین احتمال، <em>مساحت کل</em> زیر نمودار توزیع همیشه باید دقیقاً برابر با <InlineMath math="1" /> (صد درصد) باشد. اگر فقط <InlineMath math="\exp(\dots)" /> را بکشیم، مساحت زیرش برابر <InlineMath math="\sigma\sqrt{2\pi}" /> می‌شود؛ پس برای اینکه مساحت دقیقاً <InlineMath math="1" /> شود، فرمول را به این عدد ثابت تقسیم کرده‌اند!
          </li>
        </ul>
        <p>
          <strong>یک نکته بسیار ظریف (تفاوت احتمال و چگالی احتمال):</strong> در متغیرهای پیوسته (مثل قد یا قیمت)، احتمال اینکه قد یک نفر دقیقاً برابر با <InlineMath math="175.000000\dots" /> سانتی‌متر شود، صفر است! مقدار <InlineMath math="p(z)" /> که از فرمول <strong>تابع چگالی احتمال (PDF)</strong> به دست می‌آید، <em>احتمال</em> نیست بلکه <em>تراکم احتمال</em> (ارتفاع منحنی) در اطراف <InlineMath math="z" /> است (و حتی وقتی زنگوله خیلی باریک باشد می‌تواند از ۱ هم بیشتر شود!). در اینجا این <strong>مساحت زیر منحنی</strong> بین دو نقطه (مثلاً بین ۱۷۴ تا ۱۷۶ سانتی‌متر) است که احتمال واقعی رخ دادن را نشان می‌دهد.
        </p>

        <GaussianDistPlot />

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          مدل احتمالاتی رگرسیون خطی: پیوند خط راست با زنگوله گوسی
        </h2>
        <p>
          حالا می‌توانیم پراکنده بودن نقاط حول خط رگرسیون را با زبان احتمال مدل کنیم. فرض می‌کنیم قیمت واقعی <InlineMath math="y^{(i)}" /> از جمع شدن پیش‌بینی خطی مدل (درس ۸) با یک خطای تصادفی یا <strong>نویز (Noise)</strong> به نام <InlineMath math="\epsilon^{(i)}" /> ساخته می‌شود:
        </p>

        <MathBlock math="y^{(i)} = \theta^T x^{(i)} + \epsilon^{(i)}, \qquad \epsilon^{(i)} \stackrel{\text{iid}}{\sim} \mathcal{N}(0, \sigma^2)" />

        <p>چرا برای خطای <InlineMath math="\epsilon^{(i)}" /> توزیع گوسی با میانگین صفر (<InlineMath math="\mathcal{N}(0, \sigma^2)" />) در نظر می‌گیریم؟</p>
        <ul className="list-disc pr-6 space-y-2">
          <li>
            <strong>چرا نویز اضافه می‌شود؟</strong> تا اثر تمام ویژگی‌های ثبت‌نشده (مثل طبقه، نور، سلیقه خریدار یا خطای ثبت قیمت) که در بردار <InlineMath math="x^{(i)}" /> نیستند را مدل کنیم.
          </li>
          <li>
            <strong>چرا میانگین نویز صفر است؟</strong> اگر خطاهای تصادفی یک سوگیری ثابت (مثلاً همیشه <InlineMath math="+0.5" />) داشتند، آن عدد ثابت می‌توانست جذب عرض از مبدأ <InlineMath math="\theta_0" /> شود تا میانگین خطاهای باقی‌مانده صفر گردد.
          </li>
          <li>
            <strong>چرا گوسی و IID؟</strong> چون این خطا حاصل جمع عوامل کوچک و مستقل است (گوسی) و خطای یک خانه به خانه دیگر ربطی ندارد و همگی شدت پراکندگی مشابهی (<InlineMath math="\sigma^2" />) دارند (IID).
          </li>
        </ul>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          استخراج توزیع شرطی خروجی مدل بر اساس ورودی و پارامترها
        </h2>
        <p>
          اگر ورودی <InlineMath math="x^{(i)}" /> و پارامتر{' '}
          <MathHint
            title="یادآوری نمایش برداری فرضیه خطی"
            explanation={
              <>
                <InlineMath math="\theta^T x^{(i)} = \theta_0 + \theta_1 x_1^{(i)} + \dots + \theta_n x_n^{(i)}" />؛ وقتی <InlineMath math="x^{(i)}" /> و <InlineMath math="\theta" /> مشخص باشند، این عبارت یک عدد ثابت است.
              </>
            }
            lessonId="multiple-linear-regression"
            lessonLabel="رگرسیون خطی با چند ویژگی"
          >
            <InlineMath math="\theta^T x^{(i)}" />
          </MathHint>{' '}
          را بدانیم، اضافه کردن یک عدد ثابت به متغیر گوسی <InlineMath math="\epsilon^{(i)} \sim \mathcal{N}(0, \sigma^2)" /> فقط مرکز زنگوله را از <InlineMath math="0" /> به روی عدد <InlineMath math="\theta^T x^{(i)}" /> منتقل می‌کند و پهنای زنگوله (<InlineMath math="\sigma^2" />) هیچ تغییری نمی‌کند! پس کافی است در فرمول گوسی به جای <InlineMath math="z" /> بگذاریم <InlineMath math="y^{(i)}" /> و به جای <InlineMath math="\mu" /> بگذاریم <InlineMath math="\theta^T x^{(i)}" />:
        </p>

        <MathBlock math="y^{(i)} \mid x^{(i)}; \, \theta \sim \mathcal{N}\left(\theta^T x^{(i)}, \; \sigma^2\right)" />
        <MathBlock
          math="p\left(y^{(i)} \mid x^{(i)}; \, \theta\right) = \frac{1}{\sigma\sqrt{2\pi}} \exp\left( -\frac{\left(y^{(i)} - \theta^T x^{(i)}\right)^2}{2\sigma^2} \right)"
          caption="تابع چگالی احتمال شرطی خروجی: مرکز زنگوله گوسی دقیقاً روی پیش‌بینی خطی مدل قرار دارد"
        />

        <ConditionalGaussianRegressionPlot />
      </div>
    ),
    summaryPoints: [
      <>توزیع گوسی (زنگوله‌ای) شکل طبیعی تجمع خطاهای مستقل کوچک حول میانگین <InlineMath math="\mu" /> است و پهنای آن با انحراف معیار <InlineMath math="\sigma" /> تعیین می‌شود.</>,
      <>مقدار <InlineMath math="p(z)" /> در متغیر پیوسته «چگالی احتمال» است، نه خود احتمال؛ احتمال واقعی از مساحت زیر زنگوله در یک بازه به دست می‌آید.</>,
      <>در مدل احتمالاتی رگرسیون فرض می‌کنیم <InlineMath math="y^{(i)} = \theta^T x^{(i)} + \epsilon^{(i)}" /> که نویز <InlineMath math="\epsilon^{(i)}" /> دارای توزیع مستقل <InlineMath math="\mathcal{N}(0, \sigma^2)" /> است.</>,
      <>در نتیجه، به ازای هر ورودی <InlineMath math="x^{(i)}" />، خروجی <InlineMath math="y^{(i)}" /> یک توزیع گوسی به مرکز <InlineMath math="\theta^T x^{(i)}" /> و واریانس <InlineMath math="\sigma^2" /> دارد.</>,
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
          اکنون به نقطه اوج و پیوند زیبای دو بخش اصلی این کتاب می‌رسیم. در درس پنجم با شهود هندسی، تابع هزینه مربعات خطا (<InlineMath math="J(\theta)" />) را تعریف کردیم. در دو درس اخیر، بدون هیچ اشاره‌ای به مربعات خطا، فقط یک مدل احتمالاتی با نویز گوسی و روش بیشینه درستنمایی (MLE) ساختیم. حال ببینیم وقتی روش MLE را روی مدل رگرسیون گوسی پیاده می‌کنیم، چه معجزه ریاضی رخ می‌دهد!
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          گام اول: ساخت تابع Likelihood تحت مفروضات گوسی
        </h2>
        <p>
          فرض می‌کنیم خطاها (<InlineMath math="\epsilon^{(i)}" />) مستقل و هم‌توزیع (IID) با{' '}
          <MathHint
            title="یادآوری توزیع گوسی شرطی"
            explanation={
              <>
                در درس قبل دیدیم اگر نویز <InlineMath math="\epsilon^{(i)} \sim \mathcal{N}(0, \sigma^2)" /> باشد، خروجی <InlineMath math="y^{(i)}" /> حول <InlineMath math="\theta^T x^{(i)}" /> توزیع زنگوله‌ای گوسی دارد.
              </>
            }
            lessonId="probabilistic-linear-regression"
            lessonLabel="تفسیر احتمالاتی رگرسیون خطی"
          >
            توزیع گوسی
          </MathHint>
          ، میانگین صفر و واریانس مشترک مثبت <InlineMath math="\sigma^2 > 0" /> هستند. چون نمونه‌ها مستقل‌اند، درستنمایی کل <InlineMath math="m" /> نمونه برابر حاصل‌ضرب چگالی شرطی آن‌هاست:
        </p>

        <MathBlock math="L(\theta) = \prod_{i=1}^{m} p\left(y^{(i)} \mid x^{(i)}; \, \theta\right) = \prod_{i=1}^{m} \frac{1}{\sigma\sqrt{2\pi}} \exp\left( -\frac{\left(y^{(i)} - \theta^T x^{(i)}\right)^2}{2\sigma^2} \right)" />

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          گام دوم: استخراج مرحله‌به‌مرحله Log-Likelihood
        </h2>
        <p>
          همان‌طور که در{' '}
          <MathHint
            title="چرا به جای L(θ) از Log-Likelihood استفاده می‌کنیم؟"
            explanation="لگاریتم یک تابع اکیداً صعودی است؛ بنابراین مکان بیشینه (argmax) را تغییر نمی‌دهد، اما حاصل‌ضرب پیچیده را به جمع ساده تبدیل کرده و خطای Underflow را از بین می‌برد."
            lessonId="probability-and-mle"
            lessonLabel="احتمال و بیشینه‌سازی درستنمایی (MLE)"
          >
            درس ۱۲
          </MathHint>{' '}
          دیدیم، برای راحت‌تر شدن محاسبات از طرفین لگاریتم طبیعی می‌گیریم (<InlineMath math="\ell(\theta) = \log L(\theta)" />):
        </p>

        <p><strong>مرحله ۱ (تبدیل حاصل‌ضرب به مجموع):</strong> با استفاده از <InlineMath math="\log \prod a_i = \sum \log a_i" /> داریم:</p>
        <MathBlock math="\ell(\theta) = \sum_{i=1}^{m} \log \left[ \frac{1}{\sigma\sqrt{2\pi}} \exp\left( -\frac{\left(y^{(i)} - \theta^T x^{(i)}\right)^2}{2\sigma^2} \right) \right]" />

        <p><strong>مرحله ۲ (جداسازی اجزای ضرب درون لگاریتم):</strong> چون <InlineMath math="\log(A \cdot B) = \log A + \log B" /> است، کسر ثابت از <InlineMath math="\exp" /> جدا می‌شود:</p>
        <MathBlock math="\ell(\theta) = \sum_{i=1}^{m} \left[ \log\left(\frac{1}{\sigma\sqrt{2\pi}}\right) + \log \exp\left( -\frac{\left(y^{(i)} - \theta^T x^{(i)}\right)^2}{2\sigma^2} \right) \right]" />

        <p><strong>مرحله ۳ (حذف شدن log و exp):</strong> چون لگاریتم طبیعی و <InlineMath math="\exp" /> معکوس یکدیگرند (<InlineMath math="\log(\exp(u)) = u" />)، توان مستقیماً پایین می‌آید:</p>
        <MathBlock math="\ell(\theta) = \sum_{i=1}^{m} \left[ \log\left(\frac{1}{\sigma\sqrt{2\pi}}\right) - \frac{\left(y^{(i)} - \theta^T x^{(i)}\right)^2}{2\sigma^2} \right]" />

        <p><strong>مرحله ۴ (خارج کردن ثوابت از علامت سیگما):</strong> جمله اول به <InlineMath math="i" /> وابسته نیست، پس جمع زدن <InlineMath math="m" /> بار آن می‌شود <InlineMath math="m" /> برابر خودش. در جمله دوم نیز عدد ثابت <InlineMath math="\frac{1}{2\sigma^2}" /> را از علامت <InlineMath math="\sum" /> بیرون می‌آوریم:</p>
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
            جمله اول (<InlineMath math="m \log\frac{1}{\sigma\sqrt{2\pi}}" />) اصلاً شامل <InlineMath math="\theta" /> نیست! پس یک عدد ثابت است و در انتخاب بهترین <InlineMath math="\theta" /> هیچ تأثیری ندارد.
          </li>
          <li>
            جمله دوم دارای یک <strong>علامت منفی</strong> و ضریب مثبت ثابت <InlineMath math="\frac{1}{2\sigma^2}" /> است. هرگاه بخواهیم عبارتی به شکل <InlineMath math="(\text{ثابت}) - (\text{مقدار مثبت})" /> را بزرگ‌ترین مقدار ممکن کنیم، دقیقاً باید آن مقدار مثبت را به <em>کوچک‌ترین مقدار ممکن</em> برسانیم!
          </li>
        </ul>
        <p>
          بنابراین، بیشینه‌سازی <InlineMath math="\ell(\theta)" /> نسبت به <InlineMath math="\theta" /> دقیقاً معادل <strong>کمینه‌سازی</strong> مجموع مربعات خطا، و با تقسیم بر عدد ثابت و مثبت <InlineMath math="m" /> دقیقاً معادل کمینه‌سازی همان تابع هزینه معروف درس پنجم است:
        </p>

        <MathBlock
          math="\arg\max_\theta \ell(\theta) \;=\; \arg\min_\theta \frac{1}{2} \sum_{i=1}^{m} \left(y^{(i)} - \theta^T x^{(i)}\right)^2 \;=\; \arg\min_\theta J(\theta)"
          caption="پیوند نهایی بیشینه درستنمایی (MLE) با تابع هزینه مربعات خطا"
        />

        <p>
          (توجه کنید که چون <InlineMath math="(a - b)^2 = (b - a)^2" />، تفاوتی ندارد بنویسیم <InlineMath math="y^{(i)} - \theta^T x^{(i)}" /> یا <InlineMath math="h_\theta(x^{(i)}) - y^{(i)}" />؛ هر دو دقیقاً یک عدد مثبت واحد می‌سازند.)
        </p>

        <LeastSquaresEquivPlot />

        <div className="rounded-xl border border-stone-200 bg-white p-5 text-[15px] text-stone-800 leading-8">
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
  {
    id: 'probabilistic-ml-cheat-sheet',
    number: 104,
    title: 'Cheat Sheet: برگه تقلب تفسیر احتمالاتی، درستنمایی (MLE) و گاوسی',
    groupId: 'probabilistic-ml',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <div className="rounded-xl border border-violet-200 bg-violet-50/70 p-4 text-[15px] text-violet-950 leading-7">
          <strong>مرور سریع فصل چهارم (درس‌های ۱۲ تا ۱۴):</strong> تفاوت Probability و Likelihood، برآورد MLE و Log-Likelihood، کالبدشکافی PDF توزیع گوسی و اثبات هم‌ارزی MLE با Least Squares.
        </div>

        <div className="rounded-xl border-2 border-violet-300 bg-white p-5 space-y-2 shadow-xs">
          <div className="font-bold text-violet-900 text-base">ایده طلایی کل فصل</div>
          <p className="text-[15px]">
            انتخاب توان دو خطا در رگرسیون خطی تصادفی نیست! اگر خروجی با نویز <strong>مستقل و هم‌توزیع (IID) گوسی</strong> با میانگین صفر و واریانس ثابت مدل شود، بیشینه‌سازی لگاریتم درستنمایی دقیقاً معادل کمینه‌سازی <InlineMath math="J(\theta)" /> می‌شود.
          </p>
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۱. جدول جامع فرمول‌های احتمال و رگرسیون گوسی
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100 text-slate-800">
              <tr>
                <th className="border border-slate-200 px-3 py-2 text-right">مفهوم</th>
                <th className="border border-slate-200 px-3 py-2 text-right">فرمول کلیدی</th>
                <th className="border border-slate-200 px-3 py-2 text-right">نکته تحلیلی</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">درستنمایی سکه (برنولی)</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="L(\theta) = \theta^k (1-\theta)^{m-k} \implies \hat{\theta}_{\text{MLE}} = \frac{k}{m}" /></td>
                <td className="border border-slate-200 px-3 py-2">برای ۳ شیر و ۱ خط: <InlineMath math="L(\theta)=\theta^3(1-\theta)" /> و <InlineMath math="\hat{\theta}=0.75" /></td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">لگاریتم درستنمایی شرطی</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="\ell(\theta) = \log \prod_{i=1}^m p(y^{(i)}|x^{(i)};\theta) = \sum_{i=1}^m \log p(y^{(i)}|x^{(i)};\theta)" /></td>
                <td className="border border-slate-200 px-3 py-2">ضرب را به جمع می‌برد و مانع Numerical Underflow می‌شود</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">چگالی گوسی (PDF)</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="p(z) = \frac{1}{\sigma\sqrt{2\pi}}\exp\!\left(-\frac{(z-\mu)^2}{2\sigma^2}\right)" /></td>
                <td className="border border-slate-200 px-3 py-2">ضریب اول مساحت کل را ۱ می‌کند؛ <InlineMath math="p(z)" /> می‌تواند بزرگ‌تر از ۱ هم باشد</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">مدل نویزدار رگرسیون</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="y^{(i)} = \theta^T x^{(i)} + \epsilon^{(i)},\quad \epsilon^{(i)} \stackrel{\text{iid}}{\sim}\mathcal{N}(0,\sigma^2)" /></td>
                <td className="border border-slate-200 px-3 py-2">پس <InlineMath math="y^{(i)}\mid x^{(i)};\theta \sim \mathcal{N}(\theta^T x^{(i)}, \sigma^2)" /></td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">Log-Likelihood رگرسیون</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="\ell(\theta) = m\log\frac{1}{\sigma\sqrt{2\pi}} - \frac{1}{2\sigma^2}\sum_{i=1}^m(y^{(i)}-\theta^Tx^{(i)})^2" /></td>
                <td className="border border-slate-200 px-3 py-2">جمله اول ثابت است و بیشینه کردن جمله دوم معادل <InlineMath math="\arg\min_\theta J(\theta)" /> است</td>
              </tr>
            </tbody>
          </table>
        </div>

        <CheatSheetCardDeck
          cards={[
            {
              id: 'pr-1',
              category: 'مبانی احتمال',
              title: 'Probability در برابر Likelihood',
              summary: 'در Probability پارامتر ثابت است و احتمال داده‌های ممکن را می‌پرسیم؛ در Likelihood داده ثابت است و سازگاری پارامترهای مختلف را می‌سنجیم.',
              examTip: 'درستنمایی L(θ) احتمال درست بودن θ نیست و جمعش روی θ برابر ۱ نمی‌شود!',
            },
            {
              id: 'pr-2',
              category: 'بهینه‌سازی آماری',
              title: 'تفاوت max و arg max + صعودی بودن log',
              summary: 'در ML دنبال مکان قله یعنی خود θ هستیم (arg max). چون log اکیداً صعودی است، مکان قله در L(θ) و ℓ(θ) یکسان می‌ماند.',
            },
            {
              id: 'pr-3',
              category: 'مدل گوسی',
              title: 'چرا میانگین نویز صفر و توزیعش گوسی است؟',
              summary: 'طبق قضیه حد مرکزی جمع عوامل مستقل کوچک گوسی می‌شود؛ هر سوگیری ثابتی در نویز نیز جذب عرض از مبدأ θ₀ می‌شود تا میانگین نویز صفر بماند.',
            },
            {
              id: 'pr-4',
              category: 'حدود اعتبار',
              title: 'چه زمانی MLE معادل Least Squares نیست؟',
              summary: 'این هم‌ارزی مشروط به نویز IID گوسی با واریانس ثابت است؛ در نویز لاپلاس تابع هزینه قدر مطلق (MAE) و در برنولی Cross-Entropy به دست می‌آید.',
            },
          ]}
        />
      </div>
    ),
    summaryPoints: [
      <>در Likelihood داده ثابت و پارامتر متغیر است؛ با گرفتن لگاریتم (<InlineMath math="\ell(\theta)" />) مکان قله حفظ شده و از Underflow جلوگیری می‌شود.</>,
      <>تحت مدل <InlineMath math="y^{(i)} = \theta^T x^{(i)} + \epsilon^{(i)}" /> با <InlineMath math="\epsilon^{(i)} \stackrel{\text{iid}}{\sim} \mathcal{N}(0, \sigma^2)" />، برآورد MLE دقیقاً کمینه‌کننده تابع هزینه مربعات خطاست.</>,
    ],
  },
];
