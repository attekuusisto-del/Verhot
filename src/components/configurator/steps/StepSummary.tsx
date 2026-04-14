"use client";

import { useConfiguratorStore } from "@/store/configuratorStore";
import { FABRICS } from "@/lib/fabrics";
import { formatPrice } from "@/lib/utils";
import { CurtainPreview } from "../CurtainPreview";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { cn } from "@/lib/utils";
import { CheckCircle } from "lucide-react";
import { useState } from "react";

const schema = z.object({
  name:    z.string().min(2, "Syötä nimesi"),
  email:   z.string().email("Virheellinen sähköposti"),
  phone:   z.string().optional(),
  message: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

const curtainTypeLabels: Record<string, string> = {
  verhot:          "Perinteinen verho",
  rullakaihtimet:  "Rullakaihdin",
  pimennysverhot:  "Pimennysverho",
  laskoskaihtimet: "Laskoskaihdin",
};

const hangingLabels: Record<string, string> = {
  track: "Verhokaarre / kisko",
  rod:   "Puutanko",
  wall:  "Suoraseinäkiinnitys",
};

const liningLabels: Record<string, string> = {
  none:     "Ei vuorta",
  light:    "Kevyt vuori",
  blackout: "Pimennys",
};

interface Props {
  onNext: () => void;
}

export function StepSummary({ onNext }: Props) {
  const store = useConfiguratorStore();
  const fabric = FABRICS.find((f) => f.id === store.fabricId);
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: store.contactInfo,
  });

  const onSubmit = async (data: FormData) => {
    store.setContactInfo(data);
    // TODO: send to API route
    await new Promise((r) => setTimeout(r, 800)); // simulate network
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center text-center py-8 gap-4">
        <CheckCircle size={56} className="text-forest-600" />
        <h2 className="text-2xl font-serif font-semibold text-charcoal-800">Tilaus vastaanotettu!</h2>
        <p className="text-charcoal-600 max-w-sm">
          Lähetämme tarjouksen sähköpostiisi <strong>{store.contactInfo.email}</strong> pian.
          Valmistusaika on noin 2–3 viikkoa.
        </p>
        <button onClick={() => { store.reset(); setSubmitted(false); }} className="btn-secondary mt-2">
          Tee uusi tilaus
        </button>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-xl sm:text-2xl font-serif font-semibold text-charcoal-800 mb-1">
        Yhteenveto ja tilaus
      </h2>
      <p className="text-sm text-charcoal-500 mb-6">
        Tarkista tiedot ja täytä yhteystietosi tilauksen lähettämiseksi.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        {/* Order summary */}
        <div className="space-y-4">
          <div className="flex justify-center sm:justify-start">
            <CurtainPreview width={store.dimensions.width} height={store.dimensions.height} />
          </div>

          <dl className="text-sm space-y-2">
            {[
              { label: "Tyyppi",       value: store.curtainType ? curtainTypeLabels[store.curtainType] : "–" },
              { label: "Mitat",        value: `${store.dimensions.width} × ${store.dimensions.height} cm` },
              { label: "Kangas",       value: fabric?.name ?? "–" },
              { label: "Kiinnitys",    value: store.hanging ? hangingLabels[store.hanging] : "–" },
              { label: "Vuoritus",     value: store.lining  ? liningLabels[store.lining]   : "–" },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between gap-2 border-b border-cream-100 pb-2">
                <dt className="text-charcoal-500">{label}</dt>
                <dd className="font-medium text-charcoal-800 text-right">{value}</dd>
              </div>
            ))}
          </dl>

          {store.estimatedPrice !== null && (
            <div className="flex justify-between items-baseline pt-1">
              <span className="text-sm text-charcoal-600">Arvioitu hinta</span>
              <span className="text-xl font-serif font-semibold text-charcoal-800">
                {formatPrice(store.estimatedPrice)}
              </span>
            </div>
          )}
        </div>

        {/* Contact form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-charcoal-700 mb-1">Nimi *</label>
            <input
              {...register("name")}
              className={cn(
                "w-full px-3 py-2.5 text-sm border rounded-sm focus:outline-none focus:ring-2 transition-colors",
                errors.name ? "border-red-400 focus:ring-red-100" : "border-cream-300 focus:border-charcoal-600 focus:ring-charcoal-100"
              )}
              placeholder="Matti Meikäläinen"
            />
            {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-charcoal-700 mb-1">Sähköposti *</label>
            <input
              type="email"
              {...register("email")}
              className={cn(
                "w-full px-3 py-2.5 text-sm border rounded-sm focus:outline-none focus:ring-2 transition-colors",
                errors.email ? "border-red-400 focus:ring-red-100" : "border-cream-300 focus:border-charcoal-600 focus:ring-charcoal-100"
              )}
              placeholder="matti@esimerkki.fi"
            />
            {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-charcoal-700 mb-1">Puhelin</label>
            <input
              type="tel"
              {...register("phone")}
              className="w-full px-3 py-2.5 text-sm border border-cream-300 rounded-sm focus:outline-none focus:border-charcoal-600 focus:ring-2 focus:ring-charcoal-100 transition-colors"
              placeholder="+358 40 123 4567"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-charcoal-700 mb-1">Lisätiedot</label>
            <textarea
              {...register("message")}
              rows={3}
              className="w-full px-3 py-2.5 text-sm border border-cream-300 rounded-sm focus:outline-none focus:border-charcoal-600 focus:ring-2 focus:ring-charcoal-100 transition-colors resize-none"
              placeholder="Erityistoiveet, lisätiedot..."
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Lähetetään…" : "Lähetä tilaus"}
          </button>

          <p className="text-xs text-charcoal-400 text-center">
            Tiedot käsitellään luottamuksellisesti. Lähettämällä hyväksyt{" "}
            <a href="#" className="underline">tietosuojakäytäntömme</a>.
          </p>
        </form>
      </div>
    </div>
  );
}
