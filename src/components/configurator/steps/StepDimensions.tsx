"use client";

import { useConfiguratorStore } from "@/store/configuratorStore";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CurtainPreview } from "../CurtainPreview";
import { cn } from "@/lib/utils";

const schema = z.object({
  width:  z.coerce.number().min(30, "Vähintään 30 cm").max(600, "Enintään 600 cm"),
  height: z.coerce.number().min(40, "Vähintään 40 cm").max(400, "Enintään 400 cm"),
});

type FormData = z.infer<typeof schema>;

interface Props {
  onNext: () => void;
}

export function StepDimensions({ onNext }: Props) {
  const { dimensions, setDimensions } = useConfiguratorStore();

  const {
    register,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: dimensions,
    mode: "onChange",
  });

  const watched = watch();

  // Sync to store on every valid change
  const width  = Number(watched.width)  || dimensions.width;
  const height = Number(watched.height) || dimensions.height;

  const handleChange = () => {
    const w = Number(watched.width);
    const h = Number(watched.height);
    if (w >= 30 && w <= 600) setDimensions({ width: w });
    if (h >= 40 && h <= 400) setDimensions({ height: h });
  };

  return (
    <div>
      <h2 className="text-xl sm:text-2xl font-serif font-semibold text-charcoal-800 mb-1">
        Ikkunan mitat
      </h2>
      <p className="text-sm text-charcoal-500 mb-6">
        Syötä mitat senttimetreissä. Tarvitset leveyttä ja korkeutta.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 items-start">
        {/* Inputs */}
        <div className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-charcoal-700 mb-1.5">
              Leveys (cm)
            </label>
            <input
              type="number"
              {...register("width")}
              onChange={(e) => { register("width").onChange(e); handleChange(); }}
              className={cn(
                "w-full px-4 py-2.5 text-sm border rounded-sm focus:outline-none focus:ring-2 transition-colors",
                errors.width
                  ? "border-red-400 focus:ring-red-200"
                  : "border-cream-300 focus:border-charcoal-600 focus:ring-charcoal-100"
              )}
              placeholder="esim. 120"
            />
            {errors.width && (
              <p className="mt-1 text-xs text-red-500">{errors.width.message}</p>
            )}
            <p className="mt-1 text-xs text-charcoal-400">30–600 cm</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-charcoal-700 mb-1.5">
              Korkeus (cm)
            </label>
            <input
              type="number"
              {...register("height")}
              onChange={(e) => { register("height").onChange(e); handleChange(); }}
              className={cn(
                "w-full px-4 py-2.5 text-sm border rounded-sm focus:outline-none focus:ring-2 transition-colors",
                errors.height
                  ? "border-red-400 focus:ring-red-200"
                  : "border-cream-300 focus:border-charcoal-600 focus:ring-charcoal-100"
              )}
              placeholder="esim. 220"
            />
            {errors.height && (
              <p className="mt-1 text-xs text-red-500">{errors.height.message}</p>
            )}
            <p className="mt-1 text-xs text-charcoal-400">40–400 cm</p>
          </div>

          {/* Measurement tip */}
          <div className="p-3 bg-cream-50 border border-cream-200 rounded-sm text-xs text-charcoal-600 leading-relaxed">
            <strong className="font-medium text-charcoal-700">Mittausvinkki:</strong> Mittaa leveys kiskon
            tai tankojen päiden väli. Korkeus: tangosta/kiskosta lattiaan tai haluamaasi pituuteen.
          </div>
        </div>

        {/* Live CSS preview */}
        <div>
          <p className="text-xs text-charcoal-400 mb-2 text-center">Esikatselukuva (suhteellinen)</p>
          <CurtainPreview width={width} height={height} />
        </div>
      </div>
    </div>
  );
}
