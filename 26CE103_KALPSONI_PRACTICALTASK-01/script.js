function calculateFineBill() {
    // S5: Removed '- 1' so it uses the actual entered number of days
    const lateDays = Number(document.getElementById("lateDays").value);
    const bookCount = Number(document.getElementById("bookCount").value);
    const memberType = document.getElementById("memberType").value;
    const rate = chooseRate(memberType);
    const basicFine = calculateFine(lateDays, bookCount, rate);
    // S6: Corrected processing charge constant to ₹10
    const processingCharge = 10;
    const total = calculateTotal(basicFine, processingCharge);
    document.getElementById("result").textContent = "Rate: ₹" + rate + " | Basic fine: ₹" + basicFine + " | Total including applicable processing charge: ₹" + total;
    document.getElementById("breakdown").textContent = buildBreakdown(lateDays, bookCount, rate);
}

function calculateFine(days, books, rate) {
    // M6: Calculate and return the basic fine
    return days * books * rate;
}

function chooseRate(type) {
    // D1: Determine rate using if-else statements
    if (type === "Student") {
        return 5;
    } else if (type === "Staff") {
        return 3;
    } else if (type === "Visitor") {
        return 10;
    } else {
        return 0;
    }
}

function calculateTotal(fine, processingCharge) {
    // D2: Return 0 if no fine; otherwise add the processing charge
    if (fine === 0) {
        return 0;
    }
    return fine + processingCharge;
}

function buildBreakdown(days, books, rate) {
    // D3: Loop through late days and display cumulative fine for each day
    if (days <= 0) {
        return "No late days recorded.";
    }
    let breakdownText = "";
    for (let day = 1; day <= days; day++) {
        const cumulativeFine = day * books * rate;
        breakdownText += "Day " + day + ": Cumulative fine = ₹" + cumulativeFine + "\n";
    }
    return breakdownText.trim();
}