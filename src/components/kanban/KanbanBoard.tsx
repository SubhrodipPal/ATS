'use client';

import React, { useState, useEffect } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import { IApplication, ApplicationStatus } from '@/types';

interface KanbanBoardProps {
  applications: IApplication[];
  onStatusChange: (applicationId: string, newStatus: ApplicationStatus) => void;
}

const COLUMNS: { id: ApplicationStatus; title: string; color: string }[] = [
  { id: 'applied', title: 'Applied', color: 'bg-blue-500/10 text-blue-400 border-blue-500/20' },
  { id: 'screening', title: 'Screening', color: 'bg-amber-500/10 text-amber-400 border-amber-500/20' },
  { id: 'shortlisted', title: 'Shortlisted', color: 'bg-violet-500/10 text-violet-400 border-violet-500/20' },
  { id: 'technical_interview', title: 'Technical Interview', color: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20' },
  { id: 'hr_interview', title: 'HR Interview', color: 'bg-pink-500/10 text-pink-400 border-pink-500/20' },
  { id: 'offer', title: 'Offer', color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' },
  { id: 'hired', title: 'Hired', color: 'bg-green-500/10 text-green-400 border-green-500/20' },
];

export default function KanbanBoard({ applications: initialApplications, onStatusChange }: KanbanBoardProps) {
  const [applications, setApplications] = useState<IApplication[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setApplications(initialApplications);
    setIsMounted(true);
  }, [initialApplications]);

  const onDragEnd = (result: DropResult) => {
    if (!result.destination) return;

    const { source, destination, draggableId } = result;

    if (source.droppableId === destination.droppableId) return;

    const newStatus = destination.droppableId as ApplicationStatus;
    
    setApplications(prev => prev.map(app => 
      app._id === draggableId ? { ...app, status: newStatus } : app
    ));

    onStatusChange(draggableId, newStatus);
  };

  if (!isMounted) return <div className="min-h-[600px] flex items-center justify-center text-zinc-400">Loading board...</div>;

  return (
    <div className="flex overflow-x-auto pb-4 gap-4 min-h-[calc(100vh-200px)]">
      <DragDropContext onDragEnd={onDragEnd}>
        {COLUMNS.map(column => {
          const columnApps = applications.filter(app => app.status === column.id);

          return (
            <div key={column.id} className="flex flex-col w-80 shrink-0">
              <div className={`px-4 py-3 rounded-t-xl border-t border-x font-semibold flex justify-between items-center ${column.color}`}>
                <span>{column.title}</span>
                <span className="bg-zinc-900/50 px-2 py-0.5 rounded text-sm">{columnApps.length}</span>
              </div>
              
              <Droppable droppableId={column.id}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className={`flex-1 p-3 rounded-b-xl border-x border-b border-zinc-800 bg-zinc-900/30 transition-colors ${
                      snapshot.isDraggingOver ? 'bg-zinc-800/50' : ''
                    }`}
                  >
                    <div className="flex flex-col gap-3 min-h-[150px]">
                      {columnApps.map((app, index) => (
                        <Draggable key={app._id} draggableId={app._id} index={index}>
                          {(provided, snapshot) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className={`p-4 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-zinc-700 shadow-sm transition-all ${
                                snapshot.isDragging ? 'shadow-lg ring-2 ring-blue-500/50' : ''
                              }`}
                            >
                              <div className="flex justify-between items-start mb-2">
                                <h4 className="font-medium text-zinc-100 truncate">
                                  {typeof app.candidate === 'object' ? app.candidate.name : 'Unknown Candidate'}
                                </h4>
                                {app.resume && typeof app.resume === 'object' && app.resume.aiScore && (
                                  <span className={`text-xs px-2 py-1 rounded-full ${app.resume.aiScore > 80 ? 'bg-green-500/10 text-green-400' : 'bg-amber-500/10 text-amber-400'}`}>
                                    {app.resume.aiScore}%
                                  </span>
                                )}
                              </div>
                              <p className="text-sm text-zinc-400 truncate mb-3">
                                {typeof app.job === 'object' ? app.job.title : 'Unknown Job'}
                              </p>
                              <div className="text-xs text-zinc-500 flex justify-between items-center">
                                <span>{new Date(app.appliedAt).toLocaleDateString()}</span>
                                <span className="capitalize">{app.source}</span>
                              </div>
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </div>
                  </div>
                )}
              </Droppable>
            </div>
          );
        })}
      </DragDropContext>
    </div>
  );
}
