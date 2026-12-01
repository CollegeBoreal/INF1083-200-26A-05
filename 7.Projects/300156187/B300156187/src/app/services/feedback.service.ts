import { Injectable } from "@angular/core";
import { Application, isAndroid, isIOS } from "@nativescript/core";

@Injectable({ providedIn: "root" })
export class FeedbackService {
  // Petite vibration de confirmation (ex. plat ajouté au panier).
  // iOS : haptique « succès ». Android : vibration courte (50 ms).
  // Si la vibration n'est pas disponible, rien ne se passe : l'animation
  // du bouton suffit comme retour visuel.
  addedToCart(): void {
    if (isIOS) {
      try {
        const generator = UINotificationFeedbackGenerator.new();
        generator.notificationOccurred(UINotificationFeedbackType.Success);
      } catch (e) {
        // Haptique non disponible.
      }
    } else if (isAndroid) {
      try {
        const vibrator = Application.android.context.getSystemService(
          android.content.Context.VIBRATOR_SERVICE,
        ) as android.os.Vibrator;
        vibrator.vibrate(50);
      } catch (e) {
        // Vibration non disponible.
      }
    }
  }
}
