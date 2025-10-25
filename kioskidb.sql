-- Crear la base de datos (si no existe)
CREATE DATABASE IF NOT EXISTS kioskidb;

-- Seleccionar la base de datos
USE kioskidb;

-- ============================================
-- 🧑 Tabla de usuarios
-- ============================================
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    address VARCHAR(255),
    phone_number VARCHAR(20),
    is_admin BOOLEAN DEFAULT FALSE, -- Nuevo campo
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- 📦 Tabla de productos
-- ============================================
CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    stock_quantity INT NOT NULL,
    expiration_date DATE,
    image_url VARCHAR(255),
    is_visible BOOLEAN DEFAULT FALSE, -- Nuevo campo
    characteristics JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- 🛒 Tabla de carrito de compras
-- ============================================
CREATE TABLE cart_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL,
    added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- ============================================
-- 📦 Tabla de pedidos
-- ============================================
CREATE TABLE orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    total_amount DECIMAL(10, 2) NOT NULL,
    status ENUM('pending', 'completed', 'cancelled') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ============================================
-- 🧾 Tabla de detalles del pedido
-- ============================================
CREATE TABLE order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- ============================================
-- 🧪 Inserción de usuario admin // para el profesor, en caso de querer crear un usuario en frontend solo se puede crear usuarios como comprador, por tema de seguridad
-- ============================================

INSERT INTO users (full_name, email, password, address, phone_number, is_admin)
VALUES (
  'Administrador',
  'admin@kioski.com',
  'admin123', 
  'Oficina Central',
  '999999999',
  TRUE
);

INSERT INTO products (name, description, price, stock_quantity, expiration_date, image_url, is_visible, characteristics, created_at)
VALUES
('Arroz Blanco 1kg', 'Arroz de grano largo ideal para acompañar cualquier comida', 4.50, 200, '2026-05-01', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIXEEuEvphHebkqCKAfEjsbtynhH69DCKnWA&s', TRUE, '[{"peso": "1kg"}, {"tipo": "grano largo"}, {"marca": "Costeño"}, {"uso": "alimentación"}, {"empaque": "bolsa"}]', NOW()),
('Fideos Spaghetti 500g', 'Fideos de trigo duro para pastas y guisos', 3.20, 180, '2026-08-15', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_okB8Dm08Nidkm8AcXMIROryX3EhBxSDwcQ&s', TRUE, '[{"peso": "500g"}, {"tipo": "spaghetti"}, {"marca": "Don Vittorio"}, {"uso": "alimentación"}, {"empaque": "bolsa"}]', NOW()),
('Aceite Vegetal 1L', 'Aceite vegetal refinado para freír y cocinar', 10.90, 150, '2026-12-31', 'https://metroio.vtexassets.com/arquivos/ids/515982/786936-1-175221.jpg?v=638455272801870000', TRUE, '[{"capacidad": "1L"}, {"tipo": "vegetal"}, {"uso": "cocina"}, {"presentación": "botella"}, {"marca": "Primor"}]', NOW()),
('Azúcar Rubia 1kg', 'Azúcar rubia natural sin refinar', 4.00, 220, '2026-09-10', 'https://media.falabella.com/tottusPE/40363704_1/w=1500,h=1500,fit=pad', TRUE, '[{"peso": "1kg"}, {"tipo": "rubia"}, {"uso": "endulzante"}, {"origen": "caña"}, {"marca": "Paramonga"}]', NOW()),
('Sal Yodada 1kg', 'Sal fina yodada para consumo diario', 2.50, 250, '2028-03-20', 'https://plazavea.vteximg.com.br/arquivos/ids/32481720-418-418/20130448.jpg', TRUE, '[{"peso": "1kg"}, {"tipo": "yodada"}, {"uso": "cocina"}, {"marca": "Cajamarquina"}, {"presentación": "bolsa"}]', NOW()),
('Lentejas 500g', 'Lentejas secas listas para cocción rápida', 3.80, 170, '2027-02-01', 'https://plazavea.vteximg.com.br/arquivos/ids/27552452-450-450/995413.jpg?v=638313121359870000', TRUE, '[{"peso": "500g"}, {"tipo": "menestra"}, {"uso": "alimentación"}, {"marca": "Mirasol"}, {"empaque": "bolsa"}]', NOW()),
('Atún en Agua 170g', 'Atún desmenuzado en agua, bajo en grasa', 7.50, 120, '2027-09-30', 'https://4msurtidos.com/cdn/shop/products/20193004.jpg?v=1592960786', TRUE, '[{"peso": "170g"}, {"presentación": "enlatado"}, {"sabor": "natural"}, {"marca": "Florida"}, {"uso": "alimentación"}]', NOW()),
('Sardinas en Salsa 155g', 'Sardinas en salsa de tomate', 5.20, 100, '2027-04-15', 'https://images.rappi.pe/products/1669319584559_1669319576750_1669319574208.png', TRUE, '[{"peso": "155g"}, {"tipo": "salsa de tomate"}, {"presentación": "enlatado"}, {"marca": "Gloria"}, {"uso": "alimentación"}]', NOW()),
('Galletas de Vainilla 150g', 'Galletas dulces sabor vainilla, crocantes', 2.80, 300, '2026-01-01', 'https://plazavea.vteximg.com.br/arquivos/ids/30567828-512-512/164603.jpg', TRUE, '[{"peso": "150g"}, {"sabor": "vainilla"}, {"tipo": "dulce"}, {"empaque": "paquete"}, {"marca": "Field"}]', NOW()),
('Cereal de Maíz 250g', 'Cereal de maíz tostado ideal para desayuno', 8.50, 180, '2026-11-11', 'https://media.falabella.com/tottusPE/43376555_1/w=800,h=800,fit=pad', TRUE, '[{"peso": "250g"}, {"tipo": "maíz"}, {"uso": "desayuno"}, {"marca": "Kellogg\'s"}, {"presentación": "caja"}]', NOW()),
('Agua Mineral 625ml', 'Agua mineral natural sin gas', 2.50, 300, '2026-12-31', 'https://www.ofimarket.pe/cdn/shop/files/PR14779_600x600_crop_center.jpg?v=1721426434', TRUE, '[{"capacidad": "625ml"}, {"tipo": "sin gas"}, {"marca": "San Mateo"}, {"uso": "bebida"}, {"envase": "botella PET"}]', NOW()),
('Refresco Cola 500ml', 'Bebida gaseosa sabor cola', 4.00, 250, '2026-12-31', 'https://yopo.pe/wp-content/uploads/2023/12/COCA-500-ORIGINAL-RAPPI.jpg', TRUE, '[{"capacidad": "500ml"}, {"tipo": "cola"}, {"marca": "Coca-Cola"}, {"envase": "botella"}, {"azúcar": "sí"}]', NOW()),
('Jugo de Naranja 1L', 'Jugo natural de naranja sin preservantes', 8.50, 100, '2026-08-30', 'https://tofuu.getjusto.com/orioneat-local/resized2/We2RLZQGv96k9Ld7b-2400-x.webp', TRUE, '[{"capacidad": "1L"}, {"sabor": "naranja"}, {"tipo": "natural"}, {"marca": "Selva"}, {"uso": "bebida"}]', NOW()),
('Leche Entera 1L', 'Leche entera pasteurizada', 6.50, 180, '2026-05-15', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcKBtMnG3tSLb-8K8XHpIAs9hbLXWLSQMysA&s', TRUE, '[{"capacidad": "1L"}, {"tipo": "entera"}, {"marca": "Gloria"}, {"origen": "vaca"}, {"uso": "alimentación"}]', NOW()),
('Detergente en Polvo 800g', 'Detergente para lavado de ropa', 9.90, 200, '2027-01-01', 'https://promart.vteximg.com.br/arquivos/ids/8725249-700-700/130955.jpg?v=638785317038230000', TRUE, '[{"peso": "800g"}, {"tipo": "en polvo"}, {"uso": "lavado"}, {"marca": "Ace"}, {"fragancia": "fresca"}]', NOW()),
('Suavizante de Ropa 1L', 'Suavizante con aroma floral', 7.80, 160, '2027-01-01', 'https://oechsle.vteximg.com.br/arquivos/ids/8078376-1000-1000/image-2415ab966bc24fa484b95c551152f74b.jpg?v=637848734961400000', TRUE, '[{"capacidad": "1L"}, {"tipo": "líquido"}, {"uso": "ropa"}, {"fragancia": "floral"}, {"marca": "Downy"}]', NOW()),
('Lavavajilla Líquido 750ml', 'Detergente líquido para vajilla', 6.20, 180, '2027-06-01', 'https://plazavea.vteximg.com.br/arquivos/ids/30698446-300-300/20464136.jpg?v=638766402842930000', TRUE, '[{"capacidad": "750ml"}, {"tipo": "líquido"}, {"uso": "vajilla"}, {"marca": "Sapolio"}, {"fragancia": "limón"}]', NOW()),
('Limpiador Multiusos 900ml', 'Limpiador desinfectante para el hogar', 8.00, 150, '2027-09-15', 'https://plazavea.vteximg.com.br/arquivos/ids/22277821-450-450/1001088003.jpg?v=638049613481400000', TRUE, '[{"capacidad": "900ml"}, {"tipo": "multiusos"}, {"uso": "hogar"}, {"marca": "Mr. Músculo"}, {"fragancia": "pino"}]', NOW()),
('Escoba Plástica', 'Escoba de cerdas duras con mango largo', 12.00, 100, '2028-01-01', 'https://solindalsac.com/industrial/wp-content/uploads/2020/12/2915-0-600x600.jpg', TRUE, '[{"material": "plástico"}, {"color": "azul"}, {"uso": "barrido"}, {"tamaño": "estándar"}, {"marca": "Nassau"}]', NOW()),
('Trapeador con Balde', 'Trapeador giratorio con sistema exprime fácil', 45.00, 80, '2028-01-01', 'https://media.falabella.com/falabellaPE/121488823_04/w=800,h=800,fit=pad', TRUE, '[{"material": "microfibra"}, {"color": "gris"}, {"tipo": "giratorio"}, {"uso": "limpieza de pisos"}, {"marca": "SpinClean"}]', NOW()),
('Papel Higiénico 4 rollos', 'Papel higiénico doble hoja', 6.50, 300, '2028-12-31', 'https://metroio.vtexassets.com/arquivos/ids/358303-800-auto?v=638180581810100000&width=800&height=auto&aspect=true', TRUE, '[{"cantidad": "4 rollos"}, {"tipo": "doble hoja"}, {"color": "blanco"}, {"uso": "higiene"}, {"marca": "Elite"}]', NOW()),
('Shampoo 400ml', 'Shampoo para todo tipo de cabello', 12.00, 150, '2027-12-31', 'https://plazavea.vteximg.com.br/arquivos/ids/30208158-418-418/20112735.jpg', TRUE, '[{"capacidad": "400ml"}, {"uso": "cabello"}, {"tipo": "limpieza"}, {"marca": "Sedal"}, {"fragancia": "floral"}]', NOW()),
('Jabón de Tocador 125g', 'Jabón corporal con aroma refrescante', 3.50, 250, '2027-12-31', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7JdAu8MwXRoi4Bkwt-HHllqZuMgZa1paWpQ&s', TRUE, '[{"peso": "125g"}, {"uso": "cuerpo"}, {"fragancia": "menta"}, {"marca": "Dove"}, {"tipo": "barra"}]', NOW()),
('Pasta Dental 90g', 'Pasta dental con flúor para protección completa', 6.00, 220, '2028-06-01', 'https://m.media-amazon.com/images/I/61vdYHcleYL.jpg', TRUE, '[{"peso": "90g"}, {"uso": "dental"}, {"sabor": "menta"}, {"marca": "Colgate"}, {"beneficio": "protección total"}]', NOW()),
('Cepillo de Dientes', 'Cepillo dental con cerdas suaves', 4.50, 180, '2028-01-01', 'https://images.ctfassets.net/t2436bmmnhys/4iQVuClUrUd9KP88cixglV/54d63be5ddc67fda2c0f0f75b5af51a9/file.png?fm=webp&q=85', TRUE, '[{"tipo": "manual"}, {"uso": "dental"}, {"color": "azul"}, {"marca": "Oral-B"}, {"dureza": "suave"}]', NOW()),
('Desodorante Roll-On', 'Desodorante antitranspirante roll-on unisex', 8.50, 160, '2027-05-01', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWizROPrNJ-kG2KHqnSQ83Kv0N38F6ogAeBg&s', TRUE, '[{"tipo": "roll-on"}, {"uso": "axilas"}, {"capacidad": "50ml"}, {"marca": "Rexona"}, {"fragancia": "fresca"}]', NOW()),
('Café Instantáneo 170g', 'Café instantáneo 100% puro', 18.50, 90, '2027-12-31', 'https://www.cafeorodepuertorico.com/cdn/shop/files/13_0c80e28c-b111-4f63-b6bc-3cf41b241441.jpg?v=1696958172', TRUE, '[{"peso": "170g"}, {"tipo": "instantáneo"}, {"marca": "Nescafé"}, {"uso": "bebida caliente"}, {"intensidad": "media"}]', NOW()),
('Té Verde 20 sobres', 'Té verde natural en sobres individuales', 9.00, 120, '2027-09-01', 'https://vegaperu.vtexassets.com/arquivos/ids/156905/7750520000341.jpg?v=637618916132300000', TRUE, '[{"cantidad": "20 sobres"}, {"tipo": "verde"}, {"marca": "Hornimans"}, {"uso": "infusión"}, {"presentación": "caja"}]', NOW()),
('Pan de Molde 600g', 'Pan de molde blanco suave y fresco', 9.50, 80, '2025-12-01', 'https://vivanda.vtexassets.com/arquivos/ids/207591/20043755.jpg?v=637352579595800000', TRUE, '[{"peso": "600g"}, {"tipo": "blanco"}, {"marca": "Bimbo"}, {"uso": "alimentación"}, {"empaque": "bolsa"}]', NOW()),
('Mermelada de Fresa 250g', 'Mermelada de fresa artesanal', 10.00, 70, '2027-05-30', 'https://plazavea.vteximg.com.br/arquivos/ids/550651-418-418/1643.jpg', TRUE, '[{"peso": "250g"}, {"sabor": "fresa"}, {"tipo": "artesanal"}, {"marca": "La Ibérica"}, {"uso": "panadería"}]', NOW()),
('Huevos Blancos x12', 'Docena de huevos frescos categoría A', 12.00, 60, '2025-11-10', 'https://plazavea.vteximg.com.br/arquivos/ids/25704287-418-418/20171098-1.jpg', TRUE, '[{"cantidad": "12 unidades"}, {"tipo": "blanco"}, {"tamaño": "mediano"}, {"uso": "alimentación"}, {"empaque": "cartón"}]', NOW()),
('Mantequilla 200g', 'Mantequilla pura con sal', 8.20, 90, '2026-02-28', 'https://static-centrallecheraasturiana.pro.centrallecheraasturiana.es/uploads/2017/02/mantequilla_sal_producto.png', TRUE, '[{"peso": "200g"}, {"tipo": "con sal"}, {"uso": "cocina"}, {"marca": "Laive"}, {"presentación": "bloque"}]', NOW()),
('Arroz Integral 1kg', 'Arroz integral alto en fibra', 6.80, 150, '2026-05-01', 'https://images.rappi.pe/products/900050592232_hpviyxvkaqrc_483423626233_duchiewmvxrv_56867_1.png', TRUE, '[{"peso": "1kg"}, {"tipo": "integral"}, {"marca": "Costeño"}, {"beneficio": "fibra alta"}, {"uso": "alimentación"}]', NOW()),
('Avena Instantánea 500g', 'Avena precocida para desayunos nutritivos', 7.50, 140, '2027-03-15', 'https://quaker.lat/pe/sites/pe/files/2023-07/Avena-Inst-720x840.png', TRUE, '[{"peso": "500g"}, {"tipo": "instantánea"}, {"uso": "desayuno"}, {"marca": "Quaker"}, {"origen": "avena 100% natural"}]', NOW()),
('Azúcar Blanca 1kg', 'Azúcar refinada blanca para uso diario', 3.90, 210, '2026-08-10', 'https://plazavea.vteximg.com.br/arquivos/ids/30578638-512-512/20283177.jpg', TRUE, '[{"peso": "1kg"}, {"tipo": "blanca"}, {"uso": "cocina"}, {"marca": "Paramonga"}, {"presentación": "bolsa"}]', NOW());