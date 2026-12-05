use nsh_core::prelude::*;

#[native_module("mi-login-native")]
fn native(registry: &mut Registry) {
    registry.module::<Auth>();
}

#[module]
pub struct Auth;

#[module]
impl Auth {
    pub fn validate(email: String, password: String) -> Result<(), String> {
        if !email.contains('@') || email.len() < 5 {
            return Err("El correo electrónico no es válido.".to_string());
        }
        if password.len() < 8 {
            return Err("La contraseña debe tener al menos 8 caracteres.".to_string());
        }
        Ok(())
    }
}