/**
 * ClaimStatusTimeline.tsx - خط زمني لحالة المطالبة
 */
import React from "react";
import { CheckCircle, Clock, AlertCircle } from "lucide-react";
import { formatDate } from "@utils/format.utils";

interface TimelineEvent {
  id: string;
  status: string;
  title: string;
  description: string;
  timestamp: string;
  completed: boolean;
}

interface ClaimStatusTimelineProps {
  events: TimelineEvent[];
}

export function ClaimStatusTimeline({ events }: ClaimStatusTimelineProps) {
  return (
    <div className="space-y-0">
      {events.map((event, index) => {
        const isLast = index === events.length - 1;
        return (
          <div key={event.id} className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className={`flex h-8 w-8 items-center justify-center rounded-full ${
                event.completed
                  ? "bg-green-100 text-green-600 dark:bg-green-900/30"
                  : "bg-muted text-muted-foreground"
              }`}>
                {event.completed ? (
                  <CheckCircle className="h-5 w-5" />
                ) : (
                  <Clock className="h-5 w-5" />
                )}
              </div>
              {!isLast && <div className="w-0.5 flex-1 bg-border my-1" />}
            </div>
            <div className="pb-6">
              <p className="font-medium">{event.title}</p>
              <p className="text-sm text-muted-foreground">{event.description}</p>
              <p className="text-xs text-muted-foreground mt-1">
                {formatDate(event.timestamp)}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
