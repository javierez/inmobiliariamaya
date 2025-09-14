"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "~/components/ui/button";
import { ShareButton } from "~/components/property/share-button";

interface PropertyPageClientProps {
  property: any;
}

export function PropertyPageClient({ property }: PropertyPageClientProps) {
  const [showContactForm, setShowContactForm] = useState(false);

  const toggleContactForm = () => {
    setShowContactForm(!showContactForm);
  };

  return (
    <div className="space-y-6">
      {/* Acciones */}
      <div className="flex gap-2">
        <Button className="flex-1" onClick={toggleContactForm}>
          {showContactForm ? "Ocultar Formulario" : "Contactar"}
        </Button>
        <ShareButton />
      </div>

      {/* Formulario de contacto - Conditional rendering */}
      {showContactForm && (
        <div className="rounded-lg border p-6">
          <h3 className="mb-4 text-lg font-bold">
            ¿Interesado en esta propiedad?
          </h3>
          <form className="space-y-4">
            <div>
              <label
                htmlFor="name"
                className="mb-1 block text-sm font-medium"
              >
                Nombre
              </label>
              <input
                type="text"
                id="name"
                className="w-full rounded-md border px-3 py-2"
                placeholder="Tu nombre"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="mb-1 block text-sm font-medium"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                className="w-full rounded-md border px-3 py-2"
                placeholder="tu@email.com"
              />
            </div>
            <div>
              <label
                htmlFor="phone"
                className="mb-1 block text-sm font-medium"
              >
                Teléfono
              </label>
              <input
                type="tel"
                id="phone"
                className="w-full rounded-md border px-3 py-2"
                placeholder="Tu teléfono"
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className="mb-1 block text-sm font-medium"
              >
                Mensaje
              </label>
              <textarea
                id="message"
                rows={4}
                className="w-full rounded-md border px-3 py-2"
                placeholder="Me interesa esta propiedad..."
                defaultValue="Hola, estoy interesado en esta propiedad. Me gustaría recibir más información."
              />
            </div>
            <Button type="submit" className="w-full">
              Enviar Consulta
            </Button>
          </form>
        </div>
      )}

      {/* Agente */}
      <div className="rounded-lg border p-6">
        <h3 className="mb-4 text-lg font-bold">Agente Inmobiliario</h3>
        <div className="flex items-center gap-4">
          <div className="relative h-16 w-16 overflow-hidden rounded-full bg-muted">
            {property.agentImage ? (
              <Image
                src={property.agentImage}
                alt={property.agentName || "Agente"}
                fill
                className="object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-2xl font-bold text-muted-foreground">
                {property.agentName?.charAt(0) || "A"}
              </div>
            )}
          </div>
          <div>
            <p className="font-medium">
              {property.agentName || "Agente Inmobiliario"}
            </p>
            <p className="text-sm text-muted-foreground">Agente</p>
            {property.agentPhone && (
              <p className="text-sm text-primary">
                {property.agentPhone}
              </p>
            )}
            {property.agentEmail && (
              <p className="text-sm text-muted-foreground">
                {property.agentEmail}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}