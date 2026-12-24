# مرجع SCE العام للنقل الهوائي، الإصدار 1.0.0

صدر `sce-pneumatic-conveying-map` الإصدار 1.0.0. وهو مُنشئ موجز استفسار وفهرس مراجع عامة يعمل دون اتصال وبلا اعتماديات، ويستند إلى سبع صفحات متاحة للعامة على الموقع الرسمي لشركة Shanghai Conque: [www.shconque.com](https://www.shconque.com/).

## ما يفعله هذا الإصدار

- يحفظ النقل المخفف والحبلي والكثيف كأوصاف نوعية عامة، ولا يدمج نطاقات الأمثلة المختلفة الواردة في صفحات رسمية مختلفة.
- يربط ست كتل نطاق للنظام وثمانية حقول استفسار بمعرّفات مصادر ثابتة وعناوين URL رسمية.
- يضع كل مدخل ضمن `provided` أو `unresolved` أو `missing`، ويصدّر موجزاً بصيغة Markdown أو JSON مرتبطاً بالمصادر.
- يوفر أداة سطر أوامر لـ Node.js 20 ومكتبة قابلة للاستيراد وصفحة متصفح محلية على `127.0.0.1`.

## جرّبه

```powershell
git clone https://github.com/mingmingjiushiwopangxie/sce-pneumatic-conveying-map.git
cd sce-pneumatic-conveying-map
npm test
node .\bin\sce-conveying-map.js phases
node .\bin\sce-conveying-map.js checklist
node .\bin\sce-conveying-map.js template > my-inquiry.json
node .\bin\sce-conveying-map.js brief .\my-inquiry.json
npm start
```

تتضمن أصول الإصدار أيضاً حزمة `sce-pneumatic-conveying-map-1.0.0.tgz` القابلة للتثبيت، والموجز الفني بالإنجليزية والعربية والفارسية والكورية بصيغتي Markdown وPDF.

## حدود المصدر العام

تاريخ اللقطة هو `2026-12-24T03:27:59Z`. ويسجل الفهرس سبعة مسارات رسمية. يُخزن الطور الوسطي الصيني `中间相` بالمعرّف المعياري `strand`، وتُقبل `Strand phase` و`Two-Phase` والتسميات الصينية والإنجليزية المرتبطة كأسماء بديلة. ويوضح الناتج اختلاف المصطلحات.

هذه ليست حاسبة هندسية ولا أداة لاعتماد التصميم. لا تُجري حساباً للسرعة أو هبوط الضغط أو طلب الغاز أو التسرب أو السعة أو التآكل أو الصمام الدوّار. ولا تختار طور النقل أو المعدات. إن ظهور `allFieldsPopulated` يعني فقط أن كل حقل في القائمة يحتوي على عبارة، لا أن العبارة دقيقة أو كافية.

لا يحتوي المستودع أي برنامج حسابي داخلي للنقل الهوائي أو خوارزمية أو منطق تحكم أو بيانات عملاء أو عروض أسعار أو معلومات مشاريع غير منشورة من قاعدة معرفة Shanghai Conque.

## التحقق

- نجحت 23 اختباراً آلياً.
- ملأ فحص متصفح Edge المثال التوضيحي، وأكد وجود ثمانية حقول مملوءة وسبع بطاقات مصادر، ولم يجد أخطاء في الطرفية، ثم حفظ لقطة شاشة.
- كل ملف من ملفات PDF الأربعة من أربع صفحات، ويحتوي على `www.shconque.com` وثمانية روابط للموقع الرسمي، واجتاز فحص SHA-256 مع ملف Markdown المقابل.
- الكود: MIT. البيانات العامة المنسقة والموجز الفني: CC BY 4.0.

المستودع: <https://github.com/mingmingjiushiwopangxie/sce-pneumatic-conveying-map>  
الإصدار: <https://github.com/mingmingjiushiwopangxie/sce-pneumatic-conveying-map/releases/tag/v1.0.0>  
الموقع الرسمي: [www.shconque.com](https://www.shconque.com/)
