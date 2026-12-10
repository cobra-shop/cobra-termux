# موقع كوبرا — أدوات تيرمكس

موقع ثابت (HTML/CSS/JS) جاهز للنشر على GitHub Pages. مفيش build ولا تثبيت أي حاجة.

## الملفات
- `index.html` الرئيسية
- `tools.html` كل الأدوات (بحث وفلترة)
- صفحة لكل أداة في جذر الموقع: `nmap.html`, `sqlmap.html`, ... (12 أداة)
- `commands.html` الأوامر الجاهزة
- `setup.html` تثبيت تيرمكس
- `about.html` عن الموقع وقواعد الاستخدام
- `contact.html` التواصل
- `privacy.html` سياسة الخصوصية (مطلوبة لـ AdSense)
- `404.html`, `robots.txt`, `sitemap.xml`
- `style.css`, `main.js`, `favicon.svg`

## خطوات النشر على GitHub Pages
1. اعمل مستودع جديد على GitHub باسم `cobra-termux` (أو أي اسم).
2. ارفع كل الملفات في جذر المستودع (Add file → Upload files، واسحب المجلد كله).
3. من المستودع: Settings → Pages.
4. تحت **Build and deployment**: Source = `Deploy from a branch`، Branch = `main`، Folder = `/ (root)`، ثم Save.
5. استنى دقيقة، والرابط هيبقى: `https://cobra-shop.github.io/cobra-termux/`
6. لو نزلته في المستودع القديم `cobra-shop`، الرابط هيفضل `https://cobra-shop.github.io/cobra-shop/` والملفات هتستبدل القديمة — خد نسخة من القديم الأول.

## قبل النشر
- غيّر `https://cobra-shop.github.io/cobra-shop/` في `sitemap.xml` وفي وسوم `canonical` لو اسم المستودع مختلف.
- كل اللينكات داخلية نسبية، فالموقع بيشتغل تحت أي مسار من غير تعديل.

## AdSense
الصفحات فيها: محتوى أصلي، سياسة خصوصية، عن الموقع، تواصل، تنقل واضح. اربط الموقع من AdSense → Sites، وضيف كود التأكيد في `<head>` في كل صفحة (أو استخدم ملف `ads.txt` بعد القبول).
