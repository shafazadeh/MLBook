import React from 'react';
import { Lesson } from './types';
import { InlineMath, MathBlock } from '../components/MathText';
import { MathHint } from '../components/MathHint';
import { CheatSheetCardDeck } from '../components/CheatSheetCardDeck';
import {
  LinearClassifierGeometryLab,
  PerceptronLossAndPocketLab,
  FisherLdaProjectionLab,
  MulticlassLinearAndPerceptronLab,
} from '../components/diagrams/LinearClassifiersDiagrams';

export const part10Lessons: Lesson[] = [
  // ==================== LESSON 34 ====================
  {
    id: 'linear-classifiers-discriminant-geometry',
    number: 34,
    title: 'طبقه‌بندی، تابع تمایز، هندسه مرز خطی و نگاشت غیرخطی',
    groupId: 'linear-classifiers-perceptron-lda',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <div className="rounded-xl border border-fuchsia-200 bg-fuchsia-50/70 p-4 text-[15px] text-fuchsia-950 leading-7">
          <strong>مسیر یادگیری بخش دهم (بر اساس اسلایدهای ۱ تا ۴۹ درس ML شریف):</strong> در درس رگرسیون یک عدد پیوسته را پیش‌بینی می‌کردیم؛ اینجا می‌خواهیم یاد بگیریم یک نمونه به کدام کلاس تعلق دارد و چگونه وزن‌های امتیاز خطی را از داده‌ها یاد بگیریم — از <strong>تابع تمایز و مرز خطی</strong> تا <strong>Perceptron و Pocket</strong>، <strong>Fisher LDA</strong> و <strong>طبقه‌بندی چندکلاسه</strong>.
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۱. طبقه‌بندی چیست و تفاوتش با رگرسیون کجاست؟
        </h2>
        <p>
          فرض کنید می‌خواهیم ایمیل‌های Spam را با دو ویژگی <InlineMath math="x_1" /> (تعداد لینک‌ها) و <InlineMath math="x_2" /> (تعداد کلمات تبلیغاتی) تشخیص دهیم؛ مثلاً <InlineMath math="(1,0)" /> و <InlineMath math="(0,1)" /> ایمیل عادی (Normal) و <InlineMath math="(3,2)" /> و <InlineMath math="(4,3)" /> ایمیل Spam هستند. مجموعه داده آموزشی را به‌صورت زیر می‌نویسیم:
        </p>
        <MathBlock math="\mathcal{D} = \left\{\left(x^{(i)}, y^{(i)}\right)\right\}_{i=1}^{N}, \qquad x = \begin{bmatrix} x_1 \\ x_2 \end{bmatrix}" />
        <p>
          در اینجا <InlineMath math="N" /> تعداد نمونه‌ها، <InlineMath math="d" /> تعداد ویژگی‌ها، <InlineMath math="K" /> تعداد کلاس‌ها، <InlineMath math="y^{(i)}" /> کلاس واقعی و <InlineMath math="\hat{y}" /> پیش‌بینی مدل است (توجه: <InlineMath math="x^{(i)}" /> شماره نمونه است نه توان!). در مسائل دودویی (Binary)، برچسب‌ها با <InlineMath math="\{0,1\}" /> یا <InlineMath math="\{-1,+1\}" /> نمایش داده می‌شوند که در پرسپترون <InlineMath math="\{-1,+1\}" /> را برمی‌گزینیم تا ضرب علامت‌ها درستی را نشان دهد. تفاوت با رگرسیون در خروجی است: رگرسیون عدد پیوسته (مثل قیمت خانه ۱۲۵٫۸) و طبقه‌بندی برچسب کلاس (مثل Spam) می‌دهد.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۲. تابع تمایز و طبقه‌بند خطی با بایاس
        </h2>
        <p>
          <strong>Discriminant Function</strong> تابعی است که به هر نمونه امتیاز می‌دهد؛ مثلاً با <InlineMath math="f(x)=2x_1+x_2-5" /> برای ایمیل <InlineMath math="(3,2)" /> امتیاز <InlineMath math="+3" /> (Spam) و برای <InlineMath math="(1,0)" /> امتیاز <InlineMath math="-3" /> (Normal) می‌گیریم (امتیاز ۳ به معنی احتمال ۳ درصد نیست!). در حالت چندکلاسه <InlineMath math="f_1(x), \dots, f_K(x)" /> داریم و برنده از <InlineMath math="\hat{y}=\arg\max_k f_k(x)" /> تعیین می‌شود (ناحیه تصمیم <InlineMath math="R_i = \{x : f_i(x) > f_j(x)\;\forall j\ne i\}" /> و مرز مشترک <InlineMath math="f_i(x)=f_j(x)" />؛ در دو کلاس می‌توان تنها اختلاف <InlineMath math="f(x)=f_1(x)-f_2(x)" /> یا نمایش <InlineMath math="f_1=f, f_2=-f" /> را نگه داشت).
        </p>
        <p>
          تابع امتیاز مدل خطی به شکل <InlineMath math="f(x;w) = w^T x + w_0" /> است که{' '}
          <MathHint
            title="تابع علامت، بایاس و بردار افزوده"
            explanation="با قرار دادن x₀=1 در بردار ورودی افزوده x̃=[1,x₁,x₂]ᵀ و وزن افزوده w̃=[w₀,w₁,w₂]ᵀ، عبارت w₀+w₁x₁+w₂x₂ به ضرب داخلی ساده w̃ᵀx̃ تبدیل می‌شود. در فرمول فاصله هندسی فقط وزن ویژگی‌های اصلی در Norm قرار می‌گیرد."
            mathTopicId="math-sign-hyperplane"
            mathTopicLabel="تابع علامت، بردار افزوده و ابرصفحه"
          >
            قرارداد علامت و بایاس
          </MathHint>{' '}
          در آن تعیین می‌کند بایاس <InlineMath math="w_0" /> مرز را از مبدأ جدا کند (بدون آن <InlineMath math="2x_1+x_2=0" /> همیشه از مبدأ می‌گذرد):
        </p>
        <MathBlock math="\hat{y} = \begin{cases} +1 & f(x) \ge 0 \\ -1 & f(x) < 0 \end{cases}, \qquad \tilde{x} = \begin{bmatrix} 1 \\ x_1 \\ x_2 \end{bmatrix}, \quad \tilde{w} = \begin{bmatrix} w_0 \\ w_1 \\ w_2 \end{bmatrix}" />

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۳. هندسه مرز تصمیم، تعامد بردار وزن و فاصله علامت‌دار
        </h2>
        <p>
          مرز تصمیم جایی است که امتیاز صفر می‌شود: <InlineMath math="w^T x + w_0 = 0" /> (خط در دوبعد، صفحه در سه‌بعد، Hyperplane با بعد <InlineMath math="d-1" /> در <InlineMath math="d" /> بعد). در مثال اسلاید ۹ یعنی <InlineMath math="3 - \frac{3}{4}x_1 - x_2 = 0" /> که از <InlineMath math="(0,3)" /> و <InlineMath math="(4,0)" /> می‌گذرد، نقطه <InlineMath math="(0,1)" /> امتیاز <InlineMath math="+2" /> (کلاس اول)، <InlineMath math="(2,3)" /> امتیاز <InlineMath math="-1.5" /> (کلاس دوم) و <InlineMath math="(4,0)" /> امتیاز <InlineMath math="0" /> (روی مرز) دارد.
        </p>
        <p>
          برای دو نقطه <InlineMath math="a, b" /> روی مرز، با کم کردن دو معادله داریم{' '}
          <MathHint
            title="ضرب داخلی صفر و تعامد بردارها"
            explanation="چون wᵀa+w₀=0 و wᵀb+w₀=0 است، تفاضل آن‌ها wᵀ(a-b)=0 می‌شود. ضرب داخلی صفر به معنای عمود بودن بردار وزن w بر هر بردار موازی با خط مرز است."
            mathTopicId="math-vectors-matrices"
            mathTopicLabel="بردارها و ضرب داخلی"
          >
            <InlineMath math="w^T(a-b)=0" />
          </MathHint>
          ؛ پس بردار <InlineMath math="w" /> همیشه بر مرز عمود است و به سمت ناحیه مثبت اشاره می‌کند. با{' '}
          <MathHint
            title="فاصله علامت‌دار از ابرصفحه و چرایی تقسیم بر ||w||"
            explanation="اگر x = x_⊥ + r (w/||w||) باشد، ضرب در wᵀ و جمع با w₀ مقدار r = (wᵀx+w₀)/||w|| را می‌دهد. تقسیم بر طول وزن اثر ضرب کردن تمام ضرایب در یک عدد مثبت را خنثی می‌کند."
            mathTopicId="math-projection-outer-rayleigh"
            mathTopicLabel="فاصله از ابرصفحه و ضرب بیرونی"
          >
            استخراج فاصله علامت‌دار
          </MathHint>{' '}
          از مرز داریم (مثلاً برای <InlineMath math="2x_1+x_2-5=0" /> و نقطه <InlineMath math="(3,2)" />، فاصله <InlineMath math="r = \frac{3}{\sqrt{5}} \approx 1.34" /> و فاصله مبدأ <InlineMath math="\frac{|w_0|}{\|w\|}" /> است):
        </p>
        <MathBlock math="r = \frac{w^T x + w_0}{\|w\|}, \qquad \|w\| = \sqrt{w_1^2 + \cdots + w_d^2}" />

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۴. داده‌های تفکیک‌پذیر خطی و مرز غیرخطی با نگاشت ویژگی
        </h2>
        <p>
          اگر دو کلاس با یک خط یا ابرصفحه کاملاً جدا شوند، <strong>Linearly Separable</strong> هستند. اما وقتی کلاس منفی داخل دایره <InlineMath math="x_1^2+x_2^2=1" /> و کلاس مثبت بیرون آن است، هیچ خطی آن‌ها را جدا نمی‌کند. با ساخت ویژگی‌های جدید مانند رگرسیون چندجمله‌ای:
        </p>
        <MathBlock math="\phi(x) = [1, x_1, x_2, x_1^2, x_2^2, x_1 x_2]^T, \quad w = [-1, 0, 0, 1, 1, 0]^T \implies w^T\phi(x) = -1 + x_1^2 + x_2^2" />
        <p>
          مدل نسبت به پارامترهای <InlineMath math="w" /> همچنان خطی است (در فضای <InlineMath math="\phi(x)" /> یک Hyperplane داریم) ولی نسبت به <InlineMath math="x" /> مرز دایره‌ای غیرخطی می‌سازد (افزایش ویژگی‌ها خطر Overfitting را هم بالا می‌برد).
        </p>

        <LinearClassifierGeometryLab />
      </div>
    ),
    summaryPoints: [
      <>تابع تمایز خطی <InlineMath math="f(x)=w^Tx+w_0" /> با ابرصفحه <InlineMath math="w^Tx+w_0=0" /> فضا را به دو نیم‌فضا تقسیم می‌کند و بردار <InlineMath math="w" /> بر مرز عمود است.</>,
      <>فاصله علامت‌دار نقطه تا مرز برابر <InlineMath math="r = \frac{w^Tx+w_0}{\|w\|}" /> است که نسبت به تغییر مقیاس مثبت ضرایب ناورداست.</>,
      <>با تبدیل غیرخطی ویژگی‌ها <InlineMath math="\phi(x)" /> (مثل دایره <InlineMath math="x_1^2+x_2^2-1" />)، مدل نسبت به <InlineMath math="w" /> خطی می‌ماند ولی مرز در فضای اصلی غیرخطی می‌شود.</>,
    ],
  },

  // ==================== LESSON 35 ====================
  {
    id: 'perceptron-loss-pocket-and-xor',
    number: 35,
    title: 'توابع هزینه طبقه‌بندی، پرسپترون، همگرایی، XOR و Pocket',
    groupId: 'linear-classifiers-perceptron-lda',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <p>
          برای یادگیری وزن‌ها از داده‌ها به یک <strong>Cost Function</strong> (<InlineMath math="J(w)" />) و الگوریتم بهینه‌سازی (<InlineMath math="\hat{w}=\arg\min_w J(w)" />) نیاز داریم.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۱. چرا SSE و 0-1 Loss برای امتیاز خطی خام مناسب نیستند؟
        </h2>
        <ul className="list-disc pr-6 space-y-2">
          <li>
            <strong>ایراد SSE روی امتیاز خام (<InlineMath math="\sum (w^Tx^{(i)}-y^{(i)})^2" />):</strong> برای <InlineMath math="y=+1" />، یک پیش‌بینی کاملاً درست با امتیاز <InlineMath math="z=10" /> جریمه <InlineMath math="81" /> می‌گیرد در حالی که پیش‌بینی اشتباه <InlineMath math="z=-1" /> فقط جریمه <InlineMath math="4" /> دارد! پس نقاط درستِ دور از مرز (Outliers) خط تصمیم را منحرف می‌کنند (تفاوت با{' '}
            <MathHint
              title="معیار L2 و حساسیت به داده پرت"
              explanation="توان دو اختلاف، خطاهای بزرگ را به‌شدت جریمه می‌کند. در طبقه‌بندی، وقتی کلاس درست است امتیاز بزرگ‌تر نباید جریمه شود."
              mathTopicId="math-convexity-hessian-combinatorics"
              mathTopicLabel="تفاوت L1، L2 و داده پرت"
            >
              رفتار توان دو در رگرسیون
            </MathHint>
            ؛ البته Brier Score روی احتمال کالیبره‌شده بحث جداگانه‌ای است).
          </li>
          <li>
            <strong>ایراد 0-1 Loss مستقیم (<InlineMath math="\sum(\operatorname{sign}(w^Tx^{(i)})-y^{(i)})^2 = 4\times\text{mistakes}" />):</strong> تابع <InlineMath math="L_{01}(y,\hat{y})=\mathbf{1}[\hat{y}\ne y]" /> سطح هزینه‌ای پله‌پله و تخت می‌سازد که گرادیانش همه‌جا صفر و روی مرزها تعریف‌نشده است؛ اگر امتیازی از <InlineMath math="-10" /> به <InlineMath math="-9" /> بهتر شود، 0-1 Loss تغییری را حس نمی‌کند.
          </li>
        </ul>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۲. پرسپترون، حاشیه عملیاتی و قانون به‌روزرسانی با گرادیان کاهشی
        </h2>
        <p>
          با قراردادن بایاس درون بردار وزن (<InlineMath math="z=w^T x" />)، درستی پیش‌بینی را با <strong>Functional Margin</strong> یعنی <InlineMath math="y w^T x > 0" /> می‌سنجیم (برخلاف فاصله هندسی، به اندازه <InlineMath math="w" /> هم وابسته است). تابع هزینه پرسپترون فقط نمونه‌های با حاشیه نامناسب (<InlineMath math="\mathcal{M}" />) را به اندازه خطی جریمه می‌کند:
        </p>
        <MathBlock math="L_P(y, z) = \max(0, -yz), \qquad J_P(w) = \sum_{i=1}^{N}\max\!\left(0, -y^{(i)}w^T x^{(i)}\right) = -\sum_{i\in\mathcal{M}} w^T x^{(i)} y^{(i)}" />
        <p>
          (نکته دقیق: در <InlineMath math="w=0" /> این هزینه صفر است؛ پس الگوریتم کلاسیک هرگاه <InlineMath math="yz \le 0" /> باشد با یک{' '}
          <MathHint
            title="مشتق، گرادیان و ساب‌گرادیان در نقطه صفر"
            explanation="برای یک نمونه اشتباه L_P = -y wᵀx و گرادیانش ∇L_P = -yx است. در مرز yz=0 تابع شکست دارد و از ساب‌گرادیان مجاز (همان به‌روزرسانی اصلاح) استفاده می‌کنیم."
            mathTopicId="math-projection-outer-rayleigh"
            mathTopicLabel="ساب‌گرادیان و فاصله از ابرصفحه"
          >
            گام اصلاح Gradient Descent / Subgradient
          </MathHint>{' '}
          وزن را اصلاح می‌کند تا جداسازی با Margin مثبت بسازد). با <InlineMath math="\nabla_w L_P = -yx" /> و قانون گرادیان کاهشی <InlineMath math="w^{t+1}=w^t-\eta\nabla_w J" /> به قانون اصلی پرسپترون می‌رسیم:
        </p>
        <MathBlock math="w^{t+1} = w^t + \eta y x \qquad (\text{و در بایاس جدا: } w \leftarrow w+\eta y x,\;\; b \leftarrow b+\eta y)" />
        <p>
          <strong>چرا اشتباه همان نمونه اصلاح می‌شود؟</strong>{' '}
          <MathHint
            title="تغییر زاویه و افزایش ضرب داخلی با w + ηyx"
            explanation="وقتی w_new = w + ηyx شود، ضرب داخلی جدید y w_newᵀ x = y wᵀ x + η y² ||x||² = y wᵀ x + η||x||² است که همیشه به‌اندازه η||x||² افزایش می‌یابد."
            mathTopicId="math-sign-hyperplane"
            mathTopicLabel="جمع برداری در پرسپترون"
          >
            افزایش Margin نمونه
          </MathHint>{' '}
          دقیقاً برابر <InlineMath math="\eta\|x\|^2 > 0" /> است. در <strong>Batch Perceptron</strong> اصلاح‌ها روی همه نمونه‌های <InlineMath math="\mathcal{M}" /> جمع بسته می‌شوند (<InlineMath math="w^{t+1}=w^t+\eta\sum_{i\in\mathcal{M}}y^{(i)}x^{(i)}" />) و در <strong>Online / Single-sample</strong> پس از هر نمونه اشتباه اعمال می‌شود. با مرور داده‌ها روی مسئله OR (نقطه شروع <InlineMath math="(0,0,0)" /> و <InlineMath math="\eta=1" />)، پس از ۲۰ گام به <InlineMath math="w=(-1,2,2)^T" /> یعنی خط <InlineMath math="x_1+x_2=0.5" /> می‌رسیم که تمام چهار ورودی OR را درست دسته‌بندی می‌کند.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۳. همگرایی، محدودیت در مسئله XOR و الگوریتم Pocket
        </h2>
        <p>
          طبق <strong>قضیه همگرایی پرسپترون</strong>، اگر مجموعه متناهی به‌صورت خطی و با Margin مثبت قابل جداسازی باشد، پرسپترون با <InlineMath math="\eta > 0" /> در تعداد متناهی Update همگرا می‌شود (اما تعداد Epoch، پایداری یا بیشینه بودن Margin مثل SVM تضمین نمی‌شود). برای <strong>XOR</strong> (نقاط <InlineMath math="(0,0):-1, (0,1):+1, (1,0):+1, (1,1):-1" /> روی دو قطر مربع) هیچ خط مستقیمی وجود ندارد و پرسپترون همگرا نمی‌شود؛ مگر اینکه ویژگی غیرخطی <InlineMath math="x_1 x_2" /> را اضافه کنیم: <InlineMath math="f(x) = -0.5 + x_1 + x_2 - 2x_1 x_2" />.
        </p>
        <p>
          وقتی داده‌ها خطی تفکیک‌پذیر نباشند (داده‌های نویزی)، پرسپترون ممکن است یک خط با خطای ۱۰٪ را در گام بعدی به ۲۵٪ خراب کند. در <strong>Pocket Algorithm</strong> دو بردار مستقل نگه می‌داریم: <code>current_w</code> (که همچنان حرکت می‌کند) و <code>best_w</code> (که بهترین خطای آموزشی <InlineMath math="E_{\text{train}}(w)=\frac{1}{N}\sum_{i=1}^N \mathbf{1}[\operatorname{sign}(w^Tx^{(i)})\ne y^{(i)}]" /> را تاکنون حفظ می‌کند؛ توجه به تفاوت با شبه‌کد اسلاید ۲۶ که در یادداشت انتهایی آمده است).
        </p>

        <PerceptronLossAndPocketLab />
      </div>
    ),
    summaryPoints: [
      <>تابع زیان پرسپترون <InlineMath math="L_P(y,z)=\max(0,-yz)" /> برخلاف 0-1 Loss پیوسته/مشتق‌پذیر در نقاط اشتباه است و برخلاف SSE نمونه‌های کاملاً درستِ دور از مرز را جریمه نمی‌کند.</>,
      <>قانون <InlineMath math="w^{t+1}=w^t+\eta yx" /> برای داده تفکیک‌پذیر خطی در تعداد متناهی گام همگرا می‌شود اما روی XOR بدون افزودن ویژگی <InlineMath math="x_1x_2" /> همگرا نمی‌شود.</>,
      <>برای داده‌های نویزی و غیرتفکیک‌پذیر، الگوریتم Pocket بهترین وزنِ مشاهده‌شده بر اساس <InlineMath math="E_{\text{train}}" /> را در «جیب» نگه می‌دارد.</>,
    ],
  },

  // ==================== LESSON 36 ====================
  {
    id: 'fisher-lda-scatter-and-derivation',
    number: 36,
    title: 'تحلیل تمایز خطی فیشر (Fisher LDA): معیار، ماتریس‌های پراکندگی و مثال کامل',
    groupId: 'linear-classifiers-perceptron-lda',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <p>
          در مقابل پرسپترون که فقط اشتباه‌ها را اصلاح می‌کند، <strong>Fisher Linear Discriminant Analysis (LDA)</strong> می‌پرسد: «داده‌های <InlineMath math="d" />بعدی را روی کدام جهت یک‌بعدی <InlineMath math="z = w^T x" /> تصویر (Project) کنیم تا دو کلاس بیشترین جدایی را داشته باشند؟» (برخلاف PCA که بیشینه واریانس کل را بدون برچسب می‌یابد، LDA از برچسب کلاس‌ها برای کاهش بعد و طبقه‌بندی استفاده می‌کند).
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۱. چرا بیشینه‌کردن فاصله میانگین‌ها کافی نیست؟ معیار فیشر
        </h2>
        <p>
          میانگین هر کلاس برابر <InlineMath math="\mu_k = \frac{1}{N_k}\sum_{x^{(i)}\in C_k} x^{(i)}" /> و میانگین پس از تصویر خطی برابر <InlineMath math="\mu'_k = w^T \mu_k" /> است. اگر فقط <InlineMath math="(\mu'_1 - \mu'_2)^2" /> را با قید <InlineMath math="\|w\|=1" /> بیشینه کنیم، ممکن است در جهتی قرار بگیریم که میانگین‌ها دورند ولی به علت پراکندگی زیاد درون هر کلاس، نقاط کلاس‌ها روی هم هم‌پوشانی داشته باشند. پس فیشر نسبت زیر را تعریف کرد:
        </p>
        <MathBlock math="J(w) = \frac{(\mu'_1 - \mu'_2)^2}{s_1'^2 + s_2'^2}" />
        <p>
          که هم‌زمان <strong>فاصله میانگین‌ها (صورت)</strong> را بزرگ و <strong>مجموع پراکندگی درون هر کلاس (مخرج)</strong> را کوچک می‌کند (به دلیل ضرب شدن صورت و مخرج در <InlineMath math="c^2" />، نسبت به مقیاس بردار <InlineMath math="w" /> مستقل است).
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۲. ماتریس‌های پراکندگی و استخراج فرمول نهایی LDA
        </h2>
        <p>
          پراکندگی یک‌بعدی تصویرشده برای هر کلاس برابر مجموع مربع فاصله‌هاست (<InlineMath math="s_k'^2 = \sum_{x^{(i)}\in C_k}(w^T x^{(i)} - w^T \mu_k)^2" />؛ توجه به تفاوت با واریانس که تقسیم بر <InlineMath math="N" /> یا <InlineMath math="N-1" /> دارد). با{' '}
          <MathHint
            title="ضرب بیرونی و ماتریس‌های پراکندگی S_W و S_B"
            explanation="ضرب بیرونی (x-μ)(x-μ)ᵀ تمام تغییرات محورها و هم‌تغییری آن‌ها را در یک ماتریس d×d ثبت می‌کند و |wᵀv|² را دقیقاً به فرم ماتریسی wᵀ(vvᵀ)w درمی‌آورد."
            mathTopicId="math-projection-outer-rayleigh"
            mathTopicLabel="ضرب بیرونی و نسبت ریلی"
          >
            ضرب بیرونی (Outer Product)
          </MathHint>{' '}
          ماتریس‌های پراکندگی درون‌کلاسی (<InlineMath math="S_W" />) و جدایی بین‌کلاسی (<InlineMath math="S_B" />) را می‌سازیم:
        </p>
        <MathBlock math="S_W = S_1 + S_2, \quad S_k = \sum_{x^{(i)}\in C_k}(x^{(i)}-\mu_k)(x^{(i)}-\mu_k)^T, \qquad S_B = (\mu_1-\mu_2)(\mu_1-\mu_2)^T" />
        <p>
          در نتیجه معیار فیشر به فرم <strong>نسبت ریلی</strong> درمی‌آید و با صفر قرار دادن{' '}
          <MathHint
            title="مشتق کسر برداری و مسئله مقدار ویژه تعمیم‌یافته"
            explanation="با A=wᵀS_Bw و B=wᵀS_Ww، صفر شدن گرادیان (2S_Bw·B - 2S_Ww·A)/B² = 0 معادله S_Bw = λ S_Ww را می‌دهد که در حالت دوکلاسه چون S_Bw هم‌راستای (μ₁-μ₂) است، مستقیماً به w = S_W⁻¹(μ₁-μ₂) ساده می‌شود."
            mathTopicId="math-projection-outer-rayleigh"
            mathTopicLabel="نسبت ریلی و مقدار ویژه تعمیم‌یافته"
          >
            مشتق کسر
          </MathHint>{' '}
          و فرض{' '}
          <MathHint
            title="معکوس‌پذیری ماتریس پراکندگی S_W"
            explanation="وقتی S_W تکین یا غیرقابل معکوس باشد (مثلاً در ویژگی‌های تکراری یا داده کم)، فرمول معکوس مستقیم عمل نمی‌کند و باید منظم‌سازی S_W + εI یا SVD به کار رود."
            mathTopicId="math-norms-eigen-cond-expectation"
            mathTopicLabel="مقادیر ویژه و وارون‌پذیری ماتریس"
          >
            معکوس‌پذیری <InlineMath math="S_W" />
          </MathHint>{' '}
          به جهت بهینه می‌رسیم:
        </p>
        <MathBlock math="J(w) = \frac{w^T S_B w}{w^T S_W w} \quad\Longrightarrow\quad S_W^{-1} S_B w = \lambda w \quad\xrightarrow{\text{دوکلاسه}}\quad w = S_W^{-1}(\mu_1 - \mu_2)" />

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۳. حل گام‌به‌گام مثال عددی کامل (اسلاید ۴۰)
        </h2>
        <p>
          برای <InlineMath math="C_1 = \{(0,1),(4,1),(2,0),(2,2)\}" /> و <InlineMath math="C_2 = \{(4,3),(8,3),(6,2),(6,4)\}" /> داریم:
        </p>
        <ul className="list-disc pr-6 space-y-1.5">
          <li><strong>گام ۱ (میانگین‌ها):</strong> <InlineMath math="\mu_1=(2,1)^T, \;\mu_2=(6,3)^T \implies \mu_1-\mu_2=(-4,-2)^T" />.</li>
          <li><strong>گام ۲ و ۳ (ماتریس‌های پراکندگی):</strong> انحراف نقاط در هر دو کلاس <InlineMath math="(-2,0),(2,0),(0,-1),(0,1)" /> است، پس <InlineMath math="S_1=S_2=\begin{bmatrix}8&0\\0&2\end{bmatrix}" /> و <InlineMath math="S_W=\begin{bmatrix}16&0\\0&4\end{bmatrix}" /> (پراکندگی افقی ۴ برابر عمودی است!).</li>
          <li><strong>گام ۴ (جهت بهینه و مقایسه امتیاز):</strong> <InlineMath math="w = S_W^{-1}(\mu_1-\mu_2) = \begin{bmatrix}1/16&0\\0&1/4\end{bmatrix}\begin{bmatrix}-4\\-2\end{bmatrix} = \begin{bmatrix}-0.25\\-0.5\end{bmatrix}" />. برخلاف جهت اختلاف میانگین‌ها (<InlineMath math="J \approx 1.47" />)، این جهت به محور عمودی وزن بیشتری می‌دهد و <InlineMath math="J(w)=2" /> می‌سازد!</li>
          <li><strong>گام ۵ و ۶ (تصویر و آستانه تصمیم):</strong> امتیازهای تصویرشده در <InlineMath math="C_1" /> برابر <InlineMath math="\{-0.5,-1.5\}" /> (<InlineMath math="\mu_1'=-1" />) و در <InlineMath math="C_2" /> برابر <InlineMath math="\{-2.5,-3.5\}" /> (<InlineMath math="\mu_2'=-3" />) هستند؛ با آستانه میانی متقارن <InlineMath math="\tau = \frac{-1-3}{2} = -2" /> مرز تصمیم برابر <InlineMath math="-0.25x_1-0.5x_2+2=0" /> و برای نقطه جدید <InlineMath math="(3,1)" /> امتیاز <InlineMath math="-1.25 \ge -2" /> (کلاس اول) می‌شود. (توجه: آستانه وسط میانگین‌ها در مدل گاوسی با کوواریانس مشترک و پیشین برابر بهینه است).</li>
        </ul>

        <FisherLdaProjectionLab />
      </div>
    ),
    summaryPoints: [
      <>معیار فیشر <InlineMath math="J(w) = \frac{w^T S_B w}{w^T S_W w}" /> هم‌زمان جدایی بین کلاس‌ها را بیشینه و پراکندگی درون کلاس‌ها را کمینه می‌کند.</>,
      <>در حالت دوکلاسه با معکوس‌پذیر بودن <InlineMath math="S_W" />، جهت بهینه برابر <InlineMath math="w = S_W^{-1}(\mu_1 - \mu_2)" /> است که محورهای پرپراکندگی را تضعیف می‌کند.</>,
      <>در مثال اسلاید ۴۰ با وجود فاصله بیشتر روی <InlineMath math="x_1" />، پراکندگی بالای <InlineMath math="x_1" /> سبب می‌شود جهت فیشر وزن محور دوم را بیشتر گرفته و <InlineMath math="J=2" /> بسازد.</>,
    ],
  },

  // ==================== LESSON 37 ====================
  {
    id: 'multiclass-linear-machines-and-code',
    number: 37,
    title: 'طبقه‌بندی چندکلاسه (OvR، OvO، ماشین خطی، پرسپترون چندکلاسه) و پیاده‌سازی',
    groupId: 'linear-classifiers-perceptron-lda',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <p>
          برای گسترش طبقه‌بند خطی به <InlineMath math="K > 2" /> کلاس، دو مسیر اصلی داریم: شکستن مسئله به چند مسئله دودویی (OvR / OvO) یا ساخت یک مدل مستقیم چندکلاسه (Linear Machine و Multi-class Perceptron).
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۱. رویکردهای دودویی: One-vs-Rest (OvR) و One-vs-One (OvO) + نواحی ابهام
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-1.5">
            <div className="font-bold text-fuchsia-900">One-vs-Rest (OvR / One-vs-All)</div>
            <p className="text-slate-700 leading-6">برای هر کلاس یک مدل می‌سازد تا آن را از اجتماع بقیه جدا کند (<InlineMath math="K" /> مدل برای <InlineMath math="K" /> کلاس). اگر صرفاً برچسب <InlineMath math="\pm 1" /> بگیریم، ممکن است نقطه‌ای چند برچسب مثبت یا هیچ برچسب مثبتی نگیرد (ناحیه ابهام).</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-1.5">
            <div className="font-bold text-indigo-900">One-vs-One (OvO)</div>
            <p className="text-slate-700 leading-6">
              برای هر جفت کلاس یک مدل می‌سازد؛ بنابراین{' '}
              <MathHint
                title="شمارش ترکیبیاتی جفت مدل‌ها در OvO"
                explanation="انتخاب ۲ کلاس از K کلاس بدون اهمیت ترتیب برابر (K بالای ۲) = K(K-1)/2 است؛ مثلاً برای ۵ کلاس ۱۰ مدل و برای ۱۰ کلاس ۴۵ مدل لازم است."
                mathTopicId="math-convexity-hessian-combinatorics"
                mathTopicLabel="ترکیبیات و شمارش دوتایی‌ها"
              >
                <InlineMath math="\binom{K}{2} = \frac{K(K-1)}{2}" />
              </MathHint>{' '}
              مدل با رأی‌گیری داریم. ممکن است چرخه رأی (<InlineMath math="A > B > C > A" />) ایجاد شود که به قاعده رفع تساوی نیاز دارد.
            </p>
          </div>
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۲. ماشین خطی (Linear Machine) و پرسپترون چندکلاسه
        </h2>
        <p>
          در <strong>Linear Machine</strong> برای هر کلاس تابع امتیاز <InlineMath math="f_k(x) = w_k^T x + b_k" /> تعریف کرده و برنده را با <InlineMath math="\hat{y} = \arg\max_k f_k(x)" /> تعیین می‌کنیم. مرز بین دو کلاس <InlineMath math="i, j" /> بخش‌هایی از ابرصفحه <InlineMath math="(w_i - w_j)^T x + (b_i - b_j) = 0" /> است که کلاس دیگری امتیاز بیشتری نداشته باشد؛ بنابراین هر ناحیه تصمیم اشتراک نیم‌فضاها و کاملاً <strong>محدب (Convex)</strong> است (مثلاً در مثال <InlineMath math="f_1=2x_1+x_2-1, f_2=-x_1+2x_2, f_3=x_1-x_2+1" /> برای <InlineMath math="(2,1)" /> امتیازها <InlineMath math="4, 0, 2" /> و برنده کلاس ۱ است).
        </p>
        <p>
          در <strong>Multi-class Perceptron</strong> ماتریس وزن <InlineMath math="W = [w_1, \dots, w_K]" /> داریم. هرگاه نمونه با کلاس واقعی <InlineMath math="y" /> اشتباهاً <InlineMath math="\hat{y}" /> پیش‌بینی شود، هزینه <InlineMath math="L = w_{\hat{y}}^T x - w_y^T x" /> را با Gradient Descent کمینه می‌کنیم: وزن کلاس درست را به نمونه نزدیک و وزن کلاس اشتباهِ برنده را دور می‌کنیم:
        </p>
        <MathBlock math="w_y \leftarrow w_y + \eta x, \qquad w_{\hat{y}} \leftarrow w_{\hat{y}} - \eta x" />
        <p>
          (مثال عددی: برای <InlineMath math="x=(2,1)" />، کلاس واقعی ۲، <InlineMath math="\eta=1" /> و <InlineMath math="w_1=(1,0), w_2=(0,0), w_3=(0,1)" /> که <InlineMath math="f_1=2" /> برنده اشتباه بود، پس از اصلاح <InlineMath math="w_2^{new}=(2,1)" /> با امتیاز <InlineMath math="5" /> و <InlineMath math="w_1^{new}=(-1,-1)" /> با امتیاز <InlineMath math="-3" /> می‌گیرند).
        </p>

        <MulticlassLinearAndPerceptronLab />

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۳. پیاده‌سازی NumPy، برگه مرور فرمول‌ها و یادداشت دقت علمی
        </h2>
        <div className="rounded-xl border border-slate-200 bg-slate-900 text-slate-100 p-4 text-xs sm:text-sm overflow-x-auto" dir="ltr">
          <pre className="leading-6 font-mono">{`import numpy as np
# 1) Binary Perceptron / Pocket on X (Nx2), y in {-1, +1}
w = np.zeros(X.shape[1]); b = 0.0
for _ in range(100):
    updates = 0
    for xi, yi in zip(X, y):
        if yi * (w @ xi + b) <= 0:
            w += 1.0 * yi * xi; b += 1.0 * yi; updates += 1
    if updates == 0: break

# 2) Fisher LDA via stable linear solve (SW @ w = mu1 - mu2)
mu1, mu2 = C1.mean(0), C2.mean(0)
SW = (C1 - mu1).T @ (C1 - mu1) + (C2 - mu2).T @ (C2 - mu2)
w_lda = np.linalg.solve(SW, mu1 - mu2)
tau = 0.5 * (w_lda @ mu1 + w_lda @ mu2)`}</pre>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-sm text-right">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="py-2 px-3 font-bold">روش</th>
                <th className="py-2 px-3 font-bold">نقطه قوت</th>
                <th className="py-2 px-3 font-bold">محدودیت</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr><td className="py-2 px-3 font-semibold">Perceptron (Online/Batch)</td><td className="py-2 px-3">ساده، سریع و تضمین همگرایی روی داده تفکیک‌پذیر</td><td className="py-2 px-3">حاشیه بیشینه را تضمین نمی‌کند و در داده نویزی متوقف نمی‌شود</td></tr>
              <tr><td className="py-2 px-3 font-semibold">Pocket</td><td className="py-2 px-3">بهترین وزن مشاهده‌شده را برای داده‌های نویزی حفظ می‌کند</td><td className="py-2 px-3">تضمین بهینه سراسری ندارد</td></tr>
              <tr><td className="py-2 px-3 font-semibold">Fisher LDA</td><td className="py-2 px-3">کاهش بعد با حفظ تفکیک کلاس‌ها و فرمول بسته</td><td className="py-2 px-3">حساس به تکین بودن <InlineMath math="S_W" /> و نیاز به تنظیم آستانه</td></tr>
              <tr><td className="py-2 px-3 font-semibold">Multi-class Perceptron</td><td className="py-2 px-3">آموزش مستقیم نواحی محدب چندکلاسه</td><td className="py-2 px-3">نیاز به سقف Epoch در نبود تفکیک خطی</td></tr>
            </tbody>
          </table>
        </div>

        <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-sm text-amber-950 leading-7">
          <strong>یادداشت دقت علمی و ابهامات اسلایدها:</strong> (۱) اسلاید ۱۷ در مجموعه تصاویر ارسالی وجود ندارد و SVM همراه با Logistic Regression به درس‌های بعدی موکول شده‌اند؛ (۲) در اسلاید ۱۰ فاصله بدون علامت مبدأ از مرز نیازمند قدرمطلق <InlineMath math="\frac{|w_0|}{\|w\|}" /> است؛ (۳) در اسلاید ۱۶، SSE روی خروجی sign دقیقاً ۴ برابر تعداد خطاهاست نه خود تعداد خطا؛ (۴) در اسلاید ۳۵ پراکندگی کلاس دوم باید با <InlineMath math="\mu_2" /> محاسبه شود (در اصلاح تایپی اسلاید میانگین <InlineMath math="\mu_1" /> تکرار شده بود)؛ (۵) شبه‌کد اسلاید ۲۶ فقط در صورت بهبود می‌پذیرد اما نسخه استاندارد Pocket اینجا وزن جاری را جلو می‌برد و بهترین را در جیب نگه می‌دارد؛ (۶) منبع مرجع اسلاید ۴۹ کتاب Bishop بخش 4.1 و کتاب Duda, Hart &amp; Stork است.
        </div>
      </div>
    ),
    summaryPoints: [
      <>در طبقه‌بندی چندکلاسه، OvR از <InlineMath math="K" /> مدل و OvO از <InlineMath math="\frac{K(K-1)}{2}" /> مدل استفاده می‌کنند که هر دو ممکن است دچار نواحی ابهام شوند.</>,
      <>در Linear Machine با <InlineMath math="\hat{y}=\arg\max_k (w_k^Tx+b_k)" /> ناحیه تصمیم هر کلاس محدب است و در Multi-class Perceptron هنگام خطا <InlineMath math="w_y \leftarrow w_y+\eta x" /> و <InlineMath math="w_{\hat{y}} \leftarrow w_{\hat{y}}-\eta x" /> اعمال می‌شود.</>,
      <>پرسپترون فقط در پی درست بودن سمت مرز است؛ مفاهیم حاشیه بیشینه (SVM) و احتمال (Logistic Regression) موضوع درس‌های بعدی هستند.</>,
    ],
  },
  // ==================== CHEAT SHEET 10 ====================
  {
    id: 'linear-classifiers-cheat-sheet',
    number: 110,
    groupId: 'linear-classifiers-perceptron-lda',
    title: 'چیت‌شیت بخش ۱۰: طبقه‌بندهای خطی، پرسپترون، پاکت و Fisher LDA',
    content: () => (
      <div className="space-y-6">
        <div className="rounded-xl border border-fuchsia-300 bg-fuchsia-50/70 p-4 text-sm text-fuchsia-950 leading-7">
          <strong>تصویر بزرگ بخش ۱۰:</strong> در طبقه‌بندی خطی با برچسب‌های <InlineMath math="y\in\{-1,+1\}" />، ابرصفحه <InlineMath math="w^Tx+w_0=0" /> فضا را به دو نیم‌فضا تقسیم می‌کند. <strong>پرسپترون</strong> دنبال یافتن یک مرز درست است، <strong>Pocket</strong> در داده‌های نویزی بهترین مرز را نگه می‌دارد، و <strong>Fisher LDA</strong> جهتی می‌یابد که میانگین دو کلاس بیشترین جدایی و واریانس درون‌کلاسی کمترین پراکندگی را داشته باشد.
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-1">
          ۱. فرمول‌های مرجع هندسه، پرسپترون و Fisher LDA
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100 text-slate-800">
              <tr>
                <th className="border border-slate-200 px-3 py-2 text-right">مفهوم</th>
                <th className="border border-slate-200 px-3 py-2 text-right">فرمول ریاضی</th>
                <th className="border border-slate-200 px-3 py-2 text-right">تفسیر هندسی و نکته</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">تابع تمییز و فاصله باعلامت</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="f(x;w)=w^Tx+w_0,\quad r=\frac{w^Tx+w_0}{\|w\|},\quad d_O=\frac{|w_0|}{\|w\|}" /></td>
                <td className="border border-slate-200 px-3 py-2">بردار <InlineMath math="w" /> بر مرز تصمیم عمود است (<InlineMath math="w^T(a-b)=0" />)</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">نگاشت غیرخطی (تعمیم خطی)</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="\phi(x)=[1,\,x_1,\,x_2,\,x_1^2,\,x_2^2,\,x_1x_2]^T" /></td>
                <td className="border border-slate-200 px-3 py-2">برای حل مسئله XOR جمله <InlineMath math="x_1 x_2" /> فضا را جداپذیر خطی می‌کند</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">زیان و به‌روزرسانی پرسپترون</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="L_P(y,z)=\max(0,-yz),\quad w^{t+1}=w^t+\eta y x" /></td>
                <td className="border border-slate-200 px-3 py-2">فقط روی نقاط خطاخورده <InlineMath math="yf(x)\le 0" />؛ حاشیه به اندازه <InlineMath math="\eta\|x\|^2" /> اصلاح می‌شود</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">معیار Fisher LDA</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="J(w)=\frac{(\mu'_1-\mu'_2)^2}{s_1'^2+s_2'^2}=\frac{w^T S_B w}{w^T S_W w}" /></td>
                <td className="border border-slate-200 px-3 py-2">بیشینه‌سازی فاصله میانگین‌های تصویرشده تقسیم بر مجموع واریانس‌های درون‌کلاسی</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">ماتریس‌های پراکندگی و جواب LDA</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="S_W=S_1+S_2,\; S_k=\sum_{x\in C_k}(x-\mu_k)(x-\mu_k)^T \implies w=S_W^{-1}(\mu_1-\mu_2)" /></td>
                <td className="border border-slate-200 px-3 py-2">با شرط معکوس‌پذیری <InlineMath math="S_W" />؛ آستانه نقطه میانی <InlineMath math="\tau=\frac{\mu'_1+\mu'_2}{2}" /></td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">Linear Machine &amp; Multi-class Perceptron</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="\hat{y}=\arg\max_k (w_k^Tx+b_k),\quad w_y\leftarrow w_y+\eta x,\; w_{\hat{y}}\leftarrow w_{\hat{y}}-\eta x" /></td>
                <td className="border border-slate-200 px-3 py-2">نواحی تصمیم محدب می‌سازد و مثل OvR/OvO ناحیه ابهام ندارد</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۲. مقایسه روش‌های چندکلاسه و توابع زیان خطی
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100 text-slate-800">
              <tr>
                <th className="border border-slate-200 px-3 py-2 text-right">روش چندکلاسه</th>
                <th className="border border-slate-200 px-3 py-2 text-right">تعداد مدل‌ها</th>
                <th className="border border-slate-200 px-3 py-2 text-right">نقطه ضعف / مزیت اصلی</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-slate-200 px-3 py-1.5 font-semibold">One-vs-Rest (OvR)</td>
                <td className="border border-slate-200 px-3 py-1.5" dir="ltr"><InlineMath math="K" /></td>
                <td className="border border-slate-200 px-3 py-1.5">عدم توازن کلاسی و وجود نواحی ابهام (هیچ‌کدام یا بیش از یک کلاس)</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-1.5 font-semibold">One-vs-One (OvO)</td>
                <td className="border border-slate-200 px-3 py-1.5" dir="ltr"><InlineMath math="\binom{K}{2}=\frac{K(K-1)}{2}" /></td>
                <td className="border border-slate-200 px-3 py-1.5">امکان ایجاد ناحیه ابهام چرخه‌ای در رأی‌گیری (تساوی آرا)</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-1.5 font-semibold">Linear Machine</td>
                <td className="border border-slate-200 px-3 py-1.5" dir="ltr"><InlineMath math="K" /> بردار امتیاز</td>
                <td className="border border-slate-200 px-3 py-1.5">بدون ناحیه ابهام؛ نواحی تصمیم کاملاً محدب و پیوسته</td>
              </tr>
            </tbody>
          </table>
        </div>

        <CheatSheetCardDeck
          cards={[
            {
              id: 'lc-1',
              category: 'توابع زیان',
              title: 'چرا SSE و 0-1 Loss برای طبقه‌بندی خطی مناسب نیستند؟',
              summary: 'زیان SSE نقاطی را که با اطمینان بسیار زیاد درست طبقه‌بندی شده‌اند جریمه می‌کند (حساس به Outliers)؛ و 0-1 Loss در همه‌جا مشتق صفر دارد و با گرادیان بهینه نمی‌شود.',
            },
            {
              id: 'lc-2',
              category: 'الگوریتم Pocket',
              title: 'الگوریتم Pocket چگونه مشکل همگرا نشدن پرسپترون را حل می‌کند؟',
              summary: 'وزن جاری با قانون پرسپترون حرکت می‌کند، اما هر بار خطای آموزش روی کل داده کمتر شد، یک کپی از وزن در «جیب» (best_w) ذخیره می‌شود تا در پایان برگردانده شود.',
            },
            {
              id: 'lc-3',
              category: 'Fisher LDA',
              title: 'چرا اتصال میانگین دو کلاس (μ₁ - μ₂) به‌تنهایی کافی نیست؟',
              formula: 'w = S_W^{-1}(\\mu_1 - \\mu_2)',
              summary: 'زیرا اگر کلاس‌ها در راستای مورب کشیده شده باشند، تصویر روی خط واصل میانگین‌ها هم‌پوشانی ایجاد می‌کند؛ ضرب در S_W⁻¹ همبستگی و پراکندگی درون‌کلاسی را جبران می‌کند.',
            },
            {
              id: 'lc-4',
              category: 'چندکلاسه',
              title: 'در به‌روزرسانی Multi-class Perceptron کدام دو بردار تغییر می‌کنند؟',
              formula: 'w_y \\leftarrow w_y + \\eta x,\\qquad w_{\\hat{y}} \\leftarrow w_{\\hat{y}} - \\eta x',
              summary: 'امتیاز کلاس واقعی y افزایش می‌یابد تا بالا بیاید و امتیاز کلاس اشتباهِ پیش‌بینی‌شده ŷ کاهش می‌یابد تا پایین برود.',
            },
          ]}
        />
      </div>
    ),
    summaryPoints: [
      <>در پرسپترون، ابرصفحه <InlineMath math="w^Tx+w_0=0" /> با <InlineMath math="w^{t+1}=w^t+\eta yx" /> به‌روزرسانی می‌شود و در داده‌های نویزی نسخه Pocket بهترین وزن دیده‌شده را نگه می‌دارد.</>,
      <>Fisher LDA بهترین محور تصویر را با <InlineMath math="w=S_W^{-1}(\mu_1-\mu_2)" /> می‌یابد و در حالت چندکلاسه Linear Machine نواحی تصمیم محدب و بی‌ابهام می‌سازد.</>,
    ],
  },
];
