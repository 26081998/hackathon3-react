"use client";

import { useState, useTransition } from "react";
import {
  complaintTemplates,
  evaluationSnapshot,
  getTicketById,
  inferTicketFromComplaint,
  sampleTickets,
  type TicketRecord,
} from "@/lib/support-agent-data";

function severityTone(severity: TicketRecord["severity"]) {
  if (severity === "High") {
    return "bg-rose-100 text-rose-700 ring-1 ring-inset ring-rose-200";
  }

  if (severity === "Medium") {
    return "bg-amber-100 text-amber-700 ring-1 ring-inset ring-amber-200";
  }

  return "bg-emerald-100 text-emerald-700 ring-1 ring-inset ring-emerald-200";
}

function statusTone(status: TicketRecord["status"]) {
  if (status === "Actioned") {
    return "bg-emerald-500 text-white";
  }

  if (status === "Ready to resolve") {
    return "bg-slate-900 text-white";
  }

  return "bg-white/70 text-slate-700 ring-1 ring-inset ring-slate-200";
}

function actionTone(action: TicketRecord["recommendedAction"]["kind"]) {
  if (action === "Auto-resolve") {
    return "bg-emerald-100 text-emerald-700";
  }

  if (action === "Escalate") {
    return "bg-rose-100 text-rose-700";
  }

  return "bg-amber-100 text-amber-700";
}

export function ComplaintResolutionWorkbench() {
  const [selectedTicketId, setSelectedTicketId] = useState(sampleTickets[0]?.id ?? "");
  const [complaintInput, setComplaintInput] = useState(
    sampleTickets[0]?.complaint ?? "",
  );
  const [analysisTicketId, setAnalysisTicketId] = useState(sampleTickets[0]?.id ?? "");
  const [actionedTickets, setActionedTickets] = useState<Record<string, string>>({});
  const [isPending, startTransition] = useTransition();

  const selectedTicket = getTicketById(selectedTicketId) ?? sampleTickets[0];
  const resolvedTicket = getTicketById(analysisTicketId) ?? selectedTicket;
  const actionedAt = resolvedTicket ? actionedTickets[resolvedTicket.id] : undefined;

  function pickTicket(ticket: TicketRecord) {
    setSelectedTicketId(ticket.id);
    setComplaintInput(ticket.complaint);
    setAnalysisTicketId(ticket.id);
  }

  function runAgent() {
    startTransition(() => {
      const inferredTicket = inferTicketFromComplaint(complaintInput) ?? selectedTicket;
      setAnalysisTicketId(inferredTicket.id);
      setSelectedTicketId(inferredTicket.id);
    });
  }

  function triggerAction(ticket: TicketRecord) {
    setActionedTickets((current) => ({
      ...current,
      [ticket.id]: new Date().toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    }));
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(245,158,11,0.14),_transparent_28%),radial-gradient(circle_at_top_right,_rgba(14,165,233,0.16),_transparent_26%),linear-gradient(180deg,_#fffdf8_0%,_#f4f1ea_100%)] text-slate-900">
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 py-8 sm:px-8 lg:px-10">
        <div className="overflow-hidden rounded-[32px] border border-white/70 bg-white/80 p-6 shadow-[0_24px_80px_rgba(15,23,42,0.08)] backdrop-blur sm:p-8">
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white">
                Zero-Touch Customer Issue Resolution Agent
              </div>
              <div className="space-y-4">
                <p className="max-w-2xl text-sm font-semibold uppercase tracking-[0.28em] text-amber-700">
                  PS 05 Hackathon Prototype
                </p>
                <h1 className="max-w-3xl font-[family-name:var(--font-manrope)] text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
                  Complaint in, root cause out, customer update ready in minutes.
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-slate-600">
                  This demo maps a support complaint to transactions and system
                  events, classifies the likely failure reason, triggers the
                  next corrective action, and drafts a plain-language response
                  for the customer.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-3xl bg-slate-950 p-5 text-white">
                  <p className="text-sm uppercase tracking-[0.2em] text-slate-300">
                    Tickets Evaluated
                  </p>
                  <p className="mt-3 text-3xl font-semibold">
                    {evaluationSnapshot.ticketsReviewed}
                  </p>
                  <p className="mt-2 text-sm text-slate-300">
                    Real support tickets from last month
                  </p>
                </div>
                <div className="rounded-3xl bg-amber-50 p-5 ring-1 ring-inset ring-amber-100">
                  <p className="text-sm uppercase tracking-[0.2em] text-amber-700">
                    Diagnosis Accuracy
                  </p>
                  <p className="mt-3 text-3xl font-semibold text-slate-950">
                    {evaluationSnapshot.diagnosisAccuracy}
                  </p>
                  <p className="mt-2 text-sm text-slate-600">
                    Across bank, mandate, and AMC failures
                  </p>
                </div>
                <div className="rounded-3xl bg-sky-50 p-5 ring-1 ring-inset ring-sky-100">
                  <p className="text-sm uppercase tracking-[0.2em] text-sky-700">
                    Auto-resolved
                  </p>
                  <p className="mt-3 text-3xl font-semibold text-slate-950">
                    {evaluationSnapshot.autoResolved}
                  </p>
                  <p className="mt-2 text-sm text-slate-600">
                    Retry, mandate refresh, or retrigger actioned
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-[28px] bg-slate-950 p-6 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-400">
                    Operating Loop
                  </p>
                  <h2 className="mt-2 font-[family-name:var(--font-manrope)] text-2xl font-semibold">
                    Agent workflow
                  </h2>
                </div>
                <div className="rounded-full bg-emerald-400/15 px-3 py-1 text-sm font-medium text-emerald-300">
                  Live demo
                </div>
              </div>
              <div className="mt-6 space-y-4">
                {[
                  "Parse complaint, customer ID, SIP ref, and payment hints",
                  "Pull matching order, UPI mandate, bank callback, and AMC events",
                  "Infer root cause and recommend corrective path with confidence",
                  "Execute retry or re-trigger where policy allows",
                  "Draft the customer-facing update in simple language",
                ].map((step, index) => (
                  <div
                    key={step}
                    className="flex gap-4 rounded-2xl border border-white/10 bg-white/5 p-4"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-sm font-semibold text-amber-300">
                      0{index + 1}
                    </div>
                    <p className="text-sm leading-7 text-slate-200">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[320px_minmax(0,1fr)]">
          <aside className="overflow-hidden rounded-[28px] border border-slate-200 bg-white/85 shadow-[0_18px_60px_rgba(15,23,42,0.08)]">
            <div className="border-b border-slate-200 px-5 py-4">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">
                Last Month Queue
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-manrope)] text-2xl font-semibold text-slate-950">
                Sample tickets
              </h2>
            </div>
            <div className="space-y-3 p-4">
              {sampleTickets.map((ticket) => {
                const isActive = ticket.id === selectedTicketId;
                const isActioned = Boolean(actionedTickets[ticket.id]);

                return (
                  <button
                    key={ticket.id}
                    type="button"
                    onClick={() => pickTicket(ticket)}
                    className={`w-full rounded-3xl p-4 text-left transition ${
                      isActive
                        ? "bg-slate-950 text-white shadow-lg"
                        : "bg-slate-50 text-slate-900 hover:bg-slate-100"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs uppercase tracking-[0.22em] opacity-70">
                          {ticket.id}
                        </p>
                        <h3 className="mt-2 text-lg font-semibold">
                          {ticket.customerName}
                        </h3>
                      </div>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          isActive
                            ? "bg-white/10 text-white"
                            : severityTone(ticket.severity)
                        }`}
                      >
                        {ticket.severity}
                      </span>
                    </div>
                    <p
                      className={`mt-3 line-clamp-3 text-sm leading-6 ${
                        isActive ? "text-slate-300" : "text-slate-600"
                      }`}
                    >
                      {ticket.complaint}
                    </p>
                    <div className="mt-4 flex items-center justify-between text-xs">
                      <span
                        className={`rounded-full px-3 py-1 font-medium ${
                          isActioned
                            ? "bg-emerald-400/20 text-emerald-300"
                            : isActive
                              ? "bg-white/10 text-slate-200"
                              : "bg-white text-slate-600 ring-1 ring-inset ring-slate-200"
                        }`}
                      >
                        {isActioned ? "Auto-resolved" : ticket.status}
                      </span>
                      <span className={isActive ? "text-slate-400" : "text-slate-500"}>
                        {ticket.channel}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </aside>

          <section className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
              <div className="rounded-[28px] border border-slate-200 bg-white/85 p-5 shadow-[0_18px_60px_rgba(15,23,42,0.08)]">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm uppercase tracking-[0.24em] text-slate-500">
                      Intake
                    </p>
                    <h2 className="mt-2 font-[family-name:var(--font-manrope)] text-2xl font-semibold text-slate-950">
                      Complaint to investigate
                    </h2>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {complaintTemplates.map((template) => (
                      <button
                        key={template.label}
                        type="button"
                        onClick={() => setComplaintInput(template.value)}
                        className="rounded-full bg-amber-50 px-3 py-2 text-sm font-medium text-amber-800 ring-1 ring-inset ring-amber-100 transition hover:bg-amber-100"
                      >
                        {template.label}
                      </button>
                    ))}
                  </div>
                </div>
                <textarea
                  value={complaintInput}
                  onChange={(event) => setComplaintInput(event.target.value)}
                  className="mt-5 min-h-44 w-full rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-4 text-base leading-7 text-slate-800 outline-none transition focus:border-sky-400 focus:bg-white"
                  placeholder="Paste a customer complaint or support note..."
                />
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={runAgent}
                    disabled={isPending}
                    className="rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-wait disabled:bg-slate-700"
                  >
                    {isPending ? "Tracing events..." : "Run resolution agent"}
                  </button>
                  <p className="text-sm leading-6 text-slate-500">
                    The demo matches complaint clues against customer IDs, SIP
                    references, known failure phrases, and event patterns.
                  </p>
                </div>
              </div>

              <div className="rounded-[28px] border border-slate-200 bg-slate-950 p-5 text-white shadow-[0_18px_60px_rgba(15,23,42,0.18)]">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-400">
                  Diagnosis
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <h2 className="font-[family-name:var(--font-manrope)] text-2xl font-semibold">
                    {resolvedTicket.rootCause}
                  </h2>
                  <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-sm font-medium text-emerald-300">
                    {resolvedTicket.confidence}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  {resolvedTicket.diagnosisSummary}
                </p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-3xl bg-white/5 p-4">
                    <p className="text-xs uppercase tracking-[0.22em] text-slate-400">
                      Matched customer
                    </p>
                    <p className="mt-2 text-lg font-semibold">
                      {resolvedTicket.customerName}
                    </p>
                    <p className="mt-1 text-sm text-slate-300">
                      {resolvedTicket.customerId}
                    </p>
                  </div>
                  <div className="rounded-3xl bg-white/5 p-4">
                    <p className="text-xs uppercase tracking-[0.22em] text-slate-400">
                      Recommended action
                    </p>
                    <p className="mt-2 text-lg font-semibold">
                      {resolvedTicket.recommendedAction.label}
                    </p>
                    <p className="mt-1 text-sm text-slate-300">
                      {resolvedTicket.recommendedAction.kind}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-[1fr_0.92fr]">
              <div className="rounded-[28px] border border-slate-200 bg-white/85 p-5 shadow-[0_18px_60px_rgba(15,23,42,0.08)]">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm uppercase tracking-[0.24em] text-slate-500">
                      Evidence graph
                    </p>
                    <h2 className="mt-2 font-[family-name:var(--font-manrope)] text-2xl font-semibold text-slate-950">
                      Transaction and event trail
                    </h2>
                  </div>
                  <span
                    className={`rounded-full px-4 py-2 text-sm font-semibold ${statusTone(
                      actionedAt ? "Actioned" : resolvedTicket.status,
                    )}`}
                  >
                    {actionedAt ? `Actioned at ${actionedAt}` : resolvedTicket.status}
                  </span>
                </div>
                <div className="mt-6 space-y-4">
                  {resolvedTicket.events.map((event) => (
                    <div
                      key={event.title}
                      className="grid gap-3 rounded-3xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-[140px_minmax(0,1fr)_auto]"
                    >
                      <div>
                        <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                          {event.time}
                        </p>
                        <p className="mt-2 text-sm font-semibold text-slate-900">
                          {event.system}
                        </p>
                      </div>
                      <div>
                        <p className="text-base font-semibold text-slate-950">
                          {event.title}
                        </p>
                        <p className="mt-1 text-sm leading-6 text-slate-600">
                          {event.description}
                        </p>
                      </div>
                      <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-600 ring-1 ring-inset ring-slate-200">
                        {event.code}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                <div className="rounded-[28px] border border-slate-200 bg-white/85 p-5 shadow-[0_18px_60px_rgba(15,23,42,0.08)]">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-sm uppercase tracking-[0.24em] text-slate-500">
                        Action center
                      </p>
                      <h2 className="mt-2 font-[family-name:var(--font-manrope)] text-2xl font-semibold text-slate-950">
                        Recommended next step
                      </h2>
                    </div>
                    <span
                      className={`rounded-full px-3 py-2 text-sm font-semibold ${actionTone(
                        resolvedTicket.recommendedAction.kind,
                      )}`}
                    >
                      {resolvedTicket.recommendedAction.kind}
                    </span>
                  </div>
                  <p className="mt-4 text-base leading-7 text-slate-700">
                    {resolvedTicket.recommendedAction.details}
                  </p>
                  <button
                    type="button"
                    onClick={() => triggerAction(resolvedTicket)}
                    className="mt-5 rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600"
                  >
                    {actionedAt ? "Action executed" : resolvedTicket.recommendedAction.cta}
                  </button>
                  <div className="mt-5 rounded-3xl bg-slate-50 p-4">
                    <p className="text-xs uppercase tracking-[0.22em] text-slate-500">
                      Resolution note
                    </p>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {actionedAt
                        ? `The agent completed the corrective action for ${resolvedTicket.id} at ${actionedAt} and updated the queue status.`
                        : "No action taken yet. This is where retry, mandate refresh, or manual escalation would be recorded."}
                    </p>
                  </div>
                </div>

                <div className="rounded-[28px] border border-slate-200 bg-[linear-gradient(180deg,_#0f172a_0%,_#172554_100%)] p-5 text-white shadow-[0_18px_60px_rgba(15,23,42,0.18)]">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-400">
                    Customer response
                  </p>
                  <h2 className="mt-2 font-[family-name:var(--font-manrope)] text-2xl font-semibold">
                    Plain-language draft
                  </h2>
                  <p className="mt-4 whitespace-pre-line text-sm leading-7 text-slate-200">
                    {resolvedTicket.customerReply}
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
