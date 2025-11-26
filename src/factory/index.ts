import { NotifierFactory } from "./clases/NotifierFactory";

export function runFactory() {
  console.log("\n=== FACTORY: Crear notificaciones (Email/SMS/WhatsApp) ===");

  const email = NotifierFactory.create("email");
  email.send("ana@mail.com", "Recordatorio de clase a las 10:00.");

  const sms = NotifierFactory.create("sms");
  sms.send("+5493700000000", "Tu nota de TP1 ya está disponible.");

  const wa = NotifierFactory.create("whatsapp");
  wa.send("+5493700000000", "Se reprogramó la clase para mañana 9:00.");
}
