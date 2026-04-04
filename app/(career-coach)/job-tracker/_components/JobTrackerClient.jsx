"use client";

import { useState, useTransition } from "react";
import { format } from "date-fns";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { Loader2, Plus, ExternalLink, MoreVertical, Calendar, Building2, Briefcase, IndianRupee } from "lucide-react";
import { updateJobApplication, createJobApplication, deleteJobApplication } from "@/actions/jobTracker";
import { toast } from "sonner";
import { SectionHeading } from "@/components/ui/section-heading";
import { GlassCard } from "@/components/ui/glass-card";
import { GoldButton } from "@/components/ui/gold-button";

// The 7 columns from Prisma ApplicationStatus
const COLUMNS = ["SAVED", "APPLIED", "PHONE_SCREEN", "INTERVIEW", "OFFER", "REJECTED", "WITHDRAWN"];
const COLUMN_LABELS = {
  SAVED: "Saved",
  APPLIED: "Applied",
  PHONE_SCREEN: "Phone Screen",
  INTERVIEW: "Interview",
  OFFER: "Offer",
  REJECTED: "Rejected",
  WITHDRAWN: "Withdrawn"
};

const PRIORITY_COLORS = {
  High: "bg-red-500/20 text-red-500 border-red-500/30",
  Medium: "bg-amber-500/20 text-amber-500 border-amber-500/30",
  Low: "bg-blue-500/20 text-blue-500 border-blue-500/30",
};

export default function JobTrackerClient({ initialApplications, initialSummary }) {
  const [apps, setApps] = useState(initialApplications || []);
  const [isPending, startTransition] = useTransition();

  // Simple drag-and-drop logic
  const onDragEnd = (result) => {
    const { destination, source, draggableId } = result;
    if (!destination) return;
    if (destination.droppableId === source.droppableId && destination.index === source.index) return;

    // Optimistic UI update
    const newStatus = destination.droppableId;
    const movedApp = apps.find(a => a.id === draggableId);
    if (!movedApp) return;

    setApps(prev => prev.map(a => a.id === draggableId ? { ...a, status: newStatus } : a));

    // Server update
    startTransition(async () => {
      const res = await updateJobApplication(draggableId, { status: newStatus });
      if (res.error) {
        toast.error("Failed to move application");
        // Revert on error
        setApps(prev => prev.map(a => a.id === draggableId ? { ...a, status: source.droppableId } : a));
      } else {
        toast.success(`Moved to ${COLUMN_LABELS[newStatus]}`);
      }
    });
  };

  const handleCreateMock = async () => {
    startTransition(async () => {
      const p = await createJobApplication({
        companyName: "Example Corp",
        jobTitle: "Frontend Developer",
        priority: "High",
        status: "SAVED"
      });
      if(p.app) setApps([p.app, ...apps]);
    });
  };

  const handleDelete = async (id) => {
    startTransition(async () => {
      await deleteJobApplication(id);
      setApps(prev => prev.filter(a => a.id !== id));
      toast.success("Application deleted");
    });
  };

  // Group apps by status
  const groupedApps = COLUMNS.reduce((acc, col) => {
    acc[col] = apps.filter(a => a.status === col);
    return acc;
  }, {});

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeading
        badge="Job Pipeline"
        title="Application Tracker"
        subtitle="Manage your applications, track status, and generate custom resources."
      />

      <div className="flex flex-col md:flex-row items-center justify-between mb-8 pb-8 border-b border-[rgba(255,255,255,0.06)] gap-4">
        <div className="flex flex-wrap gap-4 text-sm font-semibold text-[#7A7A8C]">
          <span className="bg-[#111118] py-2 px-4 rounded-full border border-[rgba(255,255,255,0.06)]"><span className="text-[#C9A84C]">{apps.length}</span> Total</span>
          <span className="bg-[#111118] py-2 px-4 rounded-full border border-[rgba(255,255,255,0.06)]"><span className="text-[#C9A84C]">{groupedApps.APPLIED.length}</span> Applied</span>
          <span className="bg-[#111118] py-2 px-4 rounded-full border border-[rgba(255,255,255,0.06)]"><span className="text-[#C9A84C]">{groupedApps.INTERVIEW.length}</span> Interviews</span>
        </div>
        <GoldButton onClick={handleCreateMock} disabled={isPending} className="py-2.5 px-6 gap-2">
          <Plus className="w-4 h-4" /> Add Application
        </GoldButton>
      </div>

      {/* Desktop Kanban Board (Drag and Drop) */}
      <div className="hidden lg:block overflow-x-auto pb-6">
        <DragDropContext onDragEnd={onDragEnd}>
          <div className="flex gap-4 min-w-max">
            {COLUMNS.map((colId) => (
              <div key={colId} className="w-80 flex-shrink-0">
                <div className="flex items-center justify-between mb-4 bg-black/40 px-4 py-3 rounded-2xl border border-[rgba(255,255,255,0.04)]">
                  <h3 className="font-bold text-[#F0EFE9] text-sm uppercase tracking-wider">{COLUMN_LABELS[colId]}</h3>
                  <span className="bg-[rgba(201,168,76,0.15)] text-[#C9A84C] font-semibold text-xs py-1 px-2.5 rounded-full border border-[rgba(201,168,76,0.2)]">
                    {groupedApps[colId].length}
                  </span>
                </div>

                <Droppable droppableId={colId}>
                  {(provided, snapshot) => (
                    <div
                      {...provided.droppableProps}
                      ref={provided.innerRef}
                      className={`rounded-2xl p-2 min-h-[300px] border border-[rgba(255,255,255,0.02)] transition-colors ${snapshot.isDraggingOver ? 'bg-[rgba(255,255,255,0.02)]' : 'bg-transparent'}`}
                    >
                      {groupedApps[colId].map((app, index) => (
                        <Draggable key={app.id} draggableId={app.id} index={index}>
                          {(provided, snapshot) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className={`group relative p-4 mb-3 rounded-2xl border transition-all ${snapshot.isDragging ? 'bg-[#1a1a24] border-[rgba(201,168,76,0.4)] shadow-[0_0_20px_rgba(201,168,76,0.1)] rotate-2' : 'bg-[#111118] border-[rgba(255,255,255,0.06)] hover:border-[rgba(201,168,76,0.2)] hover:shadow-[0_4px_20px_rgba(0,0,0,0.2)]'}`}
                            >
                              <div className="flex items-start justify-between gap-2 mb-3">
                                <h4 className="font-bold text-[#F0EFE9] leading-tight truncate">{app.jobTitle}</h4>
                                <button onClick={() => handleDelete(app.id)} className="opacity-0 group-hover:opacity-100 transition-opacity text-[#7A7A8C] hover:text-red-400">
                                  <MoreVertical className="w-4 h-4" />
                                </button>
                              </div>
                              <div className="text-sm text-[#C8C7C0] flex items-center gap-1.5 mb-4 truncate">
                                <Building2 className="w-3.5 h-3.5 text-[#C9A84C]" /> {app.companyName}
                              </div>
                              <div className="flex flex-wrap items-center gap-2 mt-auto">
                                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md border ${PRIORITY_COLORS[app.priority] || PRIORITY_COLORS.Medium}`}>
                                  {app.priority}
                                </span>
                                {app.appliedDate && (
                                  <span className="text-[10px] text-[#7A7A8C] flex items-center gap-1 border border-[rgba(255,255,255,0.06)] bg-[#0A0A0F] px-2 py-1 rounded-md">
                                    <Calendar className="w-3 h-3" /> {format(new Date(app.appliedDate), "MMM d")}
                                  </span>
                                )}
                              </div>
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </div>
            ))}
          </div>
        </DragDropContext>
      </div>

      {/* Mobile Feed View */}
      <div className="lg:hidden space-y-4">
        {apps.map(app => (
          <GlassCard key={app.id} className="p-4 border-l-4 border-l-[#C9A84C]">
            <div className="flex justify-between items-start mb-2">
              <h4 className="font-bold text-[#F0EFE9] text-lg">{app.jobTitle}</h4>
              <span className="text-[10px] uppercase font-bold text-[#7A7A8C] border border-[rgba(255,255,255,0.1)] px-2 py-1 rounded-full">{COLUMN_LABELS[app.status]}</span>
            </div>
            <p className="text-sm text-[#C8C7C0] flex items-center gap-1.5 mb-3"><Building2 className="w-4 h-4 text-[#C9A84C]"/> {app.companyName}</p>
            <div className="flex gap-2 text-xs">
              <span className={`px-2 py-1 rounded border ${PRIORITY_COLORS[app.priority] || PRIORITY_COLORS.Medium}`}>{app.priority}</span>
              <button className="px-3 py-1 bg-[rgba(255,255,255,0.05)] text-[#C8C7C0] border border-[rgba(255,255,255,0.1)] rounded" onClick={() => {
                const currentIndex = COLUMNS.indexOf(app.status);
                if (currentIndex < COLUMNS.length - 1) {
                  const newStatus = COLUMNS[currentIndex + 1];
                  startTransition(() => {
                    setApps(prev => prev.map(a => a.id === app.id ? { ...a, status: newStatus } : a));
                    updateJobApplication(app.id, { status: newStatus });
                  });
                }
              }}>Move to Next →</button>
            </div>
          </GlassCard>
        ))}
        {apps.length === 0 && (
          <div className="text-center py-10 text-[#7A7A8C]">No applications recorded yet.</div>
        )}
      </div>
    </div>
  );
}
