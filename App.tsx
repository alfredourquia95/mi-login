import { signal, mount, View } from "nsh";
import { Input } from "nsh/base";
import { Auth } from "mi-login-native"; // Importa tu lógica en Rust

function LoginScreen() {
  const email = signal("");
  const password = signal("");
  const error = signal<string | null>(null);
  const isLoading = signal(false);

  const handleLogin = async () => {
    error.set(null);
    isLoading.set(true);

    // Llamada a tu función de Rust
    const result = Auth.validate(email(), password());

    if (result.isErr) {
      error.set(result.error);
    } else {
      console.log("✅ Login validado correctamente desde Rust");
      // Aquí podrías navegar a otra pantalla
    }
    
    isLoading.set(false);
  };

  return (
    <View class="flex flex-col p-6 pt-24 gap-5 bg-background h-full">
      <text class="text-3xl font-bold text-foreground mb-4">Bienvenido</text>
      
      <View class="flex flex-col gap-2">
        <text class="text-sm font-medium text-muted-foreground">Correo electrónico</text>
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
        <text class="text-sm font-medium text-muted-foreground">Contraseña</text>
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
        <text class="text-sm text-red-500 font-medium">{error()}</text>
      )}

      <button
        onPress={handleLogin}
        disabled={isLoading()}
        class="mt-4 p-3 bg-primary text-primary-foreground rounded-lg font-semibold active:opacity-80 disabled:opacity-50"
      >
        {isLoading() ? "Validando..." : "Iniciar Sesión"}
      </button>
    </View>
  );
}

mount(LoginScreen);