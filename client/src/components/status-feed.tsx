import { useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Activity, CheckCircle2, Info, Settings } from "lucide-react";
import type { StatusMessage } from "@shared/schema";

interface StatusFeedProps {
  messages: StatusMessage[];
}

const MESSAGE_ICONS: Record<StatusMessage["type"], typeof Info> = {
  MODE: Settings,
  PUMP: Activity,
  VALVE: Activity,
  TANK: Info,
  COMPLETE: CheckCircle2,
  INFO: Info,
};

export function StatusFeed({ messages }: StatusFeedProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <Card data-testid="card-status-feed">
      <CardHeader>
        <CardTitle className="text-lg">System Status</CardTitle>
      </CardHeader>
      <CardContent>
        <div 
          ref={scrollRef}
          className="h-[240px] overflow-y-auto pr-4 rounded-md"
          data-testid="status-feed-scroll"
        >
          <div className="space-y-3" data-testid="status-messages-container">
            {messages.length === 0 ? (
              <div className="text-center text-muted-foreground py-8 text-sm">
                <Info className="h-8 w-8 mx-auto mb-2 opacity-50" />
                No status messages yet
              </div>
            ) : (
              messages.map((msg, index) => {
                const Icon = MESSAGE_ICONS[msg.type];
                return (
                  <div 
                    key={index}
                    className="flex items-start gap-3 p-3 rounded-md bg-muted/30 hover-elevate"
                    data-testid={`status-message-${index}`}
                  >
                    <Icon className="h-4 w-4 mt-0.5 text-primary flex-shrink-0" />
                    <div className="flex-1 min-w-0 space-y-1">
                      <p className="text-sm leading-relaxed break-words">
                        {msg.message}
                      </p>
                      <span className="text-xs text-muted-foreground font-mono">
                        {msg.timestamp.toLocaleTimeString()}
                      </span>
                    </div>
                    {msg.type === "COMPLETE" && (
                      <Badge variant="secondary" className="bg-chart-2/10 text-chart-2">
                        Complete
                      </Badge>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
