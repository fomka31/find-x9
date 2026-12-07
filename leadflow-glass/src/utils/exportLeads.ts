import * as XLSX from "xlsx";

export type SiteStatus = "no_site" | "outdated_site" | "modern_site";

export interface BusinessLead {
  id: string;
  name: string;
  category: string;
  region: string;
  city: string;
  address: string;
  phone: string;
  website: string | null;
  siteStatus: SiteStatus;
  siteNotes: string;
  rating: number;
  reviewsCount: number;
}

const statusLabelMap: Record<SiteStatus, string> = {
  no_site: "Нет сайта",
  outdated_site: "Устаревший сайт",
  modern_site: "Актуальный сайт",
};

function mapRowsForExport(leads: BusinessLead[]) {
  return leads.map((item) => ({
    Название: item.name,
    Категория: item.category,
    Регион: item.region,
    Город: item.city,
    Адрес: item.address,
    Телефон: item.phone,
    "Статус сайта": statusLabelMap[item.siteStatus],
    Сайт: item.website ?? "Отсутствует",
    "Признаки / заметки": item.siteNotes,
    Рейтинг: item.rating,
    Отзывы: item.reviewsCount,
  }));
}

export function exportToCsv(leads: BusinessLead[], filename = "leads-russia.csv") {
  const rows = mapRowsForExport(leads);
  const worksheet = XLSX.utils.json_to_sheet(rows);
  const csv = XLSX.utils.sheet_to_csv(worksheet, { FS: ";" });

  // BOM помогает Excel корректно открыть кириллицу в UTF-8
  const blob = new Blob(["\uFEFF" + csv], {
    type: "text/csv;charset=utf-8;",
  });
  triggerDownload(blob, filename);
}

export function exportToExcel(leads: BusinessLead[], filename = "leads-russia.xlsx") {
  const rows = mapRowsForExport(leads);
  const worksheet = XLSX.utils.json_to_sheet(rows);
  const workbook = XLSX.utils.book_new();

  worksheet["!cols"] = [
    { wch: 28 },
    { wch: 20 },
    { wch: 26 },
    { wch: 18 },
    { wch: 32 },
    { wch: 18 },
    { wch: 18 },
    { wch: 28 },
    { wch: 38 },
    { wch: 10 },
    { wch: 10 },
  ];

  XLSX.utils.book_append_sheet(workbook, worksheet, "Заведения");
  XLSX.writeFile(workbook, filename);
}

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}