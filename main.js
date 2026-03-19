const form = document.querySelector("form.quoteForm");
const submitButton = form.querySelector("button[type=submit]");
const hardDrive = form.querySelector("input[type=range]#hardDrive");
const discSpace = form.querySelector(".discSpace");

const quotePlaceholder = document.querySelector(".quotePlaceholder");
const quoteResult = document.querySelector(".quoteResult");

hardDrive.addEventListener("input", () => {
    discSpace.innerHTML = hardDrive.value;
});
form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!form.checkValidity()) {
        form.classList.add("was-validated");
        return;
    }

    const clientName = form.querySelector("#clientName").value;
    const serverType = Number(form.querySelector("#serverType").value);
    const hardDriveAmount = Number(hardDrive.value);
    const techSupport = form.querySelector("#techSupport").checked ? 150 : 0;

    const table = document.querySelector(".quoteSummary");
    const discPrice = hardDriveAmount * 2;
    table.querySelector("#customer").innerHTML = clientName;
    table.querySelector("#server").innerHTML = serverType + " zł";
    table.querySelector("#discSize").innerHTML = hardDriveAmount;
    table.querySelector("#discPrice").innerHTML = discPrice + " zł";

    let totalPrice = serverType + discPrice + techSupport;
    if (clientName.includes("VIP")) {
        totalPrice *= 0.85;
    }

    table.querySelector("#totalPrice").innerHTML = totalPrice + " zł";

    if (totalPrice > 500) {
        quoteResult.classList.remove("green-border");
        quoteResult.classList.add("red-border");
        table.querySelector("#totalPrice").style.color = "darkred";
    } else {
        quoteResult.classList.remove("red-border");
        quoteResult.classList.add("green-border");
        table.querySelector("#totalPrice").style.color = "green";
    }

    quotePlaceholder.classList.add("d-none");
    quoteResult.classList.remove("d-none");
});