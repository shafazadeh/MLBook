import React from 'react';
import { Lesson } from './types';
import { InlineMath, MathBlock } from '../components/MathText';
import { MathHint } from '../components/MathHint';
import { CheatSheetCardDeck } from '../components/CheatSheetCardDeck';
import {
  DensityHistogramParzenKnnLab,
  KnnClassificationVoronoiLab,
  DistanceMetricsAndWeightedKnnLab,
  KernelAndLocalLinearRegressionLab,
} from '../components/diagrams/InstanceBasedDiagrams';

export const part13Lessons: Lesson[] = [
  // ==================== LESSON 46 ====================
  {
    id: 'instance-based-density-histogram-parzen-kde-knn',
    number: 46,
    title: 'یادگیری مبتنی بر نمونه (ناپارامتری)، تخمین چگالی، پنجره Parzen، کرنل گوسی KDE، نفرین ابعاد و چگالی kNN',
    groupId: 'instance-based',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <div className="rounded-xl border border-purple-200 bg-purple-50/70 p-4 text-[15px] text-purple-950 leading-7">
          <strong>مسیر یادگیری بخش سیزدهم (بر اساس ۴۸ صفحه فایل 13-Instance-based، دانشگاه شریف، CE-717):</strong> به‌جای پیدا کردن یک فرمول کلی ثابت مانند رگرسیون خطی، در <strong>Instance-based Learning</strong> نمونه‌های شبیه به ورودی جدید را می‌یابیم و از روی آن‌ها طبقه‌بندی (رأی‌گیری)، رگرسیون (میانگین یا خط محلی) یا بدون برچسب، تخمین چگالی انجام می‌دهیم. (توجه: از صفحه ۳۲ به بعد شماره چاپ‌شده اسلاید یک واحد از شماره واقعی PDF جلوتر است).
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۱. مدل پارامتری در برابر ناپارامتری و نقشه‌راه روش‌ها (صفحات ۱ تا ۴)
        </h2>
        <p>
          در مدل‌های <strong>Parametric</strong> (مثل <InlineMath math="f(x)=w_0+w_1 x" />) تعداد پارامترها ثابت است و مستقل از تعداد داده‌ها می‌ماند. اما در مدل‌های <strong>Non-parametric</strong> (مثل kNN)، شکل مدل انعطاف‌پذیر است و با رشد داده‌ها می‌تواند رشد کند:
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100 text-slate-800">
              <tr>
                <th className="border border-slate-200 px-3 py-2 text-right">ویژگی</th>
                <th className="border border-slate-200 px-3 py-2 text-right">Parametric (مثال: Linear Regression)</th>
                <th className="border border-slate-200 px-3 py-2 text-right">Non-parametric (مثال: kNN)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">شکل مدل و حافظه</td><td className="border border-slate-200 px-3 py-1.5">خانواده مشخص با تعداد ثابت پارامتر (حافظه کمتر)</td><td className="border border-slate-200 px-3 py-1.5">انعطاف‌پذیر و وابسته به داده (حافظه بیشتر)</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">Training و Prediction</td><td className="border border-slate-200 px-3 py-1.5">برازش پارامترها در آموزش، سپس استفاده از ضرایب</td><td className="border border-slate-200 px-3 py-1.5">در kNN عمدتاً ذخیره داده/index و مقایسه با نمونه‌ها هنگام پیش‌بینی</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-[15px]">
          <strong>دقت علمی:</strong> Non-parametric به معنای «بدون پارامتر» نیست (مثلاً <InlineMath math="k" /> و <InlineMath math="h" /> ابرپارامترند و بعضی مدل‌های ناپارامتری مرحله آموزش واقعی دارند)؛ همچنین تمام توزیع‌های پارامتری تک‌قله‌ای نیستند (مثل Gaussian Mixture با تعداد مؤلفه ثابت). در طبقه‌بندی نیز یا به‌شکل <strong>Generative</strong> چگالی هر کلاس <InlineMath math="p(x\mid C_j)" /> را برآورد می‌کنیم یا به‌شکل <strong>Discriminative</strong> مستقیماً <InlineMath math="P(C_j\mid x)" /> یا مرز تصمیم را می‌سازیم.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۲. تخمین چگالی، هیستوگرام، فرمول اصلی k/(nV) و شرایط همگرایی (صفحات ۵ تا ۹)
        </h2>
        <p>
          در{' '}
          <MathHint
            title="چگالی در برابر احتمال و استخراج دوجمله‌ای k/(nV)"
            explanation="احتمال یک بازه برابر انتگرال چگالی روی آن است؛ با فرض تقریب چگالی ثابت روی ناحیه کوچک R به حجم V و امید دوجمله‌ای E[K]=nP می‌رسیم به k/(nV)."
            mathTopicId="math-density-distance-wls"
            mathTopicLabel="توزیع دوجمله‌ای، فاصله‌ها و WLS"
          >
            تخمین چگالی احتمال
          </MathHint>
          ، احتمال یک بازه برابر <InlineMath math="P(a\le X\le b)=\int_a^b p(x)\,dx" /> است (مقدار نقطه‌ای <InlineMath math="p(x)" /> می‌تواند از ۱ بیشتر شود ولی انتگرال کل باید ۱ باشد). در <strong>Histogram</strong> با عرض bin برابر <InlineMath math="h" /> (مثل ۱۰ داده در <InlineMath math="[0,2):4,\;[2,4):5,\;[4,6):1" /> با چگالی‌های <InlineMath math="0.20, 0.25, 0.05" /> و مساحت کل <InlineMath math="2(0.5)=1" />):
        </p>
        <MathBlock math="\hat P(b_l)=\frac{k_n(b_l)}{n}, \qquad \hat p(x)=\frac{k_n(b_l)}{n h}\;\;(x\in b_l)" />
        <p>
          چون هیستوگرام به مرز binها حساس است و پرش دارد، یک ناحیه کوچک <InlineMath math="R" /> با حجم <InlineMath math="V" /> پیرامون <InlineMath math="x" /> می‌گیریم. برای <InlineMath math="n" /> نمونه i.i.d.، تعداد نقاط داخل ناحیه از دوجمله‌ای <InlineMath math="P(K=k)=\binom{n}{k}P^k(1-P)^{n-k}" /> با <InlineMath math="E[K]=nP" /> پیروی می‌کند؛ از <InlineMath math="P=\int_R p(x')\,dx'\approx p(x)V" /> به دست می‌آید:
        </p>
        <MathBlock math="\hat p(x)=\frac{k}{nV}, \qquad\text{شرایط همگرایی مجانبی: }\; V_n \to 0,\quad k_n \to \infty,\quad \frac{k_n}{n} \to 0" />
        <p>
          مثلاً با انتخاب <InlineMath math="k_n=\lfloor\sqrt n\rfloor" /> برای <InlineMath math="n=100, 10^4, 10^6" /> مقدار <InlineMath math="k/n" /> از <InlineMath math="0.1" /> به <InlineMath math="0.001" /> کاهش می‌یابد تا تخمین هم کم‌نویز و هم محلی بماند. این فرمول دو مسیر ایجاد می‌کند: <strong>Parzen/KDE</strong> (حجم پنجره ثابت، شمارش/وزن متغیر) و <strong>kNN Density</strong> (تعداد همسایه <InlineMath math="k" /> ثابت، حجم متغیر).
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۳. پنجره مربعی Parzen، کرنل گوسی (KDE)، نفرین ابعاد و چگالی kNN (صفحات ۱۰ تا ۲۰)
        </h2>
        <p>
          در <strong>Parzen Window</strong> با پنجره ابرمکعبی به ضلع <InlineMath math="h" /> و حجم <InlineMath math="h^d" />، تابع پنجره برابر <InlineMath math="\phi(u)=1" /> اگر <InlineMath math="|u_j|\le 1/2\;\forall j" /> (وگرنه صفر) با <InlineMath math="u=(x-x^{(i)})/h" /> تعریف می‌شود. هر کرنل چگالی معتبر باید <InlineMath math="\phi(u)\ge 0" /> و <InlineMath math="\int_{\mathbb R^d}\phi(u)\,du=1" /> داشته باشد:
        </p>
        <MathBlock math="\hat p_n(x)=\frac{1}{n h^d}\sum_{i=1}^n \phi\!\left(\frac{x-x^{(i)}}{h}\right), \qquad\text{Gaussian KDE: }\; \hat p(x)=\frac{1}{n(2\pi)^{d/2}h^d}\sum_{i=1}^n \exp\!\left(-\frac{\|x-x_i\|^2}{2h^2}\right)" />
        <ul className="list-disc pr-6 space-y-1.5 text-[15px]">
          <li>
            <strong>مثال دستی Parzen:</strong> داده‌های <InlineMath math="[1, 2, 2.5, 4, 8]" />، پرس‌وجوی <InlineMath math="x=2.2" /> و <InlineMath math="h=2" />؛ پنجره <InlineMath math="[1.2, 3.2]" /> شامل دو نقطه <InlineMath math="2, 2.5" /> است پس <InlineMath math="\hat p(2.2)=2/(5\times 2)=0.2" />.
          </li>
          <li>
            <strong>مثال دستی Gaussian KDE و اثر <InlineMath math="h" />:</strong> با نمونه‌های <InlineMath math="0, 2" /> در <InlineMath math="x=1, h=1" /> داریم <InlineMath math="\hat p(1)=\frac{e^{-1/2}}{\sqrt{2\pi}}\approx 0.2420" />. مقدار <InlineMath math="h" /> کوچک (مثل ۰٫۰۲) قله‌های تیز با Bias کم و Variance زیاد، و <InlineMath math="h" /> بزرگ (مثل ۱٫۵) قله‌های ادغام‌شده با Bias زیاد و Variance کم می‌سازد (<InlineMath math="h" /> با Validation/Log-likelihood تنظیم می‌شود).
          </li>
          <li>
            <strong>نفرین ابعاد (Curse of Dimensionality، صفحه ۱۶):</strong> با ۱۰ تقسیم در هر محور، در <InlineMath math="d=1, 2, 3, 6" /> به‌ترتیب <InlineMath math="10, 100, 1000, 10^6" /> خانه لازم است؛ با داده ثابت فضا خالی می‌ماند و مفهوم همسایه نزدیک تضعیف می‌شود.
          </li>
          <li>
            <strong>چگالی kNN (صفحات ۱۷–۲۰):</strong> شعاع تا kامین همسایه <InlineMath math="r_k(x)" /> است؛ در یک بعد <InlineMath math="V_k=2r_k" />، در دو بعد <InlineMath math="V_k=\pi r_k^2" /> و در d بعد <InlineMath math="V_k(x)=\frac{\pi^{d/2}}{\Gamma(d/2+1)}r_k(x)^d" /> (توضیح تکمیلی) با <InlineMath math="\hat p(x)=\frac{k}{nV_k(x)}" />. روی <InlineMath math="[0,1,2,5,10]" /> با <InlineMath math="k=2" />، در <InlineMath math="x=1.2" /> (دومین فاصله ۰٫۸، طول ۱٫۶) چگالی ۰٫۲۵ و در <InlineMath math="x=8" /> (فاصله ۳، طول ۶) چگالی ۰٫۰۶۶۷ است. با <InlineMath math="k_n=k_1\sqrt n" /> شرایط همگرایی برقرارند، هرچند تخمین kNN روی کل فضا الزاماً انتگرال ۱ ندارد (تکمیلی) و در نقاط تکراری باید مراقب تقسیم بر صفر بود.
          </li>
        </ul>

        <DensityHistogramParzenKnnLab />
      </div>
    ),
    summaryPoints: [
      <>روش‌های تخمین چگالی محلی بر پایه فرمول دوجمله‌ای <InlineMath math="\hat p(x)=\frac{k}{nV}" /> عمل می‌کنند و برای همگرایی به <InlineMath math="V_n\to 0,\;k_n\to\infty,\;k_n/n\to 0" /> نیاز دارند.</>,
      <>در Parzen/KDE عرض پنجره <InlineMath math="h" /> ثابت است و تعادل Bias-Variance را کنترل می‌کند؛ در حالی که در kNN Density تعداد همسایه <InlineMath math="k" /> ثابت و حجم ناحیه متغیر است.</>,
      <>با افزایش ابعاد (<InlineMath math="10^d" /> خانه)، داده‌ها پراکنده شده و پیدا کردن همسایه‌های واقعی نزدیک دشوار می‌شود (Curse of Dimensionality).</>,
    ],
  },

  // ==================== LESSON 47 ====================
  {
    id: 'instance-based-generative-knn-voronoi-bounds',
    number: 47,
    title: 'طبقه‌بندی مولد با تخمین چگالی، یادگیری تنبل kNN، دیاگرام Voronoi و کران خطای Bayes/Cover-Hart',
    groupId: 'instance-based',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <div className="rounded-xl border border-purple-200 bg-purple-50/70 p-4 text-[15px] text-purple-950 leading-7">
          تخمین‌های چگالی Parzen و kNN چگونه مستقیماً به یک طبقه‌بند بیزی تبدیل می‌شوند؟ و خود الگوریتم کلاسیک <strong>kNN Classification</strong> به‌عنوان یک یادگیرنده تنبل (Lazy Learner) چه هندسه‌ای (Voronoi) و چه کران خطای نظری‌ای در برابر خطای بهینه Bayes دارد؟ (صفحات ۲۱ تا ۳۱).
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۱. طبقه‌بندی مولد (Generative Classification) با KDE و kNN Density (صفحات ۲۲ تا ۲۴)
        </h2>
        <p>
          با{' '}
          <MathHint
            title="قضیه بیز و بیشینه پسین (MAP)"
            explanation="مخرج p(x) برای تمام کلاس‌ها یکسان است؛ بنابراین مقایسه احتمال پسین معادل مقایسه حاصل‌ضرب چگالی کلاس در احتمال پیشین P(C_j) است."
            mathTopicId="math-bayes-lagrange-integrals"
            mathTopicLabel="قضیه بیز و انتگرال‌ها"
          >
            قضیه بیز
          </MathHint>{' '}
          <InlineMath math="P(C_j\mid x)=\frac{p(x\mid C_j)P(C_j)}{p(x)}" />، برای دو کلاس اگر <InlineMath math="\hat p(x\mid C_1)/\hat p(x\mid C_2) &gt; P(C_2)/P(C_1)" /> باشد کلاس ۱ برنده می‌شود. در حالت کلی با KDE یا kNN Density جداگانه برای هر کلاس (<InlineMath math="n_j" /> تعداد داده‌های کلاس <InlineMath math="j" /> و <InlineMath math="P(C_j)\approx n_j/n" />):
        </p>
        <MathBlock math="\hat y = \arg\max_j\; \hat p(x\mid C_j)P(C_j), \qquad \hat p(x\mid C_j)=\frac{1}{n_j h^d}\sum_{x_i\in D_j}\phi\!\left(\frac{x-x_i}{h}\right)\;\text{یا}\;\frac{k_j}{n_j V_j}" />
        <p className="text-[15px]">
          <strong>مثال:</strong> اگر چگالی کلاس A برابر ۰٫۴ با Prior=0.2 و چگالی کلاس B برابر ۰٫۲ با Prior=0.8 باشد، امتیازها <InlineMath math="0.08" /> در برابر <InlineMath math="0.16" /> می‌شوند و B برنده است (پسین‌های نرمال‌شده ۱/۳ و ۲/۳). توجه کنید اگر در روش kNN کلاس‌ها تعداد همسایه‌های <InlineMath math="k_j" /> متفاوت باشد، نسبت <InlineMath math="k_1/k_2" /> هم در نسبت چگالی <InlineMath math="\frac{k_1 n_2 V_2}{k_2 n_1 V_1}" /> وارد می‌شود. تفاوت با kNN عادی این است که در اینجا چگالی هر کلاس جداگانه تخمین زده می‌شود.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۲. Lazy Learning، الگوریتم kNN Classification و تفسیر احتمالاتی (صفحات ۲۱، ۲۵ تا ۲۷)
        </h2>
        <p>
          در <strong>kNN</strong> مدل در زمان آموزش داده‌ها را صرفاً ذخیره می‌کند و محاسبه را به زمان پیش‌بینی موکول می‌نماید (<strong>Lazy Learning</strong>). برای پرس‌وجوی <InlineMath math="x" />، فاصله تا همه نمونه‌ها حساب می‌شود، <InlineMath math="k" /> همسایه نزدیک انتخاب می‌شوند و رأی اکثریت کلاس‌ها برنده می‌شود:
        </p>
        <MathBlock math="\hat y = C_{j^*},\qquad j^* = \arg\max_j k_j, \qquad \widehat P(C_j\mid x)=\frac{k_j}{k}" />
        <p className="text-[15px]">
          در مثال متراژ خانه (<InlineMath math="40(A), 50(A), 60(A), 67(B), 80(B), 95(B)" />) و <InlineMath math="x=65" />: با <InlineMath math="k=1" /> نزدیک‌ترین <InlineMath math="67" /> است (B)؛ با <InlineMath math="k=3" /> همسایه‌های <InlineMath math="67, 60" /> و یکی از دو داده هم‌فاصله <InlineMath math="50, 80" /> انتخاب می‌شوند (وابسته به سیاست تساوی)؛ اگر <InlineMath math="50" /> را به <InlineMath math="51" /> تغییر دهیم، کلاس A دو رأی (<InlineMath math="\widehat P=2/3" />) و B یک رأی (<InlineMath math="1/3" />) دارد. توجه: برخلاف kNN Density، در kNN Classification برچسب لازم است و خروجی برچسب کلاس (مناسب هزینه برابر 0-1 Loss) است.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۳. دیاگرام Voronoi، اثر پارامتر k و کران‌های خطای Bayes / Cover-Hart (صفحات ۲۸ تا ۳۱)
        </h2>
        <ul className="list-disc pr-6 space-y-1.5">
          <li>
            <strong>Voronoi Tessellation (صفحه ۲۸–۲۹):</strong> برای <InlineMath math="k=1" /> فضا به سلول‌های پیرامون هر نمونه (با مرز عمودمنصف در فاصله اقلیدسی) تقسیم می‌شود و تنها مرز بین سلول‌های با کلاس متفاوت مرز تصمیم را می‌سازند. <InlineMath math="k=1" /> به نویز حساس و پر-واریانس است؛ <InlineMath math="k" /> خیلی بزرگ مرز را بیش‌ازحد هموار کرده و با گرایش به کلاس اکثریت بایاس بالا می‌گیرد (<InlineMath math="k=n" /> ثابت می‌شود!). انتخاب <InlineMath math="k" /> فرد تساوی دودویی را کم می‌کند ولی تساوی فاصله‌ها یا چندکلاسه را کاملاً حذف نمی‌کند؛ <InlineMath math="k" /> بهینه با Cross-validation انتخاب می‌شود.
          </li>
          <li>
            <strong>Bayes Risk (<InlineMath math="R^*" />) و کران‌های مجانبی (صفحات ۳۰–۳۱):</strong> <InlineMath math="R^*" /> کمترین خطای مورد انتظار ممکن با دانستن توزیع واقعی تحت 0-1 Loss است. طبق قضیه Cover &amp; Hart در داده بی‌نهایت (<InlineMath math="n\to\infty" />):
          </li>
        </ul>
        <MathBlock math="R^* \le R_\infty^{NN} \le 2R^*(1-R^*) \le 2R^*, \qquad R^* \le R_\infty^{kNN} \le R^* + \sqrt{\frac{2 R_\infty^{NN}}{k}}" />
        <p className="text-[15px]">
          مثلاً اگر <InlineMath math="R^*=10\%" /> باشد، خطای مجانبی 1NN حداکثر ۱۸٪ (یا کران کلی ۲۰٪) است. در چندکلاسه با <InlineMath math="C" /> کلاس کران دقیق‌تر برابر <InlineMath math="R^*(2-\frac{C}{C-1}R^*)" /> است (توضیح تکمیلی). این نتایج مجانبی‌اند و با داده محدود تضمین نمی‌کنند که <InlineMath math="k" /> بزرگ‌تر همیشه بهتر است؛ در داده نامحدود اگر <InlineMath math="k\to\infty" /> و <InlineMath math="k/n\to 0" /> باشد خطای kNN به <InlineMath math="R^*" /> همگرا می‌شود.
        </p>

        <KnnClassificationVoronoiLab />
      </div>
    ),
    summaryPoints: [
      <>در طبقه‌بندی مولد برای هر کلاس چگالی <InlineMath math="\hat p(x\mid C_j)" /> جداگانه برآورد و در <InlineMath math="P(C_j)" /> ضرب می‌شود، ولی kNN عادی مستقیماً رأی اکثریت <InlineMath math="k_j/k" /> را از کل داده‌ها می‌گیرد.</>,
      <>برای <InlineMath math="k=1" /> مرز تصمیم زیرمجموعه‌ای از مرزهای سلول‌های Voronoi است؛ افزایش <InlineMath math="k" /> واریانس را کاهش و بایاس را افزایش می‌دهد.</>,
      <>در حالت مجانبی (<InlineMath math="n\to\infty" />)، خطای 1NN حداکثر <InlineMath math="2R^*(1-R^*)" /> است و با افزایش <InlineMath math="k" /> (در حالی که <InlineMath math="k/n\to 0" />) خطای kNN به خطای بهینه Bayes میل می‌کند.</>,
    ],
  },

  // ==================== LESSON 48 ====================
  {
    id: 'instance-based-distances-scaling-weighted-knn',
    number: 48,
    title: 'معیارهای فاصله (اقلیدسی، وزن‌دار، ماهالانوبیس، منهتن، همینگ، زاویه‌ای)، استانداردسازی و Weighted kNN',
    groupId: 'instance-based',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <div className="rounded-xl border border-purple-200 bg-purple-50/70 p-4 text-[15px] text-purple-950 leading-7">
          چهار رکن طراحی یک مدل Instance-based عبارت‌اند از: معیار فاصله (Distance)، تعداد همسایه، وزن‌دهی و قاعده ترکیب. در این درس معیارهای مختلف شباهت، اهمیت حیاتی Feature Scaling و رأی‌گیری وزن‌دار همسایه‌ها را یاد می‌گیریم (صفحات ۳۲ تا ۳۶).
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۱. معیارهای فاصله: Euclidean، Weighted Euclidean، Mahalanobis و سایر متریک‌ها (صفحات ۳۲ تا ۳۴)
        </h2>
        <p>
          برای مقایسه دو بردار <InlineMath math="x" /> و <InlineMath math="z" /> در <InlineMath math="\mathbb R^d" />، با{' '}
          <MathHint
            title="هندسه متریک‌های فاصله و شرط مثبت معین"
            explanation="در Mahalanobis ماتریس A (معمولاً معکوس کوواریانس) مقیاس و همبستگی ویژگی‌ها را لحاظ می‌کند و برای فاصله معتبر باید SPD باشد."
            mathTopicId="math-density-distance-wls"
            mathTopicLabel="متریک‌های فاصله و استانداردسازی"
          >
            فاصله اقلیدسی، وزن‌دار و ماهالانوبیس
          </MathHint>{' '}
          را داریم:
        </p>
        <MathBlock math="d(x,z)=\sqrt{\sum_{j=1}^d(x_j-z_j)^2}, \qquad d_w(x,z)=\sqrt{\sum_{j=1}^d w_j(x_j-z_j)^2}, \qquad d_M(x,z)=\sqrt{(x-z)^T A (x-z)}" />
        <ul className="list-disc pr-6 space-y-1.5 text-[15px]">
          <li>
            <strong>مثال‌ها:</strong> بین <InlineMath math="x=(1,2)" /> و <InlineMath math="z=(4,6)" /> فاصله اقلیدسی <InlineMath math="\sqrt{9+16}=5" /> و با وزن <InlineMath math="w_2=3" /> (مانند شکل سلول‌های کشیده در صفحه ۳۴) برابر <InlineMath math="\sqrt{9+48}=\sqrt{57}\approx 7.55" /> است. در ماهالانوبیس معمولاً <InlineMath math="A=\Sigma^{-1}" /> (در <InlineMath math="A=I" /> همان اقلیدسی؛ برای <InlineMath math="A=\mathrm{diag}(1/4,1)" /> و اختلاف <InlineMath math="(2,1)" /> برابر <InlineMath math="\sqrt 2" />).
          </li>
          <li>
            <strong>سایر فاصله‌ها و RAG:</strong> <strong>Manhattan (<InlineMath math="L_1" />)</strong> برابر <InlineMath math="\sum_j|x_j-z_j|" /> (مثال ۳ و ۴ ← ۷)؛ <strong>Minkowski (<InlineMath math="L_p" />)</strong> برای <InlineMath math="p\ge 1" />؛ <strong>Hamming</strong> تعداد موقعیت‌های متفاوت (<code>1011</code> و <code>1001</code> ← ۱)؛ و <strong>Angular</strong> برابر <InlineMath math="\arccos\!\left(\frac{x^T z}{\|x\|\|z\|}\right)" />. (تکمیلی: در بازیابی برداری و RAG نیز معیار شباهت مثل Cosine همسایه‌ها را تعیین می‌کند، هرچند retriever الزاماً طبقه‌بند نیست).
          </li>
        </ul>
        <p>
          <strong>ضرورت Feature Scaling:</strong> اگر درآمد (بر حسب تومان) کنار سن (سال) قرار گیرد، اختلاف درآمد بر فاصله اقلیدسی غالب می‌شود. استانداردسازی <InlineMath math="z_j = \frac{x_j - \mu_j}{s_j}" /> را <strong>فقط روی داده Training</strong> محاسبه کرده و به Validation/Test اعمال کنید تا <strong>Data Leakage</strong> رخ ندهد (ویژگی با <InlineMath math="s_j=0" /> باید مدیریت شود و استانداردسازی به‌تنهایی مشکل همبستگی یا اهمیت ویژگی‌ها را حل نمی‌کند).
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۲. Weighted kNN Classification و توابع وزن‌دهی فاصله (صفحات ۳۵ و ۳۶)
        </h2>
        <p>
          چرا همسایه با فاصله ۰٫۱ باید با همسایه با فاصله ۵ هم‌وزن باشد؟ در <strong>Weighted kNN</strong> هر همسایه با تابع <InlineMath math="w_j(x)" /> (بر اساس فاصله <InlineMath math="r" />) در رأی کلاس خود توسط تابع نشانگر <InlineMath math="I(c=y_j)" /> مشارکت می‌کند:
        </p>
        <MathBlock math="\hat y = \arg\max_c \sum_{j \in N_k(x)} w_j(x)\,I(c = y_j)" />
        <p>
          <strong>مثال:</strong> همسایه ۱ کلاس B در فاصله <InlineMath math="d=1" /> (<InlineMath math="w=1" />)، همسایه ۲ کلاس A در <InlineMath math="d=2" /> (<InlineMath math="w=0.25" />) و همسایه ۳ کلاس A در <InlineMath math="d=4" /> (<InlineMath math="w=0.0625" />). رأی یکنواخت A را برنده می‌کند (۲ در برابر ۱)، ولی رأی وزن‌دار <InlineMath math="1/d^2" /> با امتیاز ۱ در برابر ۰٫۳۱۲۵ (احتمال محلی وزن‌دار ۰٫۷۶۲) کلاس B را انتخاب می‌کند! هنگام فاصله صفر (<InlineMath math="d=0" />) به‌جای تقسیم بر صفر، فقط نمونه‌های منطبق با فاصله صفر را وارد رأی‌گیری می‌کنیم.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100 text-slate-800">
              <tr>
                <th className="border border-slate-200 px-3 py-2 text-right">تابع وزن‌دهی (صفحه ۳۶)</th>
                <th className="border border-slate-200 px-3 py-2 text-right">ویژگی و رفتار</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border border-slate-200 px-3 py-1.5" dir="ltr"><InlineMath math="1/r,\quad 1/r^2,\quad 1/(1+r)" /></td><td className="border border-slate-200 px-3 py-1.5">کاهش معکوس با فاصله (Shepard's method روی کل نقاط؛ <InlineMath math="1/(1+r)" /> بدون تکینگی در صفر)</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5" dir="ltr"><InlineMath math="e^{-r^2/(2\sigma^2)},\quad e^{-r/\sigma^2}" /></td><td className="border border-slate-200 px-3 py-1.5">کاهش نرم گوسی و کاهش نمایی ساده (فرم اسلاید ۳۵)</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5" dir="ltr"><InlineMath math="I(r\le h),\quad \max(0, 1-r/h)" /></td><td className="border border-slate-200 px-3 py-1.5">پنجره یکنواخت (Uniform) و وزن خطی با قطع در <InlineMath math="h" /></td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5" dir="ltr"><InlineMath math="(1-u^2)^2 I(u<1),\;\;(1-u^3)^3 I(u<1)" /></td><td className="border border-slate-200 px-3 py-1.5">Biweight و Tricube با <InlineMath math="u=r/h" /></td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-[15px]">
          <strong>تفاوت کرنل اینجا با SVM و KDE:</strong> در SVM کرنل باید شرط PSD (ضرب داخلی فضای ویژگی) داشته باشد و در KDE انتگرال کرنل باید ۱ شود؛ اما در وزن‌دهی همسایه معمولاً نامنفی بودن و مجموع مثبت کافی است. با استفاده از تمام <InlineMath math="n" /> نمونه (مثل Inverse-distance weighting)، دیگر پارامتر <InlineMath math="k" /> صریح لازم نیست.
        </p>

        <DistanceMetricsAndWeightedKnnLab />
      </div>
    ),
    summaryPoints: [
      <>انتخاب متریک فاصله (اقلیدسی، وزن‌دار، ماهالانوبیس، منهتن، همینگ یا زاویه‌ای) و استانداردسازی ویژگی‌ها (تنها با آماره Train برای جلوگیری از Data Leakage) اساس تعریف همسایگی است.</>,
      <>در Weighted kNN کلاسِ با بیشترین مجموع وزن برنده می‌شود و در صورت استفاده از همه نمونه‌ها (مانند وزن‌دهی گوسی یا <InlineMath math="1/(1+r)" />) نیاز به انتخاب <InlineMath math="k" /> صریح حذف می‌شود.</>,
      <>نقش کرنل در وزن‌دهی همسایه (نامنفی بودن) با نقش آن در KDE (انتگرال ۱) و SVM (ضرب داخلی PSD) متفاوت است.</>,
    ],
  },

  // ==================== LESSON 49 ====================
  {
    id: 'instance-based-regression-lwlr-complexity-code',
    number: 49,
    title: 'رگرسیون kNN، رگرسیون کرنلی (Nadaraya-Watson)، رگرسیون خطی وزن‌دار محلی، پیچیدگی و پیاده‌سازی Python',
    groupId: 'instance-based',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <div className="rounded-xl border border-purple-200 bg-purple-50/70 p-4 text-[15px] text-purple-950 leading-7">
          وقتی خروجی به‌جای برچسب کلاس یک <strong>عدد پیوسته</strong> است، به‌جای رأی‌گیری از میانگین ساده همسایه‌ها (kNN Regression)، میانگین وزن‌دار (Kernel Regression) یا برازش یک خط محلی وزن‌دار (Locally Weighted Linear Regression) استفاده می‌کنیم (صفحات ۳۷ تا ۴۸).
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۱. kNN Regression و Kernel Regression: مدل‌های ثابت محلی و ضعف برون‌یابی (صفحات ۳۷ تا ۴۱)
        </h2>
        <p>
          با کمینه کردن مجموع مربعات خطا (SSE) نسبت به یک مقدار ثابت <InlineMath math="a" /> یعنی <InlineMath math="J(a)=\sum_j (y_j-a)^2" /> (یا نسخه وزن‌دار <InlineMath math="\sum_j w_j(y_j-a)^2" />)، مستقیم می‌رسیم به:
        </p>
        <MathBlock math="\text{kNN Regression: }\;\hat y = \frac{1}{k}\sum_{j\in N_k(x)} y_j, \qquad \text{Kernel Regression: }\;\hat y = \frac{\sum_{j\in N_k(x)} w_j(x) y_j}{\sum_{j\in N_k(x)} w_j(x)}" />
        <p className="text-[15px]">
          (اگر از تمام <InlineMath math="n" /> نمونه با کرنل گوسی استفاده شود به آن <strong>Nadaraya-Watson</strong> می‌گویند؛ مخرج برای نرمال‌سازی سهم‌ها و بی‌تفاوتی به مقیاس وزن‌هاست). مثلاً برای <InlineMath math="y=[10, 20, 40]" /> با وزن‌های <InlineMath math="[1, 2, 1]" />، میانگین ساده ۲۳٫۳۳ ولی میانگین وزن‌دار <InlineMath math="(10+40+40)/4=22.5" /> است. در kNN Regression تغییر همسایه‌ها باعث پرش پله‌ای منحنی می‌شود و چون هر دو روش با وزن‌های نامنفی درون بازه <InlineMath math="[\min y_j, \max y_j]" /> محصورند، در لبه‌ها و نواحی خالی برای <strong>Extrapolation (برون‌یابی)</strong> ناتوانند!
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۲. Locally Weighted Linear Regression: برازش خط محلی در هر پرس‌وجو (صفحات ۴۲ تا ۴۵)
        </h2>
        <p>
          ایده این است که تابع هدف هموار در همسایگی کوچک تقریباً خطی است: <InlineMath math="f(z;\theta)=\theta_0+\theta_1 z_1+\dots+\theta_d z_d" />. به‌جای یک خط جهانی، برای <strong>هر پرس‌وجوی <InlineMath math="x" /></strong> پارامتر <InlineMath math="\theta(x)" /> را با وزن <InlineMath math="a_i(x)=\exp\!\left(-\frac{\|x-x_i\|^2}{2\sigma^2}\right)" /> و{' '}
          <MathHint
            title="استخراج ماتریسی کمترین مربعات وزن‌دار (WLS)"
            explanation="با قرار دادن ماتریس قطری وزن‌ها W=diag(a₁,...,aₙ) و صفر کردن گرادیان تابع هزینه درجه دو به دست می‌آوریم θ(x)=(XᵀWX)⁻¹XᵀWy."
            mathTopicId="math-density-distance-wls"
            mathTopicLabel="اثبات ماتریسی WLS"
          >
            فرمول ماتریسی WLS
          </MathHint>{' '}
          می‌یابیم:
        </p>
        <MathBlock math="J_x(\theta)=\sum_i a_i(x)(y_i-\theta^T\tilde x_i)^2=(y-X\theta)^T W(y-X\theta) \;\implies\; \theta(x)=(X^T W X)^{-1} X^T W y,\quad \hat y(x)=\tilde x^T\theta(x)" />
        <p className="text-[15px]">
          <strong>مثال عددی (<InlineMath math="y=2x+1" />):</strong> داده‌های <InlineMath math="(1,3), (2,5), (3,7)" /> با وزن‌های فرضی <InlineMath math="1, 2, 4" /> در <InlineMath math="x=4" />: میانگین وزن‌دار برابر <InlineMath math="41/7\approx 5.857" /> می‌شود، ولی ماتریس‌های <InlineMath math="X^T W X = \begin{bmatrix}7 &amp; 17\\ 17 &amp; 45\end{bmatrix}" /> و <InlineMath math="X^T W y = \begin{bmatrix}41\\ 107\end{bmatrix}" /> دقیقاً <InlineMath math="\theta_0=1,\;\theta_1=2" /> را به دست آورده و در <InlineMath math="x=4" /> مقدار <InlineMath math="9" /> را پیش‌بینی می‌کنند! (در کد به‌جای معکوس مستقیم از <code>lstsq</code> استفاده کنید و برای نواحی خیلی دور برون‌یابی قابل اعتماد تضمین نیست).
        </p>

        <KernelAndLocalLinearRegressionLab />

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۳. پارامتری بودن SVM، پیچیدگی محاسباتی و مقایسه کامل روش‌ها (صفحات ۴۶ تا ۴۸)
        </h2>
        <p>
          از درس SVM یادآوری کنید: در <strong>Kernel SVM</strong> تعداد Support Vectorها می‌تواند با <InlineMath math="n" /> رشد کند، پس از نظر ظرفیت مدل Non-parametric است ولی برعکس kNN بهینه‌سازی <InlineMath math="\alpha_i, b" /> در آموزش انجام می‌شود (Lazy نیست). در مقابل، <strong>Linear SVM</strong> در بعد ثابت <InlineMath math="d" /> در یک بردار وزن <InlineMath math="w" /> خلاصه می‌شود و نمایشی Parametric دارد.
        </p>
        <p>
          <strong>هزینه محاسباتی و ساختارهای جست‌وجو:</strong> حافظه kNN برابر <InlineMath math="O(nd)" /> و زمان جست‌وجوی مستقیم فاصله‌ها برای هر پرس‌وجو <InlineMath math="O(nd)" /> (و مرتب‌سازی کامل <InlineMath math="O(n\log n)" />) است. برای تسریع جست‌وجو از <strong>kd-tree</strong> (کارآمد در ابعاد کم، ضعیف در ابعاد بالا)، <strong>LSH</strong> (هش کردن نقاط مشابه به bucket مشترک، جست‌وجوی تقریبی) و ایندکس‌های ANN مانند <strong>HNSW</strong> (توضیح تکمیلی) استفاده می‌کنیم.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۴. پیاده‌سازی Python از صفر و Cheat Sheet کامل بخش سیزدهم
        </h2>
        <div dir="ltr" className="rounded-xl bg-slate-900 text-slate-100 p-4 text-xs font-mono overflow-x-auto leading-6">
          <pre>{`import numpy as np

# 1) Gaussian KDE
def gaussian_kde(samples, query, h):
    u = (np.atleast_1d(query)[:, None] - np.asarray(samples)[None, :]) / h
    return np.exp(-0.5 * u**2).mean(axis=1) / (np.sqrt(2 * np.pi) * h)

# 2) kNN & Weighted kNN Classification
def knn_classify(X, y, query, k=3, weighted=False):
    X, y, query = np.asarray(X, float), np.asarray(y), np.asarray(query, float)
    d = np.linalg.norm(X - query, axis=1)
    idx = np.argsort(d, kind='stable')[:k]
    if weighted:
        exact = np.flatnonzero(d == 0)
        if len(exact):
            idx, w = exact, np.ones(len(exact))
        else:
            w = (d[idx].min() / d[idx]) ** 2
    else:
        w = np.ones(len(idx))
    scores = {}
    for i, wi in zip(idx, w):
        scores[y[i]] = scores.get(y[i], 0.0) + wi
    return max(scores, key=scores.get), scores

# 3) kNN Regression, Kernel Regression & Locally Weighted Linear Regression
def gaussian_weights(X, query, h):
    log_w = -0.5 * ((X - query) / h) ** 2
    return np.exp(log_w - log_w.max())

def kernel_regression(X, y, query, h):
    a = gaussian_weights(X, query, h)
    return np.dot(a, y) / a.sum()

def local_linear(X, y, query, h):
    a = gaussian_weights(X, query, h)
    design = np.column_stack([np.ones(len(X)), X - query])
    root = np.sqrt(a)
    theta, _, rank, _ = np.linalg.lstsq(root[:, None] * design, root * y, rcond=None)
    return kernel_regression(X, y, query, h) if rank < design.shape[1] else theta[0]`}</pre>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100 text-slate-800">
              <tr>
                <th className="border border-slate-200 px-3 py-2 text-right">روش / مفهوم</th>
                <th className="border border-slate-200 px-3 py-2 text-right">فرمول کلیدی</th>
                <th className="border border-slate-200 px-3 py-2 text-right">صفحات PDF</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border border-slate-200 px-3 py-1.5">چگالی، Parzen و Gaussian KDE</td><td className="border border-slate-200 px-3 py-1.5" dir="ltr"><InlineMath math="\hat p(x)=\frac{k}{nV},\quad \frac{1}{nh^d}\sum_i \phi(\frac{x-x_i}{h})" /></td><td className="border border-slate-200 px-3 py-1.5">۷–۱۵</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5">طبقه‌بند مولد و kNN</td><td className="border border-slate-200 px-3 py-1.5" dir="ltr"><InlineMath math="\arg\max_j \hat p(x|C_j)P(C_j),\quad \widehat P(C_j|x)=\frac{k_j}{k}" /></td><td className="border border-slate-200 px-3 py-1.5">۲۲–۲۷</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5">رأی وزن‌دار و رگرسیون کرنلی</td><td className="border border-slate-200 px-3 py-1.5" dir="ltr"><InlineMath math="\arg\max_c \sum_{i\in N_k} w_i I(c=y_i),\quad \frac{\sum_i w_i y_i}{\sum_i w_i}" /></td><td className="border border-slate-200 px-3 py-1.5">۳۵–۴۱</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5">خط محلی وزن‌دار (WLS)</td><td className="border border-slate-200 px-3 py-1.5" dir="ltr"><InlineMath math="\theta(x)=(X^T W X)^{-1} X^T W y,\;\; a_i(x)=e^{-\|x-x_i\|^2/(2\sigma^2)}" /></td><td className="border border-slate-200 px-3 py-1.5">۴۲–۴۵</td></tr>
            </tbody>
          </table>
        </div>

        <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4 text-[13.5px] leading-7 space-y-1">
          <p><strong>چهار نکته امتحانی و حدود دقت علمی (تطبیق با صفحات ۱–۴۸):</strong></p>
          <ul className="list-disc pr-5 space-y-1">
            <li>Parzen حجم ثابت با تعداد متغیر دارد، ولی kNN Density تعداد <InlineMath math="k" /> ثابت با حجم متغیر دارد. <InlineMath math="k" /> یا <InlineMath math="h" /> کوچک معمولاً Variance بالا و بزرگ آن‌ها Bias بالا ایجاد می‌کند.</li>
            <li>طبقه‌بندی برابر رأی‌گیری، رگرسیون برابر میانگین و خط محلی برابر برازش تابع خطی در همسایگی پرس‌وجوست؛ هر سه به مقیاس ویژگی و متریک فاصله حساس‌اند.</li>
            <li>کران‌های صفحات ۳۰–۳۱ مجانبی‌اند و شرط پنجره مکعبی صفحه ۱۰ با قدرمطلق هر مؤلفه (<InlineMath math="|u_j|\le 1/2" />) تعریف می‌شود؛ در صفحه ۲۴ اگر <InlineMath math="k_j" /> متفاوت باشد نسبت <InlineMath math="k_1/k_2" /> هم وارد نسبت چگالی می‌شود.</li>
            <li><strong>منبع اصلی:</strong> اسلایدهای <em>Instance-based Learning</em> (درس CE-717، پاییز ۲۰۱۶) و T. Mitchell، <em>Machine Learning</em>، فصل ۸ (صفحه ۴۸).</li>
          </ul>
        </div>
      </div>
    ),
    summaryPoints: [
      <>kNN Regression و Kernel Regression میانگین ساده/وزن‌دار همسایه‌ها هستند و بنابراین هرگز نمی‌توانند خارج از بازه <InlineMath math="[\min y_j,\max y_j]" /> برون‌یابی کنند.</>,
      <>Locally Weighted Linear Regression با حل <InlineMath math="\theta(x)=(X^TWX)^{-1}X^TWy" /> در هر پرس‌وجو شیب محلی را یاد می‌گیرد و روی داده‌های هموار روند محلی را دقیق‌تر دنبال می‌کند.</>,
      <>Kernel SVM از نظر ظرفیت مدل Non-parametric است ولی برخلاف kNN در آموزش بهینه‌سازی می‌شود (Lazy نیست)؛ برای شتاب‌دهی جست‌وجوی <InlineMath math="O(nd)" /> از kd-tree، LSH و HNSW استفاده می‌شود.</>,
    ],
  },
  // ==================== CHEAT SHEET 13 ====================
  {
    id: 'instance-based-cheat-sheet',
    number: 113,
    groupId: 'instance-based',
    title: 'چیت‌شیت بخش ۱۳: یادگیری مبتنی بر نمونه (kNN، Parzen/KDE و رگرسیون محلی)',
    content: () => (
      <div className="space-y-6">
        <div className="rounded-xl border border-purple-300 bg-purple-50/70 p-4 text-sm text-purple-950 leading-7">
          <strong>تصویر بزرگ بخش ۱۳:</strong> در یادگیری تنبل (<strong>Lazy Learning</strong>) هنگام آموزش فقط داده‌ها ذخیره می‌شوند و همه محاسبات به زمان پرس‌وجو موکول می‌شود. هر سه وظیفه بر یک ایده استوارند: چگالی با <InlineMath math="\hat{p}(x)=\frac{k}{nV}" />، طبقه‌بندی با رأی‌گیری همسایه‌ها (<InlineMath math="\frac{k_j}{k}" />)، و رگرسیون با میانگین وزن‌دار همسایه‌ها یا برازش خطی محلی (<strong>LWLR</strong>).
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-1">
          ۱. فرمول‌های مرجع چگالی، kNN، کران بیز و رگرسیون محلی
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100 text-slate-800">
              <tr>
                <th className="border border-slate-200 px-3 py-2 text-right">مفهوم / روش</th>
                <th className="border border-slate-200 px-3 py-2 text-right">فرمول ریاضی</th>
                <th className="border border-slate-200 px-3 py-2 text-right">نکته و شروط همگرایی</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">فرمول بنیادی تخمین چگالی</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="\hat{p}(x)=\frac{k}{n V}" /></td>
                <td className="border border-slate-200 px-3 py-2">شرط همگرایی: <InlineMath math="V_n\to 0,\; k_n\to\infty,\; \frac{k_n}{n}\to 0" /> (مثلاً <InlineMath math="k_n=\lfloor\sqrt{n}\rfloor" />)</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">Parzen Window و Gaussian KDE</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="\hat{p}_n(x)=\frac{1}{n h^d}\sum_{i=1}^n \phi\!\left(\frac{x-x^{(i)}}{h}\right),\quad \text{KDE}=\frac{1}{n(2\pi)^{d/2}h^d}\sum e^{-\frac{\|x-x_i\|^2}{2h^2}}" /></td>
                <td className="border border-slate-200 px-3 py-2">حجم پنجره <InlineMath math="V=h^d" /> ثابت و تعداد <InlineMath math="k" /> متغیر است</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">تخمین چگالی kNN و احتمال پسین</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="\hat{p}(x)=\frac{k}{n V_k(x)},\quad \widehat{P}(C_j\mid x)=\frac{k_j}{k}" /></td>
                <td className="border border-slate-200 px-3 py-2">در اینجا <InlineMath math="k" /> ثابت و حجم <InlineMath math="V_k(x)" /> متغیر است (در 2D: <InlineMath math="\pi r_k^2" />)</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">کران خطای مجانبی (Cover-Hart)</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="R^*\le R_{\infty}^{NN}\le 2R^*(1-R^*)\le 2R^*,\quad R_{\infty}^{kNN}\le R^*+\sqrt{\frac{2R_{\infty}^{NN}}{k}}" /></td>
                <td className="border border-slate-200 px-3 py-2">خطای 1NN در <InlineMath math="n\to\infty" /> حداکثر دو برابر خطای بهینه بیز <InlineMath math="R^*" /> است</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">kNN وزن‌دار و Kernel Regression</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="\hat{y}=\frac{\sum_{j} w_j(x) y_j}{\sum_{j} w_j(x)},\quad w_j\in\left\{\frac{1}{r^2},\,\frac{1}{1+r},\,e^{-\frac{r^2}{2\sigma^2}}\right\}" /></td>
                <td className="border border-slate-200 px-3 py-2">Nadaraya-Watson فقط درون‌یابی می‌کند (خروج از <InlineMath math="[\min y_j,\max y_j]" /> ناممکن است)</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">رگرسیون خطی وزن‌دار محلی (LWLR)</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="\theta(x)=(X^T W X)^{-1}X^T W y,\quad W_{ii}=a_i(x)=e^{-\frac{\|x-x_i\|^2}{2\sigma^2}}" /></td>
                <td className="border border-slate-200 px-3 py-2">در هر نقطه پرس‌وجو خط جداگانه برازش می‌دهد و شیب محلی را حفظ می‌کند</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۲. متریک‌های فاصله و مقایسه پارامتریک در برابر ناپارامتریک
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100 text-slate-800">
              <tr>
                <th className="border border-slate-200 px-3 py-2 text-right">فاصله / جنبه</th>
                <th className="border border-slate-200 px-3 py-2 text-right">فرمول / رفتار</th>
                <th className="border border-slate-200 px-3 py-2 text-right">نکته کاربردی</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-slate-200 px-3 py-1.5 font-semibold">مینکوفسکی (<InlineMath math="L_p" />) و اقلیدسی/منهتن</td>
                <td className="border border-slate-200 px-3 py-1.5" dir="ltr"><InlineMath math="\big(\sum_i |x_i-z_i|^p\big)^{1/p}" /></td>
                <td className="border border-slate-200 px-3 py-1.5"><InlineMath math="p=1" /> منهتن، <InlineMath math="p=2" /> اقلیدسی، <InlineMath math="p\to\infty" /> بیشینه مؤلفه‌ای</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-1.5 font-semibold">ماهالانوبیس (Mahalanobis)</td>
                <td className="border border-slate-200 px-3 py-1.5" dir="ltr"><InlineMath math="\sqrt{(x-z)^T A (x-z)},\; A=\Sigma^{-1}" /></td>
                <td className="border border-slate-200 px-3 py-1.5">با ماتریس <InlineMath math="A" /> مثبت‌معین، همبستگی و مقیاس متفاوت محورها را جبران می‌کند</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-1.5 font-semibold">همینگ و زاویه‌ای (Cosine)</td>
                <td className="border border-slate-200 px-3 py-1.5" dir="ltr"><InlineMath math="d_H=\sum_i \mathbb{I}(x_i\neq z_i),\quad d_{\angle}=\arccos\frac{x\cdot z}{\|x\|\|z\|}" /></td>
                <td className="border border-slate-200 px-3 py-1.5">همینگ برای ویژگی‌های گسسته/دودویی و زاویه‌ای برای متن و جهت بردارها</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-1.5 font-semibold">هزینه زمانی و شتاب‌دهنده‌ها</td>
                <td className="border border-slate-200 px-3 py-1.5" dir="ltr"><InlineMath math="\text{Train } O(1),\quad \text{Query } O(nd)" /></td>
                <td className="border border-slate-200 px-3 py-1.5">با kd-tree (ابعاد کم)، LSH و HNSW (ابعاد بالا) سرعت جست‌وجو بالا می‌رود</td>
              </tr>
            </tbody>
          </table>
        </div>

        <CheatSheetCardDeck
          cards={[
            {
              id: 'ib-1',
              category: 'نفرین ابعاد',
              title: 'تفاوت اثر افزایش d بر هیستوگرام، kNN و LWLR',
              summary: 'در هیستوگرام با m دسته در هر بُعد به mᵈ خانه نیاز است (رشد نمایی خانه‌های خالی). در kNN هم همسایه‌ها در ابعاد بالا بسیار دور می‌شوند و برای LWLR برآورد خطی به نمونه‌های بیشتری در همسایگی نیاز دارد.',
            },
            {
              id: 'ib-2',
              category: 'پیش‌پردازش حیاتی',
              title: 'قانون طلایی Feature Scaling در kNN چیست؟',
              formula: 'z_j = \\frac{x_j - \\mu_j}{s_j}',
              summary: 'میانگین μ_j و انحراف معیار s_j را باید منحصراً روی داده Train محاسبه کرد و سپس روی Train/Val/Test اعمال کرد تا نشت داده (Data Leakage) رخ ندهد.',
            },
            {
              id: 'ib-3',
              category: 'سه مفهوم کرنل',
              title: 'فرق کرنل در KDE با کرنل در Weighted Regression و SVM',
              summary: 'در KDE کرنل یک تابع چگالی با انتگرال ۱ است؛ در رگرسیون محلی یک تابع وزن غیرمنفی و نزولی با فاصله است؛ و در SVM یک ضرب داخلی معتبر با ماتریس گرام PSD است.',
            },
            {
              id: 'ib-4',
              category: 'k و h کوچک vs بزرگ',
              title: 'اثر تغییر k (یا پهنای h) بر بایاس و واریانس',
              summary: 'k یا h خیلی کوچک: مرز تیز و تکه‌تکه با واریانس بالا (حساس به نویز)؛ k یا h خیلی بزرگ: هموارسازی شدید، از بین رفتن ساختارهای محلی و بایاس بالا.',
            },
          ]}
        />
      </div>
    ),
    summaryPoints: [
      <>تخمین چگالی بر <InlineMath math="\hat{p}(x)=\frac{k}{nV}" /> استوار است (در Parzen حجم ثابت و در kNN تعداد <InlineMath math="k" /> ثابت) و خطای 1NN در حد <InlineMath math="n\to\infty" /> حداکثر <InlineMath math="2R^*" /> است.</>,
      <>در رگرسیون ناپارامتریک، Nadaraya-Watson میانگین وزن‌دار همسایه‌هاست و LWLR با حل <InlineMath math="\theta(x)=(X^TWX)^{-1}X^TWy" /> خط محلی برازش می‌دهد؛ هر دو نیازمند Feature Scaling روی Train هستند.</>,
    ],
  },
];
