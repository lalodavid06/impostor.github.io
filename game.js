// Datos del juego: categorías y elementos
const gameData = {
    "liga-mx": {
        name: "Liga MX",
        items: [
            "América", "Chivas", "Cruz Azul", "Pumas", "Tigres", 
            "Monterrey", "Santos", "Toluca", "León", "Pachuca",
            "Atlas", "Mazatlán", "Juárez", "Necaxa", "Querétaro",
            "Tijuana", "Puebla", "San Luis"
        ]
    },
    "champions": {
        name: "Champions League",
        items: [
            "Real Madrid", "Barcelona", "Bayern Munich", "Manchester City",
            "Liverpool", "Chelsea", "AC Milan", "Inter Milan", "Juventus",
            "Paris Saint-Germain", "Manchester United", "Arsenal",
            "Ajax", "Porto", "Benfica", "Borussia Dortmund"
        ]
    },
    "futbolistas": {
        name: "Futbolistas famosos",
        items: [
            "Lionel Messi", "Cristiano Ronaldo", "Pelé", "Diego Maradona",
            "Zinedine Zidane", "Ronaldo Nazário", "Ronaldinho", "Neymar",
            "Kylian Mbappé", "Johan Cruyff", "Franz Beckenbauer",
            "Alfredo Di Stéfano", "Eusebio", "George Best", "Lev Yashin"
        ]
    },
    "peliculas": {
        name: "Películas famosas",
        items: [
            "El Padrino", "Titanic", "Avatar", "Star Wars", "El Señor de los Anillos",
            "Harry Potter", "Jurassic Park", "Forrest Gump", "Pulp Fiction",
            "Matrix", "Gladiador", "Toy Story", "La La Land", "Parásitos",
            "Coco", "Avengers: Endgame"
        ]
    },
    "celebridades": {
        name: "Celebridades",
        items: [
            "Dwayne Johnson", "Taylor Swift", "Beyoncé", "Leonardo DiCaprio",
            "Jennifer Lopez", "Will Smith", "Oprah Winfrey", "Tom Hanks",
            "Angelina Jolie", "Brad Pitt", "Scarlett Johansson", "Robert Downey Jr.",
            "Selena Gomez", "Justin Bieber", "Rihanna", "Lady Gaga"
        ]
    },
    "influencers": {
        name: "Influencers mexicanos",
        items: [
            "Yuya", "Juanpa Zurita", "Kimberly Loaiza", "Werevertumorro",
            "Luisito Comunica", "Chumel Torres", "Danna Alquati", "Paty Cantú",
            "Mauricio Mancera", "Geraldine Bazán", "Michell Morones", "Pamela Allier"
        ]
    },
    "cantantes": {
        name: "Cantantes famosos",
        items: [
            "Bad Bunny", "Shakira", "Maluma", "Karol G", "J Balvin",
            "Ozuna", "Daddy Yankee", "Romeo Santos", "Luis Miguel",
            "Juanes", "Alejandro Sanz", "Enrique Iglesias", "Ricky Martin",
            "Thalía", "Paulina Rubio", "Gloria Trevi"
        ]
    },
    "comida": {
        name: "Comida",
        items: [
            "Tacos", "Pizza", "Hamburguesa", "Sushi", "Pasta",
            "Enchiladas", "Mole", "Chiles en nogada", "Tamales",
            "Pozole", "Ceviche", "Paella", "Lasagna", "Ramen",
            "Curry", "Falafel", "Hummus", "Guacamole"
        ]
    },
    "ciudades": {
        name: "Ciudades famosas",
        items: [
            "París", "Nueva York", "Londres", "Tokio", "Roma",
            "Barcelona", "Berlín", "Ámsterdam", "Dubái", "Singapur",
            "Hong Kong", "Sídney", "Los Ángeles", "Ciudad de México",
            "Madrid", "Buenos Aires", "Río de Janeiro", "Toronto"
        ]
    },
    "paises": {
        name: "Países famosos",
        items: [
            "México", "Estados Unidos", "Canadá", "Francia", "Italia",
            "España", "Alemania", "Reino Unido", "Japón", "China",
            "Australia", "Brasil", "Argentina", "Chile", "Colombia",
            "India", "Rusia", "Egipto", "Sudáfrica"
        ]
    },
    "marcas": {
        name: "Marcas famosas",
        items: [
            "Apple", "Google", "Microsoft", "Amazon", "Coca-Cola",
            "Nike", "Adidas", "Toyota", "Mercedes-Benz", "BMW",
            "Samsung", "Sony", "McDonald's", "Starbucks", "Netflix",
            "Disney", "Gucci", "Louis Vuitton", "Zara", "H&M"
        ]
    }
};

// Variables globales del juego
let currentPlayers = 4;
let currentCategory = "";
let currentCategoryName = "";
let secretElement = "";
let impostorIndex = -1;
let currentPlayerIndex = 0;
let playersData = [];

// Elementos del DOM
const startScreen = document.getElementById('start-screen');
const roleScreen = document.getElementById('role-screen');
const endScreen = document.getElementById('end-screen');
const playerCountInput = document.getElementById('player-count');
const playerCountText = document.getElementById('player-count-text');
const decreasePlayersBtn = document.getElementById('decrease-players');
const increasePlayersBtn = document.getElementById('increase-players');
const categorySelect = document.getElementById('category-select');
const randomCategoryBtn = document.getElementById('random-category');
const selectedCategoryText = document.getElementById('selected-category-text');
const startGameBtn = document.getElementById('start-game');
const themeToggleBtn = document.getElementById('theme-toggle');
const categoryDisplay = document.getElementById('category-display');
const playerNameElement = document.getElementById('player-name');
const playerCategoryElement = document.getElementById('player-category');
const playerRoleElement = document.getElementById('player-role');
const playerSecretElement = document.getElementById('player-secret');
const impostorWarning = document.getElementById('impostor-warning');
const prevPlayerBtn = document.getElementById('prev-player');
const nextPlayerBtn = document.getElementById('next-player');
const finishRolesBtn = document.getElementById('finish-roles');
const backToMenuBtn = document.getElementById('back-to-menu');
const progressFill = document.getElementById('progress-fill');
const currentPlayerDisplay = document.getElementById('current-player-display');
const totalPlayersDisplay = document.getElementById('total-players-display');
const summaryPlayersElement = document.getElementById('summary-players');
const summaryCategoryElement = document.getElementById('summary-category');
const summarySecretElement = document.getElementById('summary-secret');
const summaryImpostorElement = document.getElementById('summary-impostor');
const playAgainBtn = document.getElementById('play-again');
const newGameBtn = document.getElementById('new-game');

// Inicialización del juego
document.addEventListener('DOMContentLoaded', function() {
    initGame();
});

function initGame() {
    // Configurar eventos
    decreasePlayersBtn.addEventListener('click', () => updatePlayerCount(-1));
    increasePlayersBtn.addEventListener('click', () => updatePlayerCount(1));
    playerCountInput.addEventListener('change', (e) => {
        const value = parseInt(e.target.value);
        if (value >= 3 && value <= 7) {
            currentPlayers = value;
            updatePlayerCountDisplay();
        } else {
            playerCountInput.value = currentPlayers;
        }
    });
    
    randomCategoryBtn.addEventListener('click', selectRandomCategory);
    categorySelect.addEventListener('change', updateSelectedCategory);
    startGameBtn.addEventListener('click', startGame);
    themeToggleBtn.addEventListener('click', toggleTheme);
    prevPlayerBtn.addEventListener('click', showPreviousPlayer);
    nextPlayerBtn.addEventListener('click', showNextPlayer);
    finishRolesBtn.addEventListener('click', finishRoleAssignment);
    backToMenuBtn.addEventListener('click', goBackToMenu);
    playAgainBtn.addEventListener('click', playAgain);
    newGameBtn.addEventListener('click', newGame);
    
    // Inicializar tema
    const savedTheme = localStorage.getItem('impostor-theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeButton(savedTheme);
    
    // Actualizar display inicial
    updatePlayerCountDisplay();
    updateSelectedCategory();
}

// Funciones para manejar jugadores
function updatePlayerCount(change) {
    currentPlayers += change;
    
    if (currentPlayers < 3) currentPlayers = 3;
    if (currentPlayers > 7) currentPlayers = 7;
    
    updatePlayerCountDisplay();
}

function updatePlayerCountDisplay() {
    playerCountInput.value = currentPlayers;
    playerCountText.textContent = `${currentPlayers} jugador${currentPlayers !== 1 ? 'es' : ''}`;
}

// Funciones para manejar categorías
function selectRandomCategory() {
    const categories = Object.keys(gameData);
    const randomIndex = Math.floor(Math.random() * categories.length);
    const randomCategory = categories[randomIndex];
    
    categorySelect.value = randomCategory;
    updateSelectedCategory();
    
    // Mostrar feedback visual
    selectedCategoryText.innerHTML = `<i class="fas fa-random"></i> Categoría aleatoria seleccionada: <strong>${gameData[randomCategory].name}</strong>`;
    selectedCategoryText.style.display = 'block';
    
    // Resaltar temporalmente
    selectedCategoryText.classList.add('highlight');
    setTimeout(() => {
        selectedCategoryText.classList.remove('highlight');
    }, 2000);
}

function updateSelectedCategory() {
    const selectedValue = categorySelect.value;
    
    if (selectedValue && gameData[selectedValue]) {
        currentCategory = selectedValue;
        currentCategoryName = gameData[selectedValue].name;
        selectedCategoryText.textContent = `Categoría seleccionada: ${currentCategoryName}`;
        selectedCategoryText.style.display = 'block';
    } else {
        currentCategory = "";
        currentCategoryName = "";
        selectedCategoryText.style.display = 'none';
    }
}

// Funciones para iniciar el juego
function startGame() {
    // Validar que se haya seleccionado una categoría
    if (!currentCategory) {
        alert("Por favor selecciona una categoría o elige 'Categoría Aleatoria'");
        return;
    }
    
    // Seleccionar elemento secreto
    const categoryItems = gameData[currentCategory].items;
    secretElement = categoryItems[Math.floor(Math.random() * categoryItems.length)];
    
    // Seleccionar impostor aleatoriamente
    impostorIndex = Math.floor(Math.random() * currentPlayers);
    
    // Crear datos de jugadores
    playersData = [];
    for (let i = 0; i < currentPlayers; i++) {
        playersData.push({
            id: i + 1,
            name: `Jugador ${i + 1}`,
            isImpostor: i === impostorIndex,
            category: currentCategoryName,
            secret: i === impostorIndex ? "???" : secretElement
        });
    }
    
    // Actualizar pantalla de roles
    categoryDisplay.textContent = `Categoría: ${currentCategoryName}`;
    totalPlayersDisplay.textContent = currentPlayers;
    
    // Mostrar pantalla de roles
    startScreen.classList.remove('active');
    roleScreen.classList.add('active');
    
    // Mostrar información del primer jugador
    currentPlayerIndex = 0;
    showPlayerInfo();
}

// Funciones para mostrar información de jugadores
function showPlayerInfo() {
    const player = playersData[currentPlayerIndex];
    
    // Actualizar elementos del DOM
    playerNameElement.textContent = player.name;
    playerCategoryElement.textContent = player.category;
    
    if (player.isImpostor) {
        playerRoleElement.textContent = "Impostor";
        playerRoleElement.className = "info-value role-impostor";
        playerSecretElement.textContent = "???";
        impostorWarning.style.display = "flex";
    } else {
        playerRoleElement.textContent = "Jugador Normal";
        playerRoleElement.className = "info-value role-normal";
        playerSecretElement.textContent = player.secret;
        impostorWarning.style.display = "none";
    }
    
    // Actualizar barra de progreso
    const progressPercentage = ((currentPlayerIndex + 1) / currentPlayers) * 100;
    progressFill.style.width = `${progressPercentage}%`;
    
    // Actualizar textos de progreso
    currentPlayerDisplay.textContent = player.name;
    totalPlayersDisplay.textContent = currentPlayers;
    
    // Actualizar estado de botones
    prevPlayerBtn.disabled = currentPlayerIndex === 0;
    nextPlayerBtn.disabled = currentPlayerIndex === currentPlayers - 1;
}

function showNextPlayer() {
    if (currentPlayerIndex < currentPlayers - 1) {
        currentPlayerIndex++;
        showPlayerInfo();
    }
}

function showPreviousPlayer() {
    if (currentPlayerIndex > 0) {
        currentPlayerIndex--;
        showPlayerInfo();
    }
}

function finishRoleAssignment() {
    // Actualizar pantalla final
    summaryPlayersElement.textContent = currentPlayers;
    summaryCategoryElement.textContent = currentCategoryName;
    summarySecretElement.textContent = secretElement;
    summaryImpostorElement.textContent = `Jugador ${impostorIndex + 1}`;
    
    // Cambiar a pantalla final
    roleScreen.classList.remove('active');
    endScreen.classList.add('active');
}

// Funciones de navegación
function goBackToMenu() {
    roleScreen.classList.remove('active');
    startScreen.classList.add('active');
}

function playAgain() {
    // Mantener misma configuración pero reiniciar asignaciones
    startGame();
}

function newGame() {
    endScreen.classList.remove('active');
    startScreen.classList.add('active');
}

// Funciones de tema
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('impostor-theme', newTheme);
    
    updateThemeButton(newTheme);
}

function updateThemeButton(theme) {
    if (theme === 'dark') {
        themeToggleBtn.innerHTML = '<i class="fas fa-sun"></i> Modo Claro';
    } else {
        themeToggleBtn.innerHTML = '<i class="fas fa-moon"></i> Modo Oscuro';
    }
}

// Efectos de sonido (opcional)
function playSound(sound) {
    // Esta función podría implementarse con archivos de audio
    // Por simplicidad, solo mostramos un esqueleto
    console.log(`Reproduciendo sonido: ${sound}`);
}