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
  <title>التوضيح لصدر الشريعةؒ | جامع و مفصل درسی نوٹس (العلل الطردية، فنِ انتقال اور استصحابِ حال)</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Noto+Sans+Arabic:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>
    @page {
      size: A4 portrait;
      margin: 15mm 14mm 16mm 14mm;
      @top-center {
        content: "جامع درسی نوٹس • التوضيح في حل غوامض التنقيح: العلل الطردية، فنِ انتقال اور استصحابِ حال (ص ۳۸۲ - ۳۸۹)";
        font-family: 'Noto Sans Arabic', sans-serif;
        font-size: 7.8pt;
        color: #64748b;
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
      line-height: 1.85;
      font-size: 9.6pt;
      margin: 0;
      padding: 0;
    }
    .cover-header {
      text-align: center;
      border: 2px solid #92400e;
      background: linear-gradient(180deg, #fffbeb 0%, #fef3c7 100%);
      border-radius: 10px;
      padding: 16px 18px;
      margin-bottom: 16px;
    }
    .cover-badge {
      display: inline-block;
      background: #92400e;
      color: #ffffff;
      padding: 3px 14px;
      border-radius: 14px;
      font-size: 8.2pt;
      font-weight: 700;
      margin-bottom: 6px;
    }
    .cover-header h1 {
      font-family: 'Amiri', serif;
      font-size: 20pt;
      color: #78350f;
      margin: 4px 0;
    }
    .cover-sub {
      font-size: 9.2pt;
      color: #451a03;
      margin-top: 4px;
    }
    .chapter-banner {
      background: #0f172a;
      color: #f8fafc;
      padding: 8px 14px;
      border-right: 5px solid #d97706;
      border-radius: 6px;
      font-family: 'Amiri', serif;
      font-size: 13pt;
      font-weight: 700;
      margin: 18px 0 10px 0;
      page-break-after: avoid;
    }
    .sub-heading {
      font-family: 'Amiri', serif;
      font-size: 11.5pt;
      font-weight: 700;
      color: #92400e;
      border-bottom: 1.5px solid #fde68a;
      padding-bottom: 3px;
      margin: 12px 0 6px 0;
      page-break-after: avoid;
    }
    .note-box {
      border: 1px solid #e2e8f0;
      border-right: 4px solid #b45309;
      border-radius: 6px;
      padding: 10px 14px;
      margin-bottom: 10px;
      background: #fafaf9;
      page-break-inside: avoid;
    }
    .note-box.blue {
      border-right-color: #0284c7;
      background: #f0f9ff;
    }
    .note-box.green {
      border-right-color: #059669;
      background: #ecfdf5;
    }
    .note-box.red {
      border-right-color: #dc2626;
      background: #fef2f2;
    }
    .box-title {
      font-weight: 700;
      font-size: 10.2pt;
      color: #1e293b;
      margin-bottom: 4px;
    }
    .flow-strip {
      background: #f1f5f9;
      border: 1.5px dashed #64748b;
      border-radius: 8px;
      padding: 9px 12px;
      text-align: center;
      font-weight: 700;
      font-size: 9.4pt;
      color: #0f172a;
      margin: 10px 0 14px 0;
    }
    .compare-grid {
      width: 100%;
      border-collapse: collapse;
      margin: 8px 0 12px 0;
      page-break-inside: avoid;
    }
    .compare-grid th {
      background: #1e293b;
      color: #ffffff;
      padding: 7px 10px;
      font-size: 9pt;
      border: 1px solid #334155;
      text-align: right;
    }
    .compare-grid td {
      padding: 8px 10px;
      font-size: 8.9pt;
      border: 1px solid #cbd5e1;
      vertical-align: top;
      line-height: 1.75;
    }
    .compare-grid tr:nth-child(even) td {
      background: #f8fafc;
    }
    .example-tag {
      display: inline-block;
      background: #dbeafe;
      color: #1e40af;
      font-weight: 700;
      font-size: 8.3pt;
      padding: 1px 8px;
      border-radius: 4px;
      margin-bottom: 3px;
    }
    ul {
      margin: 4px 0 4px 0;
      padding-right: 18px;
    }
    li {
      margin-bottom: 4px;
    }
    .page-break {
      page-break-before: always;
    }
  </style>
</head>
<body>

  <!-- COVER HEADER -->
  <div class="cover-header">
    <div class="cover-badge">درسِ نظامی و تخصص فی الفقہ والافتاء • جامع و مفصل درسی نوٹس</div>
    <h1>التوضيح في حل غوامض التنقيح (صدر الشريعةؒ)</h1>
    <div class="cover-sub">
      <strong>مباحثِ ثلاثہ:</strong> ۱. دفعِ العلل الطردية (۴ مناہج) &nbsp;|&nbsp; ۲. فنِ انتقال و مناظرۂ ابراہیمیؑ &nbsp;|&nbsp; ۳. استصحابِ حال و حججِ فاسدہ (صفحات ۳۸۲ تا ۳۸۹)
    </div>
  </div>

  <!-- BIG PICTURE: LOGICAL CONNECTION -->
  <div class="note-box blue">
    <div class="box-title">تمہید: ان تینوں مباحث کا آپس میں منطقی اور مناظرانہ ربط کیا ہے؟</div>
    کتاب <em>التوضیح</em> میں باب القیاس کے اختتام پر یہ تینوں فصلیں محض اتفاقاً اکٹھی نہیں کی گئیں، بلکہ ان کے درمیان ایک گہرا <strong>مناظرانہ تسلسل</strong> ہے:
    <ul>
      <li><strong>پہلا مرحلہ (دفعِ العلل الطردية):</strong> جب مخالف (شافعی یا معتزلی) قیاس میں <em>علتِ مؤثرہ</em> کے بجائے <em>علتِ طردیہ</em> پیش کرے، تو حنفی فقیہ ۴ قاطع طریقوں سے اس کی علت کو توڑ دیتا ہے۔</li>
      <li><strong>دوسرا مرحلہ (فنِ انتقال):</strong> جب مخالف کی پہلی طردی علت ٹوٹ جاتی ہے تو وہ مجبوراً اپنی پہلی دلیل چھوڑ کر دوسری دلیل کی طرف منتقل ہونے کی کوشش کرتا ہے۔ یہیں سے فوراً سوال پیدا ہوتا ہے کہ <em>مناظرے میں دلیل بدلنا (الانتقال) کب جائز ہے اور کب عجز و شکست ہے؟</em></li>
      <li><strong>تیسرا مرحلہ (استصحابِ حال و حججِ فاسدہ):</strong> جب مخالف کے پاس نہ نص ہو، نہ علتِ مؤثرہ اور نہ طردی علت بچے، تو وہ آخری سہارے کے طور پر <em>استصحابِ حال</em> (سابقہ حالت کے باقی رہنے) کو دلیل بناتا ہے۔ صدر الشریعہؒ نے واضح کیا کہ استصحاب صرف <strong>دفاع (دفع)</strong> کی ڈھال ہے، نیا حق ثابت کرنے (اثبات) کی دلیل نہیں۔</li>
    </ul>
    <div class="flow-strip">
      علتِ طردیہ (کمزور قیاس کو توڑنا) &nbsp;⬅️&nbsp; فنِ انتقال (دلیل بدلنے کا شرعی حکم) &nbsp;⬅️&nbsp; استصحابِ حال (آخری دفاعی سہارا)
    </div>
  </div>

  <!-- ==================== CHAPTER 1 ==================== -->
  <div class="chapter-banner">فصل ۱: «العلة الطردية» کی حقیقت اور «العلة المؤثرة» سے بنیادی فرق</div>

  <div class="note-box">
    <div class="box-title">۱. لفظ «طَرْد» کا لغوی و اصطلاحی مفہوم</div>
    عربی لغت میں «طَرْد» کے دو معانی ہیں: (۱) <strong>تسلسل اور پے در پے آنا</strong> (اطّراد)، (۲) <strong>دُور کر دینا</strong>۔ اصولِ فقہ میں <strong>«العلة الطردية»</strong> اس وصف کو کہتے ہیں جو حکم کے ساتھ محض <strong>دوران (ساتھ پائے جانے)</strong> کی بنا پر پایا جائے—یعنی جہاں وصف ہو وہاں حکم ہو—مگر شریعت کے نصوص، اجماع یا شرعی حکمت سے اس وصف کا حکم میں <strong>مؤثر (اثر انداز)</strong> ہونا ثابت نہ ہو۔
  </div>

  <table class="compare-grid">
    <tr>
      <th style="width: 50%;">موقفِ احناف (صدر الشریعہؒ): «الطرد باطل عندنا»</th>
      <th style="width: 50%;">موقفِ شوافع و معتزلہ: «الدوران يثبت العلية»</th>
    </tr>
    <tr>
      <td>محض کسی وصف کا حکم کے ساتھ گھومنا (دوران) علیت ثابت نہیں کرتا، کیونکہ کائنات میں بے شمار چیزیں محض اتفاقاً ایک ساتھ پائی جاتی ہیں۔ ہمارے نزدیک صرف <strong>علتِ مؤثرہ</strong> معتبر ہے جس کی تاثیر نصوص، اجماع یا شرعی مصلحت سے ثابت ہو۔</td>
      <td>جب کسی وصف کے پائے جانے سے حکم پایا جائے (طرد) اور نہ پائے جانے سے حکم نہ پایا جائے (عکس)، تو عقل میں ظنِ غالب پیدا ہو جاتا ہے کہ یہی اس کی علت ہے—جب تک معترض اس پر کوئی نقض یا فسادِ وضع ثابت نہ کر دے۔</td>
    </tr>
  </table>

  <div class="note-box green">
    <div class="box-title">۲. مکمل مثالی وضاحت: مسحِ سر کی تثلیث (۳ بار دہرانا) — طرد اور تاثیر کا واضح فرق</div>
    <span class="example-tag">فقہی اختلاف</span>
    وضو میں چہرہ، ہاتھ اور پاؤں ۳ بار دھونا بالاتفاق سنت ہے۔ اختلاف <strong>سر کے مسح</strong> میں ہے: شوافع کے نزدیک سر کا مسح بھی ۳ بار سنت ہے، جبکہ احناف کے نزدیک صرف ۱ بار (پورے سر کا استیعاب) سنت ہے۔
    <ul>
      <li><strong>شوافع کا طردی قیاس:</strong> «مسحِ سر وضو کا رکن ہے، لہٰذا چہرے کے دھونے کی طرح اس میں بھی ۳ بار تکرار مسنون ہے»۔</li>
      <li><strong>«تکرار» حکم ہے، «رکنِ وضو ہونا» طردی وصف ہے:</strong> محض کسی چیز کا «رکن» ہونا عقلاً یا شرعاً ۳ بار دہرانے کا تقاضا نہیں کرتا؛ ورنہ نماز کے ارکان (قیام، قعدہ، تکبیرِ تحریمہ) اور حج کے ارکان (وقوفِ عرفہ) بھی ۳، ۳ بار دہرائے جاتے! چہرے اور ہاتھوں میں «رکنِ وضو ہونا» محض اتفاقاً ۳ بار دھونے کے ساتھ پایا گیا، اس لیے یہ <strong>طردی وصف</strong> ہے۔</li>
      <li><strong>حقیقی مؤثر علت کیسے ثابت ہوئی؟</strong>
        <br>— <em>غسل (دھونے) میں مؤثر علت:</em> «مبالغہ فی التنظیف و الاسباغ» ہے تاکہ کوئی جگہ خشک نہ رہ جائے، اور اس کی تاثیر احادیث («أسبغوا الوضوء»، «وبالغ في الاستنشاق») سے ثابت ہے۔
        <br>— <em>مسح میں مؤثر علت:</em> «تخفیف» (بندے پر آسانی) ہے؛ اور اس کی تاثیر شریعت کے دیگر تمام ابواب—<strong>موزوں پر مسح (خفین)، پٹی (جبیرہ) پر مسح، اور تیمم</strong>—سے ثابت ہے کہ جہاں بھی شریعت نے غسل کے بجائے مسح رکھا، وہاں ۳ بار تکرار کو ساقط کر دیا!
      </li>
    </ul>
  </div>

  <!-- ==================== CHAPTER 2 ==================== -->
  <div class="chapter-banner">فصل ۲: علتِ طردیہ کو توڑنے کے ۴ مناظرانہ طریقے (مناہجِ دفعِ طرد)</div>

  <p style="margin: 0 0 8px 0;">جب مخالف مناظر علتِ طردیہ پر قیاس کھڑا کرے تو حنفی فقیہ درج ذیل ۴ طریقوں سے اس کا قیاس توڑتا ہے:</p>

  <!-- Method 1 -->
  <div class="sub-heading">۱. القول بموجب العلة (معلل کے تقاضے کو مان کر بھی اپنا موقف بچا لینا)</div>
  <div class="note-box">
    <strong>اصولی حقیقت:</strong> اس فن میں معترض معلل کی بات سے الجھتا نہیں بلکہ کہتا ہے: <em>«آپ کی دلیل سے جو تقاضا لازم آتا ہے ہم اسے مانتے ہیں، مگر اس سے ہمارا اصل موقف نہیں ٹوٹتا!»</em> اس سے مخالف کی طردی علت بے اثر ہو جاتی ہے۔
    <ul>
      <li><strong>مثال ۱ (مسحِ سر):</strong> شوافع نے کہا مسح میں تثلیث (۳ بار کرنا) سنت ہے۔ احناف نے فرمایا: ہم بھی تثلیث کو سنت مانتے ہیں، مگر ہمارے نزدیک فرض سر کا <strong>چوتھائی (1/4)</strong> حصہ ہے؛ جب ہم <strong>پورے سر (4/4)</strong> کا ایک بار مسح کرتے ہیں تو ایک چوتھائی سے فرض ادا ہو گیا اور باقی تین چوتھائی پر مسح کرنے سے تثلیث اور اس پر زیادتی خود بخود حاصل ہو گئی!</li>
      <li><strong>مثال ۲ (رمضان کے روزے کی نیت):</strong> شوافع نے کہا رمضان کا روزہ فرض ہے لہٰذا نیت کی تعیین کے بغیر ادا نہیں ہوگا۔ احناف نے فرمایا: ہم تسلیم کرتے ہیں کہ تعیین ضروری ہے، لیکن رمضان کے مہینے میں روزے کی نیت کو مطلق رکھنا ہی خود رمضان کے لیے متعین ہونا ہے (کیونکہ اس وقت میں کوئی دوسرا روزہ نہیں ہو سکتا)۔</li>
    </ul>
  </div>

  <!-- Method 2 -->
  <div class="sub-heading">۲. الممانعة (منع / انکار: «لا نُسَلِّم») اور اس کی چار اقسام</div>
  <div class="note-box blue">
    <strong>اصولی حقیقت:</strong> «ممانعت» یہ ہے کہ معترض، معلل کی دلیل کے کسی بنیادی مقدمے (وصف، حکم، صلاحیتِ وصف، یا نسبتِ حکم) کو تسلیم کرنے سے ہی انکار کر دے۔ صدر الشریعہؒ نے اس کی <strong>۴ اقسام</strong> بیان فرمائی ہیں:
    <ul>
      <li><strong>(الف) الممانعة في الوصف (فرع میں وصف کے وجود کا انکار):</strong> معلل فرع میں جس وصف کو علت بنا رہا ہو، اس کے وجود ہی کا انکار کر دینا۔<br>
      <em>مثال (رمضان میں کھانے پینے پر کفارہ):</em> شوافع نے کہا کہ کفارہ صوم ایسی سزا ہے جو جماع کے ساتھ خاص ہے (جیسے حدِ زنا)، لہٰذا کھانے پینے سے واجب نہیں ہوگی۔ احناف نے وصف ہی میں ممانعت کر دی: <em>«ہم تسلیم ہی نہیں کرتے کہ کفارہ جماع کے ساتھ خاص ہے، بلکہ یہ تو رمضان کے روزے کو توڑنے (فطرِ عمد) کی سزا ہے!»</em></li>
      <li><strong>(ب) الممانعة في الحكم (اصل کے حکم کا انکار):</strong> جس اصل پر معلل قیاس کر رہا ہے، اسی میں اس حکم کا انکار کر دینا۔<br>
      <em>مثال:</em> کوئی کہے کہ شروع کیا ہوا نفل روزہ توڑنے سے قضا واجب نہیں جیسے نفل نماز توڑنے سے قضا واجب نہیں۔ احناف اصل (نفل نماز) ہی میں اس حکم کا انکار کرتے ہیں کیونکہ ہمارے نزدیک نفل نماز توڑنے پر بھی قضا واجب ہے۔</li>
      <li><strong>(ج) الممانعة في صلاحية الوصف للحكم (وصف کی صلاحیت کا انکار):</strong> یہ کہنا کہ آپ کا بیان کردہ وصف حکم کی علت بننے کے لائق ہی نہیں کیونکہ محض طرد و دوران باطل ہے (جیسے مسحِ سر میں محض رکنِ وضو ہونا تثلیث کے لائق نہیں)۔</li>
      <li><strong>(د) الممانعة في نسبة الحكم إلى الوصف (حکم کو اس وصف کی طرف منسوب کرنے کا انکار):</strong> وصف اور حکم دونوں کو مان کر یہ انکار کرنا کہ یہ حکم اس وصف کی وجہ سے ہے۔<br>
      <em>مثال (خریدے ہوئے بھائی کی آزادی):</em> شوافع نے بھائی کو چچا زاد پر قیاس کر کے کہا کہ چونکہ بھائی خریدار کا جزو (بعض) نہیں، اس لیے خریدنے سے آزاد نہیں ہوگا۔ احناف نے نسبت میں ممانعت کی: <em>«ہم تسلیم نہیں کرتے کہ چچا زاد کے آزاد نہ ہونے کی علت عدمِ بعضیت ہے! بلکہ آزادی کی علت <strong>قرابتِ محرمہ (اخوت)</strong> ہے جو بھائی میں موجود ہے اور چچا زاد میں نہیں!»</em></li>
    </ul>
  </div>

  <!-- Method 3 -->
  <div class="sub-heading">۳. فساد الوضع (علت کا شریعت کے اصل مقصد اور حکمت کے الٹ ہونا)</div>
  <div class="note-box red">
    <strong>اصولی حقیقت:</strong> «فسادِ وضع» یہ ہے کہ معلل کسی ایسی شے کو علت بنا دے جس پر شریعت کے اصل مقصد کے بالکل الٹ نتیجہ مرتب ہو۔ یہ مناقضہ سے بھی زیادہ شدید اعتراض ہے؛ کیونکہ مناقضہ میں معلل کلام بدل کر بچ سکتا ہے، مگر فسادِ وضع پوری علت کی جڑ اکھاڑ دیتا ہے۔<br>
    <span class="example-tag">التوضیح کی کلاسیکی مثال</span> <strong>ذمی میاں بیوی میں سے ایک کا اسلام لانا:</strong>
    <ul>
      <li><strong>موقفِ شوافع:</strong> اگر غیر مسلم میاں بیوی میں سے ایک دخول سے پہلے مسلمان ہو جائے تو فوراً نکاح ٹوٹ جائے گا۔ یوں انہوں نے <strong>اسلام کو نکاح ٹوٹنے (فرقت) کی علت</strong> بنا دیا! جبکہ ارتداد کی صورت میں عدت تک نکاح باقی رکھا۔</li>
      <li><strong>احناف کا جواب (فسادِ وضع):</strong> صدر الشریعہؒ فرماتے ہیں: <em>«فإن الإسلام لا يصلح قاطعاً للنعمة، والردة لا تصلح عفواً»</em> — اسلام شریعت میں رحمت اور نعمت ہے، وہ نکاح جیسی نعمت کو کاٹنے (سزا دینے) کی علت نہیں بن سکتا؛ اور ارتداد جرم ہے وہ عفو و رعایت کا سبب نہیں بن سکتا! احناف کے نزدیک دوسرے فریق پر اسلام پیش کیا جائے گا؛ اگر وہ انکار کرے تو جدائی اس کے <strong>انکارِ اسلام</strong> کی سزا ہوگی نہ کہ پہلے کے اسلام لانے کی!</li>
    </ul>
  </div>

  <!-- Method 4 -->
  <div class="sub-heading">۴. المناقضة (کسی دوسری شرعی نظیر سے طردی علت کو توڑنا)</div>
  <div class="note-box">
    <strong>اصولی حقیقت:</strong> معلل نے جو طردی وصف بیان کیا، معترض کوئی ایسی شرعی مثال پیش کر دے جہاں وہ وصف تو موجود ہو مگر حکم نہ پایا جائے۔ یہ طریقہ اصحابِ طرد کو مجبور کر دیتا ہے کہ وہ طرد چھوڑ کر علتِ مؤثرہ کی پناہ لیں۔
    <ul>
      <li><strong>مثال (وضو میں نیت کی شرط):</strong> شوافع نے کہا کہ وضو اور تیمم دونوں «طہارت» ہیں، لہٰذا تیمم کی طرح وضو میں بھی نیت فرض ہے۔ احناف نے <strong>«تطہیرِ خبث» (کپڑے سے نجاستِ حقیقیہ دھونے)</strong> سے نقض کر دیا کہ وہ بھی طہارت ہے مگر بالاتفاق اس میں نیت شرط نہیں!</li>
      <li><strong>امام فخر الاسلام البزدویؒ اور صاحبِ ہدایہؒ کی تطبیق:</strong> پانی سے زوالِ نجاست کے «معقول المعنیٰ» ہونے میں بظاہر اختلاف تھا۔ صدر الشریعہؒ نے فرمایا: بزدویؒ کی مراد یہ ہے کہ عقل آزادانہ طور پر شریعت کے بغیر اس کی علت نہیں پا سکتی (المعقول الأخص)، جبکہ صاحبِ ہدایہؒ کی مراد یہ ہے کہ شریعت کے بتانے کے بعد عقل اسے معقول تسلیم کرتی ہے (المعقول الأعم)۔</li>
    </ul>
  </div>

  <div class="page-break"></div>

  <!-- ==================== CHAPTER 3 ==================== -->
  <div class="chapter-banner">فصل ۳: فنِ انتقال اور مناظرۂ سیدنا ابراہیم خلیل اللہؑ مع النمرود</div>

  <div class="note-box">
    <div class="box-title">۱. «انتقال» کیا ہے اور اس کی ۴ صورتیں</div>
    مناظرے میں پہلا حکم ثابت کیے بغیر ایک دلیل یا کلام سے دوسرے کلام کی طرف منتقل ہو جانا <strong>«انتقال»</strong> کہلاتا ہے۔ اس کی ۴ صورتیں ہیں: (۱) اپنی پہلی علت کو ثابت کرنے کے لیے دوسری دلیل لانا (جائز)، (۲) اسی حکمِ اول کو ثابت کرنے کے لیے دوسری علت لانا، (۳) کسی ایسے حکم کی طرف جانا جس کا حکمِ اول محتاج ہو، (۴) کسی ایسے اجنبی حکم کی طرف جانا جس کی کوئی حاجت نہ ہو (یہ باطل اور عجز ہے)۔
  </div>

  <table class="compare-grid">
    <tr>
      <th style="width: 50%;">موقفِ احناف (صدر الشریعہؒ): تفریق بین العجز والافحام</th>
      <th style="width: 50%;">موقفِ مخالفین (شوافع و منطقیین): مطلقاً عجز</th>
    </tr>
    <tr>
      <td>دلیل سے ہار کر بھاگنا یقیناً عجز اور باطل ہے۔ لیکن اگر مناظر دیکھے کہ خصم عوام کو سستے مغالطے میں ڈال رہا ہے، تو عوام کو گمراہی سے بچانے اور خصم کا منہ فوراً بند کرنے (افحام) کے لیے زیادہ واضح اور بدیہی دلیل لانا <strong>جائز اور کمالِ حکمت</strong> ہے۔</td>
      <td>مناظرے کے روایتی قاعدے کے مطابق پہلی دلیل کو چھوڑ کر دوسری دلیل کی طرف جانا اس بات کا اعتراف ہے کہ پہلی دلیل ناقص تھی؛ لہٰذا ہر قسم کا انتقال مناظرے میں عجز و انقطاع ہے۔</td>
    </tr>
  </table>

  <div class="note-box green">
    <div class="box-title">۲. مناظرۂ ابراہیم خلیل اللہؑ مع النمرود (البقرہ: ۲۵۸) کا اصولی تجزیہ</div>
    حضرت ابراہیمؑ نے فرمایا: <em>«رَبِّيَ الَّذِي يُحْيِي وَيُمِيتُ»</em> (میرا رب وہ ہے جو زندہ کرتا اور مارتا ہے)۔ نمرود نے دو قیدی بلائے، ایک کو قتل کر دیا اور دوسرے کو چھوڑ دیا اور عوام کے سامنے دھوکہ دیا: <em>«أَنَا أُحْيِي وَأُمِيتُ»</em>۔<br>
    اگر حضرت ابراہیمؑ اسی بحث میں الجھتے کہ "حقیقی زندگی پیدا کرنے اور تلوار روکنے میں فرق ہے" تو نمرود جاہل عوام کو مغالطے میں رکھتا۔ چنانچہ آپؑ نے فوراً ایسی بدیہی دلیل پیش فرمائی جس میں تاویل کی کوئی گنجائش ہی نہ تھی: <em>«فَإِنَّ اللَّهَ يَأْتِي بِالشَّمْسِ مِنَ الْمَشْرِقِ فَأْتِ بِهَا مِنَ الْمَغْرِبِ»</em> — پس سرکش دم بخود رہ گیا (<em>«فَبُهِتَ الَّذِي كَفَرَ»</em>)! صدر الشریعہؒ نے ثابت کیا کہ یہ عجز کا انتقال نہیں بلکہ <strong>دفعِ تلبیس اور افحامِ خصم</strong> کا عظیم الشان شاہکار تھا۔
  </div>

  <!-- ==================== CHAPTER 4 ==================== -->
  <div class="chapter-banner">فصل ۴: استصحابِ حال اور حججِ فاسدہ (دفع بمقابلہ اثبات)</div>

  <div class="note-box">
    <div class="box-title">۱. استصحابِ حال کی تعریف اور بنیادی اصولی اختلاف</div>
    کسی شے کا ماضی میں دلیل سے ثابت ہونا، پھر حال میں اس کے باقی رہنے یا نہ رہنے میں شک پڑ جانا، تو محض سابقہ ثبوت کی بنا پر اس کے باقی رہنے کا حکم لگانا <strong>«استصحابِ حال»</strong> کہلاتا ہے۔
  </div>

  <table class="compare-grid">
    <tr>
      <th style="width: 50%;">موقفِ احناف: «الاستصحاب حجة للدفع لا للإثبات»</th>
      <th style="width: 50%;">موقفِ شوافع: «حجة للإثبات والدفع معاً»</th>
    </tr>
    <tr>
      <td>استصحاب صرف <strong>موجودہ حق کو بچانے (دفعِ مطالبہ)</strong> کی ڈھال بنتا ہے؛ اس کی بنیاد پر کسی دوسرے پر <strong>نیا حق قائم (اثبات)</strong> نہیں کیا جا سکتا، کیونکہ شک سے نئے حقوق و ملکیت ثابت نہیں ہوتے۔</td>
      <td>جو چیز دلیل سے ثابت ہو چکی جب تک اس کے زوال کی دلیل نہ آئے وہ مکمل طور پر باقی مانی جائے گی؛ لہٰذا استصحاب پرانا حق بھی بچائے گا (دفع) اور نیا حق بھی ثابت کرے گا (اثبات)۔</td>
    </tr>
  </table>

  <div class="note-box blue">
    <div class="box-title">۲. اہم فقہی تطبیقات (احناف بمقابلہ شوافع)</div>
    <ul>
      <li><strong>۱. مفقود الخبر (لاپتہ شخص) کی میراث:</strong>
        <br>— <em>اپنے مال کے تحفظ میں (دفع):</em> احناف و شوافع دونوں کا اتفاق ہے کہ اس کی سابقہ زندگی کے استصحاب کی وجہ سے اس کا اپنا ذاتی مال ورثاء میں تقسیم نہیں ہوگا اور اس کی بیوی عدت نہیں گزارے گی۔
        <br>— <em>دوسروں کی میراث پانے میں (اثبات):</em> اگر لاپتہ ہونے کے دوران اس کے والد کا انتقال ہو جائے، تو شوافع کے نزدیک وہ وارث بنے گا (کیونکہ استصحاب اثبات کی بھی دلیل ہے)۔ جبکہ <strong>احناف کے نزدیک وہ وارث نہیں بنے گا</strong> (کیونکہ نیا مال لینا اثبات ہے اور استصحاب سے اثبات نہیں ہوتا)؛ اس کا حصہ روک کر رکھا جائے گا، زندہ لوٹا تو ملے گا ورنہ دیگر ورثاء کو واپس کر دیا جائے گا!
      </li>
      <li><strong>۲. الصلح علی الإنکار (انکار کے باوجود صلح کرنا):</strong> اگر مدعا علیہ قرض کا انکار کرے مگر عدالتی جھگڑے اور تہمت سے بچنے کے لیے کچھ رقم دے کر صلح کر لے، تو <strong>احناف کے نزدیک یہ جائز ہے</strong> (کیونکہ اس نے مال دے کر تہمت کو <em>دفع</em> کیا ہے)، جبکہ شوافع کے نزدیک یہ ناجائز ہے۔</li>
    </ul>
  </div>

  <!-- ==================== FINAL SUMMARY TABLE ==================== -->
  <div class="chapter-banner">خاتمہ: تینوں مباحث کا جامع تقابلی خلاصہ (ایک نظر میں)</div>

  <table class="compare-grid">
    <tr>
      <th style="width: 18%;">اصولی مبحث</th>
      <th style="width: 28%;">موقفِ احناف (صدر الشریعہؒ)</th>
      <th style="width: 26%;">موقفِ شوافع و معتزلہ</th>
      <th style="width: 28%;">فقہی ثمرہ و نظیر</th>
    </tr>
    <tr>
      <td><strong>۱. العلة الطردية</strong></td>
      <td>الطرد باطل؛ صرف علتِ مؤثرہ معتبر ہے۔ دفع کے ۴ طریقے: القول بموجب العلة، الممانعة، فساد الوضع، المناقضة۔</td>
      <td>الدوران يثبت العلية؛ وصف کے ساتھ حکم کا پایا جانا علیت کی دلیل ہے۔</td>
      <td>مسحِ سر میں محض «رکنِ وضو ہونا» طردی وصف ہے؛ مؤثر علت غسل میں مبالغہ اور مسح میں تخفیف (خفین، جبیرہ، تیمم) ہے۔</td>
    </tr>
    <tr>
      <td><strong>۲. فنِ انتقال</strong></td>
      <td>عاجز ہو کر دلیل چھوڑنا باطل، مگر دفعِ مغالطہ و افحامِ خصم کے لیے جائز و حکمت ہے۔</td>
      <td>ہر قسم کا انتقال مناظرے میں عجز و انقطاع کی علامت ہے۔</td>
      <td>مناظرۂ ابراہیمؑ مع النمرود: احیاء و اماتہ کے مغالطے پر طلوعِ شمس کی قطعی دلیل لانا۔</td>
    </tr>
    <tr>
      <td><strong>۳. استصحابِ حال</strong></td>
      <td>حجة للدفع لا للإثبات (صرف موجودہ حق بچانے کی ڈھال)۔</td>
      <td>حجة للإثبات والدفع معاً (پرانے حق کے تحفظ اور نئے حق کے ثبوت دونوں کی دلیل)۔</td>
      <td>مفقود الخبر کا اپنا مال تقسیم نہیں ہوگا (دفع)، مگر وہ غائبانہ مرنے والے والد کا وارث نہیں بنے گا (عدمِ اثبات)۔</td>
    </tr>
  </table>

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
