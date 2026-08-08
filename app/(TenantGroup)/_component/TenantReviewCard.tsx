"use client"

import { Star, User, Calendar, Quote, ShieldCheck } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { IReview } from "@/lib/types"



export default function ReviewCard({ review }: { review: IReview }) {
  const formattedDate = new Date(review.createdAt).toLocaleDateString(
    "en-US",
    {
      month: "short",
      day: "numeric",
      year: "numeric",
    }
  )

  const reviewerDisplayName = review.reviewer?.name || "Verified Tenant"
  const avatarInitials = review.reviewer?.name
    ? review.reviewer.name.slice(0, 2).toUpperCase()
    : "VT"

  return (
    <Card className="relative overflow-hidden border-white/10 bg-slate-900/40 backdrop-blur-xl transition-all duration-300 hover:border-white/20 hover:bg-slate-900/60">
      {/* Decorative accent background glow */}
      <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-emerald-500/5 blur-2xl" />

      <CardContent className="p-5 sm:p-6 space-y-4">
        {/* Header: User Info & Star Rating */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10 border border-white/10 bg-slate-800 text-slate-200">
              <AvatarImage src={review.reviewer?.avatar} alt={reviewerDisplayName} />
              <AvatarFallback className="bg-slate-800 text-xs font-semibold text-emerald-400">
                {avatarInitials}
              </AvatarFallback>
            </Avatar>

            <div>
              <div className="flex items-center gap-1.5">
                <h4 className="text-sm font-semibold text-white">
                  {reviewerDisplayName}
                </h4>
                <Badge
                  variant="outline"
                  className="gap-1 border-emerald-500/20 bg-emerald-500/10 px-1.5 py-0 text-[10px] font-medium text-emerald-400"
                >
                  <ShieldCheck className="h-3 w-3" />
                  Verified
                </Badge>
              </div>
              <p className="font-mono text-[11px] text-slate-500">
                ID: {review.reviewerId.slice(0, 8)}...
              </p>
            </div>
          </div>

          {/* Star Rating Display */}
          <div className="flex flex-col items-end gap-1">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`h-4 w-4 ${
                    star <= review.rating
                      ? "fill-amber-400 text-amber-400"
                      : "text-slate-700"
                  }`}
                />
              ))}
            </div>
            <span className="text-[11px] font-medium text-amber-400">
              {review.rating}.0 / 5.0
            </span>
          </div>
        </div>

        {/* Comment Body */}
        <div className="relative rounded-xl border border-white/5 bg-white/2 p-3.5">
          <Quote className="absolute right-3 top-3 h-4 w-4 text-slate-700/50" />
          <p className="text-sm leading-relaxed text-slate-200">
            {review.comment}
          </p>
        </div>

        {/* Footer: Date & Metadata */}
        <div className="flex items-center justify-between border-t border-white/5 pt-3 text-xs text-slate-400">
          <div className="flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-slate-500" />
            <span>{formattedDate}</span>
          </div>

          <span className="font-mono text-[10px] text-slate-600">
            REV-{review.id.slice(0, 8)}
          </span>
        </div>
      </CardContent>
    </Card>
  )
}