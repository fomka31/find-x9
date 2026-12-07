import { useMemo, useState } from "react";import {
  Building2,
  Download,
  FileSpreadsheet,
  Globe,
  MapPin,
  Phone,
  Search,
  Sparkles,
  AlertTriangle,
  GlobeLock,
} from "lucide-react";
import { generateBatchLeads, INITIAL_LEADS } from "./data/mockLeads";
import {
  type BusinessLead,
  exportToCsv,
  exportToExcel,
  type SiteStatus,
} from "./utils/exportLeads";

export function App() {
  const [leads, setLeads] = useState<BusinessLead[]>(INITIAL_LEADS);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("Все регионы");
  const [selectedCategory, setSelectedCategory] = useState("Все категории");
  const [statusFilter, setStatusFilter] = useState<"all" | SiteStatus>("all");
  const [isScanning, setIsScanning] = useState(false);

  const regions = useMemo(() => {
    const unique = Array.from(new Set(leads.map((item) => item.region)));
    return ["Все регионы", ...unique];
  }, [leads]);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(leads.map((item) => item.category)));
    return ["Все категории", ...unique];
  }, [leads]);

  const filteredLeads = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return leads.filter((item) => {
      const matchesRegion =
        selectedRegion === "Все регионы" || item.region === selectedRegion;
      const matchesCategory =
        selectedCategory === "Все категории" || item.category === selectedCategory;
      const matchesStatus =
        statusFilter === "all" || item.siteStatus === statusFilter;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.city.toLowerCase().includes(q) ||
        item.region.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.address.toLowerCase().includes(q);

      return matchesRegion && matchesCategory && matchesStatus && matchesQuery;
    });
  }, [leads, searchQuery, selectedRegion, selectedCategory, statusFilter]);

  const handleRunScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      const added = generateBatchLeads(
        searchQuery,
        selectedRegion,
        selectedCategory
      );
      setLeads((prev) => [...added, ...prev]);
      setIsScanning(false);
    }, 650);
  };

  const noSiteCount = filteredLeads.filter((l) => l.siteStatus === "no_site").length;
  const outdatedCount = filteredLeads.filter(
    (l) => l.siteStatus === "outdated_site"
  ).length;

  return (
    <div className="min-h-screen px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Шапка */}
        <header className="fluid-glass rounded-3xl p-6 sm:p-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/15 px-3.5 py-1 text-xs font-medium text-amber-900">
                <Sparkles className="h-3.5 w-3.5 text-amber-700" />
                LeadFlow Glass • Локальный сбор лидов по РФ
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
                Поиск заведений без сайта и с устаревшим сайтом
              </h1>
              <p className="max-w-2xl text-sm text-stone-600 sm:text-base">
                Фильтруйте организации по городам, регионам и категориям бизнеса,
                просматривайте признаки устаревшего веб-присутствия и выгружайте
                базу в CSV или Excel.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => exportToCsv(filteredLeads)}
                disabled={filteredLeads.length === 0}
                className="fluid-glass-subtle inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-medium text-stone-800 transition hover:bg-white/80 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Download className="h-4 w-4 text-amber-700" />
                Экспорт CSV
              </button>
              <button
                type="button"
                onClick={() => exportToExcel(filteredLeads)}
                disabled={filteredLeads.length === 0}
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-amber-600 to-orange-600 px-4 py-2.5 text-sm font-medium text-white shadow-md shadow-amber-900/15 transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <FileSpreadsheet className="h-4 w-4" />
                Экспорт в Excel (.xlsx)
              </button>
            </div>
          </div>

          {/* Метрики */}
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="fluid-glass-subtle rounded-2xl p-4">
              <div className="text-xs font-medium text-stone-500">
                Найдено в выборке
              </div>
              <div className="mt-1 text-2xl font-bold text-stone-900">
                {filteredLeads.length}
              </div>
            </div>
            <div className="fluid-glass-subtle rounded-2xl p-4">
              <div className="flex items-center gap-1.5 text-xs font-medium text-amber-900">
                <GlobeLock className="h-3.5 w-3.5 text-amber-700" />
                Без сайта
              </div>
              <div className="mt-1 text-2xl font-bold text-amber-900">
                {noSiteCount}
              </div>
            </div>
            <div className="fluid-glass-subtle rounded-2xl p-4">
              <div className="flex items-center gap-1.5 text-xs font-medium text-orange-900">
                <AlertTriangle className="h-3.5 w-3.5 text-orange-700" />
                Устаревший сайт
              </div>
              <div className="mt-1 text-2xl font-bold text-orange-900">
                {outdatedCount}
              </div>
            </div>
          </div>
        </header>

        {/* Панель фильтров и запуска поиска */}
        <section className="fluid-glass rounded-3xl p-5 sm:p-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
            <div className="relative lg:col-span-4">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-stone-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Город, название или улица (напр., Владивосток)"
                className="w-full rounded-2xl border border-amber-900/15 bg-white/75 py-2.5 pr-4 pl-10 text-sm text-stone-900 placeholder:text-stone-400 focus:border-amber-600 focus:bg-white focus:outline-none"
              />
            </div>

            <div className="lg:col-span-3">
              <select
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                className="w-full rounded-2xl border border-amber-900/15 bg-white/75 px-3.5 py-2.5 text-sm text-stone-900 focus:border-amber-600 focus:bg-white focus:outline-none"
              >
                {regions.map((region) => (
                  <option key={region} value={region}>
                    {region}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-3">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full rounded-2xl border border-amber-900/15 bg-white/75 px-3.5 py-2.5 text-sm text-stone-900 focus:border-amber-600 focus:bg-white focus:outline-none"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2">
              <button
                type="button"
                onClick={handleRunScan}
                disabled={isScanning}
                className="w-full rounded-2xl bg-stone-900 px-4 py-2.5 text-sm font-medium text-amber-50 transition hover:bg-stone-800 disabled:opacity-60"
              >
                {isScanning ? "Поиск..." : "Добавить выборку"}
              </button>
            </div>
          </div>

          {/* Переключатель статуса сайта */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {[
              { id: "all", label: "Все статусы" },
              { id: "no_site", label: "Только без сайта" },
              { id: "outdated_site", label: "Только устаревший сайт" },
            ].map((tab) => {
              const active = statusFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setStatusFilter(tab.id as "all" | SiteStatus)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                    active
                      ? "bg-amber-700 text-white shadow-sm"
                      : "bg-white/60 text-stone-700 hover:bg-white"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* Таблица результатов (десктоп) + карточки (мобильный) */}
        <section className="fluid-glass overflow-hidden rounded-3xl">
          {filteredLeads.length === 0 ? (
            <div className="p-10 text-center text-sm text-stone-600">
              По заданным фильтрам заведения не найдены. Измените город, категорию
              или нажмите «Добавить выборку».
            </div>
          ) : (
            <>
              {/* Мобильные карточки */}
              <div className="grid grid-cols-1 gap-4 p-4 md:hidden">
                {filteredLeads.map((lead) => (
                  <article
                    key={lead.id}
                    className="fluid-glass-subtle space-y-3 rounded-2xl p-4"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h2 className="font-semibold text-stone-900">
                          {lead.name}
                        </h2>
                        <p className="text-xs text-stone-500">{lead.category}</p>
                      </div>
                      <StatusBadge status={lead.siteStatus} />
                    </div>

                    <div className="space-y-1.5 text-xs text-stone-700">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-amber-700" />
                        <span>
                          {lead.city}, {lead.region} — {lead.address}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Phone className="h-3.5 w-3.5 shrink-0 text-amber-700" />
                        <span>{lead.phone}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Globe className="h-3.5 w-3.5 shrink-0 text-amber-700" />
                        <span>{lead.website ?? "Сайт отсутствует"}</span>
                      </div>
                    </div>

                    <p className="rounded-xl bg-white/60 p-2.5 text-xs text-stone-600">
                      {lead.siteNotes}
                    </p>
                  </article>
                ))}
              </div>

              {/* Десктопная таблица */}
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-amber-900/10 bg-amber-950/[0.03] text-xs font-semibold tracking-wide text-stone-600 uppercase">
                      <th className="px-5 py-3.5">Заведение</th>
                      <th className="px-4 py-3.5">Город / Регион</th>
                      <th className="px-4 py-3.5">Категория</th>
                      <th className="px-4 py-3.5">Статус сайта</th>
                      <th className="px-4 py-3.5">Контакты и заметки</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-amber-900/10">
                    {filteredLeads.map((lead) => (
                      <tr
                        key={lead.id}
                        className="transition hover:bg-white/55"
                      >
                        <td className="px-5 py-4 align-top">
                          <div className="font-semibold text-stone-900">
                            {lead.name}
                          </div>
                          <div className="mt-0.5 text-xs text-stone-500">
                            {lead.address} • ★ {lead.rating} ({lead.reviewsCount})
                          </div>
                        </td>
                        <td className="px-4 py-4 align-top text-stone-700">
                          <div className="flex items-center gap-1.5 font-medium">
                            <MapPin className="h-3.5 w-3.5 text-amber-700" />
                            {lead.city}
                          </div>
                          <div className="mt-0.5 text-xs text-stone-500">
                            {lead.region}
                          </div>
                        </td>
                        <td className="px-4 py-4 align-top">
                          <span className="inline-flex items-center gap-1.5 rounded-xl bg-white/70 px-2.5 py-1 text-xs font-medium text-stone-700">
                            <Building2 className="h-3.5 w-3.5 text-amber-700" />
                            {lead.category}
                          </span>
                        </td>
                        <td className="px-4 py-4 align-top">
                          <StatusBadge status={lead.siteStatus} />
                          <div className="mt-1 text-xs text-stone-600">
                            {lead.website ?? "Сайт отсутствует"}
                          </div>
                        </td>
                        <td className="max-w-xs px-4 py-4 align-top text-xs text-stone-600">
                          <div className="font-medium text-stone-800">
                            {lead.phone}
                          </div>
                          <div className="mt-1">{lead.siteNotes}</div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: SiteStatus }) {
  if (status === "no_site") {
    return (
      <span className="inline-flex items-center rounded-full bg-amber-500/20 px-2.5 py-1 text-xs font-medium text-amber-950">
        Нет сайта
      </span>
    );
  }
  if (status === "outdated_site") {
    return (
      <span className="inline-flex items-center rounded-full bg-orange-500/20 px-2.5 py-1 text-xs font-medium text-orange-950">
        Устаревший сайт
      </span>
    );
  }
  return (
    <span className="inline-flex items-center rounded-full bg-emerald-500/15 px-2.5 py-1 text-xs font-medium text-emerald-900">
      Актуальный сайт
    </span>
  );
}

export default App;