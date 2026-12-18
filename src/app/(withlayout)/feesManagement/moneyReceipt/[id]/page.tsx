

"use client";

import Image from "next/image";
import { useRef, type ReactNode } from "react";
import { useParams } from "next/navigation";
import { useReactToPrint } from "react-to-print";
import { FileText, Loader2 } from "lucide-react";

import PrintButton from "@/components/PrintButton";
import school_logo from "../../../../../../public/school_logo.svg";
import { useEntryFeesQuery } from "@/redux/api/entryFeesApi";
import { getUserInfo } from "@/service/auth.service";

// --------------------------------------------------
// Constants & types
// --------------------------------------------------

const CURRENCY = "$";

const SCHOOL_NAME = "Bhatiary Shishu Kanon School";
const SCHOOL_ADDRESS = "Bhatiary, Sitakund, Chattogram";

// Controls the paper itself. Applied only when printing.
const PRINT_PAGE_STYLE = `
  @page {
    size: A4 portrait;
    margin: 14mm;
  }

  @media print {
    html, body {
      background: #ffffff !important;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
  }
`;

interface EntryFeeData {
  id?: string;
  _id?: string;
  name?: string;
  admission?: string | number;
  roll?: string | number;
  feesType?: string;
  fees?: string;
  amount?: number | string;
  entryDate?: string;
  comment?: string;
}

// --------------------------------------------------
// Helpers
// --------------------------------------------------

// Date only, read without timezone shifting.
const formatDate = (value?: string) => {
  if (!value) return "–";

  const datePart = String(value).slice(0, 10);
  const parsed = new Date(`${datePart}T00:00:00`);

  if (Number.isNaN(parsed.getTime())) return "–";

  return parsed.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const formatAmount = (value?: number | string) =>
  `${CURRENCY} ${Number(value || 0).toLocaleString("en-US")}`;

const titleCase = (value?: string) =>
  value ? value.charAt(0).toUpperCase() + value.slice(1).toLowerCase() : "";

// --------------------------------------------------
// Small UI pieces
// --------------------------------------------------

const Detail = ({ label, value }: { label: string; value?: ReactNode }) => (
  <div className="min-w-0">
    <dt className="text-xs font-medium text-slate-500">{label}</dt>
    <dd className="mt-1 truncate font-medium text-slate-900">{value || "–"}</dd>
  </div>
);

// --------------------------------------------------
// Page
// --------------------------------------------------

const MoneyReceiptPage = () => {
  const receiptRef = useRef<HTMLElement>(null);

  const params = useParams();
  const id = params?.id as string;

  const { data, isLoading, isError } = useEntryFeesQuery(id);

  const userInfo: any = getUserInfo();

  const receipt = data as EntryFeeData | undefined;

  const handlePrint = useReactToPrint({
    contentRef: receiptRef,
    documentTitle: "Money-Receipt",
    pageStyle: PRINT_PAGE_STYLE,
  });

  // --------------------------------------------------
  // Loading & error states
  // --------------------------------------------------

  if (isLoading) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-3 bg-slate-50">
        <Loader2 size={24} className="animate-spin text-blue-600" aria-hidden="true" />
        <p className="text-sm text-slate-500">Loading receipt…</p>
      </div>
    );
  }

  if (isError || !receipt) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-slate-50 px-4">
        <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-500">
            <FileText size={22} aria-hidden="true" />
          </div>

          <h2 className="mt-4 text-base font-semibold text-slate-900">
            Receipt not found
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            No payment matches this receipt.
          </p>
        </div>
      </div>
    );
  }

  // --------------------------------------------------
  // Page
  // --------------------------------------------------

  const receiptNumber = receipt.id || receipt._id?.slice(-8) || "–";

  return (
    <div className="h-auto w-full bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-3xl space-y-6">
        <header className="flex items-end justify-between gap-4">
          <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
            Money receipt
          </h1>

          <PrintButton handlePrint={handlePrint} />
        </header>

        <article
          ref={receiptRef}
          className="mx-auto w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm print:rounded-none print:border-0 print:shadow-none"
        >
          {/* SCHOOL & RECEIPT NUMBER */}

          <header className="flex flex-col gap-4 border-b border-slate-200 px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div className="flex items-center gap-4">
              <Image
                src={school_logo}
                width={56}
                height={56}
                alt=""
                className="h-14 w-14 shrink-0 object-contain"
                priority
              />

              <div>
                <p className="text-base font-semibold text-slate-900">
                  {SCHOOL_NAME}
                </p>
                <p className="text-xs text-slate-500">{SCHOOL_ADDRESS}</p>
              </div>
            </div>

            <div className="sm:text-right">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                Receipt
              </p>
              <p className="mt-1 text-sm font-semibold tabular-nums text-slate-900">
                No. {receiptNumber}
              </p>
            </div>
          </header>

          {/* DETAILS */}

          <div className="px-6 py-6 sm:px-8">
            <dl className="grid grid-cols-1 gap-x-8 gap-y-5 text-sm sm:grid-cols-3">
              <Detail label="Student name" value={receipt.name} />
              <Detail label="Class" value={receipt.admission} />
              <Detail label="Roll number" value={receipt.roll} />
              <Detail label="Fee type" value={titleCase(receipt.feesType)} />
              <Detail label="Fee category" value={receipt.fees} />
              <Detail label="Payment date" value={formatDate(receipt.entryDate)} />
            </dl>

            {/* AMOUNT */}

            <div className="mt-8 flex items-center justify-between rounded-xl bg-slate-50 px-6 py-5">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                  Amount paid
                </p>
                <p className="mt-1 text-3xl font-semibold tracking-tight tabular-nums text-slate-900">
                  {formatAmount(receipt.amount)}
                </p>
              </div>

              <span className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-200 print:bg-transparent print:px-0 print:ring-0">
                Paid
              </span>
            </div>

            {receipt.comment && (
              <div className="mt-6">
                <p className="text-xs font-medium text-slate-500">Comment</p>
                <p className="mt-1 text-sm text-slate-700">{receipt.comment}</p>
              </div>
            )}
          </div>

          {/* SIGNATURE */}

          <footer className="grid grid-cols-1 items-end gap-6 border-t border-slate-200 px-6 pb-6 pt-12 sm:grid-cols-2 sm:px-8">
            <div className="border-t border-slate-400 pt-2 text-center text-xs text-slate-600">
              Authorised signature
            </div>

            <p className="text-center text-xs text-slate-500 sm:text-right">
              Created by {userInfo?.id || "useristrator"}
            </p>
          </footer>
        </article>
      </div>
    </div>
  );
};

export default MoneyReceiptPage;
