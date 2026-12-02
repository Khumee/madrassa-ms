const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

const DOWNLOADS_DIR = path.join(__dirname, '..', 'lms', 'downloads');
const MASTER_PDF_PATH = path.join(DOWNLOADS_DIR, 'Tawzeeh-Tardiyah-Complete.pdf');
const NOTES_PDF_PATH = path.join(DOWNLOADS_DIR, 'Tawzeeh-Tardiyah-Lecture-Notes.pdf');

async function generateTardiyahPDFs() {
  if (!fs.existsSync(DOWNLOADS_DIR)) {
    fs.mkdirSync(DOWNLOADS_DIR, { recursive: true });
  }

  console.log('Launching Puppeteer for server-side PDF generation...');
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  try {
    /* ==============================================================
       1. GENERATE ALL-IN-ONE MASTER PDF (Tawzeeh-Tardiyah-Complete.pdf)
       ============================================================== */
    console.log('Generating Tawzeeh Tardiyah Complete Master Topic PDF...');
    const pageMaster = await browser.newPage();

    const masterHTML = `
<!DOCTYPE html>
<html lang="ur" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>التوضيح لصدر الشريعة | فصل في دفع العلل الطردية والانتقال والاستصحاب</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Noto+Nastaliq+Urdu:wght@400;600;700&family=Noto+Sans+Arabic:wght@400;600;700&display=swap" rel="stylesheet">
  <style>
    @page {
      size: A4 portrait;
      margin: 15mm 14mm 16mm 14mm;
      @top-center {
        content: "التوضيح في حل غوامض التنقيح • فصل في دفع العلل الطردية والانتقال والاستصحاب (صفحات ۳۸۲ تا ۳۸۹)";
        font-family: 'Noto Sans Arabic', sans-serif;
        font-size: 8pt;
        color: #94a3b8;
        border-bottom: 0.5px solid #e2e8f0;
        padding-bottom: 4px;
      }
      @bottom-center {
        content: "صفحہ " counter(page);
        font-family: 'Noto Sans Arabic', sans-serif;
        font-size: 8.5pt;
        color: #64748b;
      }
    }
    *, *::before, *::after { box-sizing: border-box; }
    body {
      font-family: 'Noto Sans Arabic', 'Amiri', serif;
      direction: rtl;
      text-align: right;
      color: #1e293b;
      line-height: 1.8;
      font-size: 9.6pt;
      background: #ffffff;
      margin: 0;
      padding: 0;
    }
    .cover-header {
      text-align: center;
      border-bottom: 2.5px double #b48c28;
      padding-bottom: 10px;
      margin-bottom: 12px;
    }
    .badge {
      display: inline-block;
      background: #fef3c7;
      color: #92400e;
      border: 1px solid #fcd34d;
      padding: 3px 14px;
      border-radius: 14px;
      font-size: 8.5pt;
      font-weight: bold;
      margin-bottom: 4px;
    }
    h1 {
      font-family: 'Amiri', serif;
      font-size: 20pt;
      color: #78350f;
      margin: 2px 0;
      line-height: 1.25;
    }
    .subtitle {
      font-size: 9.8pt;
      color: #475569;
      margin-bottom: 2px;
    }
    .hero-card {
      background: linear-gradient(135deg, #fdfbf7 0%, #f7f3ea 100%);
      border: 1.5px solid #d4af37;
      border-radius: 8px;
      padding: 10px 14px;
      margin-bottom: 12px;
      page-break-inside: avoid;
    }
    .hero-tag {
      display: inline-block;
      background: #b45309;
      color: #ffffff;
      padding: 2px 10px;
      border-radius: 4px;
      font-size: 8pt;
      font-weight: bold;
      margin-bottom: 6px;
    }
    .hero-title {
      font-family: 'Amiri', serif;
      font-size: 13.5pt;
      color: #78350f;
      margin: 0 0 4px 0;
    }
    .hero-desc {
      font-size: 9.3pt;
      color: #334155;
      line-height: 1.7;
      margin: 0;
    }
    .section-title-banner {
      background: #78350f;
      color: #ffffff;
      font-family: 'Amiri', serif;
      font-size: 11.5pt;
      font-weight: bold;
      padding: 5px 12px;
      border-radius: 4px;
      margin: 14px 0 8px 0;
      page-break-inside: avoid;
    }
    .sub-section-title {
      font-family: 'Amiri', serif;
      font-size: 11pt;
      color: #92400e;
      border-right: 3.5px solid #d4af37;
      padding-right: 8px;
      margin: 10px 0 6px 0;
      page-break-inside: avoid;
    }
    .parallel-table {
      width: 100%;
      border-collapse: separate;
      border-spacing: 8px 0;
      margin-bottom: 8px;
      page-break-inside: avoid;
    }
    .col-ar, .col-ur {
      width: 50%;
      vertical-align: top;
      border: 1px solid #e2e8f0;
      border-radius: 6px;
      padding: 9px 11px;
    }
    .col-ar {
      background: #fbfbf8;
      border-right: 3px solid #b48c28;
    }
    .col-ur {
      background: #f8fafc;
      border-right: 3px solid #0284c7;
    }
    .box-label {
      font-size: 8pt;
      font-weight: bold;
      color: #64748b;
      margin-bottom: 4px;
      border-bottom: 1px solid #e2e8f0;
      padding-bottom: 2px;
    }
    .ar-text {
      font-family: 'Amiri', serif;
      font-size: 10.4pt;
      line-height: 1.75;
      color: #0f172a;
    }
    .ur-text {
      font-family: 'Noto Sans Arabic', sans-serif;
      font-size: 9.1pt;
      line-height: 1.75;
      color: #1e293b;
    }
    .tafseel-pdf-block {
      background: #fffbeb;
      border: 1px solid #fde68a;
      border-right: 3.5px solid #d97706;
      border-radius: 6px;
      padding: 9px 12px;
      margin: 6px 0 14px 0;
      page-break-inside: avoid;
    }
    .tafseel-pdf-title {
      font-family: 'Amiri', serif;
      font-size: 10.5pt;
      font-weight: bold;
      color: #92400e;
      margin-bottom: 4px;
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .tafseel-pdf-body {
      font-size: 9pt;
      line-height: 1.75;
      color: #451a03;
    }
    .grid-2 {
      display: table;
      width: 100%;
      margin: 6px 0;
    }
    .grid-cell {
      display: table-cell;
      width: 50%;
      padding: 6px;
      vertical-align: top;
    }
    .card-box {
      border: 1px solid #e2e8f0;
      border-radius: 6px;
      padding: 8px 10px;
      background: #ffffff;
      height: 100%;
    }
    .rules-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 8.8pt;
      margin: 8px 0;
      page-break-inside: avoid;
    }
    .rules-table th {
      background: #f1f5f9;
      color: #1e293b;
      font-weight: bold;
      padding: 6px 8px;
      border: 1px solid #cbd5e1;
      text-align: right;
    }
    .rules-table td {
      padding: 6px 8px;
      border: 1px solid #e2e8f0;
      vertical-align: top;
      line-height: 1.6;
    }
    .page-break {
      page-break-before: always;
    }
  </style>
</head>
<body>

  <!-- Cover Header -->
  <div class="cover-header">
    <div class="badge">جامعہ آن لائن لرننگ مینجمنٹ سسٹم • تخصص فی الفقہ والافتاء</div>
    <h1>التوضيح في حل غوامض التنقيح (مع التلويح)</h1>
    <div class="subtitle"><strong>للإمام صدر الشريعة عبيد الله بن مسعود المحبوبي الحنفيؒ (متوفى 747ھ)</strong></div>
    <div style="font-size: 9pt; color: #64748b; margin-top: 2px;">
      کتاب القياس • فصل في دفع العلل الطردية، وفصل في الانتقال، وفصل في الحجج الفاسدة (الاستصحاب) • صفحات ۳۸۲ تا ۳۸۹
    </div>
  </div>

  <!-- Hero Card -->
  <div class="hero-card">
    <span class="hero-tag">جامع درسی انسائیکلوپیڈیا</span>
    <h2 class="hero-title">فصل في دفع العلل الطردية وفن الانتقال وإبطال الاستصحاب</h2>
    <p class="hero-desc">
      یہ جامع دستاویز علتِ طردیہ اور دوران کی اصولی حقیقت، دفعِ طرد کے ۴ مناہج، مناظرے میں فنِ انتقال اور حضرت ابراہیم خلیل اللہؑ کے نمرود سے مناظرے کا قرآنی اعجاز، اور استصحاب کے حنفی قاعدے «الاستصحاب حجة للدفع لا للإثبات» کا مکمل متن، سلیس اردو ترجمہ اور تفصیلی علمی نوٹس کا احاطہ کرتی ہے۔
    </p>
  </div>

  <!-- SECTION: TAMHEED (WHAT IS ILLAH TARDIYYAH?) -->
  <div class="section-title-banner">
    تمہیدِ اصولی: العلة الطردية کیا ہے اور العلة المؤثرة سے کیوں جدا ہے؟
  </div>

  <div class="tafseel-pdf-block" style="border-right-color: #d97706; background: #fffdf5;">
    <div class="tafseel-pdf-title">۱. حقیقتِ دوران بمقابلہ تاثیر (اور مسحِ سر کی مکمل وضاحت):</div>
    <div class="tafseel-pdf-body">
      • <strong>العلة المؤثرة (احناف کی معتبر علت):</strong> وہ علت ہے جس کا شرعی مصلحت میں مؤثر ہونا نصوص یا اجماع سے ثابت ہو۔<br>
      • <strong>العلة الطردية (دوران والی علت):</strong> وہ وصف جو حکم کے ساتھ محض دوران کی بنا پر پایا جائے مگر اس کی تاثیر ثابت نہ ہو! جیسے مسحِ سر میں شوافع نے «رکنِ وضو ہونے» کو ۳ بار تکرار (تثلیث) کی علت بنایا۔ یہاں «تکرار» حکم ہے اور «رکنِ وضو ہونا» طردی وصف ہے، کیونکہ محض رکن ہونا ۳ بار دہرانے کا تقاضا نہیں کرتا (ورنہ نماز و حج کے ارکان بھی ۳ بار دہرائے جاتے)۔<br>
      • <strong>حقیقی مؤثر علت کیسے ثابت ہوئی؟</strong> غسل میں تکرار کی علت «مبالغہ فی الاسباغ» ہے جو احادیث سے ثابت ہے۔ جبکہ مسح کی شرعی حکمت «تخفیف» ہے، جس کی تاثیر شریعت کے دیگر ابواب (<strong>موزوں پر مسح، جبیرہ پر مسح، اور تیمم</strong>) سے ثابت ہے کہ ہر مسح میں تکرار ساقط ہے۔<br>
      • <strong>ربطِ ابواب (تینوں مباحث کا تسلسل):</strong> جب حنفی مناظر مخالف کی <em>علتِ طردیہ</em> کو ۴ طریقوں (القول بموجب العلة، الممانعة، فساد الوضع، المناقضة) سے توڑتا ہے تو مخالف دلیل بدلنے (<em>فنِ انتقال</em>) کی کوشش کرتا ہے؛ اور جب کوئی دلیل نہ بچے تو آخری سہارے کے طور پر <em>استصحابِ حال</em> پیش کرتا ہے، جو صرف دفاع (دفع) کی دلیل ہے، اثبات کی نہیں!
    </div>
  </div>

  <!-- SECTION: 3-TIER MATAN, TARJAMAH & TAFSEEL -->
  <div class="section-title-banner">
    الباب الأول: متن التوضيح، سلیس اردو ترجمہ اور ہر پیراگراف کے تفصیلی درسی نوٹس (۳ درجات)
  </div>

  <!-- Paragraph 1: Pages 382-383 -->
  <div class="sub-section-title">یونٹ ۱ (صفحات ۳۸۲ - ۳۸۳): دفعِ العلل الطردية — ۱. القول بموجب العلة اور ۲. الممانعة</div>
  <table class="parallel-table">
    <tr>
      <td class="col-ar">
        <div class="box-label">۱. اصل عربی متن (التوضيح)</div>
        <div class="ar-text">
          «فصل في دفع العلل الطردية: لما عرفت أن العلة نوعان: إما علة مؤثرة وهي المعتبرة عندنا، وإما علة ثبتت عليتها بالدوران دون التأثير، وهي المعتبرة عند البعض، وتسمى علة طردية. ففي هذا الفصل تذكر الاعتراضات الواردة على القياس بالعلة الطردية، وهو أربعة: الأول: القول بموجب العلة... كقوله: المسح ركن في الوضوء فيسن تثليثه كغسل الوجه. فنقول: يسن عندنا أيضاً، لكن الفرض البعض، فالاستيعاب تثليث وزيادة... والثاني: الممانعة: وهي إما في الوصف... وإما في الحكم... وإما في صلاح الوصف للحكم... وإما في نسبة الحكم إلى الوصف...»
        </div>
      </td>
      <td class="col-ur">
        <div class="box-label">۲. سلیس اردو ترجمہ</div>
        <div class="ur-text">
          <strong>فصل: علتِ طردیہ پر اعتراضات کے دفع کا بیان:</strong><br>
          علت کی دو قسمیں ہیں: علتِ مؤثرہ جو ہمارے نزدیک معتبر ہے، اور علتِ طردیہ جو محض دوران سے ثابت ہو بغیر تاثیر کے۔ اس پر اعتراضات کے ۴ طریقے ہیں:<br>
          <strong>۱. القول بموجب العلة:</strong> معلل کے کلام کے تقاضے کو تسلیم کرنا مگر اصل نزاع باقی رکھنا (جیسے مسحِ سر میں استیعاب کو تثلیث کے درجے میں تسلیم کرنا)۔<br>
          <strong>۲. الممانعة (منع):</strong> معلل کے دعوے کے کسی مقدمے (وصف، حکم، صلاحیتِ وصف یا نسبتِ حکم) کا انکار کر دینا۔
        </div>
      </td>
    </tr>
  </table>

  <div class="tafseel-pdf-block">
    <div class="tafseel-pdf-title">۳. تفصیلی درسی نوٹس: (الف) القول بموجب العلة کا فن</div>
    <div class="tafseel-pdf-body">
      اس مناظرانہ طریقے میں معترض معلل کی دلیل کا انکار نہیں کرتا بلکہ کہتا ہے کہ آپ کی دلیل سے جو بات ثابت ہو رہی ہے وہ ہمارے ہاں بھی مسلم ہے مگر اس سے ہمارا اصل دعویٰ نہیں ٹوٹتا۔ مسحِ سر میں ۳ بار کے الگ تکرار کے بجائے جب پورا سر مسح کر لیا گیا تو چوتھائی فرض ادا ہوا اور باقی تین چوتھائی تکرار کے قائم مقام ہو گیا، پس مخالف کا قیاس بے اثر ہو گیا۔
    </div>
  </div>

  <div class="tafseel-pdf-block" style="border-right-color: #0284c7; background: #f0f9ff;">
    <div class="tafseel-pdf-title" style="color: #0369a1;">۳. تفصیلی درسی نوٹس: (ب) الممانعة (منع / انکار) اور اس کی چاروں اقسام مع مثالیں</div>
    <div class="tafseel-pdf-body">
      <strong>مفہوم:</strong> «ممانعت» یہ ہے کہ معترض، معلل کی دلیل کے کسی مقدمے کو تسلیم کرنے سے ہی انکار کر دے («لا نُسَلِّم» — ہم یہ بات مانتے ہی نہیں!)۔ صدر الشریعہؒ نے اس کی <strong>۴ اقسام</strong> بیان فرمائی ہیں:<br>
      • <strong>۱. الممانعة في الوصف (فرع میں وصف کے وجود کا انکار):</strong> جیسے رمضان میں کھانے پینے پر کفارہ نہ ہونے کے لیے شوافع نے کہا: «یہ ایسی سزا ہے جو جماع کے ساتھ خاص ہے جیسے حدِ زنا»؛ احناف نے وصف ہی میں ممانعت کر دی کہ ہم تسلیم ہی نہیں کرتے کہ کفارہ جماع کے ساتھ خاص ہے، بلکہ یہ <strong>فطر (روزہ توڑنے)</strong> کی سزا ہے!<br>
      • <strong>۲. الممانعة في الحكم (اصل کے حکم کا انکار):</strong> اصل میں اس حکم کے ثبوت ہی کا انکار کر دینا جس پر معلل قیاس کر رہا ہے۔ جیسے کوئی کہے کہ شروع کیا ہوا نفل روزہ توڑنے سے قضا واجب نہیں جیسے نفل نماز توڑنے سے قضا واجب نہیں؛ تو احناف اصل (نفل نماز) ہی میں اس حکم کا انکار کرتے ہیں کیونکہ ہمارے نزدیک نفل نماز توڑنے پر بھی قضا واجب ہے۔<br>
      • <strong>۳. الممانعة في صلاحية الوصف للحكم (وصف کی صلاحیت کا انکار):</strong> یہ کہنا کہ آپ کا بیان کردہ وصف اس حکم کی علت بننے کے لائق ہی نہیں، کیونکہ محض طرد و دوران ہمارے نزدیک باطل ہے (جیسے مسحِ سر میں محض «رکنِ وضو ہونا» ۳ بار تکرار کی علت بننے کی صلاحیت نہیں رکھتا)۔<br>
      • <strong>۴. الممانعة في نسبة الحكم إلى الوصف (حکم کو وصف کی طرف منسوب کرنے کا انکار):</strong> جیسے خریدے ہوئے بھائی کی آزادی کے مسئلے میں شوافع نے بھائی کو چچا زاد پر قیاس کر کے کہا کہ وہ خریدار کا جزو (بعض) نہیں اس لیے آزاد نہ ہوگا؛ تو احناف کہتے ہیں کہ ہم تسلیم نہیں کرتے کہ چچا زاد کے آزاد نہ ہونے کی علت «عدمِ بعضیت» ہے، بلکہ آزادی کی علت <strong>قرابتِ محرمہ (اخوت)</strong> ہے جو بھائی میں موجود ہے اور چچا زاد میں نہیں!
    </div>
  </div>

  <!-- Paragraph 2: Pages 384-385 -->
  <div class="sub-section-title">یونٹ ۲ (صفحات ۳۸۴ - ۳۸۵): ۳. فساد الوضع (مسألة إسلام أحد الزوجين)</div>
  <table class="parallel-table">
    <tr>
      <td class="col-ar">
        <div class="box-label">۱. اصل عربی متن (التوضيح)</div>
        <div class="ar-text">
          «والثالث: فساد الوضع: وقد مر تفسيره، وهو فوق المناقضة؛ إذ يمكن الاحتراز عنها بتغيير الكلام، أما هو فيبطل العلة أصلاً... كتعليله لإيجاب الفرقة بإسلام أحد الزوجين عند الشافعي رحمه الله... فقد جعل الإسلام علة لإيجاب الفرقة ولإبقاء النكاح مع ارتداد أحدهما! ثم في المتن يقيم الدليل على فساد الوضع بقوله: فإن الإسلام لا يصلح قاطعاً للنعمة، والردة لا تصلح عفواً.»
        </div>
      </td>
      <td class="col-ur">
        <div class="box-label">۲. سلیس اردو ترجمہ</div>
        <div class="ur-text">
          <strong>۳. فساد الوضع:</strong> یہ مناقضہ سے بھی شدید ہے کیونکہ یہ علت کی جڑ کاٹ دیتا ہے۔ امام شافعیؒ نے ذمی میاں بیوی میں سے ایک کے اسلام لانے پر فوری تفریق کا قیاس کیا، تو انہوں نے اسلام کو فرقت کی علت بنا دیا۔ صدر الشریعہؒ نے فرمایا: یہ صریح فسادِ وضع ہے؛ کیونکہ <em>اسلام شریعت میں نعمت اور الفت کے لیے آیا ہے، وہ نکاح کی نعمت کو کاٹنے والا نہیں بن سکتا!</em> اور ارتداد جرم ہے وہ عفو کا سبب نہیں بن سکتا!
        </div>
      </td>
    </tr>
  </table>

  <div class="tafseel-pdf-block">
    <div class="tafseel-pdf-title">۳. تفصیلی درسی نوٹس: فسادِ وضع کی شدت اور اسلام کی شرعی وضع</div>
    <div class="tafseel-pdf-body">
      مناقضہ میں معلل اپنے کلام میں کوئی قید بڑھا کر بچ سکتا ہے، لیکن فسادِ وضع پوری علت کی بنیاد گرا دیتا ہے۔ شریعت میں جو شے نعمت اور احسان (اسلام) ہو اس پر سزا اور جدائی مرتب کرنا اس کی شرعی وضع کے خلاف ہے۔ احناف فرماتے ہیں کہ دوسرے فریق پر اسلام پیش کیا جائے گا، اگر وہ انکار کرے تو فرقت اس کے انکار کی سزا ہوگی نہ کہ پہلے کے اسلام لانے کی!
    </div>
  </div>

  <div class="page-break"></div>

  <!-- Paragraph 3: Pages 385-386 -->
  <div class="sub-section-title">یونٹ ۳ (صفحات ۳۸۵ - ۳۸۶): ۴. المناقضة اور فخر الاسلام البزدویؒ و صاحب الہدایہؒ کی تطبیق</div>
  <table class="parallel-table">
    <tr>
      <td class="col-ar">
        <div class="box-label">۱. اصل عربی متن (التوضيح)</div>
        <div class="ar-text">
          «الرابع: المناقضة: وهي تلجئ أصحاب الطرد إلى المؤثرة، كقوله: الوضوء والتيمم طهارتان فيستويان في النية، فينتقض بتطهير الخبث... والتوفيق بين كلام فخر الإسلام وصاحب الهداية: أن مراد فخر الإسلام بكونه غير معقول أنه لا يستقل العقل بدركه، ومراد صاحب الهداية بكونه معقولاً أنه إذا علم أن هذا الوصف قد وجد، وأن الشرع قد حكم بهذا الحكم، يحكم العقل بأن هذا الحكم إنما هو لأجل هذا الوصف.»
        </div>
      </td>
      <td class="col-ur">
        <div class="box-label">۲. سلیس اردو ترجمہ</div>
        <div class="ur-text">
          <strong>۴. المناقضة:</strong> یہ طریقہ طرد والوں کو مجبور کر کے علتِ مؤثرہ کی طرف لاتا ہے۔ جیسے شوافع کہیں کہ وضوء اور تیمم دونوں طہارت ہیں لہٰذا نیت میں برابر ہوں گے؛ تو ہم اسے طہارتِ خبث (نجاستِ حقیقیہ دھونے) سے توڑ دیتے ہیں کہ وہ بھی طہارت ہے مگر اس میں نیت شرط نہیں!<br>
          <strong>بزدویؒ اور صاحبِ ہدایہؒ کی تطبیق:</strong> بزدویؒ کی مراد یہ ہے کہ عقل آزادانہ طور پر اس علت کو نہیں پا سکتی (المعقول الأخص)؛ جبکہ صاحبِ ہدایہؒ کی مراد یہ ہے کہ شریعت کے بتانے کے بعد عقل تسلیم کرتی ہے کہ پانی سے زوالِ نجاست معقول ہے (المعقول الأعم)۔
        </div>
      </td>
    </tr>
  </table>

  <div class="tafseel-pdf-block">
    <div class="tafseel-pdf-title">۳. تفصیلی درسی نوٹس: مناقضہ کیسے طرد والوں کو علتِ مؤثرہ کی طرف لے آتا ہے؟</div>
    <div class="tafseel-pdf-body">
      جب شوافع نے محض «طہارت» کو نیت کی علت بنایا تو احناف نے «تطهير الخبث» (کپڑے سے نجاست دھونے) کی نظیر پیش کر کے نقض وارد کر دیا۔ اس سے بچنے کے لیے معلل کو مجبوراً اپنی علت میں قید لگانی پڑتی ہے اور علتِ مؤثرہ کی طرف آنا پڑتا ہے۔ یہیں سے اگلا باب <strong>«فنِ انتقال»</strong> جڑتا ہے کہ جب پہلی دلیل ٹوٹے تو دوسری دلیل کی طرف جانا کب جائز ہے اور کب عجز!
    </div>
  </div>

  <!-- Paragraph 4: Pages 387-388 -->
  <div class="sub-section-title">یونٹ ۴ (صفحات ۳۸۷ - ۳۸۸): فصل في الانتقال ومناظرة الخليل إبراهيم عليه السلام</div>
  <table class="parallel-table">
    <tr>
      <td class="col-ar">
        <div class="box-label">۱. اصل عربی متن (التوضيح)</div>
        <div class="ar-text">
          «فصل في الانتقال: أي الانتقال من كلام إلى آخر قبل أن يتم إثبات الحكم الأول، والصور أربع... وأما قصة الخليل عليه السلام فإن الحجة الأولى وهي قوله تعالى: ﴿رَبِّيَ الَّذِي يُحْيِي وَيُمِيتُ﴾ كانت ملزمة، واللعين عارضه بأمر باطل وهو قوله: ﴿أَنَا أُحْيِي وَأُمِيتُ﴾، فالخليل عليه السلام لما خاف الاشتباه والتلبيس على القوم انتقل إلى العلة التي لا يكون فيها اشتباه أصلاً، وهو قوله: ﴿فَإِنَّ اللَّهَ يَأْتِي بِالشَّمْسِ مِنَ الْمَشْرِقِ فَأْتِ بِهَا مِنَ الْمَغْرِبِ فَبُهِتَ الَّذِي كَفَرَ﴾.»
        </div>
      </td>
      <td class="col-ur">
        <div class="box-label">۲. سلیس اردو ترجمہ</div>
        <div class="ur-text">
          <strong>فصل: مناظرے میں انتقال کے احکام:</strong><br>
          پہلا حکم ثابت کیے بغیر دوسری بات کی طرف منتقل ہونے کی ۴ صورتیں ہیں۔ حضرت ابراہیمؑ کی پہلی دلیل ﴿رَبِّيَ الَّذِي يُحْيِي وَيُمِيتُ﴾ بذاتِ خود قطعی اور ملزم تھی۔ مگر نمرود نے دو قیدیوں کو لا کر ایک کو چھوڑ دیا اور دوسرے کو مار کر عوام کے سامنے جھوٹا ناٹک کیا۔ حضرت ابراہیمؑ نے جب دیکھا کہ جاہل عوام اس مغالطے میں پڑ سکتی ہے تو آپ نے فوراً ایسی بدیہی دلیل پیش فرمائی جس میں مغالطے کی گنجائش ہی نہ تھی: ﴿فَإِنَّ اللَّهَ يَأْتِي بِالشَّمْسِ مِنَ الْمَشْرِقِ... فَبُهِتَ الَّذِي كَفَرَ﴾!
        </div>
      </td>
    </tr>
  </table>

  <div class="tafseel-pdf-block">
    <div class="tafseel-pdf-title">۳. تفصیلی درسی نوٹس: انتقال بمقابلہ افحامِ خصم</div>
    <div class="tafseel-pdf-body">
      مناظرے میں دلیل سے عاجز آ کر بھاگنا باطل ہے، لیکن حضرت ابراہیمؑ کا مشرق و مغرب والی دلیل پر جانا عجز نہیں تھا بلکہ نمرود کے سستے عوامی مغالطے کا فوری منہ توڑ جواب اور خصم کو سرعام لاجواب و مبہوت کر دینا تھا («فَبُهِتَ الَّذِي كَفَرَ»)۔
    </div>
  </div>

  <!-- Paragraph 5: Pages 388-389 -->
  <div class="sub-section-title">یونٹ ۵ (صفحات ۳۸۸ - ۳۸۹): فصل في الحجج الفاسدة — الاستصحاب حجة للدفع لا للإثبات</div>
  <table class="parallel-table">
    <tr>
      <td class="col-ar">
        <div class="box-label">۱. اصل عربی متن (التوضيح)</div>
        <div class="ar-text">
          «فصل في الحجج الفاسدة: الاستصحاب عند الشافعي رحمه الله حجة في كل شيء ثبت وجوده بدليل ثم وقع الشك في بقائه. وعندنا: حجة للدفع لا للإثبات... وكلامنا فيما لا دليل على البقاء، كحياة المفقود؛ فيرث عنده لا عندنا؛ لأن الإرث من باب الإثبات فلا يثبت به، ولا يورث؛ لأن عدم الإرث من باب الدفع فيثبت به. والصلح على الإنكار يصح عندنا لا عنده.»
        </div>
      </td>
      <td class="col-ur">
        <div class="box-label">۲. سلیس اردو ترجمہ</div>
        <div class="ur-text">
          <strong>فصل: حججِ فاسدہ اور استصحاب:</strong><br>
          امام شافعیؒ کے نزدیک استصحاب اثبات اور دفع دونوں میں حجت ہے۔ جبکہ احناف کے نزدیک: <strong>«الاستصحاب حجة للدفع لا للإثبات»</strong>۔<br>
          • <strong>مفقود الخبر شخص:</strong> اپنے مال میں زندہ رہے گا (لہٰذا اس کا مال ورثاء نہیں بانٹ سکتے کیونکہ یہ دفع ہے)، لیکن دوسروں کا مال وراثت میں نہیں پا سکتا (کیونکہ نیا حق حاصل کرنا اثبات ہے اور استصحاب سے اثبات باطل ہے)۔<br>
          • <strong>الصلح علی الإنکار:</strong> ہمارے نزدیک جائز اور شوافع کے نزدیک باطل ہے۔
        </div>
      </td>
    </tr>
  </table>

  <div class="tafseel-pdf-block">
    <div class="tafseel-pdf-title">۳. تفصیلی درسی نوٹس: استصحاب کا فقہی دائرہ کار (دفع بمقابلہ اثبات)</div>
    <div class="tafseel-pdf-body">
      جب مناظر کے پاس نص، علتِ مؤثرہ اور طردی علت کوئی دلیل نہ بچے تو وہ آخری سہارے کے طور پر «استصحابِ حال» (سابقہ حالت کے باقی رہنے) کو پیش کرتا ہے۔ احناف کے نزدیک استصحاب صرف موجودہ حق کو بچانے کی ڈھال (دفع) ہے؛ اس سے کسی دوسرے پر نیا حق قائم (اثبات) نہیں کیا جا سکتا۔ چنانچہ مفقود الخبر کے والد کا انتقال ہو جائے تو اس کا حصہ روک کر رکھا جائے گا، اگر وہ زندہ واپس آیا تو ملے گا ورنہ دیگر ورثاء کو لوٹا دیا جائے گا۔
    </div>
  </div>

  <!-- SECTION: SUMMARY TABLE & DETAILED COMPARATIVE STUDY -->
  <div class="section-title-banner" style="page-break-before: always;">
    الباب الثاني: تقابلی اصولی جدول اور مفصل نوٹس (طرد، انتقال اور استصحاب)
  </div>

  <table class="rules-table">
    <tr>
      <th style="width: 20%;">اصولی باب</th>
      <th style="width: 27%;">موقفِ احناف (صدر الشریعہؒ)</th>
      <th style="width: 27%;">موقفِ مخالف (شوافع / معتزلہ)</th>
      <th style="width: 26%;">فقہی ثمرہ و نظیر</th>
    </tr>
    <tr>
      <td><strong>۱. العلة الطردية</strong><br><span style="font-size: 8pt; color: #64748b;">(دوران بمقابلہ تاثیر)</span></td>
      <td>الطرد باطل؛ صرف علتِ مؤثرہ معتبر ہے۔<br><strong>دفعِ طرد کے ۴ طریقے:</strong> ۱. القول بموجب العلة، ۲. الممانعة، ۳. فساد الوضع، ۴. المناقضة۔</td>
      <td>الدوران يثبت العلية؛ وصف کے ساتھ حکم کا پایا جانا علیت کی دلیل ہے۔</td>
      <td>مسحِ سر کی تثلیث میں محض «رکنِ وضو ہونے» پر قیاس باطل ہے؛ مسح کی حکمت تخفیف ہے۔</td>
    </tr>
    <tr>
      <td><strong>۲. فنِ انتقال</strong><br><span style="font-size: 8pt; color: #64748b;">(مناظرے میں استدلال بدلنا)</span></td>
      <td>عاجز ہو کر دلیل چھوڑنا باطل ہے، مگر دفعِ مغالطہ اور افحامِ خصم کے لیے جائز ہے۔</td>
      <td>ہر قسم کا انتقال مناظرے میں عجز و انقطاع کی علامت ہے۔</td>
      <td>مناظرۂ ابراہیمؑ مع النمرود: احیاء و اماتہ کے مغالطے پر طلوعِ شمس کی دلیل لانا۔</td>
    </tr>
    <tr>
      <td><strong>۳. استصحابِ حال</strong><br><span style="font-size: 8pt; color: #64748b;">(سابقہ حالت کا تسلسل)</span></td>
      <td>حجة للدفع لا للإثبات (صرف موجودہ حق بچانے کی ڈھال ہے، نیا حق جمانے کی نہیں)۔</td>
      <td>حجة للإثبات والدفع معاً (نیا حق جمانے اور پرانا حق بچانے دونوں کی دلیل ہے)۔</td>
      <td>مفقود الخبر (لاپتہ شخص) کا مال محفوظ رہے گا مگر وہ دوسروں کا وارث نہیں بنے گا۔</td>
    </tr>
  </table>

  <!-- DETAILED COMPARATIVE NOTES -->
  <div style="margin-top: 15px;">
    <div style="background: #f8fafc; border: 1px solid #cbd5e1; border-right: 4px solid #10b981; padding: 10px 14px; margin-bottom: 12px; border-radius: 4px;">
      <strong style="color: #0f172a; font-size: 10.5pt;">۱. العلة الطردية — احناف اور شوافع کا تقابل:</strong>
      <p style="margin: 4px 0 0 0; font-size: 9pt; line-height: 1.7; color: #334155;">
        • <strong>احناف (صدر الشریعہؒ):</strong> محض طرد (وصف کے پائے جانے سے حکم کا پایا جانا) اور عکس علیت ثابت نہیں کرتے؛ کیونکہ کائنات میں بہت سی چیزیں محض اتفاقی طور پر ایک ساتھ پائی جاتی ہیں۔ قیاس کے لیے شرعی مناسبت یا نصوص سے ثابت شدہ "تاثیر" لازم ہے۔<br>
        • <strong>شوافع:</strong> دوران سے ظنِ غالب حاصل ہو جاتا ہے کہ یہی وصف علت ہے، جب تک کہ معترض کوئی نقض یا فسادِ وضع ثابت نہ کرے۔<br>
        • <strong>فقہی تطبیق:</strong> شوافع نے مسحِ سر کو چہرے کے غسل پر قیاس کر کے تثلیث کا حکم لگایا؛ احناف نے القول بموجب العلة سے جواب دیا کہ تثلیث ہم بھی مانتے ہیں مگر پورا سر مسح کرنا ہی تین بار کے برابر ہے۔
      </p>
    </div>

    <div style="background: #f8fafc; border: 1px solid #cbd5e1; border-right: 4px solid #f59e0b; padding: 10px 14px; margin-bottom: 12px; border-radius: 4px;">
      <strong style="color: #0f172a; font-size: 10.5pt;">۲. فنِ انتقال — حکمت یا عجز؟</strong>
      <p style="margin: 4px 0 0 0; font-size: 9pt; line-height: 1.7; color: #334155;">
        • <strong>منطقیین و شوافع:</strong> مناظر کا پہلی دلیل پر اصرار نہ کرنا اس کے عجز کا ثبوت ہے اور مناظرہ ختم مانا جائے گا۔<br>
        • <strong>احناف (صدر الشریعہؒ):</strong> عجز تب ہوتا ہے جب دلیل باطل ہو جائے۔ لیکن جب خصم سستا عوامی مغالطہ دے رہا ہو تو اس کا منہ بند کرنے اور عوام کو مغالطے سے بچانے کے لیے دوسری روشن دلیل لانا کمالِ حکمت ہے۔<br>
        • <strong>مناظرۂ خلیل اللہؑ:</strong> نمرود نے دو قیدی لا کر ایک کو چھوڑا اور ایک کو قتل کیا اور کہا کہ میں زندہ کرتا اور مارتا ہوں۔ حضرت ابراہیمؑ نے اس کے عوامی مغالطے کو طول دینے کے بجائے فوری طور پر سورج کو مغرب سے لانے کا چیلنج دیا اور نمرود لاجواب ہو گیا («فَبُهِتَ الَّذِي كَفَرَ»)!
      </p>
    </div>

    <div style="background: #f8fafc; border: 1px solid #cbd5e1; border-right: 4px solid #3b82f6; padding: 10px 14px; margin-bottom: 12px; border-radius: 4px;">
      <strong style="color: #0f172a; font-size: 10.5pt;">۳. استصحابِ حال — ثبوتِ حق بمقابلہ دفعِ مطالبہ:</strong>
      <p style="margin: 4px 0 0 0; font-size: 9pt; line-height: 1.7; color: #334155;">
        • <strong>احناف («الاستصحاب حجة للدفع لا للإثبات»):</strong> استصحاب کمزور ترین دلیل ہے جو صرف پرانے حق کے دفاع (دفع) کی ڈھال بنتی ہے، اس سے کسی دوسرے پر نیا حق قائم کر کے مال حاصل نہیں کیا جا سکتا۔<br>
        • <strong>شوافع:</strong> استصحاب اثبات اور دفع دونوں کی دلیل بنتا ہے؛ لہٰذا سابقہ زندگی کی بنیاد پر نئے حقوق بھی حاصل ہوں گے۔<br>
        • <strong>مفقود الخبر (لاپتہ شخص) کا کیس:</strong> مفقود کی زندگی کا استصحاب اس کا ذاتی مال بچائے گا (دفعِ تقسیم)، لیکن اس کے غائبانہ دور میں مرنے والے رشتہ داروں کی میراث کا وہ وارث نہیں بن سکتا (عدمِ اثباتِ حقِ جدید)۔
      </p>
    </div>
  </div>

</body>
</html>
    `;

    await pageMaster.setContent(masterHTML, { waitUntil: 'networkidle0' });
    await pageMaster.pdf({
      path: MASTER_PDF_PATH,
      format: 'A4',
      printBackground: true,
      margin: { top: '15mm', right: '14mm', bottom: '16mm', left: '14mm' }
    });
    console.log('Master Topic PDF created at:', MASTER_PDF_PATH);
    await pageMaster.close();

    /* ==============================================================
       2. GENERATE LECTURE NOTES PDF (Tawzeeh-Tardiyah-Lecture-Notes.pdf)
       ============================================================== */
    console.log('Generating Tawzeeh Tardiyah Lecture Notes PDF...');
    const pageNotes = await browser.newPage();

    const notesHTML = `
<!DOCTYPE html>
<html lang="ur" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>التوضيح لصدر الشريعة | درسی خلاصہ و نوٹس (فصل في دفع العلل الطردية والانتقال والاستصحاب)</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Noto+Sans+Arabic:wght@400;600;700&display=swap" rel="stylesheet">
  <style>
    @page {
      size: A4 portrait;
      margin: 14mm 12mm 15mm 12mm;
      @top-center {
        content: "درسی خلاصہ و لیکچر نوٹس • التوضيح: فصل في دفع العلل الطردية والانتقال والاستصحاب (ص ۳۸۲ - ۳۸۹)";
        font-family: 'Noto Sans Arabic', sans-serif;
        font-size: 8pt;
        color: #94a3b8;
        border-bottom: 0.5px solid #cbd5e1;
        padding-bottom: 4px;
      }
      @bottom-center {
        content: "صفحہ " counter(page);
        font-family: 'Noto Sans Arabic', sans-serif;
        font-size: 8pt;
        color: #64748b;
      }
    }
    *, *::before, *::after { box-sizing: border-box; }
    body {
      font-family: 'Noto Sans Arabic', 'Amiri', serif;
      direction: rtl;
      text-align: right;
      color: #0f172a;
      line-height: 1.8;
      font-size: 9.8pt;
      margin: 0;
      padding: 0;
    }
    .header-box {
      text-align: center;
      border: 1.5px solid #b45309;
      background: #fffbeb;
      border-radius: 8px;
      padding: 10px 14px;
      margin-bottom: 14px;
    }
    .badge {
      display: inline-block;
      background: #d97706;
      color: #ffffff;
      padding: 2px 12px;
      border-radius: 12px;
      font-size: 8pt;
      font-weight: bold;
      margin-bottom: 4px;
    }
    h1 {
      font-family: 'Amiri', serif;
      font-size: 19pt;
      color: #78350f;
      margin: 2px 0;
    }
    .summary-card {
      border: 1px solid #e2e8f0;
      border-right: 4px solid #b45309;
      border-radius: 6px;
      padding: 10px 12px;
      margin-bottom: 10px;
      background: #fafaf9;
      page-break-inside: avoid;
    }
    .card-title {
      font-family: 'Amiri', serif;
      font-size: 11pt;
      font-weight: bold;
      color: #92400e;
      margin-bottom: 4px;
    }
  </style>
</head>
<body>

  <div class="header-box">
    <div class="badge">درسِ نظامی • دورۂ اصولِ فقہ (درجہ سابعہ)</div>
    <h1>التوضيح لصدر الشريعةؒ: درسی خلاصہ و کلیدی اصولی نوٹس</h1>
    <div style="font-size: 9pt; color: #451a03; margin-top: 2px;">
      بحث: دفعِ عللِ طردیہ کے ۴ مناہج، طہارتِ وضوء کی معقولیت، فنِ انتقال و مناظرۂ ابراہیمیؑ، اور استصحابِ حال
    </div>
  </div>

  <div class="summary-card">
    <div class="card-title">۱. العلة الطردية اور العلة المؤثرة میں فرق:</div>
    <p style="margin: 0; font-size: 9.2pt; line-height: 1.75;">
      علتِ مؤثرہ وہ ہے جس کی تاثیر شریعت سے ثابت ہو (جیسے شراب میں اسکار)۔ علتِ طردیہ وہ ہے جو صرف اتفاقی ہمراہی (دوران) سے ثابت ہو تاثیر کے بغیر۔ احناف کے نزدیک «الطرد باطل» ہے اور محض دوران سے قیاس نہیں بنتا۔
    </p>
  </div>

  <div class="summary-card">
    <div class="card-title">۲. دفعِ طرد کے ۴ مناہجِ قاطع:</div>
    <p style="margin: 0; font-size: 9.2pt; line-height: 1.75;">
      • <strong>القول بموجب العلة:</strong> معلل کے تقاضے کو مان کر بھی اپنا دعویٰ محفوظ رکھنا (مسحِ سر میں استیعاب کو تثلیث کے درجے میں تسلیم کرنا)۔<br>
      • <strong>الممانعة (اس کی ۴ اقسام):</strong> معلل کے دعوے کے کسی مقدمے کا انکار («لا نُسَلِّم»): (۱) وصف میں ممانعت (کفارہ صوم جماع پر نہیں فطر پر ہے)، (۲) حکم میں ممانعت، (۳) صلاحیتِ وصف میں ممانعت (طرد باطل ہے)، (۴) نسبتِ حکم الی الوصف میں ممانعت (خریدے ہوئے بھائی کی آزادی میں عدمِ بعضیت علت نہیں بلکہ اخوتِ محرمہ علت ہے)۔<br>
      • <strong>فساد الوضع:</strong> علت کو مصلحت کے الٹ بنانا (اسلام کو زوجین کی فرقت کا سبب بنانا باطل ہے)۔<br>
      • <strong>المناقضة:</strong> طردی علت کو کسی دوسری شرعی نظیر سے توڑ کر معلل کو مؤثرہ کی پناہ لینے پر مجبور کرنا (وضو میں نیت کی شرط کو طہارتِ خبث سے توڑنا)۔
    </p>
  </div>

  <div class="summary-card">
    <div class="card-title">۳. فنِ انتقال اور مناظرۂ سیدنا ابراہیم خلیل اللہ علیہ السلام:</div>
    <p style="margin: 0; font-size: 9.2pt; line-height: 1.75;">
      مناظرے میں بغیر دلیل مکمل کیے دوسری بات پر جانا عجز ہے، مگر حضرت ابراہیمؑ کا نمرود کے سامنے ﴿رَبِّيَ الَّذِي يُحْيِي وَيُمِيتُ﴾ سے ﴿فَإِنَّ اللَّهَ يَأْتِي بِالشَّمْسِ مِنَ الْمَشْرِقِ﴾ کی طرف جانا عجز نہیں تھا بلکہ نمرود کے سستے عوامی مغالطے کو کاٹ کر خصم کو سرعام ہکا بکا و لاجواب کرنا تھا («فَبُهِتَ الَّذِي كَفَرَ»)!
    </p>
  </div>

  <div class="summary-card">
    <div class="card-title">۴. قاعدہ: «الاستصحاب حجة للدفع لا للإثبات»:</div>
    <p style="margin: 0; font-size: 9.2pt; line-height: 1.75;">
      شوافع کے نزدیک استصحاب اثبات اور دفع دونوں کی حجت ہے۔ احناف کے نزدیک استصحاب صرف حق کے تحفظ اور دفع کی حجت بنتا ہے، کسی دوسرے پر نیا حق جمانے کی نہیں۔<br>
      • <strong>مفقود الخبر شخص:</strong> اپنے مال میں زندہ رہے گا (دفع)، دوسروں کی وراثت میں میت مانا جائے گا (اثبات کی نفی)۔<br>
      • <strong>الصلح علی الإنکار:</strong> ہمارے نزدیک صحیح ہے کیونکہ مدعا علیہ نے مال دے کر تہمت دفع کی ہے۔
    </p>
  </div>

</body>
</html>
    `;

    await pageNotes.setContent(notesHTML, { waitUntil: 'networkidle0' });
    await pageNotes.pdf({
      path: NOTES_PDF_PATH,
      format: 'A4',
      printBackground: true,
      margin: { top: '14mm', right: '12mm', bottom: '15mm', left: '12mm' }
    });
    console.log('Lecture Notes PDF created at:', NOTES_PDF_PATH);
    await pageNotes.close();

  } catch (err) {
    console.error('Error generating Tardiyah PDFs:', err);
  } finally {
    await browser.close();
    console.log('Browser closed. Tardiyah PDFs generation complete.');
  }
}

generateTardiyahPDFs();
