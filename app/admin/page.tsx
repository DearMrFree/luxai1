"use client";

import { useState, useEffect, useCallback, useMemo } from "react";

interface Lead {
  id: string;
  type: "contact" | "quote";
  status: "new" | "contacted" | "in-progress" | "closed" | "won";
  createdAt: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service?: string;
  services?: string[];
  timeline?: string;
  details?: string;
  propertyType?: string;
  urgency?: string;
  total?: number;
  address?: string;
  breakdown?: { service: string; price: number }[];
  notes?: string;
}

interface Stats {
  total: number;
  new: number;
  contacted: number;
  inProgress: number;
  closed: number;
  won: number;
  contacts: number;
  quotes: number;
}

const STATUS_COLORS: Record<string, string> = {
  new: "bg-blue-500/20 text-blue-300 border-blue-500/30",
  contacted: "bg-amber-500/20 text-amber-300 border-amber-500/30",
  "in-progress": "bg-purple-500/20 text-purple-300 border-purple-500/30",
  closed: "bg-gray-500/20 text-gray-400 border-gray-500/30",
  won: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
};

const STATUS_LABELS: Record<string, string> = {
  new: "New",
  contacted: "Contacted",
  "in-progress": "In Progress",
  closed: "Closed",
  won: "Won",
};

const PIPELINE_STAGES = ["new", "contacted", "in-progress", "won", "closed"] as const;

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(dateStr).toLocaleDateString();
}

function buildWhatsAppUrl(lead: Lead): string {
  const name = lead.name.split(" ")[0];
  const msg = `Hi ${name}, this is AI1 following up on your ${lead.type === "quote" ? "quote request" : "inquiry"} for ${lead.service || lead.services?.join(", ") || "our services"}. How can we help you today?`;
  return `https://wa.me/${lead.phone?.replace(/\D/g, "")}?text=${encodeURIComponent(msg)}`;
}

export default function AdminPage() {
  const [token, setToken] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(false);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [filter, setFilter] = useState<string>("all");
  const [error, setError] = useState("");
  const [view, setView] = useState<"list" | "pipeline">("list");

  const fetchLeads = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/leads", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Unauthorized");
      const data = await res.json();
      setLeads(data.leads || []);
      setStats(data.stats || null);
      setError("");
    } catch {
      setError("Failed to fetch leads. Check your access token.");
      setLeads([]);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    if (isAuthenticated) fetchLeads();
  }, [isAuthenticated, fetchLeads]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (token.trim()) setIsAuthenticated(true);
  };

  const updateStatus = async (leadId: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/admin/leads/${leadId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        fetchLeads();
        if (selectedLead?.id === leadId) {
          setSelectedLead({ ...selectedLead, status: newStatus as Lead["status"] });
        }
      }
    } catch {
      console.error("Failed to update status");
    }
  };

  const filteredLeads = leads.filter((lead) => {
    if (filter === "all") return true;
    if (filter === "contact" || filter === "quote") return lead.type === filter;
    return lead.status === filter;
  });

  const metrics = useMemo(() => {
    if (!stats || leads.length === 0) return null;
    const totalRevenue = leads
      .filter((l) => l.status === "won" && l.total)
      .reduce((sum, l) => sum + (l.total || 0), 0);
    const pipelineValue = leads
      .filter((l) => l.status !== "closed" && l.status !== "won" && l.total)
      .reduce((sum, l) => sum + (l.total || 0), 0);
    const conversionRate = stats.total > 0 ? Math.round((stats.won / stats.total) * 100) : 0;
    const avgDealSize = stats.quotes > 0
      ? Math.round(leads.filter((l) => l.total).reduce((s, l) => s + (l.total || 0), 0) / leads.filter((l) => l.total).length)
      : 0;

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayLeads = leads.filter((l) => new Date(l.createdAt) >= today).length;
    const thisWeek = new Date(today);
    thisWeek.setDate(thisWeek.getDate() - 7);
    const weekLeads = leads.filter((l) => new Date(l.createdAt) >= thisWeek).length;

    return { totalRevenue, pipelineValue, conversionRate, avgDealSize, todayLeads, weekLeads };
  }, [stats, leads]);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#0f0f0d] flex items-center justify-center p-6">
        <div className="w-full max-w-sm">
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-[#2a2a22] to-[#1a1a16] border border-[#3a3a30] mb-6 shadow-lg shadow-black/30">
              <span className="text-[#c8b970] font-serif text-2xl font-bold">AI1</span>
            </div>
            <h1 className="text-3xl font-serif text-[#e8e7e1]">Command Center</h1>
            <p className="text-sm text-[#6a6a5e] mt-2">AI1 Lead Management & Analytics</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs text-[#6a6a5e] uppercase tracking-wider mb-2">Access Token</label>
              <input
                type="password"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder="Enter your admin token"
                className="w-full px-4 py-3.5 bg-[#1a1a16] border border-[#2a2a22] rounded-xl text-[#e8e7e1] placeholder-[#4a4a3e] focus:outline-none focus:border-[#c8b970]/50 focus:ring-1 focus:ring-[#c8b970]/20 transition-all"
                autoFocus
              />
            </div>
            <button
              type="submit"
              className="w-full py-3.5 bg-gradient-to-r from-[#c8b970] to-[#a09040] text-[#1a1a16] rounded-xl font-semibold hover:from-[#d8c980] hover:to-[#b0a050] transition-all shadow-lg shadow-[#c8b970]/10"
            >
              Access Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0f0f0d] text-[#e8e7e1]">
      {/* Header */}
      <header className="border-b border-[#1e1e18] bg-[#0f0f0d]/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-[1400px] mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#c8b970] to-[#a09040] flex items-center justify-center shadow-md shadow-[#c8b970]/10">
              <span className="text-[#1a1a16] font-serif text-xs font-bold">AI1</span>
            </div>
            <div>
              <h1 className="text-sm font-semibold">Command Center</h1>
              <p className="text-[10px] text-[#5a5a4e]">Lead Management & Analytics</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center bg-[#1a1a16] border border-[#2a2a22] rounded-lg overflow-hidden mr-2">
              <button
                onClick={() => setView("list")}
                className={`px-3 py-1.5 text-xs transition-colors ${view === "list" ? "bg-[#2a2a22] text-[#e8e7e1]" : "text-[#6a6a5e] hover:text-[#e8e7e1]"}`}
              >
                List
              </button>
              <button
                onClick={() => setView("pipeline")}
                className={`px-3 py-1.5 text-xs transition-colors ${view === "pipeline" ? "bg-[#2a2a22] text-[#e8e7e1]" : "text-[#6a6a5e] hover:text-[#e8e7e1]"}`}
              >
                Pipeline
              </button>
            </div>
            <button
              onClick={fetchLeads}
              className="p-2 text-sm bg-[#1a1a16] border border-[#2a2a22] rounded-lg hover:bg-[#2a2a22] transition-colors"
              title="Refresh"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </button>
            <a href="/" className="p-2 text-sm text-[#6a6a5e] hover:text-[#e8e7e1] transition-colors" title="View site">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
        </div>
      </header>

      <div className="max-w-[1400px] mx-auto px-6 py-6">
        {error && (
          <div className="mb-6 p-4 bg-red-900/20 border border-red-800/30 rounded-xl text-red-300 text-sm">
            {error}
          </div>
        )}

        {/* Metrics Row */}
        {stats && metrics && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
            <MetricCard label="Total Leads" value={stats.total} icon="📊" />
            <MetricCard label="New Today" value={metrics.todayLeads} icon="🔥" accent />
            <MetricCard label="This Week" value={metrics.weekLeads} icon="📈" />
            <MetricCard label="Pipeline Value" value={`$${metrics.pipelineValue.toLocaleString()}`} icon="💰" />
            <MetricCard label="Won Revenue" value={`$${metrics.totalRevenue.toLocaleString()}`} icon="🏆" accent />
            <MetricCard label="Conversion" value={`${metrics.conversionRate}%`} icon="🎯" />
          </div>
        )}

        {/* Status Distribution Bar */}
        {stats && stats.total > 0 && (
          <div className="mb-6 bg-[#1a1a16] border border-[#2a2a22] rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-[#6a6a5e] uppercase tracking-wider">Lead Pipeline</span>
              <div className="flex items-center gap-4">
                {PIPELINE_STAGES.map((stage) => {
                  const count = leads.filter((l) => l.status === stage).length;
                  if (count === 0) return null;
                  return (
                    <div key={stage} className="flex items-center gap-1.5">
                      <div className={`w-2 h-2 rounded-full ${stage === "new" ? "bg-blue-400" : stage === "contacted" ? "bg-amber-400" : stage === "in-progress" ? "bg-purple-400" : stage === "won" ? "bg-emerald-400" : "bg-gray-500"}`} />
                      <span className="text-[10px] text-[#8a8872]">{STATUS_LABELS[stage]} ({count})</span>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="flex h-3 rounded-full overflow-hidden bg-[#2a2a22]">
              {PIPELINE_STAGES.map((stage) => {
                const count = leads.filter((l) => l.status === stage).length;
                const pct = (count / stats.total) * 100;
                if (pct === 0) return null;
                const colors: Record<string, string> = {
                  new: "bg-blue-500",
                  contacted: "bg-amber-500",
                  "in-progress": "bg-purple-500",
                  won: "bg-emerald-500",
                  closed: "bg-gray-600",
                };
                return (
                  <div
                    key={stage}
                    className={`${colors[stage]} transition-all`}
                    style={{ width: `${pct}%` }}
                    title={`${STATUS_LABELS[stage]}: ${count}`}
                  />
                );
              })}
            </div>
          </div>
        )}

        {/* Pipeline View */}
        {view === "pipeline" && (
          <div className="grid grid-cols-5 gap-3 mb-6">
            {PIPELINE_STAGES.map((stage) => {
              const stageLeads = leads.filter((l) => l.status === stage);
              const stageColors: Record<string, string> = {
                new: "border-blue-500/30",
                contacted: "border-amber-500/30",
                "in-progress": "border-purple-500/30",
                won: "border-emerald-500/30",
                closed: "border-gray-600/30",
              };
              return (
                <div key={stage} className={`bg-[#1a1a16] border ${stageColors[stage]} rounded-xl overflow-hidden`}>
                  <div className="p-3 border-b border-[#2a2a22]">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#e8e7e1]">{STATUS_LABELS[stage]}</span>
                      <span className="text-[10px] bg-[#2a2a22] text-[#8a8872] px-2 py-0.5 rounded-full">{stageLeads.length}</span>
                    </div>
                  </div>
                  <div className="p-2 space-y-2 max-h-[60vh] overflow-y-auto">
                    {stageLeads.map((lead) => (
                      <button
                        key={lead.id}
                        onClick={() => setSelectedLead(lead)}
                        className="w-full text-left p-3 bg-[#0f0f0d] border border-[#2a2a22] rounded-lg hover:border-[#3a3a30] transition-colors"
                      >
                        <p className="text-xs font-medium text-[#e8e7e1] truncate">{lead.name}</p>
                        <p className="text-[10px] text-[#6a6a5e] mt-0.5 truncate">{lead.service || lead.services?.join(", ")}</p>
                        {lead.total && (
                          <p className="text-[10px] text-emerald-400 font-medium mt-1">${lead.total.toLocaleString()}</p>
                        )}
                        <p className="text-[9px] text-[#4a4a3e] mt-1">{timeAgo(lead.createdAt)}</p>
                      </button>
                    ))}
                    {stageLeads.length === 0 && (
                      <p className="text-[10px] text-[#4a4a3e] text-center py-4">No leads</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* List View */}
        {view === "list" && (
          <>
            {/* Filter Tabs */}
            <div className="flex items-center gap-1.5 mb-4 overflow-x-auto pb-2">
              {[
                { key: "all", label: "All", count: stats?.total },
                { key: "new", label: "New", count: stats?.new },
                { key: "contacted", label: "Contacted", count: stats?.contacted },
                { key: "in-progress", label: "In Progress", count: stats?.inProgress },
                { key: "won", label: "Won", count: stats?.won },
                { key: "closed", label: "Closed", count: stats?.closed },
                { key: "contact", label: "Contacts", count: stats?.contacts },
                { key: "quote", label: "Quotes", count: stats?.quotes },
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setFilter(tab.key)}
                  className={`px-3 py-1.5 text-xs rounded-lg whitespace-nowrap transition-all flex items-center gap-1.5 ${
                    filter === tab.key
                      ? "bg-[#c8b970]/20 text-[#c8b970] border border-[#c8b970]/30"
                      : "bg-[#1a1a16] text-[#6a6a5e] hover:text-[#e8e7e1] border border-transparent"
                  }`}
                >
                  {tab.label}
                  {tab.count !== undefined && tab.count > 0 && (
                    <span className="text-[10px] opacity-60">{tab.count}</span>
                  )}
                </button>
              ))}
            </div>

            {/* Leads Table + Detail Panel */}
            <div className="flex gap-4">
              <div className={`${selectedLead ? "w-[45%]" : "w-full"} transition-all`}>
                {loading ? (
                  <div className="text-center py-16 text-[#6a6a5e]">
                    <svg className="w-8 h-8 mx-auto mb-4 animate-spin text-[#c8b970]" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Loading leads...
                  </div>
                ) : filteredLeads.length === 0 ? (
                  <div className="text-center py-16 bg-[#1a1a16] border border-[#2a2a22] rounded-xl">
                    <div className="text-4xl mb-4">📭</div>
                    <p className="text-[#6a6a5e] text-sm">No leads yet</p>
                    <p className="text-[#4a4a3e] text-xs mt-1">Leads appear when clients submit forms on your site.</p>
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    {filteredLeads.map((lead) => (
                      <button
                        key={lead.id}
                        onClick={() => setSelectedLead(lead)}
                        className={`w-full text-left p-4 rounded-xl border transition-all ${
                          selectedLead?.id === lead.id
                            ? "bg-[#1e1e18] border-[#c8b970]/30 shadow-md shadow-[#c8b970]/5"
                            : "bg-[#1a1a16] border-[#2a2a22] hover:border-[#3a3a30] hover:bg-[#1e1e18]"
                        }`}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-medium text-sm text-[#e8e7e1] truncate">{lead.name}</span>
                              <span className={`inline-flex px-2 py-0.5 rounded-md text-[10px] font-medium border ${STATUS_COLORS[lead.status]}`}>
                                {STATUS_LABELS[lead.status]}
                              </span>
                            </div>
                            <div className="flex items-center gap-3 text-xs text-[#6a6a5e]">
                              <span className={`inline-flex items-center gap-1 ${lead.type === "quote" ? "text-emerald-400" : "text-blue-400"}`}>
                                {lead.type === "quote" ? "💰" : "📩"} {lead.type === "quote" ? "Quote" : "Contact"}
                              </span>
                              <span className="truncate">{lead.email}</span>
                              {lead.total && <span className="text-emerald-400 font-semibold">${lead.total.toLocaleString()}</span>}
                            </div>
                            <p className="text-[11px] text-[#4a4a3e] mt-1 truncate">
                              {lead.service || lead.services?.join(", ")}
                            </p>
                          </div>
                          <span className="text-[10px] text-[#4a4a3e] whitespace-nowrap ml-3">{timeAgo(lead.createdAt)}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Detail Panel */}
              {selectedLead && (
                <div className="w-[55%] bg-[#1a1a16] border border-[#2a2a22] rounded-xl overflow-hidden sticky top-16 self-start max-h-[calc(100vh-100px)]">
                  <div className="p-5 border-b border-[#2a2a22] flex items-start justify-between bg-gradient-to-r from-[#1e1e18] to-[#1a1a16]">
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <h2 className="text-lg font-serif">{selectedLead.name}</h2>
                        <span className={`inline-flex px-2 py-0.5 rounded-md text-[10px] font-medium border ${STATUS_COLORS[selectedLead.status]}`}>
                          {STATUS_LABELS[selectedLead.status]}
                        </span>
                      </div>
                      <p className="text-xs text-[#6a6a5e]">
                        {selectedLead.type === "quote" ? "💰 Quote Request" : "📩 Contact Form"} • {new Date(selectedLead.createdAt).toLocaleString()}
                      </p>
                    </div>
                    <button
                      onClick={() => setSelectedLead(null)}
                      className="text-[#6a6a5e] hover:text-[#e8e7e1] transition-colors p-1"
                    >
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>

                  <div className="p-5 space-y-5 overflow-y-auto max-h-[calc(100vh-220px)]">
                    {/* Status Pipeline */}
                    <div>
                      <label className="block text-[10px] text-[#6a6a5e] uppercase tracking-wider mb-2">Status</label>
                      <div className="flex gap-1.5">
                        {PIPELINE_STAGES.map((s) => (
                          <button
                            key={s}
                            onClick={() => updateStatus(selectedLead.id, s)}
                            className={`flex-1 px-2 py-2 text-[10px] rounded-lg border transition-all font-medium ${
                              selectedLead.status === s
                                ? STATUS_COLORS[s]
                                : "bg-[#0f0f0d] border-[#2a2a22] text-[#6a6a5e] hover:text-[#e8e7e1] hover:border-[#3a3a30]"
                            }`}
                          >
                            {STATUS_LABELS[s]}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="grid grid-cols-3 gap-2">
                      {selectedLead.phone && (
                        <a
                          href={buildWhatsAppUrl(selectedLead)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex flex-col items-center gap-1.5 p-3 bg-[#25D366]/10 border border-[#25D366]/20 rounded-lg hover:bg-[#25D366]/20 transition-colors"
                        >
                          <svg className="w-5 h-5 text-[#25D366]" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                            <path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492l4.632-1.467A11.943 11.943 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818c-2.168 0-4.186-.586-5.93-1.608l-.425-.253-2.744.869.884-2.686-.278-.441A9.788 9.788 0 012.182 12c0-5.416 4.402-9.818 9.818-9.818S21.818 6.584 21.818 12 17.416 21.818 12 21.818z"/>
                          </svg>
                          <span className="text-[10px] text-[#25D366] font-medium">WhatsApp</span>
                        </a>
                      )}
                      <a
                        href={`mailto:${selectedLead.email}?subject=Re: Your AI1 ${selectedLead.type === "quote" ? "Quote" : "Inquiry"}&body=Hi ${selectedLead.name.split(" ")[0]},%0A%0AThank you for reaching out to AI1. `}
                        className="flex flex-col items-center gap-1.5 p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg hover:bg-blue-500/20 transition-colors"
                      >
                        <svg className="w-5 h-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        <span className="text-[10px] text-blue-400 font-medium">Email</span>
                      </a>
                      {selectedLead.phone && (
                        <a
                          href={`tel:${selectedLead.phone}`}
                          className="flex flex-col items-center gap-1.5 p-3 bg-[#c8b970]/10 border border-[#c8b970]/20 rounded-lg hover:bg-[#c8b970]/20 transition-colors"
                        >
                          <svg className="w-5 h-5 text-[#c8b970]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                          </svg>
                          <span className="text-[10px] text-[#c8b970] font-medium">Call</span>
                        </a>
                      )}
                    </div>

                    {/* Contact Info */}
                    <div>
                      <h3 className="text-[10px] text-[#6a6a5e] uppercase tracking-wider mb-2">Contact</h3>
                      <div className="bg-[#0f0f0d] rounded-lg p-3 space-y-2">
                        <DetailRow icon="📧" label="Email" value={selectedLead.email} href={`mailto:${selectedLead.email}`} />
                        {selectedLead.phone && <DetailRow icon="📞" label="Phone" value={selectedLead.phone} href={`tel:${selectedLead.phone}`} />}
                        {selectedLead.company && <DetailRow icon="🏢" label="Company" value={selectedLead.company} />}
                        {selectedLead.address && <DetailRow icon="📍" label="Address" value={selectedLead.address} />}
                      </div>
                    </div>

                    {/* Service Details */}
                    <div>
                      <h3 className="text-[10px] text-[#6a6a5e] uppercase tracking-wider mb-2">Service</h3>
                      <div className="bg-[#0f0f0d] rounded-lg p-3 space-y-2">
                        {selectedLead.service && <DetailRow icon="🔧" label="Service" value={selectedLead.service} />}
                        {selectedLead.services && selectedLead.services.length > 0 && (
                          <div className="flex gap-2 flex-wrap">
                            {selectedLead.services.map((s, i) => (
                              <span key={i} className="text-[10px] px-2 py-1 bg-[#1a1a16] border border-[#2a2a22] rounded text-[#c8c7b8]">{s}</span>
                            ))}
                          </div>
                        )}
                        {selectedLead.propertyType && <DetailRow icon="🏠" label="Property" value={selectedLead.propertyType} />}
                        {selectedLead.urgency && <DetailRow icon="⏰" label="Urgency" value={selectedLead.urgency} />}
                        {selectedLead.timeline && <DetailRow icon="📅" label="Timeline" value={selectedLead.timeline} />}
                      </div>
                    </div>

                    {/* Quote Breakdown */}
                    {selectedLead.breakdown && selectedLead.breakdown.length > 0 && (
                      <div>
                        <h3 className="text-[10px] text-[#6a6a5e] uppercase tracking-wider mb-2">Quote</h3>
                        <div className="bg-[#0f0f0d] rounded-lg overflow-hidden">
                          {selectedLead.breakdown.map((item, i) => (
                            <div key={i} className="flex justify-between items-center px-3 py-2.5 border-b border-[#1e1e18] last:border-b-0">
                              <span className="text-xs text-[#c8c7b8]">{item.service}</span>
                              <span className="text-xs text-[#e8e7e1] font-medium">${item.price.toLocaleString()}</span>
                            </div>
                          ))}
                          {selectedLead.total && (
                            <div className="flex justify-between items-center px-3 py-3 bg-gradient-to-r from-emerald-500/10 to-emerald-500/5 border-t border-emerald-500/20">
                              <span className="text-xs font-semibold text-emerald-300">Total Estimate</span>
                              <span className="text-base font-bold text-emerald-300">${selectedLead.total.toLocaleString()}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Details */}
                    {selectedLead.details && (
                      <div>
                        <h3 className="text-[10px] text-[#6a6a5e] uppercase tracking-wider mb-2">Notes</h3>
                        <p className="text-xs text-[#c8c7b8] bg-[#0f0f0d] rounded-lg p-3 leading-relaxed">{selectedLead.details}</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function MetricCard({ label, value, icon, accent }: { label: string; value: string | number; icon: string; accent?: boolean }) {
  return (
    <div className={`rounded-xl p-4 border transition-all ${accent ? "bg-[#c8b970]/5 border-[#c8b970]/20" : "bg-[#1a1a16] border-[#2a2a22]"}`}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-[10px] text-[#6a6a5e] uppercase tracking-wider">{label}</span>
        <span className="text-sm">{icon}</span>
      </div>
      <p className={`text-xl font-serif ${accent ? "text-[#c8b970]" : "text-[#e8e7e1]"}`}>{value}</p>
    </div>
  );
}

function DetailRow({ icon, label, value, href }: { icon: string; label: string; value: string; href?: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs">{icon}</span>
      <span className="text-[10px] text-[#6a6a5e] w-16">{label}</span>
      {href ? (
        <a href={href} className="text-xs text-[#c8b970] hover:underline truncate">{value}</a>
      ) : (
        <span className="text-xs text-[#c8c7b8] capitalize truncate">{value}</span>
      )}
    </div>
  );
}
