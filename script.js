// Redirection depuis la page d'accueil
function inscription() {
    window.location.href = "inscription.html";
}

document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("formulaire");
    const table = document.getElementById("listeMembres");
// Dictionnaire des textes
const traductions = {
    fr: {
      titre:" Bienvenue sur Santa Cash 🎉",
      titre2:"Commencez à gagner de l'argent grâce au parrainage !",
      titre3: "s'inscrire",
      nomLabel: "Nom complet",
      telLabel: "Numéro de téléphone",
      codeParrain: "Code du parrain (optionnel)",
      boutonInscrire: "s'inscrire",
      messageInscriptionOK: "✅ Inscription réussie !",
      messageErreurFormulaire: "⚠️ Veuillez remplir tous les champs."
    },
    en: {
      titre: "Welcome to Santa Cash 🎉",
      titre2: "Start making money through referrals",
      titre3: "to register",
      nomLabel: "Full Name",
      telLabel: "Phone Number",
      codeParrain: "Referral Code (optional)",
      boutonInscrire: "Submit",
      messageInscriptionOK: "✅ Registration successful!",
      messageErreurFormulaire: "⚠️ Please fill in all fields."
    }
  };

  function changerLangue(langue) {
    localStorage.setItem("langue", langue);
    const t = traductions[langue];
    document.getElementById("titre").innerText = t.titre;
    document.getElementById("titre2").innerText = t.titre2;
    document.getElementById("titre3").innerText = t.titre3;
    document.getElementById("nom-label").innerText = t.nomLabel;
    document.getElementById("tel-label").innerText = t.telLabel;
    document.getElementById("code-parrain-label").innerText = t.codeParrain;
    document.getElementById("btn-envoyer").innerText = t.boutonEnvoyer;
  }

  const langue = localStorage.getItem("langue") || "fr";
  changerLangue(langue);

  

// Fonction pour mettre à jour les textes
function changerLangue(langue) {
    const t = traductions[langue];

    document.getElementById("titre").innerText = t.titre;
    document.getElementById("titre2").innerText = t.titre2;
    document.getElementById("titre3").innerText = t.titre3;
    
    localStorage.setItem("langue", langue);
}

// Écouteur sur le menu de langue
document.getElementById("langue-select").addEventListener("change", function () {
    changerLangue(this.value);
});

// Appliquer langue au chargement
document.addEventListener("DOMContentLoaded", function () {
    const langue = localStorage.getItem("langue") || "fr";
    document.getElementById("langue-select").value = langue;
    changerLangue(langue);
});
    // Formulaire d'inscription
    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();
        
            const nom = document.getElementById("nom").value;
            const telephone = document.getElementById("telephone").value;
            const parrain = document.getElementById("parrain").value;
        
            const codeparrain =  genererCodeUnique();
            const nouveauMembre = { nom, telephone, parrain, codeparrain};
        
            let membres = JSON.parse(localStorage.getItem("membres")) || [];
            membres.push(nouveauMembre);
            localStorage.setItem("membres", JSON.stringify(membres));
        
            // Initialiser ou mettre à jour les gains
            let gains = JSON.parse(localStorage.getItem("gains")) || {};
            let filleuls = JSON.parse(localStorage.getItem("filleuls")) || {};
        
            if (parrain) {
                // 1. Gain direct
                gains[parrain] = (gains[parrain] || 0) + 1000;
        
                // 2. Incrémenter le nombre de filleuls directs
                filleuls[parrain] = (filleuls[parrain] || 0) + 1;
        
                // 3. Vérifier si le parrain atteint 100 filleuls
                if (filleuls[parrain] === 100) {
                    gains[parrain] += 5000; // Bonus VIP
                }
        
                // 4. Gain indirect
                const parrainDirect = membres.find(m => m.code === parrain);
                if (parrainDirect && parrainDirect.parrain) {
                    const parrainIndirect = parrainDirect.parrain;
                    gains[parrainIndirect] = (gains[parrainIndirect] || 0) + 500;
                }
            }
        
            // Admin gagne 500 FCFA
            gains["admin"] = (gains["admin"] || 0) + 500;
        
            localStorage.setItem("gains", JSON);

            // Enregistrer le nouveau membre
            const codeactuel =  genererCodeUnique();
            const novisMembre = { nom, telephone, parrain, codeactuel };
            membres.push(novisMembre);
            localStorage.setItem("membres", JSON.stringify(membres));

            // Gérer les gains
            if (parrain) {
                // 1. Parrain direct gagne 1000 FCFA
                gains[parrain] = (gains[parrain] || 0) + 1000;

                // 2. Parrain indirect gagne 500 FCFA
                const parrainDirect = membres.find(m => m.code === parrain);
                if (parrainDirect && parrainDirect.parrain) {
                    const parrainIndirect = parrainDirect.parrain;
                    gains[parrainIndirect] = (gains[parrainIndirect] || 0) + 500;
                }
            }

            // 3. Admin gagne 500 FCFA
            gains["admin"] = (gains["admin"] || 0) + 500;

            localStorage.setItem("gains", JSON.stringify(gains));

            // Message
            document.getElementById("message").innerText =
  `✅ Merci ${nom}, vous êtes bien inscrit ! Votre code de parrain est : ${code}`;

  const lien = `${window.location.origin}/inscription.html?parrain=${code}`;
document.getElementById("message").innerHTML =
    `✅ Merci ${nom}, vous êtes bien inscrit !<br>
     🔗 Votre lien de parrainage : <br>
     <a href="${lien}" target="_blank">${lien}</a>`;
            form.reset();
        });
    }

    // Afficher les membres dans dashboard
    if (table) {
        if (localStorage.getItem("adminConnecté") !== "oui") {
            alert("⛔ Accès refusé. Connectez-vous en tant qu'administrateur.");
            window.location.href = "admin.html";
            return;
        }

        let membres = JSON.parse(localStorage.getItem("membres")) || [];

        membres.forEach(function (membre) {
            let row = table.getElementsByTagName("tbody")[0].insertRow();
row.insertCell(0).innerText = membre.nom;
row.insertCell(1).innerText = membre.telephone;
row.insertCell(2).innerText = membre.code;
row.insertCell(3).innerText = membre.parrain || "Aucun";
        });

        // Afficher les gains
        afficherGains();
    }
    afficherClassementParrains();
});

// Déconnexion
function logout() {
    localStorage.removeItem("adminConnecté");
    window.location.href = "admin.html";
}

// Fonction pour afficher les gains
function afficherGains() {
    const divGains = document.getElementById("zoneGains");
    const gains = JSON.parse(localStorage.getItem("gains")) || {};

    if (!divGains) return;

    divGains.innerHTML = "<h2>Gains par numéro</h2>";

    const tableau = document.createElement("table");
    tableau.margin = "1";
    tableau.style.margin = "auto";

    const header = tableau.insertRow();
    header.innerHTML = `<th>Numéro</th><th>Gains (FCFA)</th>`;

    for (let numero in gains) {
        const ligne = tableau.insertRow();
        ligne.insertCell(0).innerText = numero === "admin" ? "Admin (DG Club)" : numero;
        ligne.insertCell(1).innerText = gains[numero] + " FCFA";
    }

    divGains.appendChild(tableau);
}



function genererCodeUnique() {
    const lettres = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const chiffres = Math.floor(1000 + Math.random() * 9000); // 4 chiffres
    const lettre = lettres.charAt(Math.floor(Math.random() * lettres.length));
    return "SC" + chiffres + lettre;
}
// Connexion admin
document.addEventListener("DOMContentLoaded", function () {
    const adminForm = document.getElementById("adminLogin");
    const table = document.getElementById("listeMembres");

    // Formulaire de connexion
    if (adminForm) {
        adminForm.addEventListener("submit", function (e) {
            e.preventDefault();
            const password = document.getElementById("password").value;

            // Mot de passe admin : à personnaliser
            if (password === "tantinemalade") {
                localStorage.setItem("adminConnecté", "oui");
                window.location.href = "dashboard.html";
            } else {
                document.getElementById("erreur").innerText = "❌ Mot de passe incorrect";
            }
        });
    }

    // Affichage du tableau de bord uniquement si connecté
    if (table) {
        if (localStorage.getItem("adminConnecté") !== "oui") {
            alert("⛔ Accès refusé. Connectez-vous en tant qu'administrateur.");
            window.location.href = "admin.html";
            return;
        }

        let membres = JSON.parse(localStorage.getItem("membres")) || [];

        membres.forEach(function (membre) {
            let row = table.getElementsByTagName("tbody")[0].insertRow();

            let cell1 = row.insertCell(0);
            let cell2 = row.insertCell(1);
            let cell3 = row.insertCell(2);

            cell1.innerText = membre.nom;
            cell2.innerText = membre.telephone;
            cell3.innerText = membre.parrain || "Aucun";
        });
    }
});
function afficherClassementParrains(membres) {
    const divClassement = document.getElementById("classementParrains");
    if (!divClassement) return;

    // Compter les filleuls de chaque membre
    const compteurs = {};
    membres.forEach(m => {
        if (m.parrain) {
            compteurs[m.parrain] = (compteurs[m.parrain] || 0) + 1;
        }
    });

    // Créer un tableau [code, nombre de filleuls]
    const classement = Object.entries(compteurs)
        .sort((a, b) => b[1] - a[1]) // tri décroissant
        .slice(0, 10); // top 10

    // Associer chaque code à un nom
    const codeToNom = {};
    membres.forEach(m => {
        codeToNom[m.code] = m.nom;
    });

    // Affichage
    divClassement.innerHTML = "<h2>🏆 Top 10 Parrains</h2>";

    const tableau = document.createElement("table");
    tableau.margin = "1";
    tableau.style.margin = "auto";

    const header = tableau.insertRow();
    header.innerHTML = `<th>Position</th><th>Nom</th><th>Code</th><th>Filleuls</th>`;

    classement.forEach((entry, index) => {
        const [code, count] = entry;
        const ligne = tableau.insertRow();

        ligne.insertCell(0).innerText = `${index + 1}`;
        ligne.insertCell(1).innerText = codeToNom[code] || "Inconnu";
        ligne.insertCell(2).innerText = code;
        ligne.insertCell(3).innerText = count;
    });

    divClassement.appendChild(tableau);
}
// Déconnexion
function logout() {
    localStorage.removeItem("adminConnecté");
    window.location.href = "admin.html";
}