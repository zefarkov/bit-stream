const TEMPLATE_BANK = {
  uz: {
    labels: {
      problem: "Qanday vazifa yechiladi?",
      solution: "mkadr imkoniyatlari",
      forWho: "Kimlar uchun mos",
      why: "Nega bu muhim",
      process: "Qanday boshlanadi",
      faq: "Ko‘p beriladigan savollar",
      summary: "Xulosa",
      services: "Faoliyat yo‘nalishlari",
      request: "Taqdimot so‘rash",
      contact: "Aloqa"
    },
    common: {
      processSteps: [
        "avval smena jadvali, xodimlar soni va 1C bilan integratsiya ehtiyoji aniqlanadi",
        "so‘ng mkadr kompaniyaning ish tartibiga moslab sozlanadi",
        "keyin foydalanuvchilarga savollar bo‘yicha yordam beriladi"
      ]
    },
    byType: {
      custom: {
        lead: (t,c,e) => `${t} — smenalarni rejalashtirish, ish vaqtini hisobga olish va tabel ma’lumotlarini 1C tizimiga uzatish uchun mo‘ljallangan bulutli HRM/WFM platformasi. ${c}dagi korxonalar undan brauzer va mobil ilova orqali foydalanadi. ${e}`.trim(),
        problem: (t) => `Smena jadvali, davomat va tabel turli joylarda yuritilganda ma’lumotlarni solishtirish ko‘p vaqt oladi. ${t} bu jarayonlarni bir platformada jamlashga yordam beradi.`,
        solution: (t) => `${t} rahbarga ish jadvalini tuzish, xodimga smena boshligi va oxirini belgilash, kadrlar bo‘limiga esa davomatni jadval bilan solishtirish imkonini beradi.`,
        points: [
          "smenalarni veb-ilova orqali rejalashtirish",
          "xodimlarning kelgan va ketgan vaqtini mobil ilovada qayd etishi",
          "tabel ma’lumotlarini REST API orqali 1C tizimiga uzatish"
        ],
        forWho: "Smenali ishlaydigan kompaniyalar, ish vaqtini aniq ko‘rishni xohlagan rahbarlar, kadrlar bo‘limi va buxgalteriya uchun.",
        why: "Jadval va davomat bir joyda bo‘lganda tabelni tekshirish osonlashadi, ma’lumotlarni qayta kiritish kamayadi.",
        faq1q: "Obuna narxi nimaga bog‘liq?", faq1a: "Narx faol xodimlar soniga qarab belgilanadi. Obuna kompaniyaga mkadr platformasidan foydalanish uchun nomutlaq huquq beradi.",
        faq2q: "Taqdimotni qanday ko‘rish mumkin?", faq2a: "BITSTREAM jamoasiga Telegram orqali yozib, xodimlar soni va smena tartibi haqida xabar qoldiring."
      }
    }
  },
  ru: {
    labels: {
      problem: "Какую задачу решает продукт?",
      solution: "Возможности mkadr",
      forWho: "Кому подходит",
      why: "Почему это важно",
      process: "Как начать",
      faq: "Частые вопросы",
      summary: "Итог",
      services: "Направления работы",
      request: "Запросить демо",
      contact: "Контакты"
    },
    common: {
      processSteps: [
        "сначала уточняются график смен, число сотрудников и необходимость интеграции с 1С",
        "затем mkadr настраивается под порядок работы компании",
        "после этого команда BITSTREAM отвечает на вопросы пользователей и выпускает обновления"
      ]
    },
    byType: {
      custom: {
        lead: (t,c,e) => `${t} — облачная HRM/WFM-платформа для планирования смен, учёта рабочего времени и передачи данных табеля в 1С. Компании в ${c} используют её через браузер и мобильное приложение. ${e}`.trim(),
        problem: (t) => `Когда график, отметки и табель ведутся в разных местах, сверка занимает много времени. ${t} помогает собрать эти процессы в одной платформе.`,
        solution: (t) => `${t} позволяет руководителю составлять расписание, сотруднику отмечать начало и конец смены, а отделу кадров сверять фактические отметки с графиком.`,
        points: [
          "планирование смен в веб-интерфейсе",
          "отметки прихода и ухода в мобильном приложении",
          "передача проверенных данных табеля в 1С через REST API"
        ],
        forWho: "Для компаний со сменным графиком, руководителей, специалистов по кадрам и бухгалтерии.",
        why: "Когда расписание и отметки находятся в одной системе, табель проще проверять, а данные не нужно вводить повторно.",
        faq1q: "От чего зависит стоимость?", faq1a: "Стоимость подписки зависит от числа активных сотрудников. Подписка даёт компании неисключительное право использования mkadr.",
        faq2q: "Как посмотреть демонстрацию?", faq2a: "Напишите команде BITSTREAM в Telegram и укажите число сотрудников и порядок работы смен."
      }
    }
  },
  en: {
    labels: {
      problem: "What does the product solve?",
      solution: "What mkadr includes",
      forWho: "Who it is for",
      why: "Why it matters",
      process: "How to start",
      faq: "Frequently asked questions",
      summary: "Summary",
      services: "What we do",
      request: "Request a demo",
      contact: "Contact"
    },
    common: {
      processSteps: [
        "first the team reviews shift patterns, employee count and the need for 1C integration",
        "then mkadr is configured for the company's working routine",
        "after that BITSTREAM answers user questions and releases updates"
      ]
    },
    byType: {
      custom: {
        lead: (t,c,e) => `${t} is a cloud HRM/WFM platform for shift planning, time tracking and timesheet transfer to 1C. Companies in ${c} use it through a browser and a mobile app. ${e}`.trim(),
        problem: (t) => `When schedules, attendance entries and timesheets are kept in separate places, checking them takes time. ${t} brings these workflows together in one platform.`,
        solution: (t) => `${t} lets managers build schedules, employees record the start and end of each shift, and HR compare actual entries with the planned roster.`,
        points: [
          "shift planning in the web app",
          "mobile clock-in and clock-out for employees",
          "checked timesheet data sent to 1C through the REST API"
        ],
        forWho: "For companies with shift-based work, managers, HR specialists and accounting teams.",
        why: "When the roster and attendance records are in one system, timesheets are easier to review and data does not need to be entered twice.",
        faq1q: "What affects the price?", faq1a: "Subscription pricing depends on the number of active employees. The subscription grants a non-exclusive licence to use mkadr.",
        faq2q: "How can we see a demo?", faq2a: "Message BITSTREAM on Telegram and share your employee count and shift pattern."
      }
    }
  }
};
