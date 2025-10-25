import mysql from 'mysql2/promise';

const connection = await mysql.createConnection({
  host: '127.0.0.1',
  user: 'root',
  password: 'adminxx1',
  database: 'kioskidb'
});

// Exporta la conexión para poder usarla en otros archivos
export default connection;