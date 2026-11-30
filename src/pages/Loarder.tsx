import { IonContent, IonPage, IonSpinner } from '@ionic/react';

import './Loarder.css';

const Loarder: React.FC = () => {
  return (
    <IonPage>
      <IonContent className="loader-content">
        <IonSpinner />
      </IonContent>
    </IonPage>
  );
};

export default Loarder;
