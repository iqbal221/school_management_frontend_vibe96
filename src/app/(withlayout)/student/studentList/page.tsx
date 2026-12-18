
"use client";

import PrintButton from "@/components/PrintButton";
import SearchBox from "@/components/SearchBox";
import StudentListByClass from "@/components/StudentListByClass/page";
import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { useReactToPrint } from "react-to-print";
import { ChevronDown, Search } from "lucide-react";

// --------------------------------------------------
// Constants
// --------------------------------------------------

const CLASSES = ["One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

const SELECT_CLASS =
  "h-10 w-full appearance-none rounded-lg border border-slate-300 bg-white px-3 pr-9 text-sm text-slate-900 transition-colors hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100";

// --------------------------------------------------
// Page
// --------------------------------------------------

const StudentListPage = () => {
  const componentRef = useRef(null);

  const [selectedClass, setSelectedClass] = useState("");
  const [activeClass, setActiveClass] = useState("");
  const [query, setQuery] = useState("");

  const handlePrint = useReactToPrint({
    contentRef: componentRef,
    documentTitle: "Student-List",
    onPrintError: (location, error) => {
      console.error(`Print error at ${location}:`, error);
    },
  });

  const handleFind = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setActiveClass(selectedClass);
  };

  return (
    <div className="h-auto w-full bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-7xl space-y-6">
        {/* HEADER */}

        <header className="flex items-end justify-between gap-4">
          <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
            Student list
          </h1>

          <PrintButton handlePrint={handlePrint} />
        </header>

        {/* LIST */}

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {/* Toolbar */}

          <div className="flex flex-col gap-3 border-b border-slate-200 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <form
              onSubmit={handleFind}
              className="flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <div className="relative sm:w-56">
                <select
                  name="admission"
                  aria-label="Class"
                  value={selectedClass}
                  onChange={(e: ChangeEvent<HTMLSelectElement>) =>
                    setSelectedClass(e.target.value)
                  }
                  className={SELECT_CLASS}
                >
                  <option value="">Select class</option>
                  {CLASSES.map((title) => (
                    <option key={title} value={title}>
                      Class {title}
                    </option>
                  ))}
                </select>

                <ChevronDown
                  size={16}
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
              </div>

              <button
                type="submit"
                disabled={!selectedClass}
                className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 ${FOCUS_RING}`}
              >
                <Search size={16} aria-hidden="true" />
                Find students
              </button>
            </form>

            <div className="w-full sm:w-72">
              <SearchBox setQuery={setQuery} />
            </div>
          </div>

          {/* Table */}

          <StudentListByClass
            componentRef={componentRef}
            studentClassTitle={activeClass}
            Query={query}
          />
        </section>
      </div>
    </div>
  );
};

export default StudentListPage;