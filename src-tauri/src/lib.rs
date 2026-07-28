use tauri_plugin_sql::{Migration, MigrationKind, Builder as SqlBuilder};

// Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
#[tauri::command]
fn greet(name: &str) -> String {
    format!("Hello, {}! You've been greeted from Rust!", name)
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    // Definimos las tablas iniciales de la base de datos
    let migrations = vec![
        Migration {
            version: 1,
            description: "crear_tablas_iniciales",
            sql: "
                CREATE TABLE IF NOT EXISTS productos (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    codigo_barras TEXT UNIQUE NOT NULL,
                    nombre TEXT NOT NULL,
                    precio_costo REAL NOT NULL DEFAULT 0.0,
                    precio_venta REAL NOT NULL DEFAULT 0.0,
                    stock INTEGER NOT NULL DEFAULT 0,
                    creado_en DATETIME DEFAULT CURRENT_TIMESTAMP
                );

                CREATE INDEX IF NOT EXISTS idx_codigo_barras ON productos(codigo_barras);

                CREATE TABLE IF NOT EXISTS ventas (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    fecha DATETIME DEFAULT CURRENT_TIMESTAMP,
                    total REAL NOT NULL DEFAULT 0.0
                );

                CREATE TABLE IF NOT EXISTS detalle_ventas (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    venta_id INTEGER NOT NULL,
                    producto_id INTEGER NOT NULL,
                    cantidad INTEGER NOT NULL,
                    precio_unitario REAL NOT NULL,
                    FOREIGN KEY (venta_id) REFERENCES ventas(id) ON DELETE CASCADE,
                    FOREIGN KEY (producto_id) REFERENCES productos(id)
                );

                CREATE TABLE IF NOT EXISTS configuracion (
                    clave TEXT PRIMARY KEY,
                    valor TEXT NOT NULL
                );

                INSERT OR IGNORE INTO configuracion (clave, valor) VALUES 
                ('nombre_negocio', 'Mi Negocio Local'),
                ('rut_negocio', '12.345.678-9'),
                ('direccion', 'Calle Principal #123'),
                ('mensaje_ticket', '¡Gracias por su compra!');
            ",
            kind: MigrationKind::Up,
        }
    ];

    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        // Registramos el plugin de SQLite y le pasamos las migraciones
        .plugin(
            SqlBuilder::default()
                .add_migrations("sqlite:inventario.db", migrations)
                .build()
        )
        .invoke_handler(tauri::generate_handler![greet])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}