// components/dashboard/PropertyList.tsx

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AvailabilityBadge } from "./D_StatusBadge"
import { IProperty } from "@/lib/types"

export const PropertyList = ({
  properties,
  title = "Properties",
}: {
  properties: IProperty[]
  title?: string
}) => {
  return (
    <Card className="border-white/10 bg-slate-950/40 text-white backdrop-blur-xl">
      <CardHeader>
        <CardTitle className="flex items-center justify-between text-lg font-semibold">
          <span>{title}</span>
          <Badge variant="outline" className="border-white/20 text-slate-300">
            {properties.length} Listed
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {properties.length === 0 ? (
          <p className="py-6 text-center text-sm text-slate-400">
            No properties found.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {properties.map((property) => (
              <div
                key={property.id}
                className="space-y-3 rounded-xl border border-white/10 bg-white/5 p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="line-clamp-1 font-medium text-slate-100">
                    {property.title}
                  </h3>
                  <span className="shrink-0 text-sm font-semibold text-emerald-400">
                    ${property.price}/mo
                  </span>
                </div>
                <p className="line-clamp-2 text-xs text-slate-400">
                  {property.description}
                </p>
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>📍 {property.location}</span>
                  <AvailabilityBadge status={property.isAvailable} />
                </div>
                {property.amenities?.length > 0 && (
                  <div className="flex flex-wrap gap-1 pt-1">
                    {property.amenities.map((amenity, idx) => (
                      <span
                        key={idx}
                        className="rounded bg-slate-800 px-2 py-0.5 text-[10px] text-slate-300"
                      >
                        {amenity}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
