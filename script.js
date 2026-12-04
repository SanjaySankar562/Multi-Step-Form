let currentStep = 1;


const steps = document.querySelectorAll(".step");
const navButtons = document.querySelectorAll(".nav-bar button");
const nextBtn = document.getElementById("next-button");
const backBtn = document.getElementById("back-button");
const navBtnContainer = document.querySelector(".nav-btn");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("tel");
const step1Errors = document.querySelectorAll("#step-1 .error-msg");


function updateButtons() {
    if (currentStep === 1) {
        backBtn.style.visibility = "hidden";
    } else {
        backBtn.style.visibility = "visible";
    }

    if (currentStep === 4) {
        nextBtn.textContent = "Confirm";
    } else {
        nextBtn.textContent = "Next Step";
    }

    if (currentStep === 5) {
        navBtnContainer.style.display = "none";
    } else {
        navBtnContainer.style.display = "flex";
    }
}


nextBtn.addEventListener("click", function () {
    if (currentStep === 1 && !validateStep1() ) {
        return;
    }
    if (currentStep === 2 && !validateStep2() ){
        return;
    }
    
    if (currentStep !== 5) {
        steps[currentStep - 1].classList.remove("active");
        if (currentStep < 4) {
            navButtons[currentStep - 1].classList.remove("active");
        }
        currentStep = currentStep + 1;
        steps[currentStep - 1].classList.add("active");
        if (currentStep <= 4) {
            navButtons[currentStep - 1].classList.add("active");
        }
        updateButtons();
        if (currentStep === 4){
            updateSummary();
        }
    }
});

backBtn.addEventListener("click", function () {
    if (currentStep !== 1) {
        steps[currentStep - 1].classList.remove("active");
        navButtons[currentStep - 1].classList.remove("active")
        currentStep = currentStep - 1;
        steps[currentStep - 1].classList.add("active");
        navButtons[currentStep - 1].classList.add("active")
        updateButtons();
    }
});




function validateStep1() {
    let isValid = true;

    if (nameInput.value.trim() === "") {
        step1Errors[0].textContent = "Enter your name";
        nameInput.classList.add("input-error");
        isValid = false;
    } else {
        step1Errors[0].textContent = "";
        nameInput.classList.remove("input-error");
    }

    if (emailInput.value.trim() === "" || !emailInput.checkValidity()) {
        step1Errors[1].textContent = "Enter email";
        emailInput.classList.add("input-error");
        isValid = false;
    } else {
        step1Errors[1].textContent = "";
        emailInput.classList.remove("input-error");
    }

    if (phoneInput.value.trim() === "") {
        step1Errors[2].textContent = "Enter your mobile number";
        phoneInput.classList.add("input-error");
        isValid = false;
    } else {
        step1Errors[2].textContent = "";
        phoneInput.classList.remove("input-error");
    }

    return isValid;
}


const planCards = document.querySelectorAll(".plan_card");
const planError = document.getElementById("plan-error");

planCards.forEach(function (card) {
    card.addEventListener("click", function () {
        const isAlreadySelected = card.classList.contains("selected");

        planCards.forEach(function (c) {
            c.classList.remove("selected");
        });

        if (!isAlreadySelected) {
            card.classList.add("selected");
            planError.textContent = "";
        }
    });
});

function validateStep2() {
    const selectedPlan = document.querySelector(".plan_card.selected");

    if (!selectedPlan) {
        planError.textContent = "Please select a plan";
        return false;
    } else {
        planError.textContent = "";
        return true;
    }
}

const billingToggle = document.getElementById("billing-toggle-input");
const addonCards = document.querySelectorAll(".addon_card");

billingToggle.addEventListener("change", function () {
    planCards.forEach(function (card) {
        const priceEl = card.querySelector(".plan-price");
        const noteEl = card.querySelector(".yearly-note");

        if (billingToggle.checked) {
            priceEl.textContent = `+$${card.dataset.yearly}/yr`;
            noteEl.style.display = "block";
        } else {
            priceEl.textContent = `+$${card.dataset.monthly}/mo`;
            noteEl.style.display = "none";
        }
    });

    addonCards.forEach(function (card) {
        const priceEl = card.querySelector(".addon-price");

        if (billingToggle.checked) {
            priceEl.textContent = card.dataset.yearly 
        } else {
            priceEl.textContent = card.dataset.monthly 
        }
    });
});


addonCards.forEach(function (card) {
    const checkbox = card.querySelector("input[type='checkbox']");

    checkbox.addEventListener("change", function () {
        if (checkbox.checked) {
            card.classList.add("selected");
        } else {
            card.classList.remove("selected");
        }
    });

    card.addEventListener("click", function (e) {
        if (e.target !== checkbox && e.target.tagName !== "LABEL") {
            checkbox.checked = !checkbox.checked;
            checkbox.dispatchEvent(new Event("change"));
        }
    });
});



function updateSummary() {
    const selectedPlan = document.querySelector(".plan_card.selected");
    const isYearly = billingToggle.checked;

    const planName = selectedPlan.dataset.plan;
    let planPrice;

    if (isYearly) {
        planPrice = Number(selectedPlan.dataset.yearly);
    } else {
        planPrice = Number(selectedPlan.dataset.monthly);
    }

    let total = planPrice;
    const selectedAddons = document.querySelectorAll(".addon_card.selected");
    let billingLabel;
    let priceSuffix;
    let periodLabel;

    if (isYearly) {
        billingLabel = "Yearly";
        priceSuffix = "/yr";
        periodLabel = "year";
    } else {
        billingLabel = "Monthly";
        priceSuffix = "/mo";
        periodLabel = "month";
    }
    const summaryPlanName = document.getElementById("summary-plan-name");
    const summaryPlanPrice = document.getElementById("summary-plan-price");
    const summaryTotalLabel = document.getElementById("summary-total-label");
    const summaryTotalPrice = document.getElementById("summary-total-price");

    summaryPlanName.textContent = `${planName} (${billingLabel})`
    summaryPlanPrice.textContent = `$${planPrice}${priceSuffix}`
    summaryTotalLabel.textContent = `Total (per ${periodLabel})`

    const summaryAddons = document.getElementById("summary-addons");
    summaryAddons.innerHTML = "";

    selectedAddons.forEach(function (addon) {
        const addonName = addon.dataset.name;
        let addonPrice;

        if (isYearly) {
            addonPrice = Number(addon.dataset.yearly);
        } else {
            addonPrice = Number(addon.dataset.monthly);
        }

        total += addonPrice;

        summaryAddons.innerHTML += `
            <div class="summary-row">
                <span>${addonName}</span>
                <span>+$${addonPrice}${priceSuffix}</span>
            </div>
        `;
    });

    summaryTotalPrice.textContent = `+$${total}${priceSuffix}`;

}
const changePlanBtn = document.getElementById("change-plan-btn");

changePlanBtn.addEventListener("click", function () {
    steps[currentStep - 1].classList.remove("active");
    navButtons[currentStep - 1].classList.remove("active");

    currentStep = 2;
    steps[currentStep - 1].classList.add("active");
    navButtons[currentStep - 1].classList.add("active");
    updateButtons();
});