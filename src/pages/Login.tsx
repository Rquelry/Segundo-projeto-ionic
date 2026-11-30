import {
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonButton,
  IonContent,
  IonInput,
  IonItem,
  IonPage,
} from '@ionic/react';

import './Login.css';

const Login: React.FC = () => {
  return (
    <IonPage>
      <IonContent fullscreen className="login-content">
        <div className="tela-login">
          <IonCard className="login-card">
            <IonCardHeader>
              <IonCardTitle className="login-title">App 2</IonCardTitle>
            </IonCardHeader>

            <IonCardContent>
              <IonItem className="login-item">
                <IonInput type="email" label="E-mail" labelPlacement="floating" placeholder="Insira o texto" />
              </IonItem>
              <IonItem className="login-item">
                <IonInput type="password" label="Senha" labelPlacement="floating" placeholder="Insira o texto" />
              </IonItem>
              <IonItem className="login-item">
                <IonButton className="login-link" fill="clear">
                  Esqueci a senha/e-mail
                </IonButton>
              </IonItem>
              <IonItem className="login-item login-actions">
                <IonButton className="login-button" expand="block">
                  Login
                </IonButton>
                <IonButton className="login-link" expand="block" fill="clear" routerLink="/register">
                  Cadastre-se
                </IonButton>
              </IonItem>
            </IonCardContent>
          </IonCard>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Login;
