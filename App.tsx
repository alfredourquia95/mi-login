import { signal, mount, View, Text } from "nsh";
import { Input, Button } from "nsh/base";
import { Auth } from "mi-login-native";

function LoginScreen() {
  const email = signal("");
  const password = signal("");
  const error = signal<string | null>(null);
  const isLoading = signal(false);

  const handleLogin = async () => {
    error.set(null);
    isLoading.set(true);

    try {
      // Si la validación falla en Rust, esto lanzará un error (throw)
      Auth.validate(email(), password());
      console.log("✅ Login validado correctamente desde Rust");
      // Aquí podrías navegar a la siguiente pantalla o limpiar el formulario
    } catch (e: any) {
      // Capturamos el texto del error que viene desde Rust
      error.set(String(e));
    } finally {
      // Pase lo que pase (éxito o error), quitamos el estado de carga
      isLoading.set(false);
    }
  };

  return (
    // Añadimos max-w-md y mx-auto para que el formulario se vea centrado y estilizado en web
    <View class="flex flex-col p-6 pt-24 gap-5 bg-background h-full max-w-md mx-auto w-full">
      <Text class="text-3xl font-bold text-foreground mb-4">Bienvenido</Text>
      
      <View class="flex flex-col gap-2">
        <Text class="text-sm font-medium text-muted-foreground">Correo electrónico</Text>
        <Input
          value={email()}
          onChange={({ value }) => email.set(value)}
          placeholder="tu@email.com"
          keyboardType="email-address"
          autoCapitalize="none"
          class="p-3 border border-input rounded-lg bg-card text-foreground focus:ring-2 focus:ring-ring"
        />
      </View>

      <View class="flex flex-col gap-2">
        <Text class="text-sm font-medium text-muted-foreground">Contraseña</Text>
        <Input
          value={password()}
          onChange={({ value }) => password.set(value)}
          placeholder="••••••••"
          masked={true}
          returnKeyType="go"
          onSubmit={handleLogin}
          class="p-3 border border-input rounded-lg bg-card text-foreground focus:ring-2 focus:ring-ring"
        />
      </View>

      {error() && (
        <Text class="text-sm text-red-500 font-medium">{error()}</Text>
      )}

      <Button
        onPress={handleLogin}
        disabled={isLoading()}
        class="mt-4 p-3 bg-primary text-primary-foreground rounded-lg font-semibold active:opacity-80 disabled:opacity-50"
      >
        <Text>{isLoading() ? "Validando..." : "Iniciar Sesión"}</Text>
      </Button>
    </View>
  );
}

mount(LoginScreen);