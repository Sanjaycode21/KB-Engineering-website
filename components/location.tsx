import { ArrowRight, MapPin } from "lucide-react";
import { company } from "@/lib/data";

export default function Location({ compact = false }: { compact?: boolean }) {
  const destination = encodeURIComponent(company.address);
  return (
    <section
      className={compact ? "facility compact" : "facility container"}
      aria-label="Facility location"
    >
      <div>
        {compact ? (
          <h2>Our Location</h2>
        ) : (
          <>
            <p className="eyebrow">OUR LOCATION</p>
            <h2>Visit Our Facility</h2>
          </>
        )}
        <p className="address">
          <MapPin size={21} />
          {company.address}
        </p>
      </div>
      <iframe
        loading="lazy"
        title="K B Engineering, Vanapadi, Ranipet"
        src={`https://www.google.com/maps?q=${destination}&z=15&output=embed`}
      />
      <a
        href={`https://www.google.com/maps/dir/?api=1&destination=${destination}`}
        target="_blank"
        rel="noreferrer"
      >
        Get Directions <ArrowRight size={17} />
      </a>
    </section>
  );
}
