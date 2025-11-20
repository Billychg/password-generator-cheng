function generatePassword() {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+[]{}|;:,.<>?';
    let password = '';
    // Boucle pour générer 20 caractères aléatoires
    for (let i = 0; i < 20; i++) {
        // Sélectionner un index aléatoire dans la chaîne de caractères
        const randomIndex = Math.floor(Math.random() * characters.length);
        // Ajouter le caractère choisi à la variable password
        password += characters.charAt(randomIndex);
    }
    
    // Afficher le mot de passe généré dans l'élément avec l'id "password"
    document.getElementById('password').value = password;
}