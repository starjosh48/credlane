"use client";

import { useState } from "react";
import { useUser } from "@/context/UserContext";
import { Offer } from "@/lib/types";
import EmptyState from "@/components/ui/EmptyState";
import Modal from "@/components/ui/Modal";
import { formatDate } from "@/lib/utils";
import {
  Briefcase,
  Building2,
  Calendar,
  DollarSign,
  CheckCircle2,
  XCircle,
  Clock,
  Eye,
} from "lucide-react";

export default function OffersTab() {
  const { user, updateUser } = useUser();
  const [selectedOffer, setSelectedOffer] = useState<Offer | null>(null);

  if (!user) return null;

  if (user.offers.length === 0) {
    return (
      <EmptyState
        message="No offers yet. Employers can find and contact you directly from your verified profile."
        icon={<Briefcase size={24} className="text-slate-400" />}
      />
    );
  }

  const sortedOffers = [...user.offers].sort(
    (a, b) => new Date(b.dateReceived).getTime() - new Date(a.dateReceived).getTime()
  );

  const handleAction = (offerId: string, action: "accepted" | "declined") => {
    const updated = user.offers.map((o) => (o.id === offerId ? { ...o, status: action } : o));
    updateUser({ offers: updated as Offer[] });
    if (selectedOffer?.id === offerId) {
      setSelectedOffer({ ...selectedOffer, status: action });
    }
  };

  const statusStyles = {
    pending: "bg-amber-100 text-amber-700",
    accepted: "bg-emerald-100 text-emerald-700",
    declined: "bg-red-100 text-red-700",
  };

  const statusIcons = {
    pending: <Clock size={12} />,
    accepted: <CheckCircle2 size={12} />,
    declined: <XCircle size={12} />,
  };

  return (
    <>
      <div className="space-y-4">
        {sortedOffers.map((offer) => (
          <div
            key={offer.id}
            className="card-elevated p-6"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex-1">
                <div className="mb-2 flex items-center gap-2">
                  <h3 className="text-lg font-bold text-slate-900">{offer.title}</h3>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${
                      statusStyles[offer.status]
                    }`}
                  >
                    {statusIcons[offer.status]}
                    {offer.status}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500">
                  <span className="flex items-center gap-1">
                    <Building2 size={14} /> {offer.company}
                  </span>
                  <span className="flex items-center gap-1">
                    <Briefcase size={14} /> {offer.role}
                  </span>
                  <span className="flex items-center gap-1">
                    <DollarSign size={14} /> {offer.salary}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar size={14} /> {formatDate(offer.dateReceived)}
                  </span>
                </div>
                <p className="mt-3 text-sm text-slate-600">{offer.description}</p>
              </div>
              <div className="flex flex-shrink-0 gap-2">
                <button
                  onClick={() => setSelectedOffer(offer)}
                  className="btn-secondary flex items-center gap-1.5 px-4 py-2 text-sm"
                >
                  <Eye size={14} />
                  View
                </button>
                {offer.status === "pending" && (
                  <>
                    <button
                      onClick={() => handleAction(offer.id, "accepted")}
                      className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 hover:shadow-md"
                    >
                      Accept
                    </button>
                    <button
                      onClick={() => handleAction(offer.id, "declined")}
                      className="rounded-xl border border-red-200/60 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
                    >
                      Decline
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Offer detail modal */}
      <Modal
        open={!!selectedOffer}
        onClose={() => setSelectedOffer(null)}
        title={selectedOffer?.title || ""}
      >
        {selectedOffer && (
          <div>
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <span
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                  statusStyles[selectedOffer.status]
                }`}
              >
                {statusIcons[selectedOffer.status]}
                {selectedOffer.status}
              </span>
            </div>
            <div className="mb-6 grid grid-cols-2 gap-4 rounded-xl bg-slate-50 p-4">
              <div>
                <span className="text-xs text-slate-500">Company</span>
                <p className="font-semibold text-slate-900">{selectedOffer.company}</p>
              </div>
              <div>
                <span className="text-xs text-slate-500">Role</span>
                <p className="font-semibold text-slate-900">{selectedOffer.role}</p>
              </div>
              <div>
                <span className="text-xs text-slate-500">Compensation</span>
                <p className="font-semibold text-slate-900">{selectedOffer.salary}</p>
              </div>
              <div>
                <span className="text-xs text-slate-500">Date Received</span>
                <p className="font-semibold text-slate-900">
                  {formatDate(selectedOffer.dateReceived)}
                </p>
              </div>
            </div>
            <div className="prose prose-sm max-w-none">
              {selectedOffer.fullDescription.split("\n").map((line, i) => (
                <p key={i} className="text-sm text-slate-600">
                  {line}
                </p>
              ))}
            </div>
            {selectedOffer.status === "pending" && (
              <div className="mt-8 flex gap-3 border-t border-slate-100 pt-6">
                <button
                  onClick={() => handleAction(selectedOffer.id, "accepted")}
                  className="flex-1 rounded-lg bg-emerald-600 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
                >
                  Accept Offer
                </button>
                <button
                  onClick={() => handleAction(selectedOffer.id, "declined")}
                  className="flex-1 rounded-lg border border-red-200 py-3 text-sm font-medium text-red-600 transition hover:bg-red-50"
                >
                  Decline Offer
                </button>
              </div>
            )}
          </div>
        )}
      </Modal>
    </>
  );
}
