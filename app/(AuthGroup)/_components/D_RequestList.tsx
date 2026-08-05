// components/dashboard/RequestList.tsx
import { IRentalRequest } from "@/lib/types"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { RequestStatusBadge } from "./D_StatusBadge"

interface RequestListProps {
  requests: IRentalRequest[]
  title: string
}

export const RequestList = ({ requests, title }: RequestListProps) => {
  return (
    <Card className="border-white/10 bg-slate-950/40 text-white backdrop-blur-xl">
      <CardHeader>
        <CardTitle className="flex items-center justify-between text-lg font-semibold">
          <span>{title}</span>
          <Badge variant="outline" className="border-white/20 text-slate-300">
            {requests.length} Requests
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {requests.length === 0 ? (
          <p className="py-6 text-center text-sm text-slate-400">
            No rental activity logged.
          </p>
        ) : (
          <div className="space-y-3">
            {requests.map((req) => (
              <div
                key={req.id}
                className="flex flex-col justify-between gap-3 rounded-xl border border-white/10 bg-white/5 p-3.5 text-sm sm:flex-row sm:items-center"
              >
                <div className="space-y-1">
                  <p className="font-mono text-xs text-slate-400">
                    Request #{req.id.slice(0, 8)}
                  </p>
                  <p className="text-xs text-slate-300">
                    Property ID:{" "}
                    <span className="font-mono text-slate-400">
                      {req.propertyId.slice(0, 8)}...
                    </span>
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-slate-400">
                    {new Date(req.createdAt).toLocaleDateString()}
                  </span>
                  <RequestStatusBadge status={req.rentRequestStatus} />
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
