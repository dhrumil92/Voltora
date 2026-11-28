export default function StationMap({ latitude, longitude, name }) {
  const delta = 0.01;
  const bbox = `${longitude - delta},${latitude - delta},${longitude + delta},${latitude + delta}`;
  const embedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${latitude},${longitude}`;
  const openUrl = `https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=16/${latitude}/${longitude}`;

  return (
    <section className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-semibold text-gray-900">Station Location</h2>
        <a
          href={openUrl}
          target="_blank"
          rel="noreferrer"
          className="text-xs font-medium text-emerald-600 hover:underline"
        >
          Open in OpenStreetMap
        </a>
      </div>

      <div className="overflow-hidden rounded-lg border border-gray-200">
        <iframe
          title={`Map for ${name}`}
          src={embedUrl}
          className="h-64 w-full border-0 sm:h-80"
          loading="lazy"
        />
      </div>
    </section>
  );
}
