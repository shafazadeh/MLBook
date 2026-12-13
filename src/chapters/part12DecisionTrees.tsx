import React from 'react';
import { Lesson } from './types';
import { InlineMath, MathBlock } from '../components/MathText';
import { MathHint } from '../components/MathHint';
import { CheatSheetCardDeck } from '../components/CheatSheetCardDeck';
import {
  Id3EntropyAndGainLab,
  PlayTennisAndDecisionBoundaryLab,
  PruningMdlAndGainRatioLab,
  ContinuousThresholdAndId3TraceLab,
} from '../components/diagrams/DecisionTreeDiagrams';

export const part12Lessons: Lesson[] = [
  // ==================== LESSON 42 ====================
  {
    id: 'decision-tree-basics-id3-entropy-ig',
    number: 42,
    title: 'درخت تصمیم، الگوریتم حریصانه ID3، آنتروپی، آنتروپی شرطی، Information Gain و اطلاعات متقابل',
    groupId: 'decision-trees',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <div className="rounded-xl border border-green-200 bg-green-50/70 p-4 text-[15px] text-green-950 leading-7">
          <strong>مسیر یادگیری بخش دوازدهم (بر اساس ۴۰ اسلاید درس ML شریف، فایل 12-Decision-Tree):</strong> در بخش قبل دیدیم SVM یک امتیاز خطی (یا کرنل‌شده) محاسبه می‌کند و علامت آن را می‌گیرد. <strong>Decision Tree (درخت تصمیم)</strong> به‌جای یک فرمول کلی، دنباله‌ای از سؤال‌های سلسله‌مراتبی می‌سازد تا هم مرزهای غیرخطی پله‌ای بسازد و هم تصمیم مدل کاملاً قابل تفسیر باشد.
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۱. درخت تصمیم چیست، اجزای آن کدام‌اند و در زمان Predict چه می‌کند؟ (صفحات ۱ تا ۵)
        </h2>
        <p>
          فرض کنید می‌خواهید بر اساس وضعیت هوا تصمیم بگیرید تنیس بازی کنید یا نه (یا در مثال آموزشی صفحه ۳ بر اساس سن، درد قفسه سینه، سیگار و تست فیزیکی وجود یا نبود بیماری قلبی بررسی شود — صرفاً مثال آموزشی، نه مدل بالینی). درخت Play Tennis از گره ریشه <strong>Outlook</strong> شروع می‌شود: شاخه <strong>Overcast</strong> مستقیماً به برگ <strong>Yes</strong> می‌رسد؛ شاخه <strong>Sunny</strong> به گره <strong>Humidity</strong> (High→No، Normal→Yes) و شاخه <strong>Rain</strong> به گره <strong>Wind</strong> (Strong→No، Weak→Yes) می‌رود.
        </p>
        <p>
          <strong>پیش‌بینی با دست:</strong> برای ورودی <code>Outlook=Sunny, Humidity=Normal, Wind=Strong</code> از Root شاخه Sunny و سپس Humidity=Normal را دنبال کرده و به برگ <strong>Yes</strong> می‌رسیم (اصلاً Wind بررسی نمی‌شود!). <strong>در زمان Predict، درخت دیگر یاد نمی‌گیرد؛ فقط سؤال‌های از قبل یادگرفته‌شده را دنبال می‌کند.</strong>
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100 text-slate-800">
              <tr>
                <th className="border border-slate-200 px-3 py-2 text-right">اصطلاح</th>
                <th className="border border-slate-200 px-3 py-2 text-right">معنی و مثال در Play Tennis</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">Root / Internal Node</td><td className="border border-slate-200 px-3 py-1.5">اولین سؤال (Outlook) و گره‌های میانی سؤال‌پرس (مثل Humidity و Wind)</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">Edge / Branch & Split</td><td className="border border-slate-200 px-3 py-1.5">نتیجه هر سؤال (مثل Sunny) و عمل تقسیم نمونه‌ها بر اساس یک شرط</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">Leaf / Terminal Node</td><td className="border border-slate-200 px-3 py-1.5">پاسخ نهایی کلاس (Yes یا No)</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5 font-semibold">Feature / Target / Depth</td><td className="border border-slate-200 px-3 py-1.5">ویژگی ورودی (Wind)، برچسب هدف (PlayTennis) و تعداد یال‌ها از ریشه تا گره (عمق ریشه = ۰)</td></tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۲. چگونه درخت یاد می‌گیرد؟ جست‌وجوی حریصانه Top-down و الگوریتم ID3 (صفحات ۶ تا ۱۱)
        </h2>
        <p>
          پیدا کردن درخت بهینه (مثلاً با کمترین تعداد گره) در حالت عمومی از نظر محاسباتی دشوار (<strong>NP-Complete</strong>) است. به همین دلیل الگوریتم <strong>ID3</strong> از جست‌وجوی <strong>Greedy Top-down</strong> (بدون Backtracking؛ از ریشه به برگ، بازگشتی روی زیرمجموعه‌ها) استفاده می‌کند تا در هر گره ویژگی‌ای را برگزیند که گروه‌های حاصل تا حد ممکن <strong>خالص (Pure)</strong> شوند:
        </p>
        <div dir="ltr" className="rounded-xl bg-slate-900 text-slate-100 p-4 text-xs font-mono overflow-x-auto leading-6">
          <pre>{`ID3(S, A, parent_majority):
    if S is empty:                          return Leaf(parent_majority)
    if all labels in S are identical:       return Leaf(the common label)
    if A is empty:                          return Leaf(majority_label(S))

    a = feature with maximum Information Gain on S
    node = DecisionNode(a)
    for each possible value v of a:
        Sv = samples in S where a == v
        node.children[v] = ID3(Sv, A - {a}, majority_label(S))
    return node`}</pre>
        </div>
        <p>
          در ID3 کلاسیک، ویژگی دسته‌ای استفاده‌شده از مجموعه <InlineMath math="A" /> حذف می‌شود (چون مقدارش در آن شاخه دیگر ثابت است؛ این قاعده برای ویژگی پیوسته در همه الگوریتم‌ها برقرار نیست). اگر شاخه‌ای هیچ نمونه آموزشی نداشته باشد، کلاس اکثریت والد در برگ قرار می‌گیرد. بهترین انتخاب فعلی الزاماً بهینه‌ترین درخت سراسری را نمی‌سازد!
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۳. خلوص و Entropy: اندازه‌گیری عدم قطعیت بر حسب bit (صفحات ۱۲ تا ۱۵)
        </h2>
        <p>
          سه ظرف را مقایسه کنید: ظرف A (۱۰ Yes، ۰ No = کاملاً خالص)، ظرف B (۵ Yes، ۵ No = بیشترین اختلاط دودویی) و ظرف C (۹ Yes، ۱ No = نسبتاً خالص). برای سنجش دقیق ناخالصی، از{' '}
          <MathHint
            title="لگاریتم پایه ۲، بیت اطلاعات و قرارداد 0·log₂(0)=0"
            explanation="اطلاعات یک رخداد با احتمال p برابر -log₂(p) بیت است تا اطلاعات دو پیشامد مستقل (احتمال pq) با هم جمع شوند. با حد گرفتن از p→0⁺ قرارداد 0·log₂(0)=0 را می‌گذاریم."
            mathTopicId="math-entropy-log2-logic"
            mathTopicLabel="لگاریتم مبنای ۲، آنتروپی و منطق"
          >
            آنتروپی (Entropy)
          </MathHint>{' '}
          استفاده می‌کنیم:
        </p>
        <MathBlock math="H(Y) = \mathbb{E}[-\log_2 P(Y)] = -\sum_{k=1}^{K} p_k \log_2 p_k, \qquad 0 \le H(Y) \le \log_2 K" />
        <p>
          مقادیر مثال‌های دستی: برای ظرف A (<InlineMath math="10, 0" />) داریم <InlineMath math="H = -1\log_2 1 - 0\log_2 0 = 0" />؛ برای ظرف B (<InlineMath math="5, 5" />) داریم <InlineMath math="H = -0.5(-1) - 0.5(-1) = 1\text{ bit}" />؛ و برای ظرف C (<InlineMath math="9, 1" />) داریم <InlineMath math="H = -0.9\log_2(0.9) - 0.1\log_2(0.1) \approx 0.469\text{ bit}" />. بیشینه Entropy در <InlineMath math="K" /> کلاس برابر <InlineMath math="\log_2 K" /> است (پس محدوده <InlineMath math="[0,1]" /> تنها مختص مسئله دودویی است).
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۴. Conditional Entropy، Information Gain و Mutual Information (صفحات ۱۶ تا ۲۱)
        </h2>
        <p>
          پس از پرسیدن ویژگی <InlineMath math="A" />، میانگین معمولی گرفتن از آنتروپی شاخه‌ها غلط است؛ چون یک شاخه تک‌نمونه‌ای خالص نباید هم‌وزن شاخه ۹۹ نمونه‌ایِ نامطمئن باشد! با استفاده از <InlineMath math="P(A=v, Y=k)=P(A=v)P(Y=k\mid A=v)" /> می‌رسیم به میانگین وزنی شاخه‌ها (<InlineMath math="|S|" /> نشانه تعداد اعضای مجموعه است):
        </p>
        <MathBlock math="H(Y\mid A) = \sum_{v \in Values(A)} \frac{|S_v|}{|S|} H(S_v), \qquad IG(S, A) = H(S) - H(Y\mid A)" />
        <p>
          <strong>Information Gain (IG)</strong> همان کاهش عدم قطعیت است که با فراوانی‌های دقیق همیشه نامنفی است؛ و در هر گره ID3 ویژگی بیشینه‌کننده را برمی‌گزیند: <InlineMath math="A^* = \arg\max_{A \in remaining} IG(S, A)" /> (معادل کمینه کردن Conditional Entropy). این مقدار بر حسب احتمال‌های تجربی دقیقاً همان <strong>Mutual Information</strong> است:
        </p>
        <MathBlock math="I(A; Y) = H(Y) - H(Y\mid A) = \sum_{v,k} P(A=v, Y=k)\log_2\frac{P(A=v, Y=k)}{P(A=v)P(Y=k)}" />
        <p>
          وقتی <InlineMath math="A" /> و <InlineMath math="Y" /> مستقل باشند، <InlineMath math="I(A;Y)=0" /> است (توجه: MI روابط غیرخطی و دسته‌ای را هم آشکار می‌کند؛ نوشتار معکوس با منفی در صفحه ۱۸ کاملاً معادل است).
        </p>
        <p>
          <strong>حل مثال صفحه ۱۲ (<InlineMath math="29+,\; 35-" />، ۶۴ نمونه، <InlineMath math="H(\text{Parent})=0.9937" />):</strong> تقسیم <InlineMath math="A_1" /> به <InlineMath math="(21,5)" /> و <InlineMath math="(8,30)" /> آنتروپی وزنی <InlineMath math="0.7278" /> و <InlineMath math="IG = 0.2659" /> می‌دهد؛ تقسیم <InlineMath math="A_2" /> به <InlineMath math="(18,33)" /> و <InlineMath math="(11,2)" /> آنتروپی وزنی <InlineMath math="0.8722" /> و <InlineMath math="IG = 0.1214" /> می‌دهد؛ پس <InlineMath math="A_1" /> انتخاب بهتری است.
        </p>

        <Id3EntropyAndGainLab />
      </div>
    ),
    summaryPoints: [
      <>الگوریتم ID3 به‌صورت حریصانه (Greedy Top-down) و بدون Backtracking در هر گره ویژگی بیشینه‌کننده Information Gain را انتخاب می‌کند.</>,
      <>آنتروپی <InlineMath math="H(Y)=-\sum_{k=1}^K p_k \log_2 p_k" /> عدم قطعیت گره را بر حسب bit می‌سنجد و در توزیع یکنواخت به حداکثر <InlineMath math="\log_2 K" /> می‌رسد.</>,
      <>آنتروپی شرطی <InlineMath math="H(Y|A)=\sum_v \frac{|S_v|}{|S|}H(S_v)" /> میانگین وزنی آنتروپی فرزندان است و <InlineMath math="IG(S,A)=H(S)-H(Y|A)" /> معادل اطلاعات متقابل تجربی <InlineMath math="I(A;Y)" /> است.</>,
    ],
  },

  // ==================== LESSON 43 ====================
  {
    id: 'decision-tree-play-tennis-gini-and-logic',
    number: 43,
    title: 'حل کامل Play Tennis با ID3، شاخص ناخالصی Gini، فضای فرضیه‌ها، قوانین منطقی و هندسه مرز تصمیم',
    groupId: 'decision-trees',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <div className="rounded-xl border border-green-200 bg-green-50/70 p-4 text-[15px] text-green-950 leading-7">
          در این درس مهم‌ترین مثال عددی یعنی <strong>Play Tennis (۱۴ روز)</strong> را گام‌به‌گام حل می‌کنیم، معیار جایگزین <strong>Gini Impurity</strong> را یاد می‌گیریم، و می‌بینیم درخت تصمیم چگونه یک تابع در فضای فرضیه‌ها، یک مجموعه قانون منطقی <strong>IF/ELSE</strong> و یک مرز مستطیلی موازی محورها می‌سازد (صفحات ۵، ۱۳، ۱۷–۲۷).
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۱. حل کامل و گام‌به‌گام Play Tennis با ID3 (۱۴ نمونه آموزشی، صفحه ۲۲)
        </h2>
        <p>
          داده شامل ۱۴ روز (D1 تا D14) با ۴ ویژگی پیش‌بینی‌کننده <code>Outlook</code>، <code>Temperature</code>، <code>Humidity</code> و <code>Wind</code> است (ستون <code>Day</code> فقط شناسه است و برای Split بررسی نمی‌شود). در ریشه ۹ روز <code>Yes</code> و ۵ روز <code>No</code> داریم:
        </p>
        <details className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-xs">
          <summary className="cursor-pointer font-bold text-slate-800 select-none">
            مشاهده جدول کامل ۱۴ نمونه آموزشی Play Tennis (صفحه ۲۲ اسلاید)
          </summary>
          <div className="overflow-x-auto mt-3">
            <table className="w-full text-xs border-collapse border border-slate-200 bg-white">
              <thead className="bg-slate-100 text-slate-800">
                <tr>
                  <th className="border border-slate-200 px-2 py-1">Day</th>
                  <th className="border border-slate-200 px-2 py-1">Outlook</th>
                  <th className="border border-slate-200 px-2 py-1">Temperature</th>
                  <th className="border border-slate-200 px-2 py-1">Humidity</th>
                  <th className="border border-slate-200 px-2 py-1">Wind</th>
                  <th className="border border-slate-200 px-2 py-1">PlayTennis</th>
                </tr>
              </thead>
              <tbody dir="ltr" className="text-center font-mono">
                {[
                  ['D1', 'Sunny', 'Hot', 'High', 'Weak', 'No'],
                  ['D2', 'Sunny', 'Hot', 'High', 'Strong', 'No'],
                  ['D3', 'Overcast', 'Hot', 'High', 'Weak', 'Yes'],
                  ['D4', 'Rain', 'Mild', 'High', 'Weak', 'Yes'],
                  ['D5', 'Rain', 'Cool', 'Normal', 'Weak', 'Yes'],
                  ['D6', 'Rain', 'Cool', 'Normal', 'Strong', 'No'],
                  ['D7', 'Overcast', 'Cool', 'Normal', 'Strong', 'Yes'],
                  ['D8', 'Sunny', 'Mild', 'High', 'Weak', 'No'],
                  ['D9', 'Sunny', 'Cool', 'Normal', 'Weak', 'Yes'],
                  ['D10', 'Rain', 'Mild', 'Normal', 'Weak', 'Yes'],
                  ['D11', 'Sunny', 'Mild', 'Normal', 'Strong', 'Yes'],
                  ['D12', 'Overcast', 'Mild', 'High', 'Strong', 'Yes'],
                  ['D13', 'Overcast', 'Hot', 'Normal', 'Weak', 'Yes'],
                  ['D14', 'Rain', 'Mild', 'High', 'Strong', 'No'],
                ].map((r) => (
                  <tr key={r[0]} className={r[5] === 'Yes' ? 'bg-green-50/40' : 'bg-rose-50/40'}>
                    {r.map((c, idx) => (
                      <td key={idx} className={`border border-slate-200 px-2 py-1 ${idx === 5 ? (c === 'Yes' ? 'font-bold text-green-700' : 'font-bold text-rose-700') : ''}`}>{c}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
        <MathBlock math="H(S) = -\frac{9}{14}\log_2\frac{9}{14} - \frac{5}{14}\log_2\frac{5}{14} \approx 0.9403\text{ bit}" />
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100 text-slate-800">
              <tr>
                <th className="border border-slate-200 px-3 py-2 text-right">ویژگی کاندید</th>
                <th className="border border-slate-200 px-3 py-2 text-right">شاخه‌ها (Yes / No) و Entropy</th>
                <th className="border border-slate-200 px-3 py-2 text-right">Entropy وزنی</th>
                <th className="border border-slate-200 px-3 py-2 text-right">Information Gain</th>
              </tr>
            </thead>
            <tbody>
              <tr className="bg-green-50/60 font-semibold">
                <td className="border border-slate-200 px-3 py-1.5">Outlook ★</td>
                <td className="border border-slate-200 px-3 py-1.5">Sunny(2,3→0.9710) | Overcast(4,0→0) | Rain(3,2→0.9710)</td>
                <td className="border border-slate-200 px-3 py-1.5 font-mono" dir="ltr">0.6935</td>
                <td className="border border-slate-200 px-3 py-1.5 font-mono text-green-700" dir="ltr">0.2467</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-1.5">Humidity</td>
                <td className="border border-slate-200 px-3 py-1.5">High(3,4→0.9852) | Normal(6,1→0.5917)</td>
                <td className="border border-slate-200 px-3 py-1.5 font-mono" dir="ltr">0.7885</td>
                <td className="border border-slate-200 px-3 py-1.5 font-mono" dir="ltr">0.1518</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-1.5">Wind</td>
                <td className="border border-slate-200 px-3 py-1.5">Weak(6,2→0.8113) | Strong(3,3→1.000)</td>
                <td className="border border-slate-200 px-3 py-1.5 font-mono" dir="ltr">0.8922</td>
                <td className="border border-slate-200 px-3 py-1.5 font-mono" dir="ltr">0.0481</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-1.5">Temperature</td>
                <td className="border border-slate-200 px-3 py-1.5">Hot(2,2→1) | Mild(4,2→0.9183) | Cool(3,1→0.8113)</td>
                <td className="border border-slate-200 px-3 py-1.5 font-mono" dir="ltr">0.9111</td>
                <td className="border border-slate-200 px-3 py-1.5 font-mono" dir="ltr">0.0292</td>
              </tr>
            </tbody>
          </table>
        </div>
        <ul className="list-disc pr-6 space-y-1.5 text-[15px]">
          <li><strong>ریشه = Outlook</strong> (<InlineMath math="IG=0.2467" /> بیشینه است؛ اختلاف جزئی ارقام با اسلاید از گرد کردن است). شاخه <strong>Overcast</strong> دارای ۴ Yes و ۰ No است، پس فوراً برگ <strong>Yes</strong> می‌شود.</li>
          <li><strong>شاخه Sunny (۵ روز: D1, D2, D8, D9, D11 ← ۲ Yes, ۳ No, <InlineMath math="H=0.971" />):</strong> حتماً Gain را دوباره روی همین زیرمجموعه حساب می‌کنیم! <strong>Humidity</strong> دو فرزند کاملاً خالص می‌سازد (High: ۳ No؛ Normal: ۲ Yes) پس <InlineMath math="IG(S_{\text{Sunny}},\text{Humidity}) = 0.971" /> (در برابر Temperature≈0.571 و Wind≈0.020) و انتخاب می‌شود.</li>
          <li><strong>شاخه Rain (۵ روز: D4, D5, D6, D10, D14 ← ۳ Yes, ۲ No, <InlineMath math="H=0.971" />):</strong> <strong>Wind</strong> دو فرزند کاملاً خالص می‌سازد (Weak: ۳ Yes؛ Strong: ۲ No) پس <InlineMath math="IG(S_{\text{Rain}},\text{Wind})=0.971" /> و انتخاب می‌شود. درخت نهایی ۳ گره تصمیم و ۵ برگ (مجموعاً ۸ گره، عمق ۲) دارد و روی هر ۱۴ نمونه ۱۰۰٪ درست است (اما این به‌تنهایی بی‌خطا بودن روی داده جدید را تضمین نمی‌کند).</li>
        </ul>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۲. شاخص Gini Impurity و مقایسه با Entropy (صفحه ۱۳؛ توضیح تکمیلی)
        </h2>
        <p>
          معیار جایگزین Entropy در اسلاید ۱۳ (و الگوریتم CART) <strong>Gini Impurity</strong> است که بدون لگاریتم احتمال متفاوت بودن دو نمونه تصادفی هم‌توزیع را می‌سنجد:
        </p>
        <MathBlock math="\operatorname{Gini}(S) = 1 - \sum_{k=1}^{K} p_k^2, \qquad \Delta\operatorname{Gini} = \operatorname{Gini}(S) - \sum_v \frac{|S_v|}{|S|}\operatorname{Gini}(S_v)" />
        <p>
          مقادیر مقایسه: خالص (۱۰۰٪ / ۰٪) ← Entropy=0، Gini=0؛ ترکیب ۹۰٪ / ۱۰٪ ← Entropy≈0.469، <InlineMath math="\text{Gini}=1-(0.81+0.01)=0.18" />؛ متعادل (۵۰٪ / ۵۰٪) ← Entropy=1، Gini=0.5. در Play Tennis، Gini والد برابر <InlineMath math="1 - (9/14)^2 - (5/14)^2 \approx 0.4592" /> و برای Outlook برابر <InlineMath math="\frac{5}{14}(0.48) + 0 + \frac{5}{14}(0.48) = 0.3429" /> و کاهش Gini برابر <InlineMath math="0.1163" /> است.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۳. فضای فرضیه‌ها، قوانین منطقی AND/OR و هندسه مرز موازی محورها (صفحات ۲۳ تا ۲۷)
        </h2>
        <p>
          مدل به‌دنبال یافتن <InlineMath math="h \in \mathcal{H}" /> است تا تابع مجهول <InlineMath math="f: X \to Y" /> را تقریب بزند. صفحه ۲۳ بیان می‌کند روی داده‌های گسسته و <strong>conflict-free</strong> (نبود دو نمونه یکسان با برچسب متناقض مثل <InlineMath math="(1,0)\to\text{Yes}" /> و <InlineMath math="(1,0)\to\text{No}" />) با رشد کامل و نبود توقف زودهنگام، ID3 درختی سازگار با داده آموزشی می‌یابد.
        </p>
        <p>
          درخت‌های بولی و{' '}
          <MathHint
            title="منطق بولی AND/OR/NOT و نمایش Disjunction of Conjunctions"
            explanation="هر مسیر از ریشه تا برگ ترکیب AND شروط روی یال‌هاست (Conjunction) و اجتماع مسیرهای منتهی به کلاس هدف ترکیب OR آن‌هاست (Disjunction)."
            mathTopicId="math-entropy-log2-logic"
            mathTopicLabel="منطق بولی (∧, ∨, ¬) و آنتروپی"
          >
            نمایش Disjunction of Conjunctions
          </MathHint>{' '}
          صفحات ۲۵–۲۶ شامل <InlineMath math="y = x_1 \land x_5" />، <InlineMath math="y = x_1 \lor x_4" /> و <InlineMath math="y = (x_1 \land x_5) \lor (x_2 \land \neg x_4)" /> هستند؛ برای Play Tennis قوانین IF/ELSE برابر است با:
        </p>
        <div dir="ltr" className="rounded-xl bg-slate-900 text-slate-100 p-3.5 text-xs font-mono leading-6">
          <pre>{`IF (Outlook == Overcast)
OR (Outlook == Sunny AND Humidity == Normal)
OR (Outlook == Rain AND Wind == Weak) -> Yes;  OTHERWISE -> No`}</pre>
        </div>
        <p>
          از نظر هندسی (صفحه ۲۷)، هر شرط تک‌ویژگی مثل <InlineMath math="x_1 \le 2" /> یا <InlineMath math="x_2 \le 3" /> فضا را با خطوط <strong>موازی محورهای مختصات (Axis-parallel)</strong> به مستطیل‌ها (یا Hyperrectangle در ابعاد بالاتر) تقسیم می‌کند؛ برعکس خط مورب SVM. این تفسیرپذیری بالا لزوماً رابطه علّی (Causality) را ثابت نمی‌کند و برای تقریب مرز مورب به گره‌های پله‌ای زیادی نیاز دارد.
        </p>

        <PlayTennisAndDecisionBoundaryLab />
      </div>
    ),
    summaryPoints: [
      <>در حل کامل Play Tennis، ویژگی Outlook (با IG=0.2467) ریشه می‌شود، Overcast مستقیماً برگ Yes است و Gain در شاخه‌های Sunny و Rain باید جداگانه روی نمونه‌های همان شاخه حساب شود.</>,
      <>Gini Impurity برابر <InlineMath math="1-\sum p_k^2" /> بدون لگاریتم ناخالصی را می‌سنجد و بین ۰ تا ۰٫۵ (در دو کلاس) تغییر می‌کند.</>,
      <>هر درخت معادل یک عبارت OR از AND مسیرها (Disjunction of Conjunctions) است و فضا را به‌صورت ناحیه‌های مستطیلی موازی محورها (Axis-parallel) تقسیم می‌کند.</>,
    ],
  },

  // ==================== LESSON 44 ====================
  {
    id: 'decision-tree-bias-overfitting-pruning-c45',
    number: 44,
    title: 'بایاس استقرایی (Inductive Bias)، اصل Occam، Overfitting، Early Stopping، Reduced-error Pruning، MDL و C4.5',
    groupId: 'decision-trees',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <div className="rounded-xl border border-green-200 bg-green-50/70 p-4 text-[15px] text-green-950 leading-7">
          چرا درخت‌های بیش‌ازحد بزرگ روی داده آزمون خراب می‌کنند و چطور جلوی حفظ کردن نویز را بگیریم؟ در این درس مفهوم <strong>Inductive Bias</strong>، تعریف ریاضی <strong>Overfitting</strong>، روش‌های <strong>Early Stopping</strong>، <strong>Reduced-error Pruning</strong>، معیار <strong>MDL</strong> و توسعه‌های <strong>C4.5 (Rule Pruning و Gain Ratio)</strong> را می‌آموزیم (صفحات ۲۸ تا ۳۶).
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۱. Inductive Bias، اصل Occam و استثنای XOR (صفحات ۲۸ و ۲۹)
        </h2>
        <p>
          <strong>Restriction Bias</strong> برخی مدل‌ها را کلاً از فضای فرضیه کنار می‌گذارد (مثلاً فقط خط راست)، ولی در <strong>Preference Bias</strong> مدل‌های زیادی مجازند و الگوریتم برخی را ترجیح می‌دهد: ID3 درخت ساده را با انتخاب بیشترین IG در هر گره ترجیح می‌دهد (اما تضمینی به کم‌گره‌ترین درخت جهان نیست). طبق اصل <strong>Occam's Razor (تیغ اوکام)</strong>، در عملکرد مشابه توضیح ساده‌تر ارجح است (معمولاً واریانس کمتر؛ در مقابل، درخت بیش‌ازحد ساده دچار Underfitting می‌شود).
        </p>
        <p>
          <strong>مثال تکمیلی XOR:</strong> در <InlineMath math="y = x_1 \oplus x_2" /> هر دو شاخه <InlineMath math="x_1=0" /> و <InlineMath math="x_1=1" /> همچنان یک صفر و یک یک دارند، پس <InlineMath math="IG=0" /> در ریشه به معنی بی‌فایده بودن همه Splitهای بعدی نیست؛ اگر درخت با ویژگی‌های باقی‌مانده ادامه دهد، در سطح دوم همه برگ‌ها خالص می‌شوند.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۲. Overfitting چیست و چه زمانی رخ می‌دهد؟ (صفحات ۳۰ تا ۳۲)
        </h2>
        <p>
          اگر به Play Tennis یک نمونه نویزی اضافه کنیم (<code>Sunny, Hot, Normal, Strong → No</code>)، درخت برای ۰٪ خطای آموزش مجبور می‌شود زیر شاخه Normal دوباره روی Temperature تقسیم بسازد و یک استثنای احتمالی یا خطای برچسب را حفظ کند. تعریف دقیق صفحه ۳۲: فرضیه <InlineMath math="h" /> نسبت به <InlineMath math="h'" /> دچار Overfit است هرگاه:
        </p>
        <MathBlock math="\operatorname{error}_{\text{train}}(h) < \operatorname{error}_{\text{train}}(h') \qquad \text{اما} \qquad \operatorname{error}_{\text{true}}(h) > \operatorname{error}_{\text{true}}(h')" />
        <p>
          (خطای واقعی روی توزیع داده با داده مستقل برآورد می‌شود). همان‌طور که با رشد درخت Training Accuracy بالا می‌رود، Validation/Test Accuracy پس از نقطه‌ای افت می‌کند (مثلاً درخت عمق ۱: آموزش ۷۰٪/اعتبار ۶۹٪؛ عمق ۴: آموزش ۹۱٪/اعتبار ۸۸٪؛ عمق ۲۰: آموزش ۱۰۰٪/اعتبار ۷۶٪).
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۳. Early Stopping، Reduced-error Pruning و MDL (صفحات ۳۳ تا ۳۵)
        </h2>
        <p>
          دو راهبرد کلی برای کنترل پیچیدگی درخت داریم:
        </p>
        <ul className="list-disc pr-6 space-y-2">
          <li>
            <strong>Early Stopping (Pre-pruning):</strong> توقف پیش از رشد کامل، مثلاً با آزمون معناداری آماری (اسلاید ۳۴) یا هایپرپارامترهایی مانند <code>max_depth</code>، <code>min_samples_split</code>، <code>min_samples_leaf</code> و <code>min_impurity_decrease</code>. در برگ متوقف‌شده برچسب اکثریت را برمی‌گردانیم (مثلاً ۱۶ Yes از ۲۰ نمونه نسبت ۰٫۸ می‌دهد ولی احتمال کالیبره‌شده نیست). مزیت: هزینه کمتر؛ عیب: ممکن است مثل XOR زود متوقف شود.
          </li>
          <li>
            <strong>Post-pruning و Reduced-error Pruning (اسلاید ۳۵):</strong> داده را به Training (ساخت درخت و تعیین اکثریت)، Validation (تصمیم هرس) و Test (ارزیابی نهایی، جدا از هرس!) تقسیم می‌کنیم. سپس به‌طور حریصانه هر گره داخلی را موقتاً با برگ اکثریت جایگزین کرده و حذفی را که بیشترین بهبود دقت Validation (یا در سیاست تساوی، بدون افت دقت) می‌دهد اعمال می‌کنیم. در مثال تکمیلی ۳۰ نمونه Validation: از ۶ خطا (۸۰٪)، حذف A به ۴ خطا (۸۶٫۷٪) می‌رسد، B به ۸ خطا (۷۳٫۳٪) و C روی ۶ خطا می‌ماند؛ پس ابتدا A هرس می‌شود.
          </li>
          <li>
            <strong>Minimum Description Length (MDL، اسلاید ۳۴):</strong> انتخاب درختی که جمع هزینه توصیف مدل و خطاهای آن کمینه شود: <InlineMath math="L(\text{Tree}) + L(\text{Data} \mid \text{Tree})" /> (مثلاً بین درخت ساده با مجموع <InlineMath math="20+80=100" />، متوسط با <InlineMath math="40+20=60" /> و پیچیده با <InlineMath math="120+0=120" />، درخت متوسط کمترین هزینه را دارد — مشابه فلسفه تعادل پیچیدگی در Ridge ولی با فرمول متفاوت).
          </li>
        </ul>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۴. C4.5: Rule Post-Pruning و تعدیل ویژگی‌های پرمقدار با Gain Ratio (صفحه ۳۶)
        </h2>
        <p>
          در اسلاید ۳۶ روش Rule Pruning در C4.5 مطرح شده است: ۱) ساخت درخت روی Train، ۲) تبدیل مسیرها به قوانین IF-THEN، ۳) هرس مستقل پیش‌شرط‌هایی که حذفشان برآورد دقت را بهتر می‌کند (مثلاً حذف <code>Temp=Mild</code> از مسیر Sunny &amp; Normal)، و ۴) مرتب‌سازی قوانین بر اساس دقت تخمینی.
        </p>
        <p>
          <strong>تکمیلی (Gain Ratio):</strong> اگر ستون شناسه یکتای <code>Day</code> را به ID3 بدهیم، ۱۴ شاخه تک‌عضوی با Entropy=0 می‌سازد و حداکثر <InlineMath math="IG=0.9403" /> را می‌گیرد! C4.5 ویژگی‌های پیوسته را هم می‌پذیرد و برای تعدیل گرایش IG به ویژگی‌های با مقادیر متمایز زیاد، <strong>Gain Ratio</strong> را تعریف می‌کند:
        </p>
        <MathBlock math="\operatorname{SplitInfo}(S, A) = -\sum_v \frac{|S_v|}{|S|}\log_2\frac{|S_v|}{|S|}, \qquad \operatorname{GainRatio}(S, A) = \frac{IG(S, A)}{\operatorname{SplitInfo}(S, A)}" />
        <p>
          برای Day با ۱۴ مقدار یکتا، <InlineMath math="\operatorname{SplitInfo}=\log_2 14 \approx 3.807" /> و Gain Ratio ≈ 0.247 است، در حالی که برای Outlook (<InlineMath math="\operatorname{SplitInfo}\approx 1.577" />) برابر ۰٫۱۵۶ می‌شود؛ بنابراین حذف شناسه‌ها همچنان ضروری است و C4.5 در عمل شرط داشتن IG کافی را هم قبل از مقایسه نسبت لحاظ می‌کند (اگر مخرج صفر باشد تقسیم بی‌اثر کنار گذاشته می‌شود).
        </p>

        <PruningMdlAndGainRatioLab />
      </div>
    ),
    summaryPoints: [
      <>Overfitting زمانی است که فرضیه پیچیده‌تر h خطای آموزشی کمتر (<InlineMath math="\text{error}_{\text{train}}(h) &lt; \text{error}_{\text{train}}(h')" />) اما خطای واقعی بیشتری روی توزیع داشته باشد.</>,
      <>Early Stopping رشد درخت را زود متوقف می‌کند (ریسک در مسائلی مثل XOR)، در حالی که Reduced-error Pruning بعد از رشد کامل، زیردرخت‌ها را حریصانه روی Validation Set هرس می‌کند.</>,
      <>C4.5 مسیرها را به قوانین تبدیل و هرس می‌کند و با Gain Ratio (<InlineMath math="IG / \text{SplitInfo}" />) تمایل شدید Information Gain به ویژگی‌های دارای مقادیر متمایز بسیار زیاد را تعدیل می‌کند.</>,
    ],
  },

  // ==================== LESSON 45 ====================
  {
    id: 'decision-tree-continuous-python-and-notes',
    number: 45,
    title: 'ویژگی‌های عددی (آستانه‌یابی پیوسته)، مزایا و محدودیت‌ها، پیاده‌سازی Python از صفر، Cheat Sheet و حدود علمی',
    groupId: 'decision-trees',
    content: () => (
      <div className="space-y-6 text-stone-800 leading-8">
        <div className="rounded-xl border border-green-200 bg-green-50/70 p-4 text-[15px] text-green-950 leading-7">
          در درس پایانی بخش درخت تصمیم یاد می‌گیریم چگونه ویژگی‌های <strong>عددی و پیوسته</strong> مثل سن یا دما را با یافتن Threshold بهینه تقسیم کنیم (صفحه ۳۷)، جایگاه تاریخی، مزایا و محدودیت‌های درخت‌ها را بررسی می‌کنیم (صفحات ۳۸ تا ۴۰)، و تمام پیاده‌سازی <strong>Python از صفر</strong> و <strong>Cheat Sheet</strong> را یک‌جا مرور می‌کنیم.
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۱. ویژگی‌های عددی (Continuous Attributes) و گسسته‌سازی (صفحه ۳۷)
        </h2>
        <p>
          برای یک ویژگی عددی <InlineMath math="x_j" />، درخت شرط دودویی <InlineMath math="x_j \le t" /> (چپ) در برابر <InlineMath math="x_j &gt; t" /> (راست) می‌سازد. پس از مرتب‌سازی مقادیر یکتای مشاهده‌شده، تمام آستانه‌های بین دو مقدار متوالی تقسیم یکسانی می‌سازند؛ لذا به‌طور استاندارد میانگین دو مقدار متوالی را کاندید می‌کنیم (بین دو مقدار مساوی آستانه‌ای نیست؛ و برخلاف ID3 دسته‌ای، در درخت‌های عددی یک ویژگی ممکن است در یک مسیر چند بار با Thresholdهای مختلف ظاهر شود):
        </p>
        <MathBlock math="t_i = \frac{x_{(i)} + x_{(i+1)}}{2}" />
        <p>
          <strong>مثال عددی تکمیلی:</strong> دماهای مرتب‌شده <InlineMath math="[10, 15, 20, 25, 30]" /> با برچسب‌های <code>No, No, Yes, Yes, Yes</code> (<InlineMath math="H(S) \approx 0.971" />). آستانه‌های کاندید: ۱۲٫۵ (IG=0.3219)، <strong>۱۷٫۵</strong> (هر دو شاخه کاملاً خالص ← <strong>IG=0.9710</strong>)، ۲۲٫۵ (IG=0.4200) و ۲۷٫۵ (IG=0.1710). پس شرط <code>Temperature &lt;= 17.5</code> از داده آموخته می‌شود! روش جایگزین، <strong>Discretization</strong> (تبدیل به دسته‌های Cold/Mild/Hot) است که ساده است اما در مرزهای نامناسب اطلاعات از دست می‌دهد.
        </p>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۲. مزایا، محدودیت‌ها و جایگاه درخت تصمیم (صفحات ۳۸ تا ۴۰)
        </h2>
        <p>
          صفحه ۳۸ نتایج مطالعه تجربی <em>Caruana &amp; Niculescu-Mizil (ICML 2006)</em> را گزارش می‌دهد که در آن هشت ردیف برتر به مدل‌های مبتنی بر درخت مانند Boosted Trees، Random Forest و Bagged Trees اختصاص داشته است (نتیجه ویژه مسائل و معیارهای همان مطالعه است، نه برتری همیشگی).
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100 text-slate-800">
              <tr>
                <th className="border border-slate-200 px-3 py-2 text-right">مزایا (صفحه ۳۹ و تکمیلی)</th>
                <th className="border border-slate-200 px-3 py-2 text-right">محدودیت‌ها (تکمیلی)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border border-slate-200 px-3 py-1.5">درخت کوچک به‌سادگی تفسیر می‌شود و معمولاً Scaling نمی‌خواهد</td><td className="border border-slate-200 px-3 py-1.5">درخت عمیق سخت‌فهم است و بدون محدودیت دچار Overfitting می‌شود</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5">روابط غیرخطی و تعامل ویژگی‌ها را با پیش‌بینی سریع یاد می‌گیرد</td><td className="border border-slate-200 px-3 py-1.5">نسبت به تغییرات کوچک داده حساس است و مرز مورب گره‌های زیاد می‌خواهد</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5">امکان کار با داده عددی و دسته‌ای (بسته به الگوریتم)</td><td className="border border-slate-200 px-3 py-1.5">پشتیبانی از داده دسته‌ای و Missing Value به پیاده‌سازی وابسته است</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          برای کاهش واریانس و بهبود دقت در درس‌های بعدی، <strong>Random Forest</strong> چندین درخت را با تصادفی‌سازی ترکیب می‌کند و <strong>Gradient Boosting</strong> درخت‌ها را به‌شکل ترتیبی برای جبران خطای مدل‌های قبل جمع می‌کند.
        </p>

        <ContinuousThresholdAndId3TraceLab />

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۳. پیاده‌سازی ID3 و Threshold Finder از صفر با Python (بخش‌های ۲۱ و ۲۲)
        </h2>
        <p className="text-[15px]">
          هر دو مثال با Python استاندارد و بدون کتابخانه خارجی اجرا می‌شوند: در مثال اول الگوریتم کامل ID3 (همراه با <code>predict</code> برای مقادیر ندیده، <code>show_tree</code> و بررسی XOR) روی ۱۴ نمونه Play Tennis اجرا می‌شود و در مثال دوم یافتن بهترین Threshold پیوسته پیاده‌سازی شده است.
        </p>
        <div dir="ltr" className="rounded-xl bg-slate-900 text-slate-100 p-4 text-xs font-mono overflow-x-auto leading-6">
          <pre>{`from collections import Counter, defaultdict
from math import log2

features = ['Outlook', 'Temperature', 'Humidity', 'Wind']
raw = [
    ('Sunny', 'Hot', 'High', 'Weak', 'No'),
    ('Sunny', 'Hot', 'High', 'Strong', 'No'),
    ('Overcast', 'Hot', 'High', 'Weak', 'Yes'),
    ('Rain', 'Mild', 'High', 'Weak', 'Yes'),
    ('Rain', 'Cool', 'Normal', 'Weak', 'Yes'),
    ('Rain', 'Cool', 'Normal', 'Strong', 'No'),
    ('Overcast', 'Cool', 'Normal', 'Strong', 'Yes'),
    ('Sunny', 'Mild', 'High', 'Weak', 'No'),
    ('Sunny', 'Cool', 'Normal', 'Weak', 'Yes'),
    ('Rain', 'Mild', 'Normal', 'Weak', 'Yes'),
    ('Sunny', 'Mild', 'Normal', 'Strong', 'Yes'),
    ('Overcast', 'Mild', 'High', 'Strong', 'Yes'),
    ('Overcast', 'Hot', 'Normal', 'Weak', 'Yes'),
    ('Rain', 'Mild', 'High', 'Strong', 'No'),
]
rows = [dict(zip(features + ['label'], row)) for row in raw]

def entropy(labels):
    counts = Counter(labels)
    n = sum(counts.values())
    if n == 0:
        return 0.0
    return -sum((c / n) * log2(c / n) for c in counts.values())

def split(rows, feature):
    groups = defaultdict(list)
    for row in rows:
        groups[row[feature]].append(row)
    return dict(groups)

def information_gain(rows, feature):
    parent = entropy([row['label'] for row in rows])
    children = split(rows, feature)
    weighted = sum(len(g) / len(rows) * entropy([r['label'] for r in g]) for g in children.values())
    return parent - weighted

def majority(rows):
    counts = Counter(row['label'] for row in rows)
    return min(counts, key=lambda label: (-counts[label], label))

def id3(rows, remaining, parent_default=None):
    if not rows:
        if parent_default is None:
            raise ValueError('Training set must not be empty')
        return {'label': parent_default}
    default = majority(rows)
    if len({r['label'] for r in rows}) == 1 or not remaining:
        return {'label': default}
    best = max(remaining, key=lambda a: information_gain(rows, a))
    rest = [a for a in remaining if a != best]
    return {
        'feature': best,
        'default': default,
        'children': {v: id3(g, rest, default) for v, g in split(rows, best).items()},
    }

def predict(tree, row):
    while 'label' not in tree:
        child = tree['children'].get(row.get(tree['feature']))
        if child is None:
            return tree['default']
        tree = child
    return tree['label']

# --- پیدا کردن بهترین Threshold پیوسته (بخش ۲۲) ---
x = [10, 15, 20, 25, 30]
y = ['No', 'No', 'Yes', 'Yes', 'Yes']
unique = sorted(set(x))
thresholds = [(a + b) / 2 for a, b in zip(unique, unique[1:])]
base = entropy(y)

def gain_for_threshold(t):
    left = [lbl for val, lbl in zip(x, y) if val <= t]
    right = [lbl for val, lbl in zip(x, y) if val > t]
    return base - (len(left) * entropy(left) + len(right) * entropy(right)) / len(y)

best_t = max(thresholds, key=gain_for_threshold)  # -> 17.5`}</pre>
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-4">
          ۴. Cheat Sheet، تطبیق صفحات PDF، حدود علمی و منابع
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100 text-slate-800">
              <tr>
                <th className="border border-slate-200 px-3 py-2 text-right">مفهوم</th>
                <th className="border border-slate-200 px-3 py-2 text-right">فرمول</th>
                <th className="border border-slate-200 px-3 py-2 text-right">صفحات PDF</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border border-slate-200 px-3 py-1.5">Entropy و احتمال کلاس</td><td className="border border-slate-200 px-3 py-1.5" dir="ltr"><InlineMath math="p_k=\frac{n_k}{N},\quad H(S)=-\sum_k p_k\log_2 p_k" /></td><td className="border border-slate-200 px-3 py-1.5">۱۴–۱۵</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5">Conditional Entropy، IG و MI</td><td className="border border-slate-200 px-3 py-1.5" dir="ltr"><InlineMath math="H(Y|A)=\sum_v \frac{|S_v|}{|S|}H(S_v),\quad IG=I(A;Y)=H(S)-H(Y|A)" /></td><td className="border border-slate-200 px-3 py-1.5">۱۶–۲۲</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5">Gini و Gain Ratio</td><td className="border border-slate-200 px-3 py-1.5" dir="ltr"><InlineMath math="1-\sum_k p_k^2,\quad \frac{IG}{\text{SplitInfo}}" /></td><td className="border border-slate-200 px-3 py-1.5">۱۳ و ۳۶</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5">Threshold پیوسته و MDL</td><td className="border border-slate-200 px-3 py-1.5" dir="ltr"><InlineMath math="t=\frac{x_{(i)}+x_{(i+1)}}{2},\quad L(\text{Tree})+L(\text{Data}|\text{Tree})" /></td><td className="border border-slate-200 px-3 py-1.5">۳۴ و ۳۷</td></tr>
              <tr><td className="border border-slate-200 px-3 py-1.5">Accuracy و معیار انتخاب ID3</td><td className="border border-slate-200 px-3 py-1.5" dir="ltr"><InlineMath math="\text{Accuracy}=\frac{\text{Correct}}{N},\quad A^*=\arg\max_A IG(S,A)" /></td><td className="border border-slate-200 px-3 py-1.5">۱۱، ۲۱ و ۳۲</td></tr>
            </tbody>
          </table>
        </div>
        <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4 text-[13.5px] leading-7 space-y-1">
          <p><strong>حدود علمی و تطبیق:</strong></p>
          <ul className="list-disc pr-5 space-y-1">
            <li>سازگاری ID3 با داده‌های conflict-free (صفحه ۲۳) مشروط به رشد کامل و نبود Early Stopping است؛ و ترجیح درخت کوچک (صفحات ۲۸–۲۹) به معنای تضمین یافتن کوچک‌ترین درخت ممکن در جهان نیست.</li>
            <li>هرس حریصانه صفحه ۳۵ تضمین سراسری در کل فضای فرضیه‌ها ندارد؛ صفحه ۳۶ بر Rule Pruning تمرکز داشته و Gain Ratio به‌صورت تکمیلی توضیح داده شده است.</li>
            <li>رتبه‌بندی صفحه ۳۸ تاریخی است (ICML 2006) و کل این بخش درباره <strong>Classification Tree</strong> است (Regression Tree و Ensembleها موضوع اصلی فایل نیستند).</li>
            <li><strong>منابع اصلی:</strong> T. Mitchell، کتاب <em>Machine Learning</em>، فصل ۳ (صفحه ۴۰)؛ و Caruana &amp; Niculescu-Mizil، <em>ICML 2006</em> (صفحه ۳۸).</li>
          </ul>
        </div>
      </div>
    ),
    summaryPoints: [
      <>برای ویژگی پیوسته نقاط میانی مقادیر متوالی مرتب‌شده (<InlineMath math="t=(x_{(i)}+x_{(i+1)})/2" />) کاندید می‌شوند و بهترین آستانه با بیشینه Information Gain انتخاب می‌شود.</>,
      <>درخت تصمیم Scaling نمی‌خواهد و تفسیرپذیر است، اما نسبت به تغییر داده حساس بوده و برای غلبه بر Overfitting در مدل‌های پیشرفته‌تر به Random Forest و Boosting ترکیب می‌شود.</>,
      <>ساختار بازگشتی ID3 تنها با شمارنده برچسب و فرمول آنتروپی وزنی، کل درخت تصمیم را می‌سازد و در زمان Predict با پیمایش از ریشه به برگ عمل می‌کند.</>,
    ],
  },
  // ==================== CHEAT SHEET 12 ====================
  {
    id: 'decision-trees-cheat-sheet',
    number: 112,
    groupId: 'decision-trees',
    title: 'چیت‌شیت بخش ۱۲: درخت تصمیم (ID3، آنتروپی، هرس و بایاس استقرایی)',
    content: () => (
      <div className="space-y-6">
        <div className="rounded-xl border border-green-300 bg-green-50/70 p-4 text-sm text-green-950 leading-7">
          <strong>تصویر بزرگ بخش ۱۲:</strong> الگوریتم <strong>ID3</strong> با جست‌وجوی حریصانه بالا-به-پایین (Greedy Top-down، بدون Backtracking) در هر گره ویژگی‌ای را انتخاب می‌کند که بیشترین <strong>Information Gain</strong> را بدهد. این روش بر <strong>بایاس ترجیحی</strong> (درخت کوچک‌تر / تیغ اوکام) تکیه دارد و مرزهای تصمیم <strong>محور-موازی</strong> می‌سازد.
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-1">
          ۱. جدول فرمول‌های مرجع درخت تصمیم
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100 text-slate-800">
              <tr>
                <th className="border border-slate-200 px-3 py-2 text-right">مفهوم</th>
                <th className="border border-slate-200 px-3 py-2 text-right">فرمول ریاضی</th>
                <th className="border border-slate-200 px-3 py-2 text-right">نکته کلیدی و بازه مقادیر</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">آنتروپی (Entropy)</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="H(Y)=-\sum_{k=1}^K p_k \log_2 p_k" /></td>
                <td className="border border-slate-200 px-3 py-2">بازه <InlineMath math="[0,\log_2 K]" />؛ گره خالص <InlineMath math="0" /> و توزیع یکنواخت باینری <InlineMath math="1" /></td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">آنتروپی شرطی و بهره اطلاعات (IG)</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="H(Y\mid A)=\sum_{v\in \text{Values}(A)}\frac{|S_v|}{|S|}H(S_v),\quad IG(S,A)=H(S)-H(Y\mid A)" /></td>
                <td className="border border-slate-200 px-3 py-2">دقیقاً برابر اطلاعات متقابل <InlineMath math="I(A;Y)" />؛ معیار اصلی ID3</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">شاخص جینی (Gini Impurity)</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="\text{Gini}(S)=1-\sum_{k=1}^K p_k^2" /></td>
                <td className="border border-slate-200 px-3 py-2">در کلاس باینری حداکثر آن <InlineMath math="0.5" /> است؛ بدون لگاریتم (سریع‌تر در CART)</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">نسبت بهره (Gain Ratio)</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="\text{SplitInfo}(S,A)=-\sum_v \frac{|S_v|}{|S|}\log_2\frac{|S_v|}{|S|},\quad \text{GainRatio}=\frac{IG(S,A)}{\text{SplitInfo}(S,A)}" /></td>
                <td className="border border-slate-200 px-3 py-2">جریمه برای ویژگی‌های پُر‌مقدار مثل <InlineMath math="\text{Date}" /> یا <InlineMath math="\text{ID}" /></td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">آستانه ویژگی پیوسته</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="t_i=\frac{x_{(i)}+x_{(i+1)}}{2}\quad\text{(مخصوص نقاط تغییر برچسب)}" /></td>
                <td className="border border-slate-200 px-3 py-2">بعد از مرتب‌سازی صعودی، بهترین <InlineMath math="t_i" /> با بیشینه <InlineMath math="IG" /> انتخاب می‌شود</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-2 font-semibold">تعریف رسمی Overfitting و MDL</td>
                <td className="border border-slate-200 px-3 py-2" dir="ltr"><InlineMath math="\text{err}_{\text{train}}(h)&lt;\text{err}_{\text{train}}(h') \;\land\; \text{err}_{\text{true}}(h)&gt;\text{err}_{\text{true}}(h'),\quad L(\text{Tree})+L(\text{Data}\mid\text{Tree})" /></td>
                <td className="border border-slate-200 px-3 py-2">MDL بین سادگی درخت (بیت توصیف مدل) و دقت خطاها تعادل می‌سازد</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-xl font-bold text-stone-900 pt-2">
          ۲. مقایسه روش‌های هرس و انواع بایاس استقرایی
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100 text-slate-800">
              <tr>
                <th className="border border-slate-200 px-3 py-2 text-right">تکنیک / مفهوم</th>
                <th className="border border-slate-200 px-3 py-2 text-right">سازوکار</th>
                <th className="border border-slate-200 px-3 py-2 text-right">مزیت / دام امتحانی</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-slate-200 px-3 py-1.5 font-semibold">Pre-pruning (Early Stopping)</td>
                <td className="border border-slate-200 px-3 py-1.5">توقف رشد با حداکثر عمق یا حداقل نمونه برگ</td>
                <td className="border border-slate-200 px-3 py-1.5">تعیین نقطه دقیق توقف دشوار است (دام توقف زودهنگام در XOR)</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-1.5 font-semibold">Reduced-Error Pruning</td>
                <td className="border border-slate-200 px-3 py-1.5">رشد کامل و حذف حریصانه گره‌ها تا افت نکردن دقت Validation</td>
                <td className="border border-slate-200 px-3 py-1.5">پاک و شهودی، ولی در داده‌های کم بخشی از داده صرف Validation می‌شود</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-1.5 font-semibold">Rule Post-Pruning (C4.5)</td>
                <td className="border border-slate-200 px-3 py-1.5">تبدیل هر مسیر به یک قانون IF–THEN و هرس مستقل پیش‌شرط‌ها</td>
                <td className="border border-slate-200 px-3 py-1.5">دقت بالا و خوانایی بهتر (مرتب‌سازی قوانین بر اساس دقت تخمینی)</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-3 py-1.5 font-semibold">Preference vs Restriction Bias</td>
                <td className="border border-slate-200 px-3 py-1.5">ID3 فضای کامل بولی را می‌بیند ولی درخت کوچک را ترجیح می‌دهد</td>
                <td className="border border-slate-200 px-3 py-1.5">برخلاف مدل‌های خطی که Restriction Bias دارند (محدود به ابرصفحه)</td>
              </tr>
            </tbody>
          </table>
        </div>

        <CheatSheetCardDeck
          cards={[
            {
              id: 'dt-1',
              category: 'محدودیت ID3',
              title: 'چرا ID3 روی مسئله متقارن XOR می‌تواند در ریشه گیر کند؟',
              summary: 'در جدول XOR بهره اطلاعات هر دو ویژگی x₁ و x₂ به‌صورت تکی دقیقاً صفر است؛ پس با وجود وجود درخت کاملِ ۲سطحی، جست‌وجوی حریصانه متوجه ترکیب هم‌زمان آن‌ها نمی‌شود.',
            },
            {
              id: 'dt-2',
              category: 'پیش‌پردازش',
              title: 'آیا درخت تصمیم به Feature Scaling (نرمال‌سازی) نیاز دارد؟',
              summary: 'خیر؛ چون هر گره فقط آستانه‌های ترتیبی روی یک ویژگی منفرد (x_j ≤ t) را آزمایش می‌کند و تبدیل‌های یکنواخت مقیاس هیچ تأثیری بر ترتیب نمونه‌ها ندارند.',
            },
            {
              id: 'dt-3',
              category: 'مشکل SplitInfo',
              title: 'دام انتخاب ویژگی‌های با تعداد مقدار زیاد در ID3 چیست؟',
              summary: 'ویژگی منحصربه‌فردی مثل کد ملی یا تاریخ زیرشاخه‌های تک‌عضوی و کاملاً خالص می‌سازد و IG بیشینه می‌گیرد، در حالی که تعمیم آن صفر است؛ Gain Ratio با تقسیم بر SplitInfo آن را جریمه می‌کند.',
            },
            {
              id: 'dt-4',
              category: 'هم‌ارزی فرم‌ها',
              title: 'نمایش بولی درخت تصمیم با OR از ANDها (DNF)',
              summary: 'هر مسیر از ریشه تا یک برگِ مثبت معادل عطف (AND) شرط‌های مسیر است و کل درخت برابر فصل (OR) مسیرهای مثبت در قالب فرم DNF است.',
            },
          ]}
        />
      </div>
    ),
    summaryPoints: [
      <>ID3 به شکل حریصانه ویژگی با بیشینه <InlineMath math="IG(S,A)=H(S)-H(Y\mid A)" /> را انتخاب می‌کند و برای رفع سوگیری به ویژگی‌های پرمقدار از <InlineMath math="\text{GainRatio}=IG/\text{SplitInfo}" /> استفاده می‌شود.</>,
      <>درخت تصمیم به Scaling نیاز ندارد، Preference Bias دارد و برای مقابله با Overfitting از Reduced-Error یا Rule Post-Pruning استفاده می‌کند.</>,
    ],
  },
];
