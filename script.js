// =============================================
// FONCTIONS UTILITAIRES GÉNÉRALES
// =============================================

// Mettre à jour la barre de progression
function updateProgress(step) {
    var steps = document.getElementsByClassName('step');
    
    for (var i = 0; i < steps.length; i++) {
        var stepElement = steps[i];
        var stepNumber = i + 1;
        
        // Réinitialiser toutes les étapes
        stepElement.className = stepElement.className.replace('active', '').replace('completed', '');
        
        // Marquer les étapes précédentes comme terminées
        if (stepNumber < step) {
            if (stepElement.className.indexOf('completed') === -1) {
                stepElement.className += ' completed';
            }
        }
        
        // Marquer l'étape actuelle comme active
        if (stepNumber === step) {
            if (stepElement.className.indexOf('active') === -1) {
                stepElement.className += ' active';
            }
        }
    }
}

// Fonction pour afficher une erreur
function showError(input, errorElement, message) {
    if (input) {
        input.className = input.className.replace('valid', '');
        input.className += ' error';
    }
    if (errorElement) {
        errorElement.innerHTML = message;
        errorElement.style.display = 'block';
    }
}

// Fonction pour afficher un succès
function showSuccess(input, errorElement) {
    if (input) {
        input.className = input.className.replace('error', '');
        input.className += ' valid';
    }
    if (errorElement) {
        errorElement.innerHTML = '';
        errorElement.style.display = 'none';
    }
}

// Validation du format email
function validateEmail(email) {
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Validation du format date (JJ/MM/AAAA)
function validateDate(dateStr) {
    var dateRegex = /^\d{2}\/\d{2}\/\d{4}$/;
    if (!dateRegex.test(dateStr)) return false;
    
    var parts = dateStr.split('/');
    var day = parseInt(parts[0], 10);
    var month = parseInt(parts[1], 10);
    var year = parseInt(parts[2], 10);
    
    if (month < 1 || month > 12) return false;
    
    var date = new Date(year, month - 1, day);
    return date.getFullYear() === year && 
           date.getMonth() === month - 1 && 
           date.getDate() === day;
}

// Validation du code Massar
function validateMassarCode(code) {
    var massarRegex = /^[A-Z]\d{9}$/i;
    return massarRegex.test(code);
}

// Validation du téléphone marocain
function validatePhone(phone) {
    var phoneRegex = /^(0|\+212)[5-7]\d{8}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

// Validation du CIN marocain
function validateCIN(cin) {
    var cinRegex = /^[A-Z]{1,2}\d{6}$/;
    return cinRegex.test(cin.toUpperCase());
}

// Formatage automatique de la date
function formatDateInput(input) {
    var value = input.value.replace(/\D/g, '');
    
    if (value.length >= 2 && value.length < 4) {
        value = value.substring(0, 2) + '/' + value.substring(2);
    } else if (value.length >= 4) {
        value = value.substring(0, 2) + '/' + value.substring(2, 4) + '/' + value.substring(4, 8);
    }
    
    input.value = value;
}

// Formatage automatique du téléphone
function formatPhoneInput(input) {
    var value = input.value.replace(/\D/g, '');
    
    if (value.startsWith('0') && value.length > 1) {
        if (value.length <= 2) {
            value = value.substring(0, 1) + ' ' + value.substring(1);
        } else if (value.length <= 6) {
            value = value.substring(0, 1) + ' ' + value.substring(1, 3) + ' ' + value.substring(3);
        } else if (value.length <= 8) {
            value = value.substring(0, 1) + ' ' + value.substring(1, 3) + ' ' + value.substring(3, 6) + ' ' + value.substring(6);
        } else {
            value = value.substring(0, 1) + ' ' + value.substring(1, 3) + ' ' + value.substring(3, 6) + ' ' + value.substring(6, 8) + ' ' + value.substring(8);
        }
    }
    
    input.value = value;
}

// Calcul de la force du mot de passe
function calculatePasswordStrength(password) {
    var strength = 0;
    
    // Longueur
    if (password.length >= 8) strength += 1;
    if (password.length >= 12) strength += 1;
    
    // Complexité
    if (/[A-Z]/.test(password)) strength += 1; // Majuscule
    if (/[a-z]/.test(password)) strength += 1; // Minuscule
    if (/[0-9]/.test(password)) strength += 1; // Chiffre
    if (/[^A-Za-z0-9]/.test(password)) strength += 1; // Caractère spécial
    
    return strength;
}

// Mise à jour de l'indicateur de force du mot de passe
function updatePasswordStrengthIndicator(password, strengthFill, strengthText) {
    var strength = calculatePasswordStrength(password);
    var width = Math.min(strength * 20, 100);
    
    var color, text;
    if (strength <= 2) {
        color = '#e74c3c';
        text = 'Faible';
    } else if (strength <= 3) {
        color = '#f39c12';
        text = 'Moyen';
    } else if (strength <= 4) {
        color = '#2ecc71';
        text = 'Fort';
    } else {
        color = '#27ae60';
        text = 'Très fort';
    }
    
    if (strengthFill) {
        strengthFill.style.width = width + '%';
        strengthFill.style.backgroundColor = color;
    }
    
    if (strengthText) {
        strengthText.innerHTML = text;
        strengthText.style.color = color;
    }
    
    return strength;
}

// Mise à jour des exigences du mot de passe
function updatePasswordRequirements(password, requirementElements) {
    var requirements = {
        length: password.length >= 8,
        upper: /[A-Z]/.test(password),
        lower: /[a-z]/.test(password),
        number: /[0-9]/.test(password),
        special: /[^A-Za-z0-9]/.test(password)
    };
    
    for (var key in requirements) {
        if (requirements.hasOwnProperty(key)) {
            var element = document.getElementById('req-' + key);
            if (element) {
                if (requirements[key]) {
                    element.className += ' valid';
                    element.innerHTML = '<i class="fas fa-check-circle"></i> ' + element.textContent.substring(3);
                } else {
                    element.className = element.className.replace('valid', '');
                    element.innerHTML = '<i class="fas fa-circle"></i> ' + element.textContent.substring(3);
                }
            }
        }
    }
    
    return requirements;
}

// Stockage des données (simplifié - dans une variable globale)
var formDataStorage = {};

// Sauvegarde des données
function saveFormData(formId, data) {
    formDataStorage[formId] = data;
}

// Récupération des données
function getFormData(formId) {
    return formDataStorage[formId] || {};
}

// =============================================
// VALIDATION DE LA PAGE 1 (CRÉATION DE COMPTE)
// =============================================

function initPage1Validation() {
    var form = document.getElementById('creationForm');
    var massarInput = document.getElementById('massar');
    var dateInput = document.getElementById('date_naissance');
    var anneeInput = document.getElementById('annee_bac');
    var emailInput = document.getElementById('email');
    var passwordInput = document.getElementById('password');
    var confirmationInput = document.getElementById('confirmation');
    var btnSuivant = document.getElementById('btnSuivant');
    var successMessage = document.getElementById('success-message');
    
    // Éléments pour la force du mot de passe
    var strengthFill = document.getElementById('strength-fill');
    var strengthText = document.getElementById('strength-text');
    
    // Fonctionnalité pour afficher/masquer le mot de passe
    var toggleIcons = document.getElementsByClassName('toggle-password');
    for (var i = 0; i < toggleIcons.length; i++) {
        toggleIcons[i].addEventListener('click', function() {
            var input = this.parentNode.querySelector('input');
            var type = input.getAttribute('type') === 'password' ? 'text' : 'password';
            input.setAttribute('type', type);
            
            // Changer l'icône
            if (this.className.indexOf('fa-eye-slash') !== -1) {
                this.className = this.className.replace('fa-eye-slash', 'fa-eye');
            } else {
                this.className = this.className.replace('fa-eye', 'fa-eye-slash');
            }
        });
    }
    
    // Validation en temps réel
    if (massarInput) {
        massarInput.addEventListener('input', function() {
            validateMassarField();
            updateSubmitButton();
        });
        
        massarInput.addEventListener('blur', function() {
            validateMassarField();
        });
    }
    
    if (dateInput) {
        dateInput.addEventListener('input', function() {
            formatDateInput(this);
            validateDateField();
            updateSubmitButton();
        });
        
        dateInput.addEventListener('blur', function() {
            validateDateField();
        });
    }
    
    if (anneeInput) {
        anneeInput.addEventListener('input', function() {
            this.value = this.value.replace(/\D/g, '').substring(0, 4);
            validateAnneeField();
            updateSubmitButton();
        });
    }
    
    if (emailInput) {
        emailInput.addEventListener('input', function() {
            validateEmailField();
            updateSubmitButton();
        });
    }
    
    if (passwordInput) {
        passwordInput.addEventListener('input', function() {
            updatePasswordStrengthIndicator(this.value, strengthFill, strengthText);
            updatePasswordRequirements(this.value, {});
            validatePasswordField();
            validateConfirmationField();
            updateSubmitButton();
        });
    }
    
    if (confirmationInput) {
        confirmationInput.addEventListener('input', function() {
            validateConfirmationField();
            updateSubmitButton();
        });
    }
    
    // Fonctions de validation individuelles
    function validateMassarField() {
        var value = massarInput.value.trim();
        var errorElement = document.getElementById('massar-error');
        
        if (!value) {
            showError(massarInput, errorElement, 'Le code Massar est requis');
            return false;
        }
        
        if (!validateMassarCode(value)) {
            showError(massarInput, errorElement, 'Format invalide. Exemple: M123456789');
            return false;
        }
        
        showSuccess(massarInput, errorElement);
        return true;
    }
    
    function validateDateField() {
        var value = dateInput.value.trim();
        var errorElement = document.getElementById('date-error');
        
        if (!value) {
            showError(dateInput, errorElement, 'La date de naissance est requise');
            return false;
        }
        
        if (!validateDate(value)) {
            showError(dateInput, errorElement, 'Format invalide. Utilisez JJ/MM/AAAA');
            return false;
        }
        
        // Vérifier que la date n'est pas dans le futur
        var parts = value.split('/');
        var dateObj = new Date(parts[2], parts[1] - 1, parts[0]);
        var today = new Date();
        
        if (dateObj > today) {
            showError(dateInput, errorElement, 'La date ne peut pas être dans le futur');
            return false;
        }
        
        // Vérifier l'âge (au moins 16 ans)
        var age = today.getFullYear() - dateObj.getFullYear();
        if (age < 16) {
            showError(dateInput, errorElement, 'Vous devez avoir au moins 16 ans');
            return false;
        }
        
        showSuccess(dateInput, errorElement);
        return true;
    }
    
    function validateAnneeField() {
        var value = anneeInput.value.trim();
        var errorElement = document.getElementById('annee-error');
        var currentYear = new Date().getFullYear();
        
        if (!value) {
            showError(anneeInput, errorElement, "L'année du bac est requise");
            return false;
        }
        
        var year = parseInt(value, 10);
        
        if (isNaN(year) || year < 1960 || year > currentYear) {
            showError(anneeInput, errorElement, "L'année doit être entre 1960 et " + currentYear);
            return false;
        }
        
        showSuccess(anneeInput, errorElement);
        return true;
    }
    
    function validateEmailField() {
        var value = emailInput.value.trim();
        var errorElement = document.getElementById('email-error');
        
        if (!value) {
            showError(emailInput, errorElement, "L'adresse email est requise");
            return false;
        }
        
        if (!validateEmail(value)) {
            showError(emailInput, errorElement, "Format d'email invalide");
            return false;
        }
        
        showSuccess(emailInput, errorElement);
        return true;
    }
    
    function validatePasswordField() {
        var value = passwordInput.value;
        var errorElement = document.getElementById('password-error');
        
        if (!value) {
            showError(passwordInput, errorElement, 'Le mot de passe est requis');
            return false;
        }
        
        if (value.length < 8) {
            showError(passwordInput, errorElement, 'Le mot de passe doit contenir au moins 8 caractères');
            return false;
        }
        
        // Vérifier la complexité
        var hasUpper = /[A-Z]/.test(value);
        var hasLower = /[a-z]/.test(value);
        var hasNumber = /[0-9]/.test(value);
        
        if (!hasUpper || !hasLower || !hasNumber) {
            showError(passwordInput, errorElement, 'Le mot de passe doit contenir des majuscules, minuscules et chiffres');
            return false;
        }
        
        showSuccess(passwordInput, errorElement);
        return true;
    }
    
    function validateConfirmationField() {
        var value = confirmationInput.value;
        var passwordValue = passwordInput.value;
        var errorElement = document.getElementById('confirmation-error');
        
        if (!value) {
            showError(confirmationInput, errorElement, 'Veuillez confirmer votre mot de passe');
            return false;
        }
        
        if (value !== passwordValue) {
            showError(confirmationInput, errorElement, 'Les mots de passe ne correspondent pas');
            return false;
        }
        
        showSuccess(confirmationInput, errorElement);
        return true;
    }
    
    // Validation complète du formulaire
    function validateForm() {
        var isMassarValid = validateMassarField();
        var isDateValid = validateDateField();
        var isAnneeValid = validateAnneeField();
        var isEmailValid = validateEmailField();
        var isPasswordValid = validatePasswordField();
        var isConfirmationValid = validateConfirmationField();
        
        return isMassarValid && isDateValid && isAnneeValid && 
               isEmailValid && isPasswordValid && isConfirmationValid;
    }
    
    // Mettre à jour l'état du bouton Suivant
    function updateSubmitButton() {
        if (!btnSuivant) return;
        
        var allInputsFilled = 
            massarInput.value.trim() !== '' &&
            dateInput.value.trim() !== '' &&
            anneeInput.value.trim() !== '' &&
            emailInput.value.trim() !== '' &&
            passwordInput.value.trim() !== '' &&
            confirmationInput.value.trim() !== '';
        
        btnSuivant.disabled = !allInputsFilled;
    }
    
    // Gestionnaire pour le bouton Suivant
    if (btnSuivant) {
        btnSuivant.addEventListener('click', function(e) {
            e.preventDefault();
            
            if (validateForm()) {
                // Sauvegarder les données
                var formData = {
                    massar: massarInput.value.trim(),
                    date_naissance: dateInput.value.trim(),
                    annee_bac: anneeInput.value.trim(),
                    email: emailInput.value.trim()
                };
                
                saveFormData('etape1_data', formData);
                
                // Afficher le message de succès
                if (successMessage) {
                    successMessage.style.display = 'flex';
                }
                
                // Ajouter un effet visuel
                btnSuivant.disabled = true;
                btnSuivant.innerHTML = '<i class="fas fa-check"></i> Enregistré';
                
                // Redirection après 2 secondes
                setTimeout(function() {
                    window.location.href = 'information_etudiant.html';
                }, 2000);
            } else {
                // Trouver le premier champ avec erreur
                var errorFields = document.getElementsByClassName('error-message');
                for (var i = 0; i < errorFields.length; i++) {
                    var errorField = errorFields[i];
                    if (errorField.textContent.trim() !== '') {
                        var inputId = errorField.id.replace('-error', '');
                        var inputElement = document.getElementById(inputId);
                        if (inputElement) {
                            inputElement.scrollIntoView();
                            break;
                        }
                    }
                }
            }
        });
    }
    
    // Initialiser l'état du bouton
    updateSubmitButton();
}

// =============================================
// VALIDATION DE LA PAGE 2 (INFORMATIONS PERSONNELLES)
// =============================================

function initPage2Validation() {
    var form = document.getElementById('infoPersonnelForm');
    var massarInput = document.getElementById('massar');
    var dateInput = document.getElementById('date_naissance');
    var nomInput = document.getElementById('nom');
    var prenomInput = document.getElementById('prenom');
    var cinInput = document.getElementById('cin');
    var telephoneInput = document.getElementById('telephone');
    var adresseInput = document.getElementById('adresse');
    var provinceInput = document.getElementById('province');
    var genreInputs = document.querySelectorAll('input[name="genre"]');
    var btnSuivant = document.getElementById('btnSuivant');
    var successMessage = document.getElementById('success-message');
    
    // Validation en temps réel
    if (massarInput) {
        massarInput.addEventListener('input', function() {
            validateMassarField();
            updateSubmitButton();
        });
        
        massarInput.addEventListener('blur', function() {
            validateMassarField();
        });
    }
    
    if (dateInput) {
        dateInput.addEventListener('input', function() {
            formatDateInput(this);
            validateDateField();
            updateSubmitButton();
        });
        
        dateInput.addEventListener('blur', function() {
            validateDateField();
        });
    }


    if (nomInput) {
        nomInput.addEventListener('input', function() {
            validateNomField();
            updateSubmitButton();
        });
    }
    
    if (prenomInput) {
        prenomInput.addEventListener('input', function() {
            validatePrenomField();
            updateSubmitButton();
        });
    }
    
    if (cinInput) {
        cinInput.addEventListener('input', function() {
            this.value = this.value.toUpperCase();
            validateCINField();
            updateSubmitButton();
        });
    }
    
    if (telephoneInput) {
        telephoneInput.addEventListener('input', function() {
            formatPhoneInput(this);
            validateTelephoneField();
            updateSubmitButton();
        });
    }
    
    if (adresseInput) {
        adresseInput.addEventListener('input', function() {
            validateAdresseField();
            updateSubmitButton();
        });
    }
    
    if (provinceInput) {
        provinceInput.addEventListener('input', function() {
            validateProvinceField();
            updateSubmitButton();
        });
    }
    
    if (genreInputs.length > 0) {
        for (var i = 0; i < genreInputs.length; i++) {
            genreInputs[i].addEventListener('change', function() {
                validateGenreField();
                updateSubmitButton();
            });
        }
    }
    
    // Fonctions de validation individuelles
    function validateMassarField() {
        var value = massarInput.value.trim();
        var errorElement = document.getElementById('massar-error');
        
        if (!value) {
            showError(massarInput, errorElement, 'Le code Massar est requis');
            return false;
        }
        
        if (!validateMassarCode(value)) {
            showError(massarInput, errorElement, 'Format invalide. Exemple: M123456789');
            return false;
        }
        
        showSuccess(massarInput, errorElement);
        return true;
    }
    
    function validateDateField() {
        var value = dateInput.value.trim();
        var errorElement = document.getElementById('date-error');
        
        if (!value) {
            showError(dateInput, errorElement, 'La date de naissance est requise');
            return false;
        }
        
        if (!validateDate(value)) {
            showError(dateInput, errorElement, 'Format invalide. Utilisez JJ/MM/AAAA');
            return false;
        }
        
        // Vérifier que la date n'est pas dans le futur
        var parts = value.split('/');
        var dateObj = new Date(parts[2], parts[1] - 1, parts[0]);
        var today = new Date();
        
        if (dateObj > today) {
            showError(dateInput, errorElement, 'La date ne peut pas être dans le futur');
            return false;
        }
        
        // Vérifier l'âge (au moins 16 ans)
        var age = today.getFullYear() - dateObj.getFullYear();
        if (age < 16) {
            showError(dateInput, errorElement, 'Vous devez avoir au moins 16 ans');
            return false;
        }
        
        showSuccess(dateInput, errorElement);
        return true;
    }


    function validateNomField() {
        var value = nomInput.value.trim();
        var errorElement = document.getElementById('nom-error');
        
        if (!value) {
            showError(nomInput, errorElement, 'Le nom est requis');
            return false;
        }
        
        if (value.length < 2) {
            showError(nomInput, errorElement, 'Le nom doit contenir au moins 2 caractères');
            return false;
        }
        
        showSuccess(nomInput, errorElement);
        return true;
    }
    
    function validatePrenomField() {
        var value = prenomInput.value.trim();
        var errorElement = document.getElementById('prenom-error');
        
        if (!value) {
            showError(prenomInput, errorElement, 'Le prénom est requis');
            return false;
        }
        
        if (value.length < 2) {
            showError(prenomInput, errorElement, 'Le prénom doit contenir au moins 2 caractères');
            return false;
        }
        
        showSuccess(prenomInput, errorElement);
        return true;
    }
    
    function validateCINField() {
        var value = cinInput.value.trim();
        var errorElement = document.getElementById('cin-error');
        
        if (!value) {
            showError(cinInput, errorElement, 'Le numéro CIN est requis');
            return false;
        }
        
        if (!validateCIN(value)) {
            showError(cinInput, errorElement, 'Format invalide. Exemple: AB123456');
            return false;
        }
        
        showSuccess(cinInput, errorElement);
        return true;
    }
    
    function validateTelephoneField() {
        var value = telephoneInput.value.replace(/\s/g, '');
        var errorElement = document.getElementById('telephone-error');
        
        if (!value) {
            showError(telephoneInput, errorElement, 'Le numéro de téléphone est requis');
            return false;
        }
        
        if (!validatePhone(value)) {
            showError(telephoneInput, errorElement, 'Format invalide. Exemple: 0612345678');
            return false;
        }
        
        showSuccess(telephoneInput, errorElement);
        return true;
    }
    
    function validateAdresseField() {
        var value = adresseInput.value.trim();
        var errorElement = document.getElementById('adresse-error');
        
        if (!value) {
            showError(adresseInput, errorElement, "L'adresse est requise");
            return false;
        }
        
        if (value.length < 10) {
            showError(adresseInput, errorElement, "L'adresse doit être plus détaillée");
            return false;
        }
        
        showSuccess(adresseInput, errorElement);
        return true;
    }
    
    function validateProvinceField() {
        var value = provinceInput.value.trim();
        var errorElement = document.getElementById('province-error');
        
        if (!value) {
            showError(provinceInput, errorElement, 'La province/préfecture est requise');
            return false;
        }
        
        showSuccess(provinceInput, errorElement);
        return true;
    }
    
    function validateGenreField() {
        var errorElement = document.getElementById('genre-error');
        var isChecked = false;
        
        for (var i = 0; i < genreInputs.length; i++) {
            if (genreInputs[i].checked) {
                isChecked = true;
                break;
            }
        }
        
        if (!isChecked) {
            showError(null, errorElement, 'Veuillez sélectionner votre genre');
            return false;
        }
        
        showSuccess(null, errorElement);
        return true;
    }
    
    // Validation complète du formulaire
    function validateForm() {
        var isMassarValid = validateMassarField();
        var isDateValid = validateDateField();
        var isNomValid = validateNomField();
        var isPrenomValid = validatePrenomField();
        var isCINValid = validateCINField();
        var isTelephoneValid = validateTelephoneField();
        var isAdresseValid = validateAdresseField();
        var isProvinceValid = validateProvinceField();
        var isGenreValid = validateGenreField();
        
        return isMassarValid && isDateValid && isNomValid && isPrenomValid && isCINValid && 
               isTelephoneValid && isAdresseValid && isProvinceValid && isGenreValid;
    }
    
    // Mettre à jour l'état du bouton Suivant
    function updateSubmitButton() {
        if (!btnSuivant) return;
        
        var isGenreChecked = false;
        for (var i = 0; i < genreInputs.length; i++) {
            if (genreInputs[i].checked) {
                isGenreChecked = true;
                break;
            }
        }
        
        var allInputsFilled = 
            massarInput.value.trim() !== '' &&
            dateInput.value.trim() !== '' &&
            nomInput.value.trim() !== '' &&
            prenomInput.value.trim() !== '' &&
            cinInput.value.trim() !== '' &&
            telephoneInput.value.trim() !== '' &&
            adresseInput.value.trim() !== '' &&
            provinceInput.value.trim() !== '' &&
            isGenreChecked;
        
        btnSuivant.disabled = !allInputsFilled;
    }
    
    // Gestionnaire pour le bouton Suivant
    if (btnSuivant) {
        btnSuivant.addEventListener('click', function(e) {
            e.preventDefault();
            
            if (validateForm()) {
                
                
                // Afficher le message de succès
                if (successMessage) {
                    successMessage.style.display = 'flex';
                }
                
                // Ajouter un effet visuel
                btnSuivant.disabled = true;
                btnSuivant.innerHTML = '<i class="fas fa-check"></i> Enregistré';
                
                // Redirection après 2 secondes
                setTimeout(function() {
                    window.location.href = 'information_academiques.html';
                }, 2000);
            } else {
                // Trouver le premier champ avec erreur
                var errorFields = document.getElementsByClassName('error-message');
                for (var i = 0; i < errorFields.length; i++) {
                    var errorField = errorFields[i];
                    if (errorField.textContent.trim() !== '') {
                        var inputId = errorField.id.replace('-error', '');
                        var inputElement = document.getElementById(inputId);
                        if (inputElement) {
                            inputElement.scrollIntoView();
                            break;
                        }
                    }
                }
            }
        });
    }
    
    // Initialiser l'état du bouton
    updateSubmitButton();
}

// =============================================
// VALIDATION DE LA PAGE 3 (INFORMATIONS ACADÉMIQUES)
// =============================================

function initPage3Validation() {
    var form = document.getElementById('infoAcademiqueForm');
    var moyenneInput = document.getElementById('moyenne_bac');
    var villeInput = document.getElementById('ville_bac');
    var universiteInput = document.getElementById('universite');
    var niveauSelect = document.getElementById('niveau');
    var filiereInput = document.getElementById('filiere');
    var btnSuivant = document.getElementById('btnSuivant');
    var successMessage = document.getElementById('success-message');
    
    // Validation en temps réel
    if (moyenneInput) {
        moyenneInput.addEventListener('input', function() {
            validateMoyenneField();
            updateSubmitButton();
        });
    }
    
    if (villeInput) {
        villeInput.addEventListener('input', function() {
            validateVilleField();
            updateSubmitButton();
        });
    }
    
    if (universiteInput) {
        universiteInput.addEventListener('input', function() {
            validateUniversiteField();
            updateSubmitButton();
        });
    }
    
    if (niveauSelect) {
        niveauSelect.addEventListener('change', function() {
            validateNiveauField();
            updateSubmitButton();
        });
    }
    
    if (filiereInput) {
        filiereInput.addEventListener('input', function() {
            validateFiliereField();
            updateSubmitButton();
        });
    }
    
    // Fonctions de validation individuelles
    function validateMoyenneField() {
        var value = moyenneInput.value.trim();
        var errorElement = document.getElementById('moyenne-error');
        
        if (!value) {
            showError(moyenneInput, errorElement, 'La moyenne du bac est requise');
            return false;
        }
        
        var moyenne = parseFloat(value.replace(',', '.'));
        
        if (isNaN(moyenne) || moyenne < 0 || moyenne > 20) {
            showError(moyenneInput, errorElement, 'La moyenne doit être un nombre entre 0 et 20');
            return false;
        }
        
        showSuccess(moyenneInput, errorElement);
        return true;
    }
    
    function validateVilleField() {
        var value = villeInput.value.trim();
        var errorElement = document.getElementById('ville-error');
        
        if (!value) {
            showError(villeInput, errorElement, 'La ville est requise');
            return false;
        }
        
        if (value.length < 2) {
            showError(villeInput, errorElement, 'Nom de ville invalide');
            return false;
        }
        
        showSuccess(villeInput, errorElement);
        return true;
    }
    
    function validateUniversiteField() {
        var value = universiteInput.value.trim();
        var errorElement = document.getElementById('universite-error');
        
        if (!value) {
            showError(universiteInput, errorElement, "Le nom de l'université est requis");
            return false;
        }
        
        if (value.length < 3) {
            showError(universiteInput, errorElement, "Nom d'université trop court");
            return false;
        }
        
        showSuccess(universiteInput, errorElement);
        return true;
    }
    
    function validateNiveauField() {
        var value = niveauSelect.value;
        var errorElement = document.getElementById('niveau-error');
        
        if (!value) {
            showError(niveauSelect, errorElement, 'Le niveau est requis');
            return false;
        }
        
        showSuccess(niveauSelect, errorElement);
        return true;
    }
    
    function validateFiliereField() {
        var value = filiereInput.value.trim();
        var errorElement = document.getElementById('filiere-error');
        
        if (!value) {
            showError(filiereInput, errorElement, 'La filière est requise');
            return false;
        }
        
        if (value.length < 3) {
            showError(filiereInput, errorElement, 'Nom de filière trop court');
            return false;
        }
        
        showSuccess(filiereInput, errorElement);
        return true;
    }
    
    // Validation complète du formulaire
    function validateForm() {
        var isMoyenneValid = validateMoyenneField();
        var isVilleValid = validateVilleField();
        var isUniversiteValid = validateUniversiteField();
        var isNiveauValid = validateNiveauField();
        var isFiliereValid = validateFiliereField();
        
        return isMoyenneValid && isVilleValid && isUniversiteValid && 
               isNiveauValid && isFiliereValid;
    }
    
    // Mettre à jour l'état du bouton Suivant
    function updateSubmitButton() {
        if (!btnSuivant) return;
        
        var allInputsFilled = 
            moyenneInput.value.trim() !== '' &&
            villeInput.value.trim() !== '' &&
            universiteInput.value.trim() !== '' &&
            niveauSelect.value !== '' &&
            filiereInput.value.trim() !== '';
        
        btnSuivant.disabled = !allInputsFilled;
    }
    
    // Gestionnaire pour le bouton Suivant
    if (btnSuivant) {
        btnSuivant.addEventListener('click', function(e) {
            e.preventDefault();
            
            if (validateForm()) {
                // Sauvegarder les données
                var formData = {
                    moyenne_bac: moyenneInput.value.trim(),
                    ville_bac: villeInput.value.trim(),
                    universite: universiteInput.value.trim(),
                    niveau: niveauSelect.value,
                    filiere: filiereInput.value.trim()
                };
                
                // Récupérer toutes les données précédentes
                var etape1Data = getFormData('etape1_data');
                var etape2Data = getFormData('etape2_data');
                var allData = {};
                
                // Fusionner les données
                for (var key in etape1Data) allData[key] = etape1Data[key];
                for (var key in etape2Data) allData[key] = etape2Data[key];
                for (var key in formData) allData[key] = formData[key];
                
                saveFormData('etape3_data', allData);
                
                // Afficher le message de succès
                if (successMessage) {
                    successMessage.style.display = 'flex';
                }
                
                // Ajouter un effet visuel
                btnSuivant.disabled = true;
                btnSuivant.innerHTML = '<i class="fas fa-check"></i> Enregistré';
                
                // Redirection après 2 secondes
                setTimeout(function() {
                    window.location.href = 'information_tuteur.html';
                }, 2000);
            } else {
                // Trouver le premier champ avec erreur
                var errorFields = document.getElementsByClassName('error-message');
                for (var i = 0; i < errorFields.length; i++) {
                    var errorField = errorFields[i];
                    if (errorField.textContent.trim() !== '') {
                        var inputId = errorField.id.replace('-error', '');
                        var inputElement = document.getElementById(inputId);
                        if (inputElement) {
                            inputElement.scrollIntoView();
                            break;
                        }
                    }
                }
            }
        });
    }
    
    // Initialiser l'état du bouton
    updateSubmitButton();
}

// =============================================
// VALIDATION DE LA PAGE 4 (INFORMATIONS TUTEUR)
// =============================================

function initPage4Validation() {
    var form = document.getElementById('infoTuteurForm');
    var typeSelect = document.getElementById('type_tuteur');
    var cinTuteurInput = document.getElementById('cin_tuteur');
    var nomTuteurInput = document.getElementById('nom_tuteur');
    var prenomTuteurInput = document.getElementById('prenom_tuteur');
    var telephoneTuteurInput = document.getElementById('telephone_tuteur');
    var nbEnfantsInput = document.getElementById('nb_enfants');
    var revenuInput = document.getElementById('revenu_annuel');
    var situationSelect = document.getElementById('situation_familiale');
    var btnSuivant = document.getElementById('btnSuivant');
    var successMessage = document.getElementById('success-message');
    
    // Validation en temps réel
    if (typeSelect) {
        typeSelect.addEventListener('change', function() {
            validateTypeField();
            updateSubmitButton();
        });
    }
    
    if (cinTuteurInput) {
        cinTuteurInput.addEventListener('input', function() {
            this.value = this.value.toUpperCase();
            validateCINTuteurField();
            updateSubmitButton();
        });
    }
    
    if (nomTuteurInput) {
        nomTuteurInput.addEventListener('input', function() {
            validateNomTuteurField();
            updateSubmitButton();
        });
    }
    
    if (prenomTuteurInput) {
        prenomTuteurInput.addEventListener('input', function() {
            validatePrenomTuteurField();
            updateSubmitButton();
        });
    }
    
    if (telephoneTuteurInput) {
        telephoneTuteurInput.addEventListener('input', function() {
            formatPhoneInput(this);
            validateTelephoneTuteurField();
            updateSubmitButton();
        });
    }
    
    if (nbEnfantsInput) {
        nbEnfantsInput.addEventListener('input', function() {
            validateNbEnfantsField();
            updateSubmitButton();
        });
    }
    
    if (revenuInput) {
        revenuInput.addEventListener('input', function() {
            validateRevenuField();
            updateSubmitButton();
        });
    }
    
    if (situationSelect) {
        situationSelect.addEventListener('change', function() {
            validateSituationField();
            updateSubmitButton();
        });
    }
    
    // Fonctions de validation individuelles
    function validateTypeField() {
        var value = typeSelect.value;
        var errorElement = document.getElementById('type-error');
        
        if (!value) {
            showError(typeSelect, errorElement, 'Le type de tuteur est requis');
            return false;
        }
        
        // Si "Aucun" est sélectionné, désactiver certains champs
        if (value === 'neant') {
            cinTuteurInput.disabled = true;
            nomTuteurInput.disabled = true;
            prenomTuteurInput.disabled = true;
            telephoneTuteurInput.disabled = true;
            nbEnfantsInput.disabled = true;
            revenuInput.disabled = true;
            
            // Effacer les erreurs des champs désactivés
            showSuccess(cinTuteurInput, document.getElementById('cin-tuteur-error'));
            showSuccess(nomTuteurInput, document.getElementById('nom-tuteur-error'));
            showSuccess(prenomTuteurInput, document.getElementById('prenom-tuteur-error'));
            showSuccess(telephoneTuteurInput, document.getElementById('telephone-tuteur-error'));
            showSuccess(nbEnfantsInput, document.getElementById('nb-enfants-error'));
            showSuccess(revenuInput, document.getElementById('revenu-error'));
            
            showSuccess(typeSelect, errorElement);
            return true;
        } else {
            cinTuteurInput.disabled = false;
            nomTuteurInput.disabled = false;
            prenomTuteurInput.disabled = false;
            telephoneTuteurInput.disabled = false;
            nbEnfantsInput.disabled = false;
            revenuInput.disabled = false;
        }
        
        showSuccess(typeSelect, errorElement);
        return true;
    }
    
    function validateCINTuteurField() {
        var value = cinTuteurInput.value.trim();
        var errorElement = document.getElementById('cin-tuteur-error');
        
        // Si le type est "neant", pas besoin de valider
        if (typeSelect.value === 'neant') {
            showSuccess(cinTuteurInput, errorElement);
            return true;
        }
        
        if (!value) {
            showError(cinTuteurInput, errorElement, 'Le numéro CIN du tuteur est requis');
            return false;
        }
        
        if (!validateCIN(value)) {
            showError(cinTuteurInput, errorElement, 'Format invalide. Exemple: AB123456');
            return false;
        }
        
        showSuccess(cinTuteurInput, errorElement);
        return true;
    }
    
    function validateNomTuteurField() {
        var value = nomTuteurInput.value.trim();
        var errorElement = document.getElementById('nom-tuteur-error');
        
        // Si le type est "neant", pas besoin de valider
        if (typeSelect.value === 'neant') {
            showSuccess(nomTuteurInput, errorElement);
            return true;
        }
        
        if (!value) {
            showError(nomTuteurInput, errorElement, 'Le nom du tuteur est requis');
            return false;
        }
        
        if (value.length < 2) {
            showError(nomTuteurInput, errorElement, 'Le nom doit contenir au moins 2 caractères');
            return false;
        }
        
        showSuccess(nomTuteurInput, errorElement);
        return true;
    }
    
    function validatePrenomTuteurField() {
        var value = prenomTuteurInput.value.trim();
        var errorElement = document.getElementById('prenom-tuteur-error');
        
        // Si le type est "neant", pas besoin de valider
        if (typeSelect.value === 'neant') {
            showSuccess(prenomTuteurInput, errorElement);
            return true;
        }
        
        if (!value) {
            showError(prenomTuteurInput, errorElement, 'Le prénom du tuteur est requis');
            return false;
        }
        
        if (value.length < 2) {
            showError(prenomTuteurInput, errorElement, 'Le prénom doit contenir au moins 2 caractères');
            return false;
        }
        
        showSuccess(prenomTuteurInput, errorElement);
        return true;
    }
    
    function validateTelephoneTuteurField() {
        var value = telephoneTuteurInput.value.replace(/\s/g, '');
        var errorElement = document.getElementById('telephone-tuteur-error');
        
        // Si le type est "neant", pas besoin de valider
        if (typeSelect.value === 'neant') {
            showSuccess(telephoneTuteurInput, errorElement);
            return true;
        }
        
        if (!value) {
            showError(telephoneTuteurInput, errorElement, 'Le téléphone du tuteur est requis');
            return false;
        }
        
        if (!validatePhone(value)) {
            showError(telephoneTuteurInput, errorElement, 'Format invalide. Exemple: 0612345678');
            return false;
        }
        
        showSuccess(telephoneTuteurInput, errorElement);
        return true;
    }
    
    function validateNbEnfantsField() {
        var value = nbEnfantsInput.value;
        var errorElement = document.getElementById('nb-enfants-error');
        
        // Si le type est "neant", pas besoin de valider
        if (typeSelect.value === 'neant') {
            showSuccess(nbEnfantsInput, errorElement);
            return true;
        }
        
        if (!value || parseInt(value) < 1) {
            showError(nbEnfantsInput, errorElement, 'Le nombre d\'enfants doit être au moins 1');
            return false;
        }
        
        showSuccess(nbEnfantsInput, errorElement);
        return true;
    }
    
    function validateRevenuField() {
        var value = revenuInput.value.trim();
        var errorElement = document.getElementById('revenu-error');
        
        // Si le type est "neant", pas besoin de valider
        if (typeSelect.value === 'neant') {
            showSuccess(revenuInput, errorElement);
            return true;
        }
        
        if (!value) {
            showError(revenuInput, errorElement, 'Le revenu annuel est requis');
            return false;
        }
        
        var revenu = parseInt(value.replace(/\D/g, ''), 10);
        
        if (isNaN(revenu) || revenu < 0) {
            showError(revenuInput, errorElement, 'Veuillez entrer un montant valide');
            return false;
        }
        
        showSuccess(revenuInput, errorElement);
        return true;
    }
    
    function validateSituationField() {
        var value = situationSelect.value;
        var errorElement = document.getElementById('situation-error');
        
        if (!value) {
            showError(situationSelect, errorElement, 'La situation familiale est requise');
            return false;
        }
        
        showSuccess(situationSelect, errorElement);
        return true;
    }
    
    // Validation complète du formulaire
    function validateForm() {
        var isTypeValid = validateTypeField();
        var isCINTuteurValid = validateCINTuteurField();
        var isNomTuteurValid = validateNomTuteurField();
        var isPrenomTuteurValid = validatePrenomTuteurField();
        var isTelephoneTuteurValid = validateTelephoneTuteurField();
        var isNbEnfantsValid = validateNbEnfantsField();
        var isRevenuValid = validateRevenuField();
        var isSituationValid = validateSituationField();
        
        return isTypeValid && isCINTuteurValid && isNomTuteurValid && 
               isPrenomTuteurValid && isTelephoneTuteurValid && isNbEnfantsValid && 
               isRevenuValid && isSituationValid;
    }
    
    // Mettre à jour l'état du bouton Suivant
    function updateSubmitButton() {
        if (!btnSuivant) return;
        
        var allInputsFilled = 
            typeSelect.value !== '' &&
            situationSelect.value !== '';
        
        // Si le type n'est pas "neant", vérifier les autres champs
        if (typeSelect.value !== 'neant' && typeSelect.value !== '') {
            allInputsFilled = allInputsFilled &&
                cinTuteurInput.value.trim() !== '' &&
                nomTuteurInput.value.trim() !== '' &&
                prenomTuteurInput.value.trim() !== '' &&
                telephoneTuteurInput.value.trim() !== '' &&
                nbEnfantsInput.value !== '' &&
                revenuInput.value.trim() !== '';
        }
        
        btnSuivant.disabled = !allInputsFilled;
    }
    
    // Gestionnaire pour le bouton Suivant
    if (btnSuivant) {
        btnSuivant.addEventListener('click', function(e) {
            e.preventDefault();
            
            if (validateForm()) {
                // Sauvegarder les données
                var formData = {
                    type_tuteur: typeSelect.value,
                    cin_tuteur: cinTuteurInput.value.trim(),
                    nom_tuteur: nomTuteurInput.value.trim(),
                    prenom_tuteur: prenomTuteurInput.value.trim(),
                    telephone_tuteur: telephoneTuteurInput.value.trim(),
                    nb_enfants: nbEnfantsInput.value,
                    revenu_annuel: revenuInput.value.trim(),
                    situation_familiale: situationSelect.value
                };
                
                // Récupérer toutes les données précédentes
                var etape1Data = getFormData('etape1_data');
                var etape2Data = getFormData('etape2_data');
                var etape3Data = getFormData('etape3_data');
                var allData = {};
                
                // Fusionner les données manuellement (sans spread operator)
                for (var key in etape1Data) allData[key] = etape1Data[key];
                for (var key in etape2Data) allData[key] = etape2Data[key];
                for (var key in etape3Data) allData[key] = etape3Data[key];
                for (var key in formData) allData[key] = formData[key];
                
                saveFormData('etape4_data', allData);
                
                // Afficher le message de succès
                if (successMessage) {
                    successMessage.style.display = 'flex';
                }
                
                // Ajouter un effet visuel
                btnSuivant.disabled = true;
                btnSuivant.innerHTML = '<i class="fas fa-check"></i> Enregistré';
                
                // Redirection après 2 secondes
                setTimeout(function() {
                    window.location.href = 'documents.html';
                }, 2000);
            } else {
                // Trouver le premier champ avec erreur
                var errorFields = document.getElementsByClassName('error-message');
                for (var i = 0; i < errorFields.length; i++) {
                    var errorField = errorFields[i];
                    if (errorField.textContent.trim() !== '') {
                        var inputId = errorField.id.replace('-error', '');
                        var inputElement = document.getElementById(inputId);
                        if (inputElement) {
                            inputElement.scrollIntoView();
                            break;
                        }
                    }
                }
            }
        });
    }
    
    // Initialiser l'état du bouton
    updateSubmitButton();
}

// =============================================
// VALIDATION DE LA PAGE A (INFORMATIONS)
// =============================================

function initPageAValidation() {
    var form = document.getElementById('infoPersonnelForm');
    var massarInput = document.getElementById('massar');
    var dateInput = document.getElementById('date_naissance');
    var nomInput = document.getElementById('nom');
    var prenomInput = document.getElementById('prenom');
    var cinInput = document.getElementById('cin');
    var telephoneInput = document.getElementById('telephone');
    var adresseInput = document.getElementById('adresse');
    var provinceInput = document.getElementById('province');
    var passwordInput = document.getElementById('password');
    var confirmationInput = document.getElementById('confirmation');
    var genreInputs = document.querySelectorAll('input[name="genre"]');
    var btnSuivant = document.getElementById('btnSuivant');
    var successMessage = document.getElementById('success-message');
    
// Éléments pour la force du mot de passe
    var strengthFill = document.getElementById('strength-fill');
    var strengthText = document.getElementById('strength-text');
    
    // Fonctionnalité pour afficher/masquer le mot de passe
    var toggleIcons = document.getElementsByClassName('toggle-password');
    for (var i = 0; i < toggleIcons.length; i++) {
        toggleIcons[i].addEventListener('click', function() {
            var input = this.parentNode.querySelector('input');
            var type = input.getAttribute('type') === 'password' ? 'text' : 'password';
            input.setAttribute('type', type);
            
            // Changer l'icône
            if (this.className.indexOf('fa-eye-slash') !== -1) {
                this.className = this.className.replace('fa-eye-slash', 'fa-eye');
            } else {
                this.className = this.className.replace('fa-eye', 'fa-eye-slash');
            }
        });
    }

    // Validation en temps réel
    if (massarInput) {
        massarInput.addEventListener('input', function() {
            validateMassarField();
            updateSubmitButton();
        });
        
        massarInput.addEventListener('blur', function() {
            validateMassarField();
        });
    }
    
    if (dateInput) {
        dateInput.addEventListener('input', function() {
            formatDateInput(this);
            validateDateField();
            updateSubmitButton();
        });
        
        dateInput.addEventListener('blur', function() {
            validateDateField();
        });
    }


    if (nomInput) {
        nomInput.addEventListener('input', function() {
            validateNomField();
            updateSubmitButton();
        });
    }
    
    if (prenomInput) {
        prenomInput.addEventListener('input', function() {
            validatePrenomField();
            updateSubmitButton();
        });
    }
    
    if (cinInput) {
        cinInput.addEventListener('input', function() {
            this.value = this.value.toUpperCase();
            validateCINField();
            updateSubmitButton();
        });
    }
    
    if (telephoneInput) {
        telephoneInput.addEventListener('input', function() {
            formatPhoneInput(this);
            validateTelephoneField();
            updateSubmitButton();
        });
    }
    
    if (adresseInput) {
        adresseInput.addEventListener('input', function() {
            validateAdresseField();
            updateSubmitButton();
        });
    }
    
    if (provinceInput) {
        provinceInput.addEventListener('input', function() {
            validateProvinceField();
            updateSubmitButton();
        });
    }

    if (passwordInput) {
        passwordInput.addEventListener('input', function() {
            updatePasswordStrengthIndicator(this.value, strengthFill, strengthText);
            updatePasswordRequirements(this.value, {});
            validatePasswordField();
            validateConfirmationField();
            updateSubmitButton();
        });
    }
    
    if (confirmationInput) {
        confirmationInput.addEventListener('input', function() {
            validateConfirmationField();
            updateSubmitButton();
        });
    }
    
    if (genreInputs.length > 0) {
        for (var i = 0; i < genreInputs.length; i++) {
            genreInputs[i].addEventListener('change', function() {
                validateGenreField();
                updateSubmitButton();
            });
        }
    }
    
    // Fonctions de validation individuelles
    function validateMassarField() {
        var value = massarInput.value.trim();
        var errorElement = document.getElementById('massar-error');
        
        if (!value) {
            showError(massarInput, errorElement, 'Le code Massar est requis');
            return false;
        }
        
        if (!validateMassarCode(value)) {
            showError(massarInput, errorElement, 'Format invalide. Exemple: M123456789');
            return false;
        }
        
        showSuccess(massarInput, errorElement);
        return true;
    }
    
    function validateDateField() {
        var value = dateInput.value.trim();
        var errorElement = document.getElementById('date-error');
        
        if (!value) {
            showError(dateInput, errorElement, 'La date de naissance est requise');
            return false;
        }
        
        if (!validateDate(value)) {
            showError(dateInput, errorElement, 'Format invalide. Utilisez JJ/MM/AAAA');
            return false;
        }
        
        // Vérifier que la date n'est pas dans le futur
        var parts = value.split('/');
        var dateObj = new Date(parts[2], parts[1] - 1, parts[0]);
        var today = new Date();
        
        if (dateObj > today) {
            showError(dateInput, errorElement, 'La date ne peut pas être dans le futur');
            return false;
        }
        
        // Vérifier l'âge (au moins 16 ans)
        var age = today.getFullYear() - dateObj.getFullYear();
        if (age < 16) {
            showError(dateInput, errorElement, 'Vous devez avoir au moins 16 ans');
            return false;
        }
        
        showSuccess(dateInput, errorElement);
        return true;
    }


    function validateNomField() {
        var value = nomInput.value.trim();
        var errorElement = document.getElementById('nom-error');
        
        if (!value) {
            showError(nomInput, errorElement, 'Le nom est requis');
            return false;
        }
        
        if (value.length < 2) {
            showError(nomInput, errorElement, 'Le nom doit contenir au moins 2 caractères');
            return false;
        }
        
        showSuccess(nomInput, errorElement);
        return true;
    }
    
    function validatePrenomField() {
        var value = prenomInput.value.trim();
        var errorElement = document.getElementById('prenom-error');
        
        if (!value) {
            showError(prenomInput, errorElement, 'Le prénom est requis');
            return false;
        }
        
        if (value.length < 2) {
            showError(prenomInput, errorElement, 'Le prénom doit contenir au moins 2 caractères');
            return false;
        }
        
        showSuccess(prenomInput, errorElement);
        return true;
    }
    
    function validateCINField() {
        var value = cinInput.value.trim();
        var errorElement = document.getElementById('cin-error');
        
        if (!value) {
            showError(cinInput, errorElement, 'Le numéro CIN est requis');
            return false;
        }
        
        if (!validateCIN(value)) {
            showError(cinInput, errorElement, 'Format invalide. Exemple: AB123456');
            return false;
        }
        
        showSuccess(cinInput, errorElement);
        return true;
    }
    
    function validateTelephoneField() {
        var value = telephoneInput.value.replace(/\s/g, '');
        var errorElement = document.getElementById('telephone-error');
        
        if (!value) {
            showError(telephoneInput, errorElement, 'Le numéro de téléphone est requis');
            return false;
        }
        
        if (!validatePhone(value)) {
            showError(telephoneInput, errorElement, 'Format invalide. Exemple: 0612345678');
            return false;
        }
        
        showSuccess(telephoneInput, errorElement);
        return true;
    }
    
    function validateAdresseField() {
        var value = adresseInput.value.trim();
        var errorElement = document.getElementById('adresse-error');
        
        if (!value) {
            showError(adresseInput, errorElement, "L'adresse est requise");
            return false;
        }
        
        if (value.length < 10) {
            showError(adresseInput, errorElement, "L'adresse doit être plus détaillée");
            return false;
        }
        
        showSuccess(adresseInput, errorElement);
        return true;
    }
    
    function validateProvinceField() {
        var value = provinceInput.value.trim();
        var errorElement = document.getElementById('province-error');
        
        if (!value) {
            showError(provinceInput, errorElement, 'La province/préfecture est requise');
            return false;
        }
        
        showSuccess(provinceInput, errorElement);
        return true;
    }
    
    function validatePasswordField() {
        var value = passwordInput.value;
        var errorElement = document.getElementById('password-error');
        
        if (!value) {
            showError(passwordInput, errorElement, 'Le mot de passe est requis');
            return false;
        }
        
        if (value.length < 8) {
            showError(passwordInput, errorElement, 'Le mot de passe doit contenir au moins 8 caractères');
            return false;
        }
        
        // Vérifier la complexité
        var hasUpper = /[A-Z]/.test(value);
        var hasLower = /[a-z]/.test(value);
        var hasNumber = /[0-9]/.test(value);
        
        if (!hasUpper || !hasLower || !hasNumber) {
            showError(passwordInput, errorElement, 'Le mot de passe doit contenir des majuscules, minuscules et chiffres');
            return false;
        }
        
        showSuccess(passwordInput, errorElement);
        return true;
    }
    
    function validateConfirmationField() {
        var value = confirmationInput.value;
        var passwordValue = passwordInput.value;
        var errorElement = document.getElementById('confirmation-error');
        
        if (!value) {
            showError(confirmationInput, errorElement, 'Veuillez confirmer votre mot de passe');
            return false;
        }
        
        if (value !== passwordValue) {
            showError(confirmationInput, errorElement, 'Les mots de passe ne correspondent pas');
            return false;
        }
        
        showSuccess(confirmationInput, errorElement);
        return true;
    }

    function validateGenreField() {
        var errorElement = document.getElementById('genre-error');
        var isChecked = false;
        
        for (var i = 0; i < genreInputs.length; i++) {
            if (genreInputs[i].checked) {
                isChecked = true;
                break;
            }
        }
        
        if (!isChecked) {
            showError(null, errorElement, 'Veuillez sélectionner votre genre');
            return false;
        }
        
        showSuccess(null, errorElement);
        return true;
    }
    
    // Validation complète du formulaire
    function validateForm() {
        var isMassarValid = validateMassarField();
        var isDateValid = validateDateField();
        var isNomValid = validateNomField();
        var isPrenomValid = validatePrenomField();
        var isCINValid = validateCINField();
        var isTelephoneValid = validateTelephoneField();
        var isAdresseValid = validateAdresseField();
        var isProvinceValid = validateProvinceField();
        var isPasswordValid = validatePasswordField();
        var isConfirmationValid = validateConfirmationField();
        var isGenreValid = validateGenreField();
        
        return isMassarValid && isDateValid && isNomValid && isPrenomValid && isCINValid && 
               isTelephoneValid && isAdresseValid && isProvinceValid && isPasswordValid && isConfirmationValid && isGenreValid;
    }
    
    // Mettre à jour l'état du bouton Suivant
    function updateSubmitButton() {
        if (!btnSuivant) return;
        
        var isGenreChecked = false;
        for (var i = 0; i < genreInputs.length; i++) {
            if (genreInputs[i].checked) {
                isGenreChecked = true;
                break;
            }
        }
        
        var allInputsFilled = 
            massarInput.value.trim() !== '' &&
            dateInput.value.trim() !== '' &&
            nomInput.value.trim() !== '' &&
            prenomInput.value.trim() !== '' &&
            cinInput.value.trim() !== '' &&
            telephoneInput.value.trim() !== '' &&
            adresseInput.value.trim() !== '' &&
            provinceInput.value.trim() !== '' &&
            passwordInput.value.trim() !== '' &&
            confirmationInput.value.trim() !== '' &&
            isGenreChecked;
        
        btnSuivant.disabled = !allInputsFilled;
    }
    
    // Gestionnaire pour le bouton Suivant
    if (btnSuivant) {
        btnSuivant.addEventListener('click', function(e) {
            e.preventDefault();
            
            if (validateForm()) {
                
                
                // Afficher le message de succès
                if (successMessage) {
                    successMessage.style.display = 'flex';
                }
                
                // Ajouter un effet visuel
                btnSuivant.disabled = true;
                btnSuivant.innerHTML = '<i class="fas fa-check"></i> Enregistré';
                
                // Redirection après 2 secondes
                setTimeout(function() {
                    window.location.href = 'Documents2.html';
                }, 2000);
            } else {
                // Trouver le premier champ avec erreur
                var errorFields = document.getElementsByClassName('error-message');
                for (var i = 0; i < errorFields.length; i++) {
                    var errorField = errorFields[i];
                    if (errorField.textContent.trim() !== '') {
                        var inputId = errorField.id.replace('-error', '');
                        var inputElement = document.getElementById(inputId);
                        if (inputElement) {
                            inputElement.scrollIntoView();
                            break;
                        }
                    }
                }
            }
        });
    }
    
    // Initialiser l'état du bouton
    updateSubmitButton();
}


// =============================================
// GESTION DE LA PAGE 5 et B (DOCUMENTS) - VERSION SIMPLIFIÉE
// =============================================

function initDocumentsPage() {
    var form = document.getElementById('documentsForm');
    var cinEtudiantInput = document.getElementById('cin_etudiant');
    var cintuteurInput = document.getElementById('cin_tuteur');
    var Relevé_de_notesInput = document.getElementById('Relevé_de_notes');
    var photoEtudiantInput = document.getElementById('photo_etudiant');
    var ReçupaiementInput = document.getElementById('Reçu-paiement');
    var certificatMedicalInput = document.getElementById('certificat_medical');
    var consentementCheckbox = document.getElementById('consentement');
    var btnSoumettre = document.getElementById('btnSoumettre');
    var successMessageFinal = document.getElementById('success-message-final');
    
    // Éléments d'aperçu des fichiers
    var cinEtudiantPreview = document.getElementById('cin-etudiant-preview');
    var cintuteurPreview = document.getElementById('cin-tuteur-preview');
    var Relevé_de_notesPreview = document.getElementById('Relevé_de_notes-preview');
    var photoEtudiantPreview = document.getElementById('photo-etudiant-preview');
    var ReçupaiementPreview = document.getElementById('Reçu-paiement-preview');
    var certificatMedicalPreview = document.getElementById('certificat-medical-preview');
    
    // Zones de dépôt de fichiers
    var cinEtudiantArea = document.getElementById('cin-etudiant-area');
    var cintuteurArea = document.getElementById('cin-tuteur-area');
    var Relevé_de_notesArea = document.getElementById('Relevé_de_notes-area');
    var photoEtudiantArea = document.getElementById('photo-etudiant-area');
    var ReçupaiementArea = document.getElementById('Reçu-paiement-area');
    var certificatMedicalArea = document.getElementById('certificat-medical-area');
    
    // État des fichiers téléchargés
    var uploadedFiles = {};
    
    // Configuration des zones de dépôt
    var fileConfigs = [
        { 
            input: cinEtudiantInput, 
            area: cinEtudiantArea, 
            preview: cinEtudiantPreview, 
            type: 'cin_etudiant',
            errorId: 'cin-etudiant-error'
        },
        { 
            input: cintuteurInput, 
            area: cintuteurArea, 
            preview: cintuteurPreview, 
            type: 'cin_tuteur',
            errorId: 'cin-tuteur-error'
        },
        { 
            input: Relevé_de_notesInput, 
            area: Relevé_de_notesArea, 
            preview: Relevé_de_notesPreview, 
            type: 'Relevé_de_notes',
            errorId: 'Relevé_de_notes-error'
        },
        { 
            input: photoEtudiantInput, 
            area: photoEtudiantArea, 
            preview: photoEtudiantPreview, 
            type: 'photo_etudiant',
            errorId: 'photo-etudiant-error'
        },
        { 
            input: ReçupaiementInput, 
            area: ReçupaiementArea, 
            preview: ReçupaiementPreview, 
            type: 'Reçu-paiement',
            errorId: 'Reçu-paiement-error'
        },
        { 
            input: certificatMedicalInput, 
            area: certificatMedicalArea, 
            preview: certificatMedicalPreview, 
            type: 'certificat_medical'
        }
    ];
    
    // Initialiser toutes les zones de dépôt
    for (var i = 0; i < fileConfigs.length; i++) {
        var config = fileConfigs[i];
        
        // Clic sur la zone
        if (config.area) {
            config.area.addEventListener('click', function(e) {
                // Trouver l'input correspondant
                var configIndex = getConfigIndexByArea(this);
                if (configIndex !== -1) {
                    fileConfigs[configIndex].input.click();
                }
            });
        }
        
        // Changement de fichier
        if (config.input) {
            config.input.addEventListener('change', function(e) {
                var configIndex = getConfigIndexByInput(this);
                if (configIndex !== -1 && this.files[0]) {
                    handleFileSelect(this.files[0], fileConfigs[configIndex]);
                }
            });
        }
    }
    
    // Fonction utilitaire pour trouver l'index de la config par zone
    function getConfigIndexByArea(areaElement) {
        for (var j = 0; j < fileConfigs.length; j++) {
            if (fileConfigs[j].area === areaElement) {
                return j;
            }
        }
        return -1;
    }
    
    // Fonction utilitaire pour trouver l'index de la config par input
    function getConfigIndexByInput(inputElement) {
        for (var j = 0; j < fileConfigs.length; j++) {
            if (fileConfigs[j].input === inputElement) {
                return j;
            }
        }
        return -1;
    }
    
    // Gestion de la sélection de fichier
    function handleFileSelect(file, config) {
        if (!file) return;
        
        // Vérifier le type de fichier
        var validImageTypes = ['image/jpeg', 'image/jpg', 'image/png'];
        var validPdfType = 'application/pdf';
        
        if (!validImageTypes.includes(file.type) && file.type !== validPdfType) {
            alert('Format de fichier non supporté. Utilisez JPG, PNG ou PDF.');
            return;
        }
        
        // Vérifier la taille (5MB max)
        if (file.size > 5 * 1024 * 1024) {
            alert('Fichier trop volumineux. Taille maximale: 5MB.');
            return;
        }
        
        // Sauvegarder le fichier
        uploadedFiles[config.type] = file;
        
        // Afficher l'aperçu
        displayFilePreview(file, config.preview, config.type);
        
        // Effacer l'erreur si elle existe
        if (config.errorId) {
            var errorElement = document.getElementById(config.errorId);
            if (errorElement) {
                showSuccess(null, errorElement);
            }
        }
        
        // Mettre à jour le récapitulatif
        updateDocumentsSummary();
        
        // Mettre à jour le bouton de soumission
        updateSubmitButton();
    }
    
    // Afficher l'aperçu du fichier
    function displayFilePreview(file, previewElement, type) {
        // Effacer l'aperçu précédent
        previewElement.innerHTML = '';
        
        // Créer l'élément d'aperçu
        var fileItem = document.createElement('div');
        fileItem.className = 'file-item';
        
        // Informations du fichier
        var fileInfo = document.createElement('div');
        fileInfo.className = 'file-info';
        
        // Icône selon le type de fichier
        var fileIcon = document.createElement('i');
        if (file.type === 'application/pdf') {
            fileIcon.className = 'fas fa-file-pdf file-icon';
            fileIcon.style.color = '#e74c3c';
        } else if (file.type.indexOf('image') !== -1) {
            fileIcon.className = 'fas fa-file-image file-icon';
            fileIcon.style.color = '#3498db';
        } else {
            fileIcon.className = 'fas fa-file file-icon';
        }
        
        // Nom du fichier
        var fileName = document.createElement('span');
        fileName.className = 'file-name';
        fileName.textContent = file.name.length > 25 ? file.name.substring(0, 25) + '...' : file.name;
        
        // Taille du fichier
        var fileSize = document.createElement('span');
        fileSize.className = 'file-size';
        fileSize.textContent = formatFileSize(file.size);
        
        // Bouton de suppression
        var fileRemove = document.createElement('button');
        fileRemove.className = 'file-remove';
        fileRemove.innerHTML = '<i class="fas fa-times"></i>';
        fileRemove.title = 'Supprimer';
        fileRemove.onclick = function(e) {
            e.stopPropagation();
            removeFile(type);
        };
        
        // Assembler les éléments
        fileInfo.appendChild(fileIcon);
        fileInfo.appendChild(fileName);
        fileInfo.appendChild(document.createTextNode(' '));
        fileInfo.appendChild(fileSize);
        
        fileItem.appendChild(fileInfo);
        fileItem.appendChild(fileRemove);
        
        previewElement.appendChild(fileItem);
    }
    
    // Formater la taille du fichier
    function formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        
        var k = 1024;
        var sizes = ['Bytes', 'KB', 'MB', 'GB'];
        var i = Math.floor(Math.log(bytes) / Math.log(k));
        
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }
    
    // Supprimer un fichier
    function removeFile(type) {
        // Supprimer le fichier
        delete uploadedFiles[type];
        
        // Trouver la config correspondante
        var config = null;
        for (var i = 0; i < fileConfigs.length; i++) {
            if (fileConfigs[i].type === type) {
                config = fileConfigs[i];
                break;
            }
        }
        
        if (config) {
            // Effacer l'aperçu
            if (config.preview) {
                config.preview.innerHTML = '';
            }
            
            // Réinitialiser l'input file
            if (config.input) {
                config.input.value = '';
            }
        }
        
        // Mettre à jour le récapitulatif
        updateDocumentsSummary();
        
        // Mettre à jour le bouton de soumission
        updateSubmitButton();
    }
    
    // Mettre à jour le récapitulatif des documents
    function updateDocumentsSummary() {
        var statusElements = {
            'cin_etudiant': document.getElementById('status-cin-etudiant'),
            'cin_tuteur': document.getElementById('status-cin-tuteur'),
            'Relevé_de_notes': document.getElementById('status-Relevé_de_notes'),
            'photo_etudiant': document.getElementById('status-photo'),
            'Reçu-paiement': document.getElementById('status-Reçu-paiement')
        };
        
        for (var key in statusElements) {
            if (statusElements.hasOwnProperty(key)) {
                var element = statusElements[key];
                if (element) {
                    if (uploadedFiles[key]) {
                        element.textContent = 'Téléchargé';
                        element.style.color = '#2ecc71';
                    } else {
                        element.textContent = 'Non téléchargé';
                        element.style.color = '#e74c3c';
                    }
                }
            }
        }
    }
    
    // Validation du consentement
    function validateConsentement() {
        var errorElement = document.getElementById('consentement-error');
        
        if (!consentementCheckbox.checked) {
            showError(consentementCheckbox, errorElement, 'Vous devez accepter les conditions pour soumettre votre inscription');
            return false;
        }
        
        showSuccess(consentementCheckbox, errorElement);
        return true;
    }
    
    // Validation des documents requis
    function validateRequiredDocuments() {
        var requiredDocs = ['cin_etudiant', 'Relevé_de_notes', 'cin_tuteur', 'photo_etudiant', 'Reçu-paiement'];
        var isValid = true;
        
        for (var i = 0; i < requiredDocs.length; i++) {
            var docType = requiredDocs[i];
            if (!uploadedFiles[docType]) {
                var errorElement = document.getElementById(docType + '-error');
                if (errorElement) {
                    showError(null, errorElement, 'Ce document est requis');
                    isValid = false;
                }
            } else {
                var errorElement = document.getElementById(docType + '-error');
                if (errorElement) {
                    showSuccess(null, errorElement);
                }
            }
        }
        
        return isValid;
    }
    
    // Validation complète
    function validateForm() {
        var isDocumentsValid = validateRequiredDocuments();
        var isConsentementValid = validateConsentement();
        
        return isDocumentsValid && isConsentementValid;
    }
    
    // Mettre à jour l'état du bouton de soumission
    function updateSubmitButton() {
        if (!btnSoumettre) return;
        
        var requiredDocs = ['cin_etudiant', 'photo_etudiant'];
        var allRequiredDocsUploaded = true;
        
        for (var i = 0; i < requiredDocs.length; i++) {
            if (!uploadedFiles[requiredDocs[i]]) {
                allRequiredDocsUploaded = false;
                break;
            }
        }
        
        btnSoumettre.disabled = !allRequiredDocsUploaded;
    }
    
    // Gestionnaire pour le bouton de soumission
    if (btnSoumettre) {
        btnSoumettre.addEventListener('click', function(e) {
            e.preventDefault();
            
            if (validateForm()) {
                // Récupérer toutes les données précédentes
                var etape4Data = getFormData('etape4_data');
                
                // Ajouter les informations sur les fichiers
                var finalData = {};
                for (var key in etape4Data) finalData[key] = etape4Data[key];
                
                finalData.submissionDate = new Date().toISOString();
                finalData.dossierNumber = 'INS-2024-' + Math.floor(10000 + Math.random() * 90000);
                
                // Sauvegarder les données finales
                saveFormData('inscription_finale', finalData);
                
                // Afficher le message de succès final
                if (successMessageFinal) {
                    successMessageFinal.style.display = 'block';
                    
                    // Mettre à jour le numéro de dossier
                    var dossierNumberElement = successMessageFinal.querySelector('strong');
                    if (dossierNumberElement) {
                        dossierNumberElement.innerHTML = finalData.dossierNumber;
                    }
                }
                
                // Ajouter un effet visuel
                btnSoumettre.disabled = true;
                btnSoumettre.innerHTML = '<i class="fas fa-check"></i> Inscription soumise';
                
                // Faire défiler jusqu'au message de succès
                setTimeout(function() {
                    successMessageFinal.scrollIntoView();
                }, 500);
                
            } else {
                // Trouver le premier champ avec erreur
                var errorFields = document.getElementsByClassName('error-message');
                for (var i = 0; i < errorFields.length; i++) {
                    var errorField = errorFields[i];
                    if (errorField.innerHTML.trim() !== '') {
                        errorField.scrollIntoView();
                        
                        // Animer la zone de document correspondante
                        var errorId = errorField.id;
                        var docType = errorId.replace('-error', '');
                        var area = document.getElementById(docType + '-area');
                        if (area) {
                            area.className += ' shake';
                            setTimeout(function() {
                                area.className = area.className.replace('shake', '');
                            }, 500);
                        }
                        break;
                    }
                }
            }
        });
    }
    
    // Validation du consentement en temps réel
    if (consentementCheckbox) {
        consentementCheckbox.addEventListener('change', function() {
            validateConsentement();
        });
    }
    
    // Initialiser le récapitulatif
    updateDocumentsSummary();
    
    // Initialiser l'état du bouton
    updateSubmitButton();
}

// =============================================
// INITIALISATION GÉNÉRALE
// =============================================

document.addEventListener('DOMContentLoaded', function() {
    // Initialiser les fonctionnalités communes
    
    // Formatage automatique des dates
    var dateInputs = document.querySelectorAll('input[placeholder*="JJ/MM/AAAA"]');
    for (var i = 0; i < dateInputs.length; i++) {
        dateInputs[i].addEventListener('input', function() {
            formatDateInput(this);
        });
    }
    
    // Formatage automatique des téléphones
    var phoneInputs = document.querySelectorAll('input[placeholder*="0612345678"]');
    for (var i = 0; i < phoneInputs.length; i++) {
        phoneInputs[i].addEventListener('input', function() {
            formatPhoneInput(this);
        });
    }
    
    // Majuscules automatiques pour les CIN
    var cinInputs = document.querySelectorAll('input[placeholder*="AB123456"]');
    for (var i = 0; i < cinInputs.length; i++) {
        cinInputs[i].addEventListener('input', function() {
            this.value = this.value.toUpperCase();
        });
    }
    
    console.log('Système d\'inscription étudiant initialisé');
});
