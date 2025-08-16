import {
  IonPage,
  IonContent,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
  useIonToast
} from "@ionic/react";
import { useState, useMemo } from "react";
import { useHistory } from "react-router-dom";

export default function Registro() {
  const [cedula, setCedula] = useState("");
  const [nombres, setNombres] = useState("");
  const [apellidos, setApellidos] = useState("");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");
  const [loading, setLoading] = useState(false);
  const [toast] = useIonToast();
  const history = useHistory();

  // username generado automáticamente desde el correo
  const user = useMemo(() => (email || "").split("@")[0] || "", [email]);

  // Regex de validaciones
  const cedulaTelefonoRegex = /^\d{10}$/;
  const nombreRegex = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;

  const onSubmit = async () => {
    const _cedula = cedula.trim();
    const _nombres = nombres.trim();
    const _apellidos = apellidos.trim();
    const _email = email.trim().toLowerCase();
    const _telefono = telefono.trim();

    if (!_cedula || !_nombres || !_apellidos || !_email || !_telefono) {
      toast({ message: "Todos los campos son obligatorios", color: "warning", duration: 2000 });
      return;
    }

    // Validaciones estrictas
    if (!cedulaTelefonoRegex.test(_cedula)) {
      toast({ message: "La cédula debe tener exactamente 10 dígitos", color: "danger", duration: 2200 });
      return;
    }
    if (!nombreRegex.test(_nombres)) {
      toast({ message: "Los nombres solo deben contener letras y espacios", color: "danger", duration: 2200 });
      return;
    }
    if (!nombreRegex.test(_apellidos)) {
      toast({ message: "Los apellidos solo deben contener letras y espacios", color: "danger", duration: 2200 });
      return;
    }
    if (!_email.endsWith("@puce.edu.ec")) {
      toast({ message: "El correo debe ser del dominio @puce.edu.ec", color: "danger", duration: 2200 });
      return;
    }
    if (!cedulaTelefonoRegex.test(_telefono)) {
      toast({ message: "El teléfono debe tener exactamente 10 dígitos", color: "danger", duration: 2200 });
      return;
    }

    try {
      setLoading(true);
      const response = await fetch("https://puce.estudioika.com/api/examen.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user,               // generado del correo
          id: _cedula,        // cédula = id de la API
          names: _nombres,
          lastnames: _apellidos,
          mail: _email,
          phone: _telefono
        })
      });

      if (!response.ok) throw new Error("Error al registrarse");

      toast({ message: "Registro exitoso", color: "success", duration: 1800 });
      history.replace("/"); // vuelve al login
    } catch (error: any) {
      toast({ message: error?.message || "No se pudo registrar", color: "danger", duration: 2200 });
    } finally {
      setLoading(false);
    }
  };

  // Sanitizar entradas en tiempo real
  const handleCedulaChange = (v?: string | null) => {
    const onlyDigits = (v || "").replace(/\D/g, "").slice(0, 10);
    setCedula(onlyDigits);
  };
  const handleTelefonoChange = (v?: string | null) => {
    const onlyDigits = (v || "").replace(/\D/g, "").slice(0, 10);
    setTelefono(onlyDigits);
  };
  const handleNombreChange = (setter: (v: string) => void) => (v?: string | null) => {
    // Permite letras, espacios y acentos; elimina números y otros símbolos
    const cleaned = (v || "").replace(/[^A-Za-zÁÉÍÓÚáéíóúÑñ\s]/g, " ").replace(/\s+/g, " ");
    setter(cleaned);
  };

  return (
    <IonPage>
      <IonContent fullscreen>
        <div className="page-center">
          <div className="glass-card">
            <h2 style={{ textAlign: "center" }}>Registro</h2>

            <IonItem>
              <IonLabel position="floating">Cédula</IonLabel>
              <IonInput
                type="text"
                inputmode="numeric"
                maxlength={10}
                value={cedula}
                placeholder="10 dígitos"
                onIonChange={(e) => handleCedulaChange(e.detail.value)}
              />
            </IonItem>

            <IonItem>
              <IonLabel position="floating">Nombres</IonLabel>
              <IonInput
                value={nombres}
                onIonChange={(e) => handleNombreChange(setNombres)(e.detail.value)}
              />
            </IonItem>

            <IonItem>
              <IonLabel position="floating">Apellidos</IonLabel>
              <IonInput
                value={apellidos}
                onIonChange={(e) => handleNombreChange(setApellidos)(e.detail.value)}
              />
            </IonItem>

            <IonItem>
              <IonLabel position="floating">Email</IonLabel>
              <IonInput
                type="email"
                value={email}
                placeholder="ejemplo@puce.edu.ec"
                onIonChange={(e) => setEmail((e.detail.value || "").trim())}
              />
            </IonItem>

            {/* Mostrar usuario generado (solo lectura) */}
            <IonItem lines="none">
              <IonLabel>Usuario generado</IonLabel>
              <div style={{ padding: "12px 0", fontWeight: 600 }}>{user || "-"}</div>
            </IonItem>

            <IonItem>
              <IonLabel position="floating">Teléfono</IonLabel>
              <IonInput
                type="text"
                inputmode="tel"
                maxlength={10}
                value={telefono}
                placeholder="10 dígitos"
                onIonChange={(e) => handleTelefonoChange(e.detail.value)}
              />
            </IonItem>

            <div className="form-actions" style={{ marginTop: 12 }}>
              <IonButton expand="block" onClick={onSubmit} disabled={loading}>
                {loading ? "Enviando..." : "Registrarse"}
              </IonButton>
              <IonButton expand="block" fill="clear" routerLink="/" color="medium" disabled={loading}>
                Volver al Login
              </IonButton>
            </div>
          </div>
        </div>
      </IonContent>
    </IonPage>
  );
}
