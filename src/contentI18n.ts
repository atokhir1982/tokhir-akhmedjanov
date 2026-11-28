import { useMemo } from 'react'
import { useI18n, type Lang } from './i18n'
import type { Content } from './types'

const uz: Record<string, string> = {
  "E-learning Content Developer": `E-learning kontent ishlab chiquvchisi`,
  "Designed with care for learners, educators and the teams behind them.":
    `O'quvchilar, o'qituvchilar va ularni qo'llab-quvvatlovchi jamoalar uchun e'tibor bilan yaratilgan.`,
  "Tashkent, Uzbekistan": `Toshkent, O'zbekiston`,

  "Instructional designer · Digital education strategist": `O'qitish dizayneri · Raqamli ta'lim strategi`,
  "Learning that": `Ta'limki`,
  "moves people": `odamlarni harakatga keltiradi`,
  "forward.": `oldinga.`,
  "I turn complex subject matter into clear, engaging and accessible digital learning — from first storyboard to SCORM-ready deployment. Seventeen years in education technology, and still curious about what makes a lesson stick.":
    `Murakkab mavzularni aniq, qiziqarli va hamma uchun qulay raqamli darslarga aylantiraman — birinchi storiyboarddan SCORMga tayyor joylashtirishgacha. Ta'lim texnologiyalarida o'n yetti yil ishladim va darsni esda qolarli qiladigan narsalarni izlashda davom etyaman.`,
  "Explore selected work": `Tanlangan ishlarni ko'rish`,
  "Get in touch": `Aloqaga chiqish`,
  "Portrait of Tokhir Akhmedjanov": `Tokhir Akhmedjanov portreti`,
  "Open to collaborative projects": `Hamkorlik loyihalariga ochiq`,
  "Years in digital education": `Raqamli ta'limdagi yillar`,
  "Learners supported": `Qo'llab-quvvatlangan o'quvchilar`,
  "Disciplines trained": `Bo'yicha malaka oshirilgan fanlar`,
  "Working languages": `Ish tillari`,
  Email: `Elektron pochta`,

  "A little about me": `Men haqimda qisqa`,
  "Bridging pedagogy, technology and real human needs.":
    `Pedagogika, texnologiya va haqiqiy inson ehtiyojlarini bog'layman.`,
  "I work at the intersection of advanced educational technology and modern pedagogy — helping organisations turn traditional curricula into learner-centred digital experiences.":
    `Ilg'or ta'lim texnologiyalari va zamonaviy pedagogika kesishmasida ishlayman — tashkilotlarga an'anaviy o'quv dasturlarini o'quvchiga yo'naltirilgan raqamli tajribaga aylantirishga yordam beraman.`,
  "My practice covers the full learning ecosystem: instructional design, authoring with H5P and iSpring Suite, LMS administration, UX mapping, quality assurance and accessibility. I collaborate closely with subject-matter experts to build interactive didactic materials, branching simulations and gamified knowledge checks that work across devices.":
    `Amaliyotim butun ta'lim ekotizimini qamrab oladi: o'qitish dizayni, H5P va iSpring Suite yordamida kontent yaratish, LMS boshqaruvi, UX xaritasi, sifat nazorati va mavjudlik. Mutaxassislar bilan yaqin hamkorlikda turli qurilmalarda ishlaydigan interaktiv didaktik materiallar, tarmoqli simulyatsiyalar va o'yinlashtirilgan bilim sinovlarini yarataman.`,
  "I have trained educators to use digital authoring tools themselves, administered platforms for more than 7,000 active learners and contributed to the Uzbek localisation of Moodle and H5P. Accessibility is not an afterthought — every module I build is checked against WCAG 2.1 and Section 508.":
    `O'qituvchilarga raqamli kontent yaratish vositalaridan o'zlari foydalanishni o'rgatganman, 7 000 dan ortiq faol o'quvchiga xizmat qiluvchi platformalarni boshqarganman va Moodle hamda H5P ning o'zbekcha tarjimasiga hissa qo'shganman. Mavjudlik keyingi o'yda emas — yaratgan har bir modulim WCAG 2.1 va Section 508 bo'yicha tekshiriladi.`,
  "Based in": `Joylashuvi`,
  Focus: `Yo'nalishi`,
  "Instructional design & LMS strategy": `O'qitish dizayni va LMS strategiyasi`,
  Tools: `Vositalar`,
  "Moodle · H5P · iSpring · SCORM": `Moodle · H5P · iSpring · SCORM`,
  Standards: `Standartlar`,
  "WCAG 2.1 · Section 508": `WCAG 2.1 · Section 508`,
  "Good educational technology never draws attention to itself. It simply lets someone understand something they could not understand before.":
    `Yaxshi ta'lim texnologiyasi o'ziga e'tibor tortmaydi. U shunchaki odamga ilgari tushunmagan narsasini tushunishga imkon beradi.`,

  "Distance Learning System Administrator & Instructional Designer": `Masofaviy ta'lim tizimi administratori va o'qitish dizayneri`,
  "Designing interactive blended courses and administering the corporate learning platform at enterprise scale.":
    `Interaktiv aralash kurslarni loyihalash va korporativ ta'lim platformasini keng ko'lamda boshqarish.`,
  "Design SCORM-compliant asynchronous modules with SMEs, from storyboard to deployment.":
    `Mutaxassislar bilan SCORM mosligidagi asinxron modullarni storiyboarddan joylashtirishgacha yaratish.`,
  "Convert legacy static training material into responsive, device-agnostic learning experiences.":
    `Eski statik o'quv materiallarini moslashuvchan, qurilmaga bog'liq bo'lmagan ta'lim tajribasiga aylantirish.`,
  "Administer the corporate LMS and provide high-level support for 7,000+ active learners.":
    `Korporativ LMSni boshqarish va 7 000 dan ortiq faol o'quvchiga yuqori darajadagi yordam ko'rsatish.`,
  "Localise Moodle and H5P interfaces into Uzbek; maintain community language packages.":
    `Moodle va H5P interfeyslarini o'zbek tiliga tarjima qilish; hamjamiyat til paketlarini yangilab turish.`,
  "LMS admin": `LMS administratori`,
  Accessibility: `Mavjudlik`,

  "Distance Learning & Digital Library Support Officer": `Masofaviy ta'lim va raqamli kutubxona bo'yicha mutaxassis`,
  "Advanced LMS training, digital library delivery and learning-resource leadership.":
    `LMS bo'yicha chuqur o'qitish, raqamli kutubxona xizmati va o'quv resurslarini boshqarish.`,
  "Run advanced Moodle workshops for academic staff and students.":
    `Akademik xodimlar va talabalar uchun Moodle bo'yicha ilg'or mahorat darslarini o'tkazish.`,
  "Co-create blended modules with branching simulations and gamified knowledge checks.":
    `Tarmoqli simulyatsiyalar va o'yinlashtirilgan bilim sinovlari bilan aralash modullar yaratish.`,
  "Establish and structure the university's custom digital library system.":
    `Universitetning maxsus raqamli kutubxona tizimini tashkil etish va tartibga solish.`,
  "Supervise Learning Resource Center personnel and daily operations.":
    `O'quv resurslari markazi xodimlari va kundalik faoliyatini nazorat qilish.`,
  "Digital library": `Raqamli kutubxona`,
  Workshops: `Mahorat darslari`,
  "LRC leadership": `LRC boshqaruvi`,

  "Scientific-Literary Editor": `Ilmiy-adabiy muharrir`,
  "Editorial quality and academic publishing for an online journal and education portal.":
    `Onlayn jurnal va ta'lim portali uchun tahrir sifati va akademik nashr ishlari.`,
  "Proofread and evaluate publication copy against academic guidelines.":
    `Nashr matnlarini akademik talablar asosida tuzatish va baholash.`,
  "Track industry and scientific trends across education networks.":
    `Ta'lim tarmoqlaridagi soha va ilmiy tendensiyalarni kuzatish.`,
  Editing: `Tahrirlash`,
  "Academic publishing": `Akademik nashriyot`,
  "Quality assurance": `Sifat nazorati`,

  "Head of Department — Distance Learning & Interactive Content Development": `Bo'lim boshlig'i — Masofaviy ta'lim va interaktiv kontent ishlab chiqish`,
  "National-scale distance education implementation and department leadership.":
    `Milliy miqyosda masofaviy ta'limni joriy etish va bo'limni boshqarish.`,
  "Implement national distance education systems for in-service teacher retraining.":
    `Amaldagi o'qituvchilarni qayta tayyorlash uchun milliy masofaviy ta'lim tizimlarini joriy etish.`,
  "Supervise course architecture, pedagogy and curriculum development.":
    `Kurs arxitekturasi, pedagogika va o'quv dasturini ishlab chiqishni nazorat qilish.`,
  "Coordinate nationwide educational technology projects and training initiatives.":
    `Mamlakat bo'ylab ta'lim texnologiyalari loyihalari va o'qitish tashabbuslarini muvofiqlashtirish.`,
  "Build high-performing teams through hiring, training and delegation.":
    `Yollash, o'qitish va vakolat berish orqali samarali jamoalar tashkil etish.`,
  Strategy: `Strategiya`,
  Curriculum: `O'quv dasturi`,
  "Team leadership": `Jamoa boshqaruvi`,
  "National programmes": `Milliy dasturlar`,

  "LMS Moodle Main Administrator": `LMS Moodle bosh administratori`,
  "Remote platform installation, configuration and tutor enablement across regions.":
    `Hududlarda platformani masofadan o'rnatish, sozlash va o'qituvchilarga yordam berish.`,
  "Set up and configure Moodle across regional educational servers.":
    `Mintaqaviy ta'lim serverlarida Moodle o'rnatish va sozlash.`,
  "Support course administrators in seamless distance course delivery.":
    `Kurs administratorlariga masofaviy darslarni uzluksiz o'tkazishda yordam berish.`,
  "Deliver professional development workshops for tutors across 11 disciplines.":
    `11 fan bo'yicha o'qituvchilar uchun kasbiy rivojlanish mahorat darslarini o'tkazish.`,
  "Server setup": `Server sozlash`,
  Training: `O'qitish`,

  "Local Consultant": `Mahalliy maslahatchi`,
  "Technical guidance for national distance education infrastructure.":
    `Milliy masofaviy ta'lim infratuzilmasi bo'yicha texnik maslahat.`,
  "Advise on large-scale IT infrastructure overhauls and network capacity.":
    `Keng ko'lamli IT infratuzilmasini yangilash va tarmoq quvvati bo'yicha maslahat berish.`,
  "Integrate Moodle environments into the national education system.":
    `Moodle muhitlarini milliy ta'lim tizimiga integratsiya qilish.`,
  "Translate the Moodle core language package into Uzbek.":
    `Moodle asosiy til paketini o'zbek tiliga tarjima qilish.`,
  "Prepare training guidelines for editors, coordinators, tutors and administrators.":
    `Muharrirlar, koordinatorlar, o'qituvchilar va administratorlar uchun o'qitish yo'riqnomalarini tayyorlash.`,
  "ADB project": `OSB loyihasi`,
  Infrastructure: `Infratuzilma`,
  Localisation: `Tarjima va moslashtirish`,
  Documentation: `Hujjatlashtirish`,

  "Instructor — Technology for Learning & Teaching (part time)": `O'qituvchi — Ta'lim va o'qitish texnologiyalari (yarim vaqtli)`,
  "Teaching future educators to design synchronous and asynchronous learning.":
    `Kelajak o'qituvchilariga sinxron va asinxron ta'limni loyihalashni o'rgatish.`,
  "Deliver instruction on instructional design methodologies and learning technologies.":
    `O'qitish dizayni metodologiyalari va ta'lim texnologiyalari bo'yicha dars berish.`,
  "Train educators to build and deploy interactive, media-rich learning assets.":
    `O'qituvchilarga interaktiv, media boy o'quv materiallarini yaratish va joylashtirishni o'rgatish.`,
  Teaching: `O'qitish`,
  "Instructional design": `O'qitish dizayni`,
  "Authoring tools": `Kontent yaratish vositalari`,

  "Instructor — ICT in Teaching Foreign Languages": `O'qituvchi — Chet tillarini o'qitishda AKT`,
  "Practical digital content creation training for in-service teachers.":
    `Amaldagi o'qituvchilar uchun raqamli kontent yaratish bo'yicha amaliy o'qitish.`,
  "Facilitate training on modern technologies for interactive content in online and offline classrooms.":
    `Onlayn va oflayn sinflarda interaktiv kontent uchun zamonaviy texnologiyalar bo'yicha trening o'tkazish.`,
  "Equip course participants with hands-on authoring-tool skills.":
    `Kurs ishtirokchilariga kontent yaratish vositalarida amaliy ko'nikma berish.`,
  "Teacher training": `O'qituvchilar malakasini oshirish`,
  ICT: `AKT`,

  "Curriculum design and ICT instruction for grades 5–12.": `5–12-sinflar uchun o'quv dasturi va AKT bo'yicha ta'lim.`,
  "Develop ICT curriculum, handouts and laboratory learning materials.":
    `AKT o'quv dasturi, qo'llanmalar va laboratoriya materiallarini ishlab chiqish.`,
  "Teach Microsoft Office, foundational web design and digital graphics.":
    `Microsoft Office, veb-dizayn asoslari va raqamli grafikani o'qitish.`,
  "Grades 5–12": `5–12-sinflar`,
  "Digital literacy": `Raqamli savodxonlik`,
  "Informatics, IT, HTML/CSS web design and Adobe Photoshop.": `Informatika, IT, HTML/CSS veb-dizayn va Adobe Photoshop.`,
  "Introduce future educators to interactive learning content creation.":
    `Kelajak o'qituvchilarini interaktiv o'quv kontenti yaratish bilan tanishtirish.`,

  "Enterprise LMS Transformation": `Korporativ LMS o'zgarishi`,
  "Platform · Instructional design": `Platforma · O'qitish dizayni`,
  "2023 — Now": `2023 — hozirgi`,
  "Reimagining static corporate training as responsive, SCORM-compliant modules — and keeping a 7,000-learner platform running smoothly.":
    `Statik korporativ ta'limni moslashuvchan, SCORM mos modullarga aylantirish va 7 000 o'quvchili platformani uzluksiz ishlatish.`,
  "7,000+ learners": `7 000+ o'quvchi`,
  "Moodle & H5P in Uzbek": `Moodle va H5P o'zbek tilida`,
  "Localisation · Community": `Tarjima · Hamjamiyat`,
  "2008 — Now": `2008 — hozirgi`,
  "Translating and maintaining the Uzbek language package for Moodle core and H5P, making digital learning accessible in a native language.":
    `Moodle va H5P uchun o'zbek til paketini tarjima qilish va yangilab turish, raqamli ta'limni ona tilida qulay qilish.`,
  "2 ecosystems": `2 ekotizim`,
  "TEAM University Digital Library": `TEAM University raqamli kutubxonasi`,
  "Platform · Learning resources": `Platforma · O'quv resurslari`,
  "Establishing a custom digital library and leading the Learning Resource Center that supports students and academic staff.":
    `Maxsus raqamli kutubxonani tashkil etish va talabalar hamda akademik xodimlarga yordam beruvchi O'quv resurslari markazini boshqarish.`,
  "Built from scratch": `Noldan yaratilgan`,
  "National Teacher Re-training Rollout": `O'qituvchilarni milliy qayta tayyorlash dasturi`,
  "Programme · Strategy": `Dastur · Strategiya`,
  "2014 — 2018": `2014 — 2018`,
  "Implementing national distance education systems for public-school teachers and coordinating nationwide training initiatives.":
    `Umumta'lim maktablari o'qituvchilari uchun milliy masofaviy ta'lim tizimlarini joriy etish va mamlakat bo'ylab o'qitish tashabbuslarini muvofiqlashtirish.`,
  "National scale": `Milliy miqyos`,
  "Distance education": `Masofaviy ta'lim`,
  Nationwide: `Mamlakat bo'ylab`,
  "Interactive Video Research": `Interaktiv video bo'yicha tadqiqot`,
  "Research · Conference": `Tadqiqot · Konferensiya`,
  "Presenting research on interactive video for foreign-language acquisition in distance learning systems at international forums.":
    `Masofaviy ta'lim tizimlarida chet tilini o'zlashtirish uchun interaktiv video bo'yicha tadqiqotlarni xalqaro forumlarda taqdim etish.`,
  Research: `Tadqiqot`,
  "Interactive video": `Interaktiv video`,
  "3 presentations": `3 ta taqdimot`,
  "Digital Literacy for Educators": `O'qituvchilar uchun raqamli savodxonlik`,
  "Training · Capacity building": `O'qitish · Salohiyatni oshirish`,
  "2011 — Present": `2011 — hozirgi`,
  "Workshops that give teachers and future educators practical confidence with authoring tools, LMS platforms and accessible design.":
    `O'qituvchilar va kelajak pedagoglariga kontent yaratish vositalari, LMS platformalari va qulay dizayn bo'yicha amaliy ishonch beradigan mahorat darslari.`,
  "Capacity building": `Salohiyatni oshirish`,

  "Learning platforms": `Ta'lim platformalari`,
  "Administration, integration and localisation": `Boshqarish, integratsiya va tarjima`,
  "Moodle / iSpring LMS": `Moodle / iSpring LMS`,
  "Custom LMS & CRM integrations": `Maxsus LMS va CRM integratsiyalari`,
  "SCORM deployment": `SCORM joylashtirish`,
  "Platform UX mapping": `Platforma UX xaritasi`,
  "Authoring & media": `Kontent va media`,
  "Building engaging, accessible assets": `Qiziqarli va qulay materiallar yaratish`,
  "iSpring Suite Max": `iSpring Suite Max`,
  "Technical toolkit": `Texnik vositalar`,
  "Web, systems and productivity": `Veb, tizimlar va unumdorlik`,
  "HTML & CSS": `HTML va CSS`,
  "Network setup & provisioning": `Tarmoq o'rnatish va ta'minlash`,
  "Microsoft Office (Expert)": `Microsoft Office (ekspert)`,
  "QA & accessibility testing": `Sifat va mavjudlik sinovi`,
  "Professional strengths": `Kasbiy kuchli tomonlar`,
  "How I work with people and teams": `Insonlar va jamoalar bilan qanday ishlayman`,
  "Collaboration with SMEs": `Mutaxassislar bilan hamkorlik`,
  "Project organisation": `Loyiha tashkiloti`,
  "Critical thinking": `Tanqidiy fikrlash`,
  "Learner mentoring": `O'quvchilarga yo'l-yo'riq berish`,

  "Re-training Diploma in Informatics & Information Technology": `Informatika va axborot texnologiyalari bo'yicha qayta tayyorlash diplomi`,
  "Tashkent University of Information Technologies": `Toshkent axborot texnologiyalari universiteti`,
  "Postgraduate re-training in informatics and IT.": `Informatika va IT bo'yicha aspiranturadan keyingi qayta tayyorlash.`,
  "Master's Degree in Linguistics (English)": `Lingvistika (ingliz tili) bo'yicha magistr darajasi`,
  "Uzbekistan State World Languages University": `O'zbekiston davlat jahon tillari universiteti`,
  "Advanced linguistics and English-language studies.": `Lingvistika va ingliz tili bo'yicha chuqur tadqiqotlar.`,
  "Bachelor's Degree in Translation (English)": `Tarjima (ingliz tili) bo'yicha bakalavr darajasi`,
  "National University of Uzbekistan": `O'zbekiston milliy universiteti`,
  "English translation and cross-cultural communication.": `Ingliz tilidan tarjima va madaniyatlararo muloqot.`,

  "ELT Assessment Literacy": `Ingliz tilini o'qitishda baholash savodxonligi`,
  "Enhanced Instructional Methods of Distance Learning (EIMDL)": `Masofaviy ta'limning ilg'or o'qitish usullari (EIMDL)`,
  "LMS Moodle 3.8 — Advanced Participant Course": `LMS Moodle 3.8 — Ilg'or ishtirokchilar kursi`,
  "Pre-doctoral Research Visit — Digital Education Framework": `Doktorantura oldi tadqiqot tashrifi — Raqamli ta'lim tizimi`,
  "Blended Learning Professional Course": `Aralash ta'lim bo'yicha professional kurs`,
  "Research Management Intensive Program": `Tadqiqotlarni boshqarish intensiv dasturi`,
  "Learning Technologies to the Classroom": `Ta'lim texnologiyalarini sinfga olib kirish`,
  "Distance Education Management Course": `Masofaviy ta'limni boshqarish kursi`,
  "Webinar Certifications — Pearson, Cambridge, Macmillan": `Vebinar sertifikatlari — Pearson, Cambridge, Macmillan`,
  "20+ webinars": `20+ vebinar`,

  "Enhancing Foreign Language Acquisition through Interactive Videos in Distance Learning Systems":
    `Masofaviy ta'lim tizimlarida interaktiv videolar orqali chet tilini o'zlashtirishni yaxshilash`,
  "3rd Uzbekistan–Azerbaijan Academic Forum on Educational Research & Innovation":
    `3-O'zbekiston–Ozarbayjon ta'lim tadqiqotlari va innovatsiyalar akademik forumi`,
  "6th International Conference on Interpreting & Translation Studies (ICTS)":
    `6-Xalqaro tarjima va talqin tadqiqotlari konferensiyasi (ICTS)`,
  "Reforms for Improvement of Education Effectiveness in Uzbekistan":
    `O'zbekistonda ta'lim samaradorligini oshirish islohotlari`,
  "International Workshop on Comparative Education (ICEPEL), Kuala Lumpur":
    `Qiyosiy ta'lim bo'yicha xalqaro seminar (ICEPEL), Kuala Lumpur`,

  Uzbek: `O'zbekcha`,
  English: `Inglizcha`,
  Russian: `Ruscha`,
  Native: `Onatili`,
  "Mother tongue": `Ona tili`,
  Fluent: `Erkin`,
  "Academic & professional": `Akademik va professional`,
  Proficient: `Yaxshi biladi`,
  "Professional working proficiency": `Professional ish darajasi`,

  "Deputy Prorector, British Management University in Tashkent":
    `Toshkentdagi British Management University prorektori o'rinbosari`,
  "Senior teacher, Millat Umidi University · Projects Coordinator, British Council":
    `Millat Umidi universiteti katta o'qituvchisi · British Council loyihalari koordinatori`,

  "Let's connect": `Aloqaga chiqaylik`,
  "Have a learning challenge": `Ta'limga oid muammoingiz bormi`,
  "worth solving?": `uni hal qilishga arziydimi?`,
  "I'm always interested in projects that make education clearer, more human and more accessible. Tell me what you're building.":
    `Ta'limni aniqroq, insoniyroq va qulayroq qiladigan loyihalar har doim qiziqtiradi. Nima ustida ishlayotganingizni ayting.`,
  "Start a conversation": `Suhbatni boshlash`,
}

const ru: Record<string, string> = {
  "E-learning Content Developer": `Разработчик электронного учебного контента`,
  "Designed with care for learners, educators and the teams behind them.":
    `Создано с заботой об обучающихся, преподавателях и командах, которые их поддерживают.`,
  "Tashkent, Uzbekistan": `Ташкент, Узбекистан`,

  "Instructional designer · Digital education strategist": `Инструкционный дизайнер · Стратег цифрового образования`,
  "Learning that": `Обучение, которое`,
  "moves people": `двигает людей`,
  "forward.": `вперёд.`,
  "I turn complex subject matter into clear, engaging and accessible digital learning — from first storyboard to SCORM-ready deployment. Seventeen years in education technology, and still curious about what makes a lesson stick.":
    `Я превращаю сложный материал в понятное, увлекательное и доступное цифровое обучение — от первого раскадровки до публикации в SCORM. Семнадцать лет в образовательных технологиях, и я всё ещё ищу, что делает урок запоминающимся.`,
  "Explore selected work": `Смотреть избранные работы`,
  "Get in touch": `Связаться`,
  "Portrait of Tokhir Akhmedjanov": `Портрет Токхира Ахмеджанова`,
  "Open to collaborative projects": `Открыт к совместным проектам`,
  "Years in digital education": `Лет в цифровом образовании`,
  "Learners supported": `Поддержано обучающихся`,
  "Disciplines trained": `Дисциплин с повышенной квалификацией`,
  "Working languages": `Рабочие языки`,
  Email: `Электронная почта`,

  "A little about me": `Немного обо мне`,
  "Bridging pedagogy, technology and real human needs.":
    `Соединяю педагогику, технологии и реальные человеческие потребности.`,
  "I work at the intersection of advanced educational technology and modern pedagogy — helping organisations turn traditional curricula into learner-centred digital experiences.":
    `Работаю на стыке передовых образовательных технологий и современной педагогики — помогаю организациям превращать традиционные программы в цифровой опыт, ориентированный на обучающегося.`,
  "My practice covers the full learning ecosystem: instructional design, authoring with H5P and iSpring Suite, LMS administration, UX mapping, quality assurance and accessibility. I collaborate closely with subject-matter experts to build interactive didactic materials, branching simulations and gamified knowledge checks that work across devices.":
    `Моя практика охватывает всю экосистему обучения: инструкционный дизайн, создание контента в H5P и iSpring Suite, администрирование LMS, UX-картирование, контроль качества и доступность. В тесном сотрудничестве с экспертами создаю интерактивные дидактические материалы, разветвлённые симуляции и геймифицированные проверки знаний, работающие на любых устройствах.`,
  "I have trained educators to use digital authoring tools themselves, administered platforms for more than 7,000 active learners and contributed to the Uzbek localisation of Moodle and H5P. Accessibility is not an afterthought — every module I build is checked against WCAG 2.1 and Section 508.":
    `Я обучал преподавателей самостоятельно пользоваться цифровыми инструментами, администрировал платформы с более чем 7 000 активных обучающихся и участвовал в узбекской локализации Moodle и H5P. Доступность не является чем-то второстепенным — каждый созданный мной модуль проверяется по WCAG 2.1 и Section 508.`,
  "Based in": `Местоположение`,
  Focus: `Фокус`,
  "Instructional design & LMS strategy": `Инструкционный дизайн и стратегия LMS`,
  Tools: `Инструменты`,
  "Moodle · H5P · iSpring · SCORM": `Moodle · H5P · iSpring · SCORM`,
  Standards: `Стандарты`,
  "WCAG 2.1 · Section 508": `WCAG 2.1 · Section 508`,
  "Good educational technology never draws attention to itself. It simply lets someone understand something they could not understand before.":
    `Хорошая образовательная технология никогда не привлекает внимания к себе. Она просто позволяет человеку понять то, что он не понимал раньше.`,

  "Distance Learning System Administrator & Instructional Designer": `Администратор системы дистанционного обучения и инструкционный дизайнер`,
  "Designing interactive blended courses and administering the corporate learning platform at enterprise scale.":
    `Проектирование интерактивных смешанных курсов и администрирование корпоративной платформы обучения в масштабах предприятия.`,
  "Design SCORM-compliant asynchronous modules with SMEs, from storyboard to deployment.":
    `Создание асинхронных модулей, совместимых со SCORM, вместе с экспертами — от раскадровки до публикации.`,
  "Convert legacy static training material into responsive, device-agnostic learning experiences.":
    `Преобразование устаревших статичных материалов в адаптивный контент, работающий на любых устройствах.`,
  "Administer the corporate LMS and provide high-level support for 7,000+ active learners.":
    `Администрирование корпоративной LMS и поддержка более 7 000 активных обучающихся.`,
  "Localise Moodle and H5P interfaces into Uzbek; maintain community language packages.":
    `Локализация интерфейсов Moodle и H5P на узбекский язык; поддержка языковых пакетов сообщества.`,
  "LMS admin": `Администрирование LMS`,
  Accessibility: `Доступность`,

  "Distance Learning & Digital Library Support Officer": `Специалист по дистанционному обучению и цифровой библиотеке`,
  "Advanced LMS training, digital library delivery and learning-resource leadership.":
    `Продвинутое обучение LMS, работа цифровой библиотеки и управление учебными ресурсами.`,
  "Run advanced Moodle workshops for academic staff and students.":
    `Проведение продвинутых воркшопов по Moodle для преподавателей и студентов.`,
  "Co-create blended modules with branching simulations and gamified knowledge checks.":
    `Совместное создание смешанных модулей с разветвлёнными симуляциями и геймифицированными проверками.`,
  "Establish and structure the university's custom digital library system.":
    `Создание и структурирование собственной цифровой библиотеки университета.`,
  "Supervise Learning Resource Center personnel and daily operations.":
    `Руководство сотрудниками Центра учебных ресурсов и его повседневной работой.`,
  "Digital library": `Цифровая библиотека`,
  Workshops: `Воркшопы`,
  "LRC leadership": `Управление ЦУР`,

  "Scientific-Literary Editor": `Научно-литературный редактор`,
  "Editorial quality and academic publishing for an online journal and education portal.":
    `Редакционное качество и академические публикации для онлайн-журнала и образовательного портала.`,
  "Proofread and evaluate publication copy against academic guidelines.":
    `Корректура и оценка публикуемых текстов по академическим требованиям.`,
  "Track industry and scientific trends across education networks.":
    `Отслеживание отраслевых и научных тенденций в образовательных сетях.`,
  Editing: `Редактирование`,
  "Academic publishing": `Академическое издательство`,
  "Quality assurance": `Контроль качества`,

  "Head of Department — Distance Learning & Interactive Content Development": `Руководитель отдела — дистанционное обучение и разработка интерактивного контента`,
  "National-scale distance education implementation and department leadership.":
    `Внедрение дистанционного обучения в национальном масштабе и руководство отделом.`,
  "Implement national distance education systems for in-service teacher retraining.":
    `Внедрение национальных систем дистанционного обучения для повышения квалификации работающих учителей.`,
  "Supervise course architecture, pedagogy and curriculum development.":
    `Контроль архитектуры курсов, педагогики и разработки учебных программ.`,
  "Coordinate nationwide educational technology projects and training initiatives.":
    `Координация образовательных технологических проектов и учебных инициатив по всей стране.`,
  "Build high-performing teams through hiring, training and delegation.":
    `Формирование результативных команд через подбор, обучение и делегирование.`,
  Strategy: `Стратегия`,
  Curriculum: `Учебная программа`,
  "Team leadership": `Руководство командой`,
  "National programmes": `Национальные программы`,

  "LMS Moodle Main Administrator": `Главный администратор LMS Moodle`,
  "Remote platform installation, configuration and tutor enablement across regions.":
    `Удалённая установка, настройка платформы и поддержка преподавателей в регионах.`,
  "Set up and configure Moodle across regional educational servers.":
    `Установка и настройка Moodle на региональных образовательных серверах.`,
  "Support course administrators in seamless distance course delivery.":
    `Поддержка администраторов курсов для бесперебойного проведения дистанционных занятий.`,
  "Deliver professional development workshops for tutors across 11 disciplines.":
    `Проведение воркшопов по профессиональному развитию для преподавателей 11 дисциплин.`,
  "Server setup": `Настройка сервера`,
  Training: `Обучение`,

  "Local Consultant": `Местный консультант`,
  "Technical guidance for national distance education infrastructure.":
    `Технические рекомендации по национальной инфраструктуре дистанционного обучения.`,
  "Advise on large-scale IT infrastructure overhauls and network capacity.":
    `Консультирование по масштабной модернизации ИТ-инфраструктуры и мощности сети.`,
  "Integrate Moodle environments into the national education system.":
    `Интеграция сред Moodle в национальную систему образования.`,
  "Translate the Moodle core language package into Uzbek.":
    `Перевод основного языкового пакета Moodle на узбекский язык.`,
  "Prepare training guidelines for editors, coordinators, tutors and administrators.":
    `Подготовка учебных рекомендаций для редакторов, координаторов, преподавателей и администраторов.`,
  "ADB project": `Проект АБР`,
  Infrastructure: `Инфраструктура`,
  Localisation: `Локализация`,
  Documentation: `Документация`,

  "Instructor — Technology for Learning & Teaching (part time)": `Преподаватель — технологии обучения и преподавания (на неполную ставку)`,
  "Teaching future educators to design synchronous and asynchronous learning.":
    `Обучение будущих педагогов проектированию синхронного и асинхронного обучения.`,
  "Deliver instruction on instructional design methodologies and learning technologies.":
    `Преподавание методик инструкционного дизайна и образовательных технологий.`,
  "Train educators to build and deploy interactive, media-rich learning assets.":
    `Обучение преподавателей созданию и публикации интерактивных медиа-материалов.`,
  Teaching: `Преподавание`,
  "Instructional design": `Инструкционный дизайн`,
  "Authoring tools": `Инструменты создания контента`,

  "Instructor — ICT in Teaching Foreign Languages": `Преподаватель — ИКТ в преподавании иностранных языков`,
  "Practical digital content creation training for in-service teachers.":
    `Практическое обучение созданию цифрового контента для работающих учителей.`,
  "Facilitate training on modern technologies for interactive content in online and offline classrooms.":
    `Проведение обучения по современным технологиям интерактивного контента в онлайн и офлайн классах.`,
  "Equip course participants with hands-on authoring-tool skills.":
    `Даёт участникам курса практические навыки работы с инструментами создания контента.`,
  "Teacher training": `Повышение квалификации учителей`,
  ICT: `ИКТ`,

  "Curriculum design and ICT instruction for grades 5–12.": `Разработка учебной программы и преподавание ИКТ для 5–12 классов.`,
  "Develop ICT curriculum, handouts and laboratory learning materials.":
    `Разработка программы по ИКТ, раздаточных и лабораторных материалов.`,
  "Teach Microsoft Office, foundational web design and digital graphics.":
    `Преподавание Microsoft Office, основ веб-дизайна и цифровой графики.`,
  "Grades 5–12": `5–12 классы`,
  "Digital literacy": `Цифровая грамотность`,
  "Informatics, IT, HTML/CSS web design and Adobe Photoshop.": `Информатика, ИТ, HTML/CSS и Adobe Photoshop.`,
  "Introduce future educators to interactive learning content creation.":
    `Знакомство будущих педагогов с созданием интерактивного учебного контента.`,

  "Enterprise LMS Transformation": `Трансформация корпоративной LMS`,
  "Platform · Instructional design": `Платформа · Инструкционный дизайн`,
  "2023 — Now": `2023 — по наст. время`,
  "Reimagining static corporate training as responsive, SCORM-compliant modules — and keeping a 7,000-learner platform running smoothly.":
    `Превращение статичного корпоративного обучения в адаптивные SCORM-совместимые модули и бесперебойная работа платформы с 7 000 обучающихся.`,
  "7,000+ learners": `7 000+ обучающихся`,
  "Moodle & H5P in Uzbek": `Moodle и H5P на узбекском языке`,
  "Localisation · Community": `Локализация · Сообщество`,
  "2008 — Now": `2008 — по наст. время`,
  "Translating and maintaining the Uzbek language package for Moodle core and H5P, making digital learning accessible in a native language.":
    `Перевод и поддержка узбекского языкового пакета для Moodle и H5P, чтобы цифровое обучение было доступно на родном языке.`,
  "2 ecosystems": `2 экосистемы`,
  "TEAM University Digital Library": `Цифровая библиотека TEAM University`,
  "Platform · Learning resources": `Платформа · Учебные ресурсы`,
  "Establishing a custom digital library and leading the Learning Resource Center that supports students and academic staff.":
    `Создание собственной цифровой библиотеки и руководство Центром учебных ресурсов, поддерживающим студентов и преподавателей.`,
  "Built from scratch": `Создано с нуля`,
  "National Teacher Re-training Rollout": `Национальная программа повышения квалификации учителей`,
  "Programme · Strategy": `Программа · Стратегия`,
  "Implementing national distance education systems for public-school teachers and coordinating nationwide training initiatives.":
    `Внедрение национальных систем дистанционного обучения для учителей общеобразовательных школ и координация учебных инициатив по всей стране.`,
  "National scale": `Национальный масштаб`,
  "Distance education": `Дистанционное обучение`,
  Nationwide: `По всей стране`,
  "Interactive Video Research": `Исследование интерактивного видео`,
  "Research · Conference": `Исследование · Конференция`,
  "Presenting research on interactive video for foreign-language acquisition in distance learning systems at international forums.":
    `Представление исследований по интерактивному видео для изучения иностранных языков в системах дистанционного обучения на международных форумах.`,
  Research: `Исследование`,
  "Interactive video": `Интерактивное видео`,
  "3 presentations": `3 доклада`,
  "Digital Literacy for Educators": `Цифровая грамотность для педагогов`,
  "Training · Capacity building": `Обучение · Развитие потенциала`,
  "2011 — Present": `2011 — по наст. время`,
  "Workshops that give teachers and future educators practical confidence with authoring tools, LMS platforms and accessible design.":
    `Воркшопы, дающие учителям и будущим педагогам практическую уверенность в инструментах создания контента, LMS и доступном дизайне.`,
  "Capacity building": `Развитие потенциала`,

  "Learning platforms": `Обучающие платформы`,
  "Administration, integration and localisation": `Администрирование, интеграция и локализация`,
  "Custom LMS & CRM integrations": `Интеграция LMS и CRM на заказ`,
  "SCORM deployment": `Публикация SCORM`,
  "Platform UX mapping": `UX-картирование платформы`,
  "Authoring & media": `Создание контента и медиа`,
  "Building engaging, accessible assets": `Создание увлекательных и доступных материалов`,
  "Technical toolkit": `Технический инструментарий`,
  "Web, systems and productivity": `Веб, системы и продуктивность`,
  "HTML & CSS": `HTML и CSS`,
  "Network setup & provisioning": `Настройка и обеспечение сети`,
  "Microsoft Office (Expert)": `Microsoft Office (эксперт)`,
  "QA & accessibility testing": `Тестирование качества и доступности`,
  "Professional strengths": `Профессиональные сильные стороны`,
  "How I work with people and teams": `Как я работаю с людьми и командами`,
  "Collaboration with SMEs": `Сотрудничество с экспертами`,
  "Project organisation": `Организация проектов`,
  "Critical thinking": `Критическое мышление`,
  "Learner mentoring": `Наставничество обучающихся`,

  "Re-training Diploma in Informatics & Information Technology": `Диплом о переподготовке по информатике и ИТ`,
  "Tashkent University of Information Technologies": `Ташкентский университет информационных технологий`,
  "Postgraduate re-training in informatics and IT.": `Послевузовская переподготовка по информатике и ИТ.`,
  "Master's Degree in Linguistics (English)": `Степень магистра лингвистики (английский язык)`,
  "Uzbekistan State World Languages University": `Узбекский государственный университет мировых языков`,
  "Advanced linguistics and English-language studies.": `Углублённое изучение лингвистики и английского языка.`,
  "Bachelor's Degree in Translation (English)": `Степень бакалавра перевода (английский язык)`,
  "National University of Uzbekistan": `Национальный университет Узбекистана`,
  "English translation and cross-cultural communication.": `Перевод с английского и межкультурная коммуникация.`,

  "ELT Assessment Literacy": `Грамотность оценивания в преподавании английского языка`,
  "Enhanced Instructional Methods of Distance Learning (EIMDL)": `Совершенствованные методы дистанционного обучения (EIMDL)`,
  "LMS Moodle 3.8 — Advanced Participant Course": `LMS Moodle 3.8 — Продвинутый курс для участников`,
  "Pre-doctoral Research Visit — Digital Education Framework": `Преддокторантурная исследовательская стажировка — система цифрового образования`,
  "Blended Learning Professional Course": `Профессиональный курс смешанного обучения`,
  "Research Management Intensive Program": `Интенсивная программа управления исследованиями`,
  "Learning Technologies to the Classroom": `Образовательные технологии в классе`,
  "Distance Education Management Course": `Курс управления дистанционным обучением`,
  "Webinar Certifications — Pearson, Cambridge, Macmillan": `Сертификаты вебинаров — Pearson, Cambridge, Macmillan`,
  "20+ webinars": `20+ вебинаров`,

  "Enhancing Foreign Language Acquisition through Interactive Videos in Distance Learning Systems":
    `Повышение эффективности изучения иностранного языка через интерактивные видео в системах дистанционного обучения`,
  "3rd Uzbekistan–Azerbaijan Academic Forum on Educational Research & Innovation":
    `3-й Узбекистанско–Азербайджанский академический форум по исследованиям и инновациям в образовании`,
  "6th International Conference on Interpreting & Translation Studies (ICTS)":
    `6-я международная конференция по переводоведению (ICTS)`,
  "Reforms for Improvement of Education Effectiveness in Uzbekistan":
    `Реформы по повышению эффективности образования в Узбекистане`,
  "International Workshop on Comparative Education (ICEPEL), Kuala Lumpur":
    `Международный семинар по сравнительной педагогике (ICEPEL), Куала-Лумпур`,

  Uzbek: `Узбекский`,
  English: `Английский`,
  Russian: `Русский`,
  Native: `Родной`,
  "Mother tongue": `Родной язык`,
  Fluent: `Свободный`,
  "Academic & professional": `Академический и профессиональный`,
  Proficient: `Продвинутый`,
  "Professional working proficiency": `Профессиональный рабочий уровень`,

  "Deputy Prorector, British Management University in Tashkent":
    `Заместитель проректора British Management University в Ташкенте`,
  "Senior teacher, Millat Umidi University · Projects Coordinator, British Council":
    `Старший преподаватель Millat Umidi University · координатор проектов British Council`,

  "Let's connect": `Давайте свяжемся`,
  "Have a learning challenge": `Есть задача в обучении`,
  "worth solving?": `которую стоит решить?`,
  "I'm always interested in projects that make education clearer, more human and more accessible. Tell me what you're building.":
    `Меня всегда интересовали проекты, делающие образование понятнее, человечнее и доступнее. Расскажите, что вы создаёте.`,
  "Start a conversation": `Начать разговор`,
}

const dictionaries: Record<Lang, Record<string, string>> = { en: {}, uz, ru }

function translateText(value: string, lang: Lang): string {
  const dictionary = dictionaries[lang]
  let result = dictionary[value] ?? value
  if (lang === `uz`) {
    result = result.replaceAll(`Present`, `Hozirgi`).replaceAll(`Now`, `Hozir`)
  } else if (lang === `ru`) {
    result = result.replaceAll(`Present`, `по наст. время`).replaceAll(`Now`, `сейчас`)
  }
  return result
}

function translateValue(value: unknown, lang: Lang): unknown {
  if (typeof value === `string`) return translateText(value, lang)
  if (Array.isArray(value)) return value.map((item) => translateValue(item, lang))
  if (value && typeof value === `object`) {
    const result: Record<string, unknown> = {}
    for (const [key, item] of Object.entries(value)) {
      result[key] = translateValue(item, lang)
    }
    return result
  }
  return value
}

export function translateContent(content: Content, lang: Lang): Content {
  if (lang === `en`) return content
  return translateValue(content, lang) as Content
}

export function useLocalizedContent(content: Content | null): Content | null {
  const { lang } = useI18n()
  return useMemo(() => (content ? translateContent(content, lang) : null), [content, lang])
}
