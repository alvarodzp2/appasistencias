import { IonText } from "@ionic/react";

export default function EmptyState({ text }: { text: string }) {
  return (
    <div className="ion-text-center ion-padding">
      <IonText color="medium">
        <p>{text}</p>
      </IonText>
    </div>
  );
}
