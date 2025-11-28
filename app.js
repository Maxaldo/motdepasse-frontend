// Fonction de génération de mot de passe côté client
function generatePasswordClient(length, uppercase, lowercase, digits, symbols, excludeAmbiguous) {
  let charset = '';
  
  if (uppercase) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  if (lowercase) charset += 'abcdefghijklmnopqrstuvwxyz';
  if (digits) charset += '0123456789';
  if (symbols) charset += '!@#$%^&*()_+-=[]{}|;:,.<>?';
  
  if (excludeAmbiguous) {
    charset = charset.replace(/[0O1Il]/g, '');
  }
  
  if (charset.length === 0) {
    throw new Error('Au moins un type de caractère doit être sélectionné');
  }
  
  let password = '';
  const array = new Uint8Array(length);
  crypto.getRandomValues(array);
  
  for (let i = 0; i < length; i++) {
    password += charset[array[i] % charset.length];
  }
  
  return password;
}

// Génération de mot de passe
function generatePassword() {
  try {
    const generateBtn = document.getElementById('generate');
    const originalText = generateBtn.textContent;
    generateBtn.textContent = 'Génération...';
    generateBtn.disabled = true;
    
    const length = parseInt(document.getElementById("length").value);
    const uppercase = document.getElementById("uppercase").checked;
    const lowercase = document.getElementById("lowercase").checked;
    const digits = document.getElementById("digits").checked;
    const symbols = document.getElementById("symbols").checked;
    const excludeAmbiguous = document.getElementById("excludeAmbiguous").checked;
    
    const password = generatePasswordClient(length, uppercase, lowercase, digits, symbols, excludeAmbiguous);
    
    document.getElementById("password").value = password;
    document.getElementById("copy").disabled = false;
    updateStrength(password);
    
    generateBtn.textContent = 'Généré !';
    
    setTimeout(() => {
      generateBtn.textContent = originalText;
      generateBtn.disabled = false;
    }, 1000);
    
  } catch (err) {
    alert("Erreur : " + err.message);
    const generateBtn = document.getElementById('generate');
    generateBtn.textContent = 'Générer';
    generateBtn.disabled = false;
  }
}

// Copie du mot de passe
function copyPassword() {
  const pwd = document.getElementById("password").value;
  if (!pwd) return;
  
  navigator.clipboard.writeText(pwd).then(() => {
    const copyBtn = document.getElementById('copy');
    const originalText = copyBtn.textContent;
    
    copyBtn.textContent = 'Copié !';
    
    setTimeout(() => {
      copyBtn.textContent = originalText;
    }, 1500);
  }).catch(() => {
    alert("Impossible de copier le mot de passe");
  });
}

// Calcul de la force du mot de passe
function updateStrength(pwd) {
  let score = 0;
  if (pwd.length >= 8) score++;
  if (pwd.length >= 12) score++;
  if (pwd.length >= 16) score++;
  if (/[a-z]/.test(pwd)) score++;
  if (/[A-Z]/.test(pwd)) score++;
  if (/[0-9]/.test(pwd)) score++;
  if (/[^A-Za-z0-9]/.test(pwd)) score++;

  const strengthEl = document.getElementById("strength");
  let level, className;
  
  if (score <= 3) {
    level = "Faible";
    className = "strength-weak";
  } else if (score <= 5) {
    level = "Moyenne";
    className = "strength-medium";
  } else {
    level = "Forte";
    className = "strength-strong";
  }
  
  strengthEl.textContent = `Sécurité : ${level}`;
  strengthEl.className = `strength-meter ${className}`;
}

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
  document.getElementById("generate").addEventListener("click", generatePassword);
  document.getElementById("copy").addEventListener("click", copyPassword);
});
