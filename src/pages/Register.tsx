import { IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonContent, IonInput, IonItem, IonPage } from '@ionic/react';
import { useState } from 'react';

import './Register.css';

export const formatPhoneNumber = (value: string): string => {
  const digits = value.replace(/\D/g, '').slice(0, 11);

  if (digits.length === 0) {
    return '';
  }

  if (digits.length <= 2) {
    return `(${digits}`;
  }

  const areaCode = digits.slice(0, 2);
  const number = digits.slice(2);

  if (digits.length <= 6) {
    return `(${areaCode}) ${number}`;
  }

  if (digits.length <= 10) {
    return `(${areaCode}) ${number.slice(0, 4)}-${number.slice(4)}`;
  }

  return `(${areaCode}) ${number.slice(0, 5)}-${number.slice(5)}`;
};

const Register: React.FC = () => {
  const [phone, setPhone] = useState('');

  return (
    <IonPage>
      <IonContent fullscreen className="register-content">
        <div className="register-screen">
          <IonCard className="register-card">
            <IonCardHeader>
              <IonCardTitle className="register-title">Cadastro de informações</IonCardTitle>
            </IonCardHeader>

            <IonCardContent>
              <IonItem className="register-item">
                <IonInput type="text" label="Nome" labelPlacement="floating" placeholder="Insira o seu nome" />
              </IonItem>
              <IonItem className="register-item">
                <IonInput type="email" label="E-mail" labelPlacement="floating" placeholder="Insira o seu e-mail" />
              </IonItem>
              <IonItem className="register-item">
                <IonInput type="password" label="Senha" labelPlacement="floating" placeholder="Insira a sua senha" />
              </IonItem>
              <IonItem className="register-item">
                <IonInput
                  type="password"
                  label="Confirme sua senha"
                  labelPlacement="floating"
                  placeholder="Confirme a sua senha"
                />
              </IonItem>
              <IonItem className="register-item">
                <IonInput
                  type="tel"
                  inputMode="numeric"
                  label="Telefone"
                  labelPlacement="floating"
                  placeholder="(11) 99999-9999"
                  maxlength={15}
                  value={phone}
                  onIonInput={(event) => setPhone(formatPhoneNumber(String(event.detail.value ?? '')))}
                />
              </IonItem>
            </IonCardContent>
          </IonCard>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Register;
