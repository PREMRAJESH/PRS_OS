"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useOSStore } from "@/store/os-store";
import {
  Globe,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Plus,
  X,
  ExternalLink,
  Zap,
  LayoutGrid,
  Search,
  MoreVertical,
  Lock,
  Loader2,
  Settings,
} from "lucide-react";

interface Tab {
  id: string;
  url: string;
  title: string;
  icon: any;
  isLoading: boolean;
}

const DEFAULT_TABS: Tab[] = [
  {
    id: "new-tab",
    url: "",
    title: "New Tab",
    icon: Globe,
    isLoading: false,
  },
];

export function RuntimeBrowser() {
  const { windows, activeWindow, browserUrl, browserTitle, clearBrowserUrl } = useOSStore();
  const win = windows.find((w) => w.id === activeWindow);

  const [tabs, setTabs] = useState<Tab[]>(DEFAULT_TABS);
  const [activeTabId, setActiveTabId] = useState(DEFAULT_TABS[0].id);
  const [urlInput, setUrlInput] = useState(DEFAULT_TABS[0].url);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 });

  const activeTab = tabs.find((t) => t.id === activeTabId) || tabs[0];

  // Open URL requested from Software Preview in Projects
  useEffect(() => {
    if (!browserUrl) return;
    const newId = `tab-${Date.now()}`;
    const newTab: Tab = {
      id: newId,
      url: browserUrl,
      title: browserTitle || browserUrl,
      icon: Globe,
      isLoading: true,
    };
    setTabs((prev) =>
      prev.length === 1 && !prev[0].url ? [newTab] : [...prev, newTab]
    );
    setActiveTabId(newId);
    setUrlInput(browserUrl);
    clearBrowserUrl();
  }, [browserUrl, browserTitle, clearBrowserUrl]);

  // ResizeObserver to handle real-time iframe resizing and viewport scaling
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new ResizeObserver((entries) => {
      if (!entries || entries.length === 0) return;
      const { width, height } = entries[0].contentRect;
      requestAnimationFrame(() => {
        setDimensions({ width, height });
      });
    });

    observer.observe(container);
    return () => {
      observer.disconnect();
    };
  }, []);

  // Sync with initialQuery from window manager
  useEffect(() => {
    if (
      win?.type === "runtime" &&
      win.initialQuery &&
      win.initialQuery.startsWith("http")
    ) {
      const url = win.initialQuery;
      const existingTab = tabs.find((t) => t.url === url);

      if (existingTab) {
        setActiveTabId(existingTab.id);
      } else {
        const newTab: Tab = {
          id: `tab-${Date.now()}`,
          url,
          title: win.title || "Live Demo",
          icon: Zap,
          isLoading: true,
        };
        setTabs((prev) => [...prev, newTab]);
        setActiveTabId(newTab.id);
      }
    }
  }, [win?.id, win?.initialQuery]);

  useEffect(() => {
    setUrlInput(activeTab.url);
  }, [activeTabId, activeTab.url]);

  const handleRefresh = () => {
    if (iframeRef.current) {
      setTabs((prev) =>
        prev.map((t) => (t.id === activeTabId ? { ...t, isLoading: true } : t)),
      );
      iframeRef.current.src = activeTab.url;
    }
  };

  const onIframeLoad = () => {
    setTabs((prev) =>
      prev.map((t) => (t.id === activeTabId ? { ...t, isLoading: false } : t)),
    );
  };

  const closeTab = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (tabs.length === 1) {
      if (win) useOSStore.getState().closeWindow(win.id);
      return;
    }
    const newTabs = tabs.filter((t) => t.id !== id);
    setTabs(newTabs);
    if (activeTabId === id) {
      setActiveTabId(newTabs[0].id);
    }
  };

  const addTab = () => {
    const newTab: Tab = {
      id: `tab-${Date.now()}`,
      url: "https://google.com",
      title: "New Tab",
      icon: Search,
      isLoading: false,
    };
    setTabs([...tabs, newTab]);
    setActiveTabId(newTab.id);
  };

  return (
    <div
      className="flex h-full text-foreground overflow-hidden font-sans bg-transparent"
    >
      {/* ── Arc-style Sidebar ───────────────── */}
      <motion.aside
        animate={{
          width: isSidebarCollapsed ? 0 : 240,
          opacity: isSidebarCollapsed ? 0 : 1,
        }}
        className="flex flex-col border-r border-hairline bg-window-chrome/40 z-20"
      >
        <div className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-black uppercase tracking-widest text-muted-foreground/40">
              Runtime
            </span>
          </div>
          <button
            onClick={addTab}
            className="p-1.5 rounded-lg hover:bg-foreground/[0.05] text-muted-foreground transition-colors"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-2 space-y-1 custom-scrollbar">
          {tabs.map((tab) => {
            const isActive = tab.id === activeTabId;
            return (
              <div
                key={tab.id}
                role="button"
                tabIndex={0}
                onClick={() => setActiveTabId(tab.id)}
                onKeyDown={(e) => e.key === "Enter" && setActiveTabId(tab.id)}
                className={`
                  w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all group relative cursor-pointer
                  ${
                    isActive
                      ? "bg-foreground/[0.07] text-foreground"
                      : "text-muted-foreground/70 hover:bg-foreground/[0.03] hover:text-foreground"
                  }
                `}
              >
                <div
                  className={`
                  w-6 h-6 rounded-lg flex items-center justify-center shrink-0
                  ${isActive ? "bg-primary/15 text-primary" : "bg-foreground/[0.03] text-muted-foreground/40 group-hover:text-muted-foreground"}
                `}
                >
                  <tab.icon className="w-3.5 h-3.5" />
                </div>
                <span className="flex-1 text-[11px] font-bold truncate tracking-tight">
                  {tab.title}
                </span>
                <button
                  onClick={(e) => closeTab(tab.id, e)}
                  className={`p-1 rounded-md hover:bg-foreground/[0.08] opacity-0 group-hover:opacity-100 transition-opacity ${isActive ? "opacity-100" : ""}`}
                >
                  <X className="w-3 h-3" />
                </button>
                {isActive && (
                  <motion.div
                    layoutId="active-tab-indicator"
                    className="absolute left-0 w-1 h-4 bg-primary rounded-r-full"
                  />
                )}
              </div>
            );
          })}
        </div>

        <div className="p-4 border-t border-hairline flex items-center justify-between">
          <button className="p-2 rounded-lg hover:bg-foreground/[0.05] text-muted-foreground transition-colors">
            <LayoutGrid className="w-4 h-4" />
          </button>
          <button className="p-2 rounded-lg hover:bg-foreground/[0.05] text-muted-foreground transition-colors">
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </motion.aside>

      {/* ── Main Browser Area ───────────────── */}
      <main
        className="flex-1 flex flex-col relative min-w-0 min-h-0 bg-transparent"
      >
        {/* Navigation Bar */}
        <header
          className="h-12 border-b border-hairline flex items-center gap-4 px-4 shrink-0 bg-window/60 backdrop-blur-md"
        >
          <div className="flex items-center gap-1">
            <button className="p-2 rounded-lg hover:bg-foreground/[0.05] text-muted-foreground/40 transition-colors">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button className="p-2 rounded-lg hover:bg-foreground/[0.05] text-muted-foreground/40 transition-colors">
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              onClick={handleRefresh}
              className="p-2 rounded-lg hover:bg-foreground/[0.05] text-muted-foreground transition-colors"
            >
              <RotateCcw
                className={`w-3.5 h-3.5 ${activeTab.isLoading ? "animate-spin" : ""}`}
              />
            </button>
          </div>

          <div className="flex-1 relative group">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-2 pointer-events-none">
              <Lock className="w-3 h-3 text-accent/60" />
            </div>
            <input
              type="text"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              className="w-full bg-foreground/[0.03] border border-hairline rounded-md py-1.5 pl-9 pr-4 text-[11px] font-mono text-muted-foreground/80 focus:text-foreground focus:bg-foreground/[0.05] outline-none transition-all"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
              {activeTab.isLoading && (
                <Loader2 className="w-3 h-3 animate-spin text-primary" />
              )}
              <ExternalLink className="w-3 h-3 text-muted-foreground/20 group-hover:text-muted-foreground/60 cursor-pointer" />
            </div>
          </div>

          <button className="p-2 rounded-lg hover:bg-foreground/[0.05] text-muted-foreground transition-colors">
            <MoreVertical className="w-4 h-4" />
          </button>
        </header>

        {/* Browser Content — scaled viewport area */}
        <div
          ref={containerRef}
          className="flex-1 relative overflow-hidden bg-transparent"
        >
          {(() => {
            // Virtual viewport: render websites at desktop width, scale down to fit
            const VIRTUAL_W = 1440;
            const effectiveW = Math.max(dimensions.width, VIRTUAL_W);
            const scale = dimensions.width / effectiveW;
            const effectiveH = dimensions.height / scale;

            return (
              <>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTabId}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: effectiveW,
                      height: effectiveH,
                      transform: `scale(${scale})`,
                      transformOrigin: "top left",
                    }}
                  >
                    {activeTab.url ? (
                      <iframe
                        ref={iframeRef}
                        src={activeTab.url}
                        style={{
                          width: "100%",
                          height: "100%",
                          border: "none",
                          margin: 0,
                          padding: 0,
                          display: "block",
                          background: "#0a0a0b",
                        }}
                        className={`transition-opacity duration-500 ${activeTab.isLoading ? "opacity-0" : "opacity-100"}`}
                        onLoad={onIframeLoad}
                        title={activeTab.title}
                        sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-[#0d1016] px-6 text-center">
                        <div className="mb-6 flex items-center gap-2.5 text-foreground/80">
                          <Globe className="h-6 w-6 text-primary" />
                          <span className="font-display text-2xl tracking-tight">Browser</span>
                        </div>
                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            const raw = urlInput.trim();
                            if (!raw) return;
                            const isUrl = raw.includes(".") && !raw.includes(" ");
                            let target = isUrl
                              ? raw.startsWith("http")
                                ? raw
                                : `https://${raw}`
                              : `https://www.google.com/search?igu=1&q=${encodeURIComponent(raw)}`;
                            if (target.includes("google.com") && !target.includes("igu=1")) {
                              target += (target.includes("?") ? "&" : "?") + "igu=1";
                            }
                            setTabs((prev) =>
                              prev.map((t) =>
                                t.id === activeTab.id
                                  ? { ...t, url: target, title: raw, isLoading: true }
                                  : t
                              )
                            );
                            setUrlInput(target);
                          }}
                          className="w-full max-w-xl"
                        >
                          <div className="flex items-center gap-3 rounded-full border border-hairline-strong bg-surface/80 px-5 py-3 shadow-lg focus-within:border-primary/60">
                            <Search className="h-4 w-4 text-muted-foreground/60 shrink-0" />
                            <input
                              type="text"
                              value={urlInput}
                              onChange={(e) => setUrlInput(e.target.value)}
                              placeholder="Search the web or enter a URL..."
                              className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none"
                            />
                          </div>
                        </form>
                      </div>
                    )}

                    {activeTab.isLoading && (
                      <div
                        className="absolute inset-0 flex flex-col items-center justify-center gap-4 z-10"
                        style={{ background: "#0a0a0b" }}
                      >
                        <div className="relative">
                          <div className="w-12 h-12 rounded-2xl border-2 border-primary/20 animate-pulse" />
                          <Loader2 className="absolute inset-0 m-auto w-5 h-5 text-primary animate-spin" />
                        </div>
                        <div className="flex flex-col items-center gap-1 text-center">
                          <span className="text-[10px] font-black tracking-[0.2em] uppercase text-muted-foreground/40">
                            Initializing Container
                          </span>
                          <span className="text-[9px] font-mono text-muted-foreground/20 max-w-[200px] truncate">
                            {activeTab.url}
                          </span>
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* Runtime Viewport Metrics */}
                <div className="absolute bottom-4 right-4 flex items-center gap-3 z-30 pointer-events-none">
                  <div className="px-3 py-1.5 rounded-full bg-popover/90 backdrop-blur border border-hairline flex items-center gap-2.5 shadow-[var(--shadow-ambient)]">
                    <div className="flex items-center gap-1.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                      <span className="text-[8px] font-mono text-accent/90 uppercase tracking-[0.1em]">
                        Live
                      </span>
                    </div>
                    <div className="w-px h-3 bg-hairline" />
                    <span className="text-[9px] font-mono text-foreground/50 tabular">
                      {Math.round(effectiveW)}×{Math.round(effectiveH)}
                    </span>
                    {scale < 1 && (
                      <>
                        <div className="w-px h-3 bg-hairline" />
                        <span className="text-[9px] font-mono text-primary tabular">
                          {Math.round(scale * 100)}%
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </>
            );
          })()}
        </div>
      </main>
    </div>
  );
}
