"use client";

import { Card, CardContent } from "~/components/ui/card";
import {
  Map,
  User,
  MessageSquare,
  Handshake,
  Megaphone,
  HelpCircle,
} from "lucide-react";

interface Service {
  title: string;
  icon: string;
}

interface ServicesGridProps {
  services: Service[];
  title: string;
  maxServicesDisplayed: number;
}

const iconComponents = {
  map: Map,
  user: User,
  "message-square": MessageSquare,
  handshake: Handshake,
  megaphone: Megaphone,
  "help-circle": HelpCircle,
};

export function ServicesGrid({
  services,
  title,
  maxServicesDisplayed,
}: ServicesGridProps) {
  return (
    <div className="space-y-3 sm:space-y-4">
      <h3 className="text-xl font-semibold sm:text-2xl">{title}</h3>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
        {services.slice(0, maxServicesDisplayed).map((service, index) => {
          const IconComponent =
            iconComponents[service.icon as keyof typeof iconComponents];
          return (
            <Card
              key={index}
              className="border-none shadow-sm transition-shadow hover:shadow-md"
            >
              <CardContent className="flex items-center gap-2 p-3 sm:gap-3 sm:p-4">
                <div className="flex-shrink-0 rounded-full bg-primary/10 p-1.5 sm:p-2">
                  <IconComponent className="h-4 w-4 text-primary sm:h-5 sm:w-5" />
                </div>
                <span className="text-sm font-medium sm:text-base">
                  {service.title}
                </span>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
