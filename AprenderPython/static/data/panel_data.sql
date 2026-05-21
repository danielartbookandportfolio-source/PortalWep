CREATE DATABASE game_db;

USE game_db;

CREATE TABLE panel (
    id INT AUTO_INCREMENT PRIMARY KEY,
    image VARCHAR(255) NOT NULL,
    title VARCHAR(100) NOT NULL,
    description TEXT NOT NULL
);

INSERT INTO panel (image, title, description) VALUES
('/static/images/menuPrincipal/menuPrincipal_01.png', 'Artefactos Magicos', 'Descubre todo tipo de artefactos arcanos'),
('/static/images/menuPrincipal/menuPrincipal_02.png', 'Guerreros Antiguos', 'Conoce a los héroes legendarios'),
('/static/images/menuPrincipal/menuPrincipal_03.png', 'Hechizos Perdidos', 'Magia olvidada del antiguo mundo'),
('/static/images/menuPrincipal/menuPrincipal_04.png', 'Portales Oscuros', 'Explora dimensiones desconocidas');

SELECT * FROM panel;