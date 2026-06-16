// Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
#[tauri::command]
pub fn greet() -> String {
    format!("¡Hola mundo! ¡Saludos desde Rust!")
}
