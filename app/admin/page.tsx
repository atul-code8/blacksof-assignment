"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

interface Card {
  id: number;
  label: string;
  title: string;
  description: string;
  image: string;
  color: string;
  details: string[];
}

const DEFAULT_COLOR_PRESETS = [
  "#F8FAFC", // Slate 50
  "#F1F5F9", // Slate 100
  "#E2E8F0", // Slate 200
  "#F0FDFA", // Teal 50
  "#F0F9FF", // Sky 50
  "#FDF2F8", // Pink 50
  "#ECFDF5", // Emerald 50
];

const DEFAULT_IMAGES = [
  { path: "/images/image 93.png", label: "Analytics (93)" },
  { path: "/images/image 92.png", label: "Alerts (92)" },
  { path: "/images/image 91.png", label: "Monitoring (91)" },
  { path: "/images/image 90.png", label: "Automation (90)" },
];

export default function AdminPage() {
  const [cards, setCards] = useState<Card[]>([]);
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isResetting, setIsResetting] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  // Fetch cards on mount
  useEffect(() => {
    const fetchCards = async () => {
      try {
        const response = await fetch("/api/cards");
        if (response.ok) {
          const data = await response.json();
          setCards(data);
        } else {
          showToast("Failed to load cards", "error");
        }
      } catch (error) {
        showToast("Error loading cards", "error");
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCards();
  }, []);

  const showToast = (message: string, type: "success" | "error") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const handleFieldChange = (field: keyof Card, value: any) => {
    setCards((prev) =>
      prev.map((c, idx) =>
        idx === selectedIdx ? { ...c, [field]: value } : c,
      ),
    );
  };

  const handleDetailChange = (detailIdx: number, val: string) => {
    const activeCard = cards[selectedIdx];
    if (!activeCard) return;
    const newDetails = [...activeCard.details];
    newDetails[detailIdx] = val;
    handleFieldChange("details", newDetails);
  };

  const addDetailRow = () => {
    const activeCard = cards[selectedIdx];
    if (!activeCard) return;
    handleFieldChange("details", [
      ...activeCard.details,
      "New feature detail...",
    ]);
  };

  const removeDetailRow = (detailIdx: number) => {
    const activeCard = cards[selectedIdx];
    if (!activeCard) return;
    const newDetails = activeCard.details.filter((_, idx) => idx !== detailIdx);
    handleFieldChange("details", newDetails);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        const data = await response.json();
        handleFieldChange("image", data.path);
        showToast("Image uploaded successfully!", "success");
      } else {
        const errData = await response.json();
        showToast(errData.error || "Failed to upload image.", "error");
      }
    } catch (error) {
      showToast("Network error. Could not upload image.", "error");
      console.error(error);
    } finally {
      setIsUploading(false);
    }
  };

  const saveCurrentCard = async () => {
    const activeCard = cards[selectedIdx];
    if (!activeCard) return;

    setIsSaving(true);
    try {
      const response = await fetch("/api/cards", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(activeCard),
      });

      if (response.ok) {
        const updated = await response.json();
        setCards((prev) =>
          prev.map((c) => (c.id === updated.id ? updated : c)),
        );
        showToast(`"${activeCard.label}" saved successfully!`, "success");
      } else {
        const errData = await response.json();
        const errMessage = errData.details
          ? errData.details
              .map((d: any) => `${d.path.join(".")}: ${d.message}`)
              .join(", ")
          : errData.error || "Failed to save card";
        showToast(errMessage, "error");
      }
    } catch (error) {
      showToast("Network error. Please try again.", "error");
      console.error(error);
    } finally {
      setIsSaving(false);
    }
  };

  const resetAllToDefaults = async () => {
    setIsResetting(true);
    setShowResetConfirm(false);
    try {
      const response = await fetch("/api/cards/reset", {
        method: "POST",
      });

      if (response.ok) {
        // Refetch cards
        const getRes = await fetch("/api/cards");
        if (getRes.ok) {
          const freshData = await getRes.json();
          setCards(freshData);
          setSelectedIdx(0);
          showToast(
            "Successfully reset all cards to default values!",
            "success",
          );
        }
      } else {
        showToast("Failed to reset cards.", "error");
      }
    } catch (error) {
      showToast("Error resetting database cards.", "error");
      console.error(error);
    } finally {
      setIsResetting(false);
    }
  };

  const activeCard = cards[selectedIdx];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-linear-to-b from-[#F8FAFC] to-[#F1F5F9] flex items-center justify-center text-gray">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          <p className="text-gray-500 text-sm font-medium tracking-wide">
            Initializing secure database connection...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-b from-[#F8FAFC] to-[#F1F5F9] text-dark flex flex-col font-sans">
      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed top-6 right-6 z-50 px-6 py-4 rounded-2xl shadow-xl border backdrop-blur-md transition-all duration-300 flex items-center gap-3 animate-slide-in ${
            toast.type === "success"
              ? "bg-emerald-50 border-emerald-200 text-emerald-800"
              : "bg-rose-50 border-rose-200 text-rose-800"
          }`}
        >
          {toast.type === "success" ? (
            <span className="text-xl">✅</span>
          ) : (
            <span className="text-xl">⚠️</span>
          )}
          <span className="text-sm font-medium">{toast.message}</span>
        </div>
      )}

      {/* Confirmation Modal */}
      {showResetConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
          <div className="bg-white rounded-[32px] max-w-md w-full p-8 shadow-2xl border border-slate-100 flex flex-col gap-6">
            <div>
              <h3 className="text-2xl font-bold text-dark mb-2">
                Reset Card Configuration?
              </h3>
              <p className="text-gray text-sm leading-relaxed font-normal">
                This will delete all current database updates and restore the
                original 4 DeJoule feature cards and descriptions. This action
                cannot be undone.
              </p>
            </div>
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => setShowResetConfirm(false)}
                className="flex-1 px-6 py-3.5 rounded-full border border-slate-200 text-slate-600 hover:bg-slate-50 transition-all font-medium text-sm focus:outline-none"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={resetAllToDefaults}
                className="flex-1 px-6 py-3.5 rounded-full bg-primary hover:bg-primary/95 text-white shadow-lg shadow-primary/20 transition-all font-medium text-sm focus:outline-none"
              >
                Yes, Reset All
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="border-b border-slate-100 bg-white/80 backdrop-blur-md sticky top-0 z-40 py-5 shadow-xs">
        <div className="container-custom flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <Link href="/" className="relative w-28 h-8 block">
              <Image
                src="/images/DejouleLogo 1.png"
                alt="DeJoule Logo"
                fill
                className="object-contain object-left"
              />
            </Link>
            <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold bg-primary/10 text-primary border border-primary/20 uppercase tracking-widest">
              Admin Portal
            </span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => setShowResetConfirm(true)}
              disabled={isResetting || isSaving || isUploading}
              className="flex-1 sm:flex-none px-5 py-2.5 rounded-full border border-slate-200 bg-white text-slate-600 hover:text-rose-600 hover:border-rose-200 hover:bg-rose-50/50 text-xs font-semibold transition-all disabled:opacity-50 focus:outline-none cursor-pointer"
            >
              {isResetting ? "Resetting..." : "Reset Defaults"}
            </button>
            <Link
              href="/"
              className="flex-1 sm:flex-none px-6 py-2.5 rounded-full bg-linear-to-r from-primary to-[#E64A19] text-white text-xs font-bold shadow-md shadow-primary/10 hover:shadow-lg hover:shadow-primary/20 transition-all hover:scale-105 active:scale-95 text-center focus:outline-none"
            >
              View Live Website
            </Link>
          </div>
        </div>
      </header>

      {/* Main Panel */}
      <main className="grow container-custom py-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Sidebar: Selector & Tabs */}
        <section className="lg:col-span-3 flex flex-col gap-4">
          <h2 className="text-xs font-bold text-slate-500 px-1 mb-1 tracking-wider uppercase">
            Select Feature Card
          </h2>
          <div className="flex flex-col gap-3">
            {cards.map((card, idx) => (
              <button
                key={card.id}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 flex flex-col gap-2 group cursor-pointer ${
                  idx === selectedIdx
                    ? "bg-primary/5 border-primary shadow-sm"
                    : "bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/50"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    Card 0{card.id}
                  </span>
                  <div
                    className="w-2.5 h-2.5 rounded-full border border-slate-200 transition-transform group-hover:scale-110"
                    style={{ backgroundColor: card.color }}
                  />
                </div>
                <h3
                  className={`font-semibold text-sm line-clamp-1 ${
                    idx === selectedIdx ? "text-primary" : "text-slate-800"
                  }`}
                >
                  {card.label || "Untitled Card"}
                </h3>
                <p className="text-[11px] text-slate-400 line-clamp-1 leading-normal font-normal">
                  {card.title}
                </p>
              </button>
            ))}
          </div>

          <div className="bg-white/50 border border-slate-200 rounded-2xl p-5 mt-4 text-xs text-slate-500 leading-relaxed font-normal shadow-xs">
            💡 <strong className="text-slate-800 font-semibold">Tip:</strong>{" "}
            The cards stack vertically from Card 1 to 4 with a parallax GSAP
            timeline. Make sure changes to titles/descriptions maintain an
            appropriate visual length.
          </div>
        </section>

        {/* Middle Panel: Editor Form */}
        <section className="lg:col-span-5 bg-white border border-slate-200 rounded-[32px] p-8 flex flex-col gap-6 shadow-xs">
          <div className="flex justify-between items-center border-b border-slate-100 pb-5">
            <div>
              <h2 className="text-xl font-bold text-dark">Edit Parameters</h2>
              <p className="text-xs text-slate-400 mt-1 font-normal">
                Modifying Card 0{activeCard?.id}
              </p>
            </div>
            <button
              type="button"
              onClick={saveCurrentCard}
              disabled={isSaving || isResetting || isUploading}
              className="px-6 py-2.5 rounded-full bg-primary hover:bg-primary/90 text-white text-xs font-semibold shadow-lg shadow-primary/10 transition-all hover:scale-[1.03] active:scale-[0.98] flex items-center gap-2 disabled:opacity-50 cursor-pointer focus:outline-none"
            >
              {isSaving ? (
                <>
                  <span className="w-3.5 h-3.5 rounded-full border-2 border-white/30 border-t-white animate-spin"></span>
                  Saving...
                </>
              ) : (
                "Save Changes"
              )}
            </button>
          </div>

          {activeCard ? (
            <form
              className="flex flex-col gap-5 text-sm"
              onSubmit={(e) => e.preventDefault()}
            >
              {/* Label */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Label
                </label>
                <input
                  type="text"
                  value={activeCard.label}
                  onChange={(e) => handleFieldChange("label", e.target.value)}
                  placeholder="e.g. Smart Analytics"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50/50 border border-slate-200 text-dark placeholder-slate-400 focus:bg-white focus:outline-none focus:border-primary transition-all font-medium"
                />
              </div>

              {/* Title */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Title
                </label>
                <textarea
                  value={activeCard.title}
                  onChange={(e) => handleFieldChange("title", e.target.value)}
                  placeholder="Insert compelling headline"
                  rows={2}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50/50 border border-slate-200 text-dark placeholder-slate-400 focus:bg-white focus:outline-none focus:border-primary transition-all font-medium leading-relaxed"
                />
              </div>

              {/* Description */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Description
                </label>
                <textarea
                  value={activeCard.description}
                  onChange={(e) =>
                    handleFieldChange("description", e.target.value)
                  }
                  placeholder="Describe this product feature"
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50/50 border border-slate-200 text-dark placeholder-slate-400 focus:bg-white focus:outline-none focus:border-primary transition-all font-normal leading-relaxed"
                />
              </div>

              {/* Card Color Picker */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Card Background Color
                </label>
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={activeCard.color}
                    onChange={(e) => handleFieldChange("color", e.target.value)}
                    placeholder="Hex color code"
                    className="w-28 px-3 py-2.5 rounded-xl bg-slate-50/50 border border-slate-200 text-dark focus:bg-white focus:outline-none focus:border-primary text-center font-mono text-xs uppercase font-semibold"
                  />
                  <div
                    className="w-10 rounded-xl border border-slate-200 shadow-inner"
                    style={{ backgroundColor: activeCard.color }}
                  />
                  {/* Presets */}
                  <div className="flex gap-1.5 items-center grow overflow-x-auto px-1 py-0.5">
                    {DEFAULT_COLOR_PRESETS.map((col) => (
                      <button
                        key={col}
                        type="button"
                        onClick={() => handleFieldChange("color", col)}
                        className={`w-6 h-6 rounded-full border border-slate-200 hover:scale-115 active:scale-95 transition-all cursor-pointer ${
                          activeCard.color.toLowerCase() === col.toLowerCase()
                            ? "ring-2 ring-primary ring-offset-2 ring-offset-white"
                            : ""
                        }`}
                        style={{ backgroundColor: col }}
                        title={col}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Image Asset Selector */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Illustration Image Asset
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {DEFAULT_IMAGES.map((img) => (
                    <button
                      key={img.path}
                      type="button"
                      onClick={() => handleFieldChange("image", img.path)}
                      className={`relative rounded-xl border p-2 flex flex-col items-center bg-slate-50 hover:bg-slate-100/50 text-[10px] text-slate-500 hover:text-slate-700 transition-all gap-1.5 cursor-pointer ${
                        activeCard.image === img.path
                          ? "border-primary bg-primary/5 text-primary ring-2 ring-primary/10"
                          : "border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      <div className="w-full h-10 relative bg-white rounded-lg overflow-hidden flex items-center justify-center p-1 border border-slate-100">
                        <img
                          src={img.path}
                          alt={img.label}
                          className="max-h-full max-w-full object-contain filter drop-shadow-md brightness-105"
                        />
                      </div>
                      <span className="font-semibold line-clamp-1">
                        {img.label}
                      </span>
                    </button>
                  ))}
                </div>

                {/* Upload Image Section */}
                <div className="mt-3 flex flex-col gap-2">
                  <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                    Or Upload Custom Image
                  </label>
                  <div className="flex items-center gap-3">
                    <label className="grow flex items-center justify-center px-4 py-3 rounded-xl border border-dashed border-slate-200 bg-slate-50/50 hover:bg-slate-100/50 hover:border-slate-300 transition-all text-xs font-semibold text-slate-600 cursor-pointer focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2">
                      {isUploading ? (
                        <div className="flex items-center gap-2">
                          <span className="w-3.5 h-3.5 rounded-full border-2 border-primary/30 border-t-primary animate-spin"></span>
                          <span>Uploading...</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <span>📤</span>
                          <span>Choose local file...</span>
                        </div>
                      )}
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        disabled={isUploading}
                        className="sr-only"
                      />
                    </label>
                  </div>
                </div>

                <input
                  type="text"
                  value={activeCard.image}
                  onChange={(e) => handleFieldChange("image", e.target.value)}
                  placeholder="Custom image path e.g. /images/custom.png"
                  disabled={true}
                  className="w-full mt-2 px-4 py-2.5 rounded-xl bg-slate-50/50 border border-slate-200 text-dark placeholder-slate-400 focus:bg-white focus:outline-none focus:border-primary text-xs font-medium"
                />
              </div>

              {/* Dynamic Feature Details Section */}
              <div className="flex flex-col gap-3 mt-2 border-t border-slate-100 pt-5">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Bullet Point Features
                  </label>
                  <button
                    type="button"
                    onClick={addDetailRow}
                    className="text-xs font-bold text-primary hover:text-primary/80 transition-colors flex items-center gap-1 focus:outline-none cursor-pointer"
                  >
                    ➕ Add Feature
                  </button>
                </div>

                {activeCard.details.length === 0 ? (
                  <p className="text-xs text-slate-400 italic py-2">
                    No custom features added yet.
                  </p>
                ) : (
                  <div className="flex flex-col gap-2 max-h-[180px] overflow-y-auto pr-1">
                    {activeCard.details.map((detail, dIdx) => (
                      <div key={dIdx} className="flex gap-2 items-center">
                        <input
                          type="text"
                          value={detail}
                          onChange={(e) =>
                            handleDetailChange(dIdx, e.target.value)
                          }
                          placeholder="Feature detail text"
                          className="grow px-3 py-2 rounded-xl bg-slate-50/50 border border-slate-200 text-dark placeholder-slate-400 focus:bg-white focus:outline-none focus:border-primary text-xs font-medium"
                        />
                        <button
                          type="button"
                          onClick={() => removeDetailRow(dIdx)}
                          className="p-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 hover:text-rose-700 border border-rose-200 hover:border-rose-300 transition-all cursor-pointer focus:outline-none"
                          title="Remove feature"
                        >
                          🗑️
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </form>
          ) : (
            <p className="text-slate-400 text-center py-10">
              Select a card to begin editing.
            </p>
          )}
        </section>

        {/* Right Panel: Live Card Preview */}
        <section className="lg:col-span-4 flex flex-col gap-4">
          <h2 className="text-xs font-bold text-slate-500 px-1 mb-1 tracking-wider uppercase">
            Live Preview (Real-time Layout)
          </h2>
          {activeCard ? (
            <div className="sticky top-28 bg-white border border-slate-200 rounded-[32px] p-6 shadow-xs flex flex-col gap-5">
              <div
                className="w-full rounded-[24px] border border-slate-800/10 shadow-lg overflow-hidden flex flex-col min-h-[440px] text-dark"
                style={{ backgroundColor: activeCard.color }}
              >
                <div className="flex-1 p-6 flex flex-col justify-center">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#CA3604]" />
                    <span className="text-[11px] font-bold text-dark uppercase tracking-wider">
                      {activeCard.label || "CARD LABEL"}
                    </span>
                  </div>

                  <h3 className="text-lg md:text-xl font-bold mb-4 text-dark leading-snug">
                    {activeCard.title || "Card title will appear here..."}
                  </h3>

                  <p className="text-slate-600 text-xs mb-5 font-normal leading-relaxed">
                    {activeCard.description ||
                      "Card description will appear here..."}
                  </p>

                  {activeCard.details && activeCard.details.length > 0 && (
                    <ul className="space-y-2.5 mb-6">
                      {activeCard.details.map((detail, idx) => (
                        <li
                          key={idx}
                          className="flex items-center justify-between py-1.5 border-b border-dark/5 text-[11px] font-semibold"
                        >
                          <span>{detail}</span>
                          <span className="text-primary font-bold">+</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <button
                    type="button"
                    className="self-start px-5 py-2.5 rounded-full border border-primary/10 text-primary text-xs font-semibold hover:bg-primary hover:text-white transition-all shadow-inner focus:outline-none"
                  >
                    See how it works
                  </button>
                </div>

                {activeCard.image && (
                  <div className="h-44 relative bg-white m-3 rounded-[16px] overflow-hidden shadow-inner flex items-center justify-center p-4">
                    <img
                      src={activeCard.image}
                      alt="Illustration Preview"
                      className="max-h-full max-w-full object-contain filter drop-shadow-md brightness-105"
                    />
                  </div>
                )}
              </div>
              <div className="text-[11px] text-slate-400 text-center font-normal leading-normal px-2">
                This preview updates in real-time as you type and select
                background colors or illustrations.
              </div>
            </div>
          ) : (
            <div className="h-full border border-dashed border-slate-200 rounded-[32px] flex items-center justify-center text-slate-400 py-20 bg-slate-50/50">
              No preview available
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
