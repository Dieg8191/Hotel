import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useCart } from "@/context/CartContext";

export default function PagarCarrito() {
    // Cart context (asegúrate CartProvider envuelve App)
  const { carrito, loading: cartLoading, refreshCart, updateItem, removeItem, checkout } = useCart();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    checkIn: "",
    checkOut: "",
    roomType: "standard",
    guests: 1,
    specialRequests: "",
    // 👇 Campos de pago
    cardName: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePayment = () => {
    try {
        checkout({ nombreCompleto: formData.fullName, cedula: formData.phone, celular: formData.phone, correo: formData.email });
      alert("Reserva confirmada. Se ha generado tu reserva.");
    } catch (err) {
      console.error(err);
      alert("No se pudo completar la reserva.");
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-24 pb-8 bg-eco-light-green bg-opacity-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-eco-dark-green text-center mb-4 font-playfair">
            Reserva tu Estadía
          </h1>
          <p className="text-center text-gray-600 max-w-2xl mx-auto mb-8">
            Completa el formulario a continuación para reservar tu experiencia
            en nuestro eco lodge. Te contactaremos para confirmar tu reserva.
          </p>
        </div>
      </div>

      <div className="py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <Card className="border-eco-medium-green">
            <CardHeader>
              <CardTitle className="text-eco-dark-green">
                Formulario de Pago
              </CardTitle>
              <CardDescription>
                Todos los campos marcados con * son obligatorios.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handlePayment} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Nombre completo */}
                  <div className="space-y-2">
                    <Label htmlFor="fullName">Nombre completo *</Label>
                    <Input
                      id="fullName"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Teléfono */}
                  <div className="space-y-2">
                    <Label htmlFor="phone">Teléfono *</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <hr className="my-4" />

                <h3 className="text-lg font-semibold">
                  Detalles de la tarjeta
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Nombre en la tarjeta */}
                  <div className="space-y-2">
                    <Label htmlFor="cardName">Nombre en la tarjeta *</Label>
                    <Input
                      id="cardName"
                      name="cardName"
                      value={formData.cardName}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Número de tarjeta */}
                  <div className="space-y-2">
                    <Label htmlFor="cardNumber">Número de tarjeta *</Label>
                    <Input
                      id="cardNumber"
                      name="cardNumber"
                      type="text"
                      inputMode="numeric"
                      pattern="\d{16}"
                      maxLength={16}
                      placeholder="0000 0000 0000 0000"
                      value={formData.cardNumber}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Fecha de expiración */}
                  <div className="space-y-2">
                    <Label htmlFor="expiry">Fecha de expiración *</Label>
                    <Input
                      id="expiry"
                      name="expiry"
                      type="text"
                      placeholder="MM/AA"
                      pattern="(0[1-9]|1[0-2])\/\d{2}"
                      value={formData.expiry}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* CVV */}
                  <div className="space-y-2">
                    <Label htmlFor="cvv">CVV *</Label>
                    <Input
                      id="cvv"
                      name="cvv"
                      type="password"
                      inputMode="numeric"
                      maxLength={4}
                      pattern="\d{3,4}"
                      placeholder="***"
                      value={formData.cvv}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="pt-4">
                  <Button
                    type="submit"
                    className="w-full bg-eco-dark-green hover:bg-eco-medium-green text-white"
                  >
                    Pagar ahora
                  </Button>

                  <p className="text-sm text-gray-500 mt-4">
                    Tu pago será procesado de forma segura. Aceptamos tarjetas
                    Visa, Mastercard y American Express.
                  </p>
                </div>
              </form>
            </CardContent>
          </Card>

          <div className="mt-12 bg-eco-cream p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold text-eco-dark-green mb-4">
              Información sobre Reservas
            </h2>
            <ul className="list-disc ml-6 space-y-2">
              <li>Horario de check-in: 15:00 hrs / Check-out: 12:00 hrs.</li>
              <li>
                Se requiere un depósito del 30% para confirmar la reserva.
              </li>
              <li>
                Cancelación gratuita hasta 48 horas antes de la fecha de
                llegada.
              </li>
              <li>
                Para grupos de más de 8 personas, contactar directamente por
                email.
              </li>
              <li>
                Si necesitas asistencia con tu reserva, llámanos al +123 456
                7890.
              </li>
            </ul>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
