import { siteConfig } from "@/data/config";

export default function MapEmbed() {
  return (
    <div className="w-full h-96 rounded-lg overflow-hidden shadow-md">
      <iframe
        src={siteConfig.googleMapsEmbedUrl}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Lokasi Toko"
      />
    </div>
  );
}
