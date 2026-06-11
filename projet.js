
const blocConnexion = document.getElementById('bloc-connexion');
const blocInscription = document.getElementById('bloc-inscription');
const blocDashboard = document.getElementById('bloc-dashboard');

blocInscription.className = "conteneur"; 


blocConnexion.style.display = "block";
blocDashboard.style.display = "none";
blocInscription.style.display = "none";


document.getElementById('vers-inscription').addEventListener("click", function(){
  if (blocConnexion.style.display !== "none") {
      blocConnexion.style.display = "none";
      blocInscription.style.display = "block"; 
  }
});

document.getElementById('vers-connexion').addEventListener("click", function(){
  if (blocInscription.style.display !== "none") {
      blocInscription.style.display = "none";
      blocConnexion.style.display = "block";
  }
});


document.getElementById('bouton-deconnexion').addEventListener("click", function(){
  if (blocDashboard.style.display !== "none") {
    document.body.style.display = "flex"; 
    blocDashboard.style.display = "none";
    blocConnexion.style.display = "block";
  }
});

document.querySelector("#bouton-inscrire").addEventListener("click", function(evenement){ 
    evenement.preventDefault(); 

    const emailsaisi = document.querySelector("#email-inscription").value; 
    const motpasse = document.querySelector("#password-inscription").value; 
    const nomsaisi = document.querySelector("#nom").value; 

    if (emailsaisi === "" || motpasse === "" || nomsaisi === "") {
        alert("Veuillez remplir tous les champs d'inscription.");
        return;
    }

    const compteExistantTexte = localStorage.getItem("user");
    if (compteExistantTexte) {
        const compteExistant = JSON.parse(compteExistantTexte);
     
        if (emailsaisi === compteExistant.email) {
            alert("Ce compte existe déjà ! Connectez-vous.");
        
            blocInscription.style.display = "none";
            blocConnexion.style.display = "block";
            return; 
        }
    }

    const nouvelUtilisateur = { 
        prenom: "", 
        nom: nomsaisi, 
        email: emailsaisi, 
        password: motpasse
    }; 

    localStorage.setItem("user", JSON.stringify(nouvelUtilisateur));
    alert("Inscription réussie ! Allez vous connecter.");

    blocInscription.style.display = "none";
    blocConnexion.style.display = "block";
});

document.getElementById('bouton-connexion').addEventListener("click", function(evenement){
  evenement.preventDefault(); 

  const email = document.getElementById('email').value;
  const mdp = document.getElementById('password').value;


  const utilisateurTexte = localStorage.getItem("user"); 
  if (!utilisateurTexte) {
      alert("Le compte n'existe pas, vous devez vous inscrire !"); 

      blocConnexion.style.display = "none";
      blocInscription.style.display = "block";
      return; 
  }

 
  let Lettres = false;
  let Chiffres = false;

  for (let i = 0; i < mdp.length; i++) {
    const caractere = mdp[i];
    if (caractere >= '0' && caractere <= '9') {
      Chiffres = true;
    } else if ((caractere >= 'a' && caractere <= 'z') || (caractere >= 'A' && caractere <= 'Z')) {
      Lettres = true;
    }
  }

  if (email === "" || mdp === "" || !email.endsWith("@gmail.com")) {
    alert("Veuillez entrer un email valide (@gmail.com) et remplir le mot de passe.");
    return;
  }

  if (Lettres === false || Chiffres === false) {
    alert("Erreur de saisie : Le mot de passe doit obligatoirement contenir à la fois des lettres ET des chiffres !");
    return; 
  }
  const infosUser = JSON.parse(utilisateurTexte);
  
  if (email === infosUser.email && mdp === infosUser.password) {
      alert("Connexion réussie !"); 
      if (blocConnexion.style.display !== "none") {
        document.body.style.display = "block"; 
        blocConnexion.style.display = "none";
        blocDashboard.style.display = "flex";   
      }
  } else {
      alert("Mot de passe incorrect ou email invalide."); 
  }
});
