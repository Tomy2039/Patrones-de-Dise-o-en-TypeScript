import { INotifier } from "../interfaces/INotifier";

export class SmsNotifier implements INotifier {
  send(to: string, message: string): void {
    if (!/^\+?\d{10,15}$/.test(to)) {
      throw new Error(" Número de teléfono inválido");
    }
    console.log(`[SMS] A: ${to} — ${message}`);
  }
}
