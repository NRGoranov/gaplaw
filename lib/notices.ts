import { complianceFacts } from '@/lib/compliance';
import { firm, getAddressLines, getFirmName } from '@/lib/content';
import type { Locale } from '@/lib/i18n';

export interface NoticeLink {
  href: string;
  label: string;
  external?: boolean;
}

export interface NoticeSection {
  heading: string;
  paragraphs: string[];
  links?: NoticeLink[];
}

export interface NoticeDocument {
  kicker: string;
  title: string;
  description: string;
  sections: NoticeSection[];
}

const barLinks: NoticeLink[] = [
  {
    href: 'https://www.vas.bg/',
    label: 'Висш адвокатски съвет',
    external: true,
  },
  {
    href: 'https://www.sak-sas.bg/',
    label: 'Софийска адвокатска колегия',
    external: true,
  },
  {
    href: 'https://justice.government.bg/home/normdoc/2135486731',
    label: 'Закон за адвокатурата',
    external: true,
  },
];

const barLinksEn: NoticeLink[] = [
  {
    href: 'https://www.vas.bg/',
    label: 'Supreme Bar Council',
    external: true,
  },
  {
    href: 'https://www.sak-sas.bg/',
    label: 'Sofia Bar Association',
    external: true,
  },
  {
    href: 'https://justice.government.bg/home/normdoc/2135486731',
    label: 'Bar Act (Закон за адвокатурата)',
    external: true,
  },
];

const addressOf = (locale: Locale) => getAddressLines(locale).join(', ');

export const getLegalNotice = (locale: Locale): NoticeDocument => {
  const name = getFirmName(locale);
  const address = addressOf(locale);
  const roll = complianceFacts.rollNumber.trim();
  const vat = complianceFacts.vatId.trim();

  if (locale === 'en') {
    return {
      kicker: 'Law firm',
      title: 'Legal notice',
      description: `Identification of ${name} under the Bulgarian Electronic Commerce Act.`,
      sections: [
        {
          heading: 'Service provider',
          paragraphs: [
            name,
            `Seat, management address, and the address where the practice is carried on are the same: ${address}.`,
            `Direct contact: ${firm.phone}, ${firm.email}.`,
          ],
        },
        {
          heading: 'Regulated profession',
          paragraphs: [
            'The partners are attorneys-at-law. The professional title “адвокат” was granted in the Republic of Bulgaria.',
            'They are entered with the Sofia Bar Association. Professional conduct is supervised by the Sofia Bar Association and the Supreme Bar Council.',
            roll
              ? `Register entry: ${roll}.`
              : 'Register: the attorneys’ register kept by the Sofia Bar Association.',
            ...(vat ? [`VAT number: ${vat}.`] : []),
            'Advertising of the practice follows article 42 of the Bar Act: the site identifies the firm and describes the practice as it is.',
          ],
        },
        {
          heading: 'Professional rules',
          paragraphs: [
            'The applicable rules are the Bar Act and the Ethical Code of the Attorney. Both are published in the State Gazette. The Code and the bar registers are available from the Supreme Bar Council and the Sofia Bar Association.',
          ],
          links: barLinksEn,
        },
        {
          heading: 'What this site does',
          paragraphs: [
            'The site presents the firm and how to reach it. It does not conclude a mandate, set a fee, or accept documents or case facts.',
            'A call, an email, or a message sent through the site does not create a power of attorney. A mandate starts when the firm accepts it, after a conflict check.',
            'No prices are shown. A fee, if any, is agreed separately.',
          ],
        },
      ],
    };
  }

  return {
    kicker: 'Адвокатско дружество',
    title: 'Правна информация',
    description: `Данни за ${name} по чл. 4 от Закона за електронната търговия.`,
    sections: [
      {
        heading: 'Доставчик на услугата',
        paragraphs: [
          name,
          `Седалището, адресът на управление и адресът, на който се упражнява дейността, съвпадат: ${address}.`,
          `Пряка връзка: ${firm.phone}, ${firm.email}.`,
        ],
      },
      {
        heading: 'Регулирана професия',
        paragraphs: [
          'Партньорите са адвокати. Професионалното звание „адвокат“ е придобито в Република България.',
          'Вписани са в Софийска адвокатска колегия. Контрол върху дейността упражняват Софийска адвокатска колегия и Висшият адвокатски съвет.',
          roll
            ? `Номер на вписване: ${roll}.`
            : 'Регистър: адвокатският регистър на Софийска адвокатска колегия.',
          ...(vat ? [`Номер по ЗДДС: ${vat}.`] : []),
          'Рекламата на дейността следва чл. 42 от Закона за адвокатурата: сайтът индивидуализира дружеството и представя практиката така, както е описана.',
        ],
      },
      {
        heading: 'Професионални правила',
        paragraphs: [
          'Приложими са Законът за адвокатурата и Етичният кодекс на адвоката. И двата акта са обнародвани в „Държавен вестник“. Кодексът и регистрите са достъпни при Висшия адвокатски съвет и при Софийска адвокатска колегия.',
        ],
        links: barLinks,
      },
      {
        heading: 'Какво прави този сайт',
        paragraphs: [
          'Сайтът представя дружеството и начините за връзка. През него не се сключва договор за правна помощ, не се определя възнаграждение и не се приемат документи или факти по казус.',
          'Обаждане, имейл или съобщение през сайта не създават пълномощно. Мандатът възниква, когато дружеството го приеме, след проверка за конфликт на интереси.',
          'Цени не се обявяват. Възнаграждението се уговаря отделно.',
        ],
      },
    ],
  };
};

export const getPrivacyNotice = (locale: Locale): NoticeDocument => {
  const name = getFirmName(locale);
  const address = addressOf(locale);

  if (locale === 'en') {
    return {
      kicker: 'Personal data',
      title: 'Personal data and messages',
      description: `Article 13 GDPR notice and the data terms required by article 41(3)(4) of the Bar Act for ${name}.`,
      sections: [
        {
          heading: 'Controller',
          paragraphs: [
            `${name}, ${address}, is the controller. Data requests: ${firm.email}, ${firm.phone}.`,
            'The firm has not appointed a data-protection officer. Article 37 of Regulation (EU) 2016/679 does not require one: the firm does not monitor people on a large scale and does not process special-category data on a large scale.',
          ],
        },
        {
          heading: 'What is processed, and why',
          paragraphs: [
            'When you open the site, the hosting provider processes technical data about the request: IP address, date and time, the page address, and the browser string. Purpose: to deliver the site and to protect it from abuse. Basis: article 6(1)(f) of the Regulation, the legitimate interest in running a site that stays up and is not abused. You may object to this processing.',
            'If you write or call, the firm processes what you choose to send: name, phone, email, and the content of the message. Purpose: to answer you and, if you ask, to take steps before a possible mandate. Basis: article 6(1)(b) for steps you request before a contract, and article 6(1)(f) for keeping a record of what was answered.',
            'If you use the form on the site, a short confirmation is sent to the email address you typed. It does not repeat your message.',
            'The site does not use analytics or advertising cookies, does not load third-party pixels, and does not write a setting into your browser. Fonts are served from this site.',
            'You do not have to send anything. If you send no contact details, the firm cannot answer on that channel. The phone number and the email address are published, and you can use them or not write at all.',
          ],
        },
        {
          heading: 'Recipients',
          paragraphs: [
            'The hosting provider, which serves the site and keeps the technical logs.',
            'The email provider, which carries a message to the firm and carries the short confirmation back.',
            'A public authority, where the law requires disclosure.',
            'The data is not sold and is not given to advertisers. Providers process it only on the firm’s instructions.',
            'A transfer outside the European Economic Area is made only where Chapter V of the Regulation allows it: an adequacy decision or appropriate safeguards.',
          ],
        },
        {
          heading: 'How long',
          paragraphs: [
            'An inquiry that does not become a mandate is kept until it has been answered and for as long as needed to show what was answered, then deleted.',
            'If a mandate is accepted, the file is kept under the Bar Act and the firm’s professional duties for the life of the matter and for any later period the law requires.',
            'Technical logs are kept for the time needed to detect and look into abuse, then deleted.',
          ],
        },
        {
          heading: 'Your rights',
          paragraphs: [
            'You may ask for access, rectification, erasure, and restriction, and you may object to processing based on legitimate interest.',
            'You may ask for portability where the basis is article 6(1)(b) and the processing is automated.',
            'The site does not rely on consent, so there is no consent to withdraw.',
            'You may lodge a complaint with the Commission for Personal Data Protection.',
            'The firm does not take decisions about you by automated means, and it does not profile you.',
          ],
          links: [
            {
              href: 'https://www.cpdp.bg/',
              label: 'Commission for Personal Data Protection',
              external: true,
            },
          ],
        },
        {
          heading: 'What not to send',
          paragraphs: [
            'Do not send, through the site or by an unsolicited email, health data, data about offences or convictions, copies of identity documents, or case papers.',
            'Until the firm accepts a mandate, the exchange is not a client file. Do not treat it as protected by attorney-client secrecy. The firm does not ask you to upload that material to a third party.',
            'This page is also the general terms required by article 41(3)(4) of the Bar Act for the firm’s own site: the kinds of data, how long they are kept, when they may be given to a third party, and your right to refuse to provide them.',
            'This version is dated 18 November 2026.',
          ],
        },
      ],
    };
  }

  return {
    kicker: 'Лични данни',
    title: 'Лични данни и обмен на информация',
    description: `Информация по чл. 13 от Регламент (ЕС) 2016/679 и условията по чл. 41, ал. 3, т. 4 от Закона за адвокатурата за ${name}.`,
    sections: [
      {
        heading: 'Администратор',
        paragraphs: [
          `Администратор е ${name}, ${address}. Заявки във връзка с лични данни: ${firm.email}, ${firm.phone}.`,
          'Дружеството не е назначило длъжностно лице по защита на данните. Чл. 37 от Регламент (ЕС) 2016/679 не изисква такова: няма широкомащабно наблюдение и няма широкомащабна обработка на специални категории данни.',
        ],
      },
      {
        heading: 'Какво се обработва и защо',
        paragraphs: [
          'При отваряне на сайта доставчикът на хостинг обработва технически данни за заявката: IP адрес, дата и час, адрес на страницата и низ на браузъра. Цел: сайтът да се отвори и да бъде предпазен от злоупотреба. Основание: чл. 6, пар. 1, б. „е“ от Регламента — легитимен интерес да се поддържа работещ и защитен сайт. Срещу тази обработка можете да възразите.',
          'Ако пишете или се обадите, дружеството обработва това, което сами изберете да дадете: име, телефон, имейл и съдържание на съобщението. Цел: да ви бъде отговорено и, ако поискате, да бъдат предприети стъпки преди евентуален договор за правна помощ. Основание: чл. 6, пар. 1, б. „б“ за стъпките по ваше искане и чл. 6, пар. 1, б. „е“ за пазене на следа какво е отговорено.',
          'Ако използвате формата на сайта, на посочения от вас имейл се изпраща кратко потвърждение. То не повтаря текста на съобщението.',
          'Сайтът не използва аналитични или рекламни бисквитки, не зарежда пиксели на трети страни и не записва настройка в браузъра. Шрифтовете се подават от самия сайт.',
          'Не сте длъжни да изпращате нищо. Ако не дадете данни за контакт, по този канал не може да ви бъде отговорено. Телефонът и имейлът са публични: можете да ги ползвате или да не пишете.',
        ],
      },
      {
        heading: 'Получатели',
        paragraphs: [
          'Доставчикът на хостинг, който обслужва сайта и държи техническите дневници.',
          'Доставчикът на електронна поща, който пренася съобщението до дружеството и връща краткото потвърждение.',
          'Държавен орган, когато законът изисква предоставяне.',
          'Данните не се продават и не се дават на рекламодатели. Доставчиците ги обработват само по възложение на дружеството.',
          'Пренос извън Европейското икономическо пространство се извършва само когато глава V от Регламента го позволява: решение за адекватност или подходящи гаранции.',
        ],
      },
      {
        heading: 'Срокове',
        paragraphs: [
          'Запитване, което не става мандат, се пази, докато бъде отговорено и докато е нужно да се установи какво е отговорено, след което се заличава.',
          'Ако бъде приет мандат, преписката се води по Закона за адвокатурата и професионалните задължения за срока на работата и за последващия срок, който законът изисква.',
          'Техническите дневници се пазят за времето, необходимо за откриване и изясняване на злоупотреба, и след това се заличават.',
        ],
      },
      {
        heading: 'Права',
        paragraphs: [
          'Можете да поискате достъп, корекция, изтриване и ограничаване, както и да възразите срещу обработка на основание легитимен интерес.',
          'Преносимост можете да поискате, когато основанието е чл. 6, пар. 1, б. „б“ и обработката е автоматизирана.',
          'Сайтът не стъпва на съгласие, така че няма съгласие, което да се оттегля.',
          'Жалба може да се подаде до Комисията за защита на личните данни.',
          'Дружеството не взема решения за вас с автоматични средства и не ви профилира.',
        ],
        links: [
          {
            href: 'https://www.cpdp.bg/',
            label: 'Комисия за защита на личните данни',
            external: true,
          },
        ],
      },
      {
        heading: 'Какво да не изпращате',
        paragraphs: [
          'Не изпращайте през сайта или с непоискан имейл данни за здраве, данни за присъди и нарушения, копия на документи за самоличност или материали по казус.',
          'До приемане на мандат обменът не е клиентска преписка. Не разчитайте, че е защитен като адвокатска тайна. Дружеството не ви иска да качвате такива материали при трето лице.',
          'Тази страница е и общите условия по чл. 41, ал. 3, т. 4 от Закона за адвокатурата за собствения сайт на дружеството: видът на данните, срокът на съхранение, условията за предоставяне на трети лица и правото да откажете да ги дадете.',
          'Тази редакция е от 18 ноември 2026 г.',
        ],
      },
    ],
  };
};
