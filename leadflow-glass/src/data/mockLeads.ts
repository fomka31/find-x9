import type { BusinessLead, SiteStatus } from "../utils/exportLeads";
export const INITIAL_LEADS: BusinessLead[] = [
  {
    id: "1",
    name: "Автосервис «Поршень»",
    category: "Автосервис и СТО",
    region: "Приморский край",
    city: "Владивосток",
    address: "ул. Русская, 65а",
    phone: "+7 (423) 200-14-82",
    website: null,
    siteStatus: "no_site",
    siteNotes: "В карточке указан только телефон и мессенджер",
    rating: 4.7,
    reviewsCount: 164,
  },
  {
    id: "2",
    name: "Пекарня «Тёплый хлеб»",
    category: "Общепит и кофейни",
    region: "Свердловская область",
    city: "Екатеринбург",
    address: "ул. Малышева, 42",
    phone: "+7 (343) 290-55-19",
    website: "http://teplyhleb-ekb.narod.ru",
    siteStatus: "outdated_site",
    siteNotes: "Старый домен narod.ru, нет адаптива, не работает SSL",
    rating: 4.8,
    reviewsCount: 312,
  },
  {
    id: "3",
    name: "Стоматология «Дента-Люкс»",
    category: "Медицина и стоматология",
    region: "Республика Татарстан",
    city: "Казань",
    address: "пр. Ямашева, 71",
    phone: "+7 (843) 512-78-04",
    website: "http://dentalux-kzn.ru",
    siteStatus: "outdated_site",
    siteNotes: "Фиксированная верстка 980px, прайс не обновлялся с 2019 года",
    rating: 4.5,
    reviewsCount: 89,
  },
  {
    id: "4",
    name: "Салон красоты «Магнолия»",
    category: "Красота и уход",
    region: "Новосибирская область",
    city: "Новосибирск",
    address: "Красный проспект, 82",
    phone: "+7 (383) 340-11-67",
    website: null,
    siteStatus: "no_site",
    siteNotes: "Нет веб-сайта и формы онлайн-записи",
    rating: 4.6,
    reviewsCount: 128,
  },
  {
    id: "5",
    name: "Шиномонтаж «Колесо 24»",
    category: "Автосервис и СТО",
    region: "Краснодарский край",
    city: "Краснодар",
    address: "ул. Российская, 256",
    phone: "+7 (861) 245-90-33",
    website: "http://koleso24-krd.ru",
    siteStatus: "outdated_site",
    siteNotes: "Устаревший дизайн на таблицах, битые картинки",
    rating: 4.4,
    reviewsCount: 205,
  },
  {
    id: "6",
    name: "Кафе «Домашний очаг»",
    category: "Общепит и кофейни",
    region: "Нижегородская область",
    city: "Нижний Новгород",
    address: "ул. Большая Покровская, 54",
    phone: "+7 (831) 419-63-10",
    website: null,
    siteStatus: "no_site",
    siteNotes: "Сайта нет, меню доступно только в распечатанном виде",
    rating: 4.9,
    reviewsCount: 420,
  },
];

const EXTRA_TEMPLATES: Array<{
  prefix: string;
  category: string;
  region: string;
  city: string;
  street: string;
  siteStatus: SiteStatus;
  website: string | null;
  siteNotes: string;
}> = [
  {
    prefix: "Студия ремонта «Мастерская»",
    category: "Ремонт и бытовые услуги",
    region: "Самарская область",
    city: "Самара",
    street: "ул. Ново-Садовая, 106",
    siteStatus: "outdated_site",
    website: "http://master-samara.ru",
    siteNotes: "Нет HTTPS, старая форма обратной связи без защиты",
  },
  {
    prefix: "Кофейня «Зерно и время»",
    category: "Общепит и кофейни",
    region: "Воронежская область",
    city: "Воронеж",
    street: "ул. Плехановская, 18",
    siteStatus: "no_site",
    website: null,
    siteNotes: "Веб-сайт отсутствует, трафик идёт через карты",
  },
  {
    prefix: "Клиника «Здоровье семьи»",
    category: "Медицина и стоматология",
    region: "Челябинская область",
    city: "Челябинск",
    street: "ул. Ленина, 55",
    siteStatus: "outdated_site",
    website: "http://zdorovie74-med.ru",
    siteNotes: "Неадаптивная мобильная версия, устаревший движок",
  },
  {
    prefix: "Барбершоп «Старый порт»",
    category: "Красота и уход",
    region: "Приморский край",
    city: "Находка",
    street: "Находкинский проспект, 29",
    siteStatus: "no_site",
    website: null,
    siteNotes: "Нет сайта, запись только по звонку",
  },
];

export function generateBatchLeads(
  targetCity?: string,
  targetRegion?: string,
  targetCategory?: string
): BusinessLead[] {
  return EXTRA_TEMPLATES.map((tpl, idx) => {
    const city = targetCity?.trim() ? targetCity.trim() : tpl.city;
    const region =
      targetRegion && targetRegion !== "Все регионы" ? targetRegion : tpl.region;
    const category =
      targetCategory && targetCategory !== "Все категории"
        ? targetCategory
        : tpl.category;
    const num = Math.floor(100 + Math.random() * 899);

    return {
      id: `${Date.now()}-${idx}`,
      name: `${tpl.prefix} №${num}`,
      category,
      region,
      city,
      address: tpl.street,
      phone: `+7 (9${Math.floor(10 + Math.random() * 89)}) ${Math.floor(
        100 + Math.random() * 899
      )}-${Math.floor(10 + Math.random() * 89)}-${Math.floor(
        10 + Math.random() * 89
      )}`,
      website: tpl.website,
      siteStatus: tpl.siteStatus,
      siteNotes: tpl.siteNotes,
      rating: Number((4.2 + Math.random() * 0.7).toFixed(1)),
      reviewsCount: Math.floor(35 + Math.random() * 280),
    };
  });
}