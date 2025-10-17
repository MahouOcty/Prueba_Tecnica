const postgres = require("postgres");
require('dotenv').config();

/**
 * Conexión con la base de datos.
 */
const sql = postgres(process.env.DATABASE_URL);

/**
 * Verifica la conexión a la base de datos
 * @returns {Promise<boolean>} True si la conexión es exitosa
 */
const testConnection = async () => {
  try {
    const result = await sql`SELECT version() AS postgres_version`;
    console.log('✅ Conectado a PostgreSQL:', result[0].postgres_version);
    return true;
  } catch (error) {
    console.error('❌ Error conectando a PostgreSQL:', error.message);
    throw error;
  }
};

module.exports = {
    sql,
    testConnection
}
