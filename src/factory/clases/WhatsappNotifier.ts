import { INotifier } from "../interfaces/INotifier";

export class WhatsappNotifier implements INotifier {
  send(to: string, message: string): void {
    if (!/^\+?\d{10,15}$/.test(to)) {
      throw new Error(" Número de WhatsApp inválido");
    }
    console.log(`[WhatsApp] A: ${to} — ${message}`);
  }
}
